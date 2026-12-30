#!/usr/bin/env python3
"""EXPLAINER UNDERSCORE -- regenerate everything.

    python3 make_underscore.py      # compose -> MIDI -> fluidsynth stems -> mix -> master -> report

Output (next to this file):
    underscore_master.wav     48 kHz / 24-bit stereo, exactly 200.000 s, music only
    work/                     MIDI, dry stems from fluidsynth, report.txt, spectrogram.png

Needs python3 + numpy, fluidsynth and the FluidR3_GM soundfont.  ffmpeg / sox are used only
(if present) for an independent loudness check and a spectrogram picture.
"""
import os
import shutil
import subprocess
import sys
import time

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import underscore as score                     # noqa: E402  (the composition)
from audiolib import (SR, bell, compressor_gain, db, fft_filter, fit, hall_ir, highpass,   # noqa: E402
                      k_weighted_power, limiter_gain, lin, loudness_curve, lowpass, lufs_integrated,
                      read_wav, reverb, rms_db, shelf, true_peak_db, widen, window_db, write_wav)
from scorelib import LEAD_IN                   # noqa: E402

SF2 = os.environ.get("SOUNDFONT", "/usr/share/sounds/sf2/FluidR3_GM.sf2")
WORK = os.path.join(HERE, "work")
DUR = 200.0
N = int(DUR * SR)
NT = int((DUR + score.TAIL - 0.5) * SR)
TARGET_LUFS = -19.0
TP_LIMIT = -1.5                                # dBTP: must stay below this

#          stem      gain dB  high-pass  low-pass  hall send dB
MIX = {
    "piano":   dict(gain=+5.0, hp=38,  lp=None, send=-9.0),
    "strings": dict(gain=-0.5, hp=45,  lp=7000, send=-6.0),
    "plucks":  dict(gain=+1.0, hp=70,  lp=None, send=-8.0),
    "bass":    dict(gain=-2.0, hp=32,  lp=1200, send=-24.0),
    "winds":   dict(gain=+5.0, hp=90,  lp=5000, send=-6.0),
}
# Fader ride (dB) to keep the sections close together in level (voice-over friendly).
RIDE = [(0.0, 0.0), (200.0, 0.0), (210.0, 0.0)]

SECTIONS = [("1 opening", 0, 17), ("2 night", 17, 44), ("3 who checks", 44, 76), ("4 data", 76, 106),
            ("5 the idea", 106, 138), ("6 would it work", 138, 174), ("7 close", 174, 192), ("ring-out", 192, 200)]


def log(*a):
    print(*a, flush=True)


def render_stems(midis):
    raw = os.path.join(WORK, "raw")
    os.makedirs(raw, exist_ok=True)
    procs = []
    for name, mid in midis.items():
        wav = os.path.join(raw, name + ".wav")
        cmd = ["fluidsynth", "-ni", "-q", "-F", wav, "-T", "wav", "-O", "float", "-r", str(SR), "-g", "1.0",
               "-R", "0", "-C", "0", "-o", "synth.polyphony=512", SF2, mid]
        procs.append((name, wav, subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)))
    stems = {}
    for name, wav, pr in procs:
        if pr.wait() != 0:
            raise RuntimeError("fluidsynth failed for " + name)
        x, sr = read_wav(wav)
        assert sr == SR
        stems[name] = fit(x[int(LEAD_IN * SR):], NT)
    return stems


def mix(stems, ir):
    dry = np.zeros((NT, 2))
    send = np.zeros((NT, 2))
    table = {}
    ride = lin(np.interp(np.arange(NT) / SR, [p[0] for p in RIDE], [p[1] for p in RIDE]))[:, None]
    for name, cfg in MIX.items():
        def eq(f, cfg=cfg):
            g = highpass(f, cfg["hp"], 2)
            if cfg["lp"]:
                g = g * lowpass(f, cfg["lp"], 1)
            return g
        x = fft_filter(stems[name], eq) * lin(cfg["gain"]) * ride
        table[name] = x
        dry += x
        send += x * lin(cfg["send"])
    send = fft_filter(send, lambda f: highpass(f, 160, 2) * lowpass(f, 8000, 1))
    wet = reverb(send, ir)[:NT]
    return dry + wet, table, wet


def master(music):
    def eq(f):
        # warm tilt, and a shallow dip where a voice will sit
        return (highpass(f, 28, 2) * shelf(f, 170, -1.5, high=False) * bell(f, 300, -2.0, 0.6)
                * bell(f, 2300, -2.0, 0.5) * shelf(f, 5500, 4.0))
    x = widen(fft_filter(music, eq), 1.12)
    ref = rms_db(x[int(20 * SR):int(190 * SR)])
    cg = compressor_gain(x, thresh_db=ref - 2.0, ratio=1.5, knee_db=10.0, attack=0.08, release=0.6)
    t = np.arange(NT) / SR
    fade_in = np.clip(t / 0.04, 0.0, 1.0) ** 2                                   # no click at the start
    fade_out = np.cos(np.clip((t - 196.5) / 3.45, 0.0, 1.0) * np.pi / 2) ** 2    # silence by 199.95
    g = cg * fade_in * fade_out
    pre = (x * g[:, None])[:N]
    gain_db = TARGET_LUFS - lufs_integrated(pre)
    ceiling = TP_LIMIT - 0.7
    for it in range(6):
        lg = limiter_gain(pre * lin(gain_db), ceiling_db=ceiling)
        out = pre * lin(gain_db) * lg[:, None]
        l, tp = lufs_integrated(out), true_peak_db(out)
        log("   master pass %d: gain %+.2f dB -> %.2f LUFS, true peak %.2f dBTP, max limiting %.1f dB"
            % (it, gain_db, l, tp, -db(lg.min())))
        ok_l, ok_tp = abs(l - TARGET_LUFS) < 0.08, tp < TP_LIMIT - 0.1
        if ok_l and ok_tp:
            break
        if not ok_l:
            gain_db += TARGET_LUFS - l
        if not ok_tp:
            ceiling -= (tp - (TP_LIMIT - 0.1)) + 0.1
    out[-2:] = 0.0
    return out, dict(gain_db=gain_db, comp_max=-db(cg.min()), lim_max=-db(lg.min()), ceiling=ceiling)


# ---------------------------------------------------------------------------------- report
def loudness_range(x):
    """EBU Tech 3342 loudness range: spread (10th-95th percentile) of the gated short-term loudness."""
    _, st = loudness_curve(x, 3.0, 0.1)
    st = st[st > -70.0]
    mean = 10 * np.log10(np.mean(10 ** (st / 10.0)))
    st = st[st > mean - 20.0]
    return float(np.percentile(st, 95) - np.percentile(st, 10)), float(np.percentile(st, 10)), float(np.percentile(st, 95))


def band_share_db(x, lo, hi):
    spec = np.abs(np.fft.rfft(x.mean(axis=1))) ** 2
    f = np.fft.rfftfreq(len(x), 1.0 / SR)
    return 10 * np.log10(spec[(f >= lo) & (f < hi)].sum() / spec.sum() + 1e-12)


def report(x, table, wet, info):
    L = []
    w = L.append
    lra, lo, hi = loudness_range(x)
    w("EXPLAINER UNDERSCORE -- mix report")
    w("=" * 78)
    w("integrated loudness : %.2f LUFS   (target %.1f)" % (lufs_integrated(x), TARGET_LUFS))
    w("loudness range      : %.1f LU     (short-term 10th..95th percentile: %.1f .. %.1f LUFS)" % (lra, lo, hi))
    w("true peak           : %.2f dBTP   (limit %.1f)" % (true_peak_db(x), TP_LIMIT))
    w("sample peak         : %.2f dBFS" % float(db(np.abs(x).max())))
    w("duration            : %.4f s  (%d samples @ %d Hz)" % (len(x) / SR, len(x), SR))
    w("clipped samples     : %d" % int((np.abs(x) >= 0.9999).sum()))
    w("start / end         : first 5 ms peak %.1f dBFS, last 50 ms peak %.1f dBFS, largest step in first 100 ms %.5f"
      % (float(db(np.abs(x[:240]).max() + 1e-12)), float(db(np.abs(x[-2400:]).max() + 1e-12)),
         float(np.abs(np.diff(x[:4800], axis=0)).max())))
    w("master gain %+.2f dB, bus compression max %.1f dB, limiter max %.1f dB (ceiling %.2f dBFS)"
      % (info["gain_db"], info["comp_max"], info["lim_max"], info["ceiling"]))
    w("")
    w("Per-section level")
    w("%-16s %5s %5s | %8s | %-22s | %s" % ("section", "from", "to", "RMS dBFS", "short-term LUFS", "1-4 kHz share"))
    st_t, st_l = loudness_curve(x, 3.0, 0.1)
    for name, a, b in SECTIONS:
        sel = (st_t >= a + 3.0) & (st_t <= b)
        seg = x[int(a * SR):int(b * SR)]
        w("%-16s %5.0f %5.0f | %8.1f | min %5.1f  mean %5.1f  max %5.1f | %5.1f dB" % (
            name, a, b, rms_db(seg), st_l[sel].min(), st_l[sel].mean(), st_l[sel].max(), band_share_db(seg, 1000, 4000)))
    w("")
    w("RMS per 10 seconds (dBFS)")
    row = ["%6.1f" % window_db(x, s, s + 10) for s in range(0, 200, 10)]
    w("   0-100 s | " + " ".join(row[:10]))
    w(" 100-200 s | " + " ".join(row[10:]))
    w("")
    blocks = np.array([window_db(x, s, s + 2) for s in range(0, 200, 2)])
    jumps = np.diff(blocks)
    w("RMS per 2 seconds (dBFS), ten blocks (20 s) per row")
    for r in range(10):
        w(" %3d-%3d s | " % (r * 20, r * 20 + 20) + " ".join("%6.1f" % v for v in blocks[r * 10:(r + 1) * 10]))
    body = np.abs(jumps[:97])                       # blocks up to 196 s (the final fade is separate)
    w("largest change between neighbouring 2 s blocks, 0-196 s : %.1f dB (at %d s)"
      % (body.max(), 2 * (int(body.argmax()) + 1)))
    w("changes above 4 dB (0-196 s): " + (", ".join("%+.1f dB at %d s" % (jumps[i], 2 * (i + 1))
                                                    for i in range(97) if abs(jumps[i]) > 4.0) or "none"))
    w("final fade (196-200 s): %.1f -> %.1f -> silence" % (blocks[98], blocks[99]))
    w("quietest 2 s block before the fade: %.1f dBFS (at %d s)" % (blocks[:96].min(), 2 * int(blocks[:96].argmin())))
    w("")
    w("Stems, RMS dBFS per section (after stem gain; 'wet' = hall return)")
    names = list(table.keys())
    w("%-16s " % "section" + " ".join("%8s" % n[:8] for n in names) + "      wet")
    for name, a, b in SECTIONS:
        w("%-16s " % name + " ".join("%8.1f" % window_db(table[n], a, b) for n in names)
          + " %8.1f" % window_db(wet, a, b))
    w("")
    w("Spectral balance of the master (energy per band, dB rel. total)")
    for lo_, hi_ in [(20, 60), (60, 120), (120, 250), (250, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 8000), (8000, 16000)]:
        w("  %5d-%5d Hz : %6.1f" % (lo_, hi_, band_share_db(x, lo_, hi_)))
    w("stereo correlation  : %.2f" % float(np.corrcoef(x[:, 0], x[:, 1])[0, 1]))
    return "\n".join(L)


def external_checks(path):
    out = []
    if shutil.which("ffmpeg"):
        r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-filter_complex", "ebur128=peak=true",
                            "-f", "null", "-"], capture_output=True, text=True)
        tail = r.stderr[r.stderr.rfind("Summary:"):]
        out.append("ffmpeg ebur128 (independent check):\n" + "\n".join("   " + l.strip() for l in tail.splitlines() if l.strip()))
    if shutil.which("sox"):
        png = os.path.join(WORK, "spectrogram.png")
        subprocess.run(["sox", path, "-n", "remix", "1,2", "rate", "16k", "spectrogram", "-x", "1800", "-y", "513",
                        "-z", "80", "-o", png], capture_output=True)
        out.append("spectrogram (0-8 kHz): " + png)
    return "\n".join(out)


def main():
    t0 = time.time()
    os.makedirs(WORK, exist_ok=True)
    log("1/5  composing -> MIDI")
    midis = score.build(os.path.join(WORK, "midi"))
    log("2/5  rendering %d stems with fluidsynth (parallel)" % len(midis))
    stems = render_stems(midis)
    log("3/5  mixing (hall reverb, stem EQ)")
    ir = hall_ir(rt_low=2.2, rt_mid=1.9, rt_high=0.9, predelay=0.018, length=3.0, seed=11)
    music, table, wet = mix(stems, ir)
    log("4/5  mastering to %.1f LUFS, true peak < %.1f dBTP" % (TARGET_LUFS, TP_LIMIT))
    out, info = master(music)
    assert len(out) == N
    path = os.path.join(HERE, "underscore_master.wav")
    write_wav(path, out, bits=24, seed=1)
    log("5/5  checking")
    final, _ = read_wav(path)
    txt = report(final, {k: v[:N] for k, v in table.items()}, wet[:N], info)
    txt += "\n\n" + external_checks(path)
    with open(os.path.join(WORK, "report.txt"), "w") as f:
        f.write(txt + "\n")
    log(txt)
    log("\ndone in %.1f s" % (time.time() - t0))


if __name__ == "__main__":
    main()
