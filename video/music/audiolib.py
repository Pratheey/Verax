"""Audio helpers (numpy only): WAV I/O, hall reverb, zero-phase EQ, bus
compressor, look-ahead limiter and level analysis."""
import struct
import wave

import numpy as np

SR = 48000


# ----------------------------------------------------------------------------- I/O
def read_wav(path):
    """Read PCM16/24/32 or float32/64 WAV -> float64 array (n, channels), sample rate."""
    with open(path, "rb") as f:
        data = f.read()
    assert data[:4] == b"RIFF" and data[8:12] == b"WAVE", path
    pos, fmt, raw = 12, None, None
    while pos + 8 <= len(data):
        cid, size = data[pos:pos + 4], struct.unpack("<I", data[pos + 4:pos + 8])[0]
        body = data[pos + 8:pos + 8 + size]
        if cid == b"fmt ":
            fmt = struct.unpack("<HHIIHH", body[:16])
            if fmt[0] == 0xFFFE:                      # WAVE_FORMAT_EXTENSIBLE
                sub = struct.unpack("<H", body[24:26])[0]
                fmt = (sub,) + fmt[1:]
        elif cid == b"data":
            raw = body
            if size == 0xFFFFFFFF or size == 0:       # streamed file: take the rest
                raw = data[pos + 8:]
            break
        pos += 8 + size + (size & 1)
    tag, ch, sr, _, _, bits = fmt
    if tag == 3:
        a = np.frombuffer(raw, dtype="<f4" if bits == 32 else "<f8").astype(np.float64)
    elif bits == 16:
        a = np.frombuffer(raw, dtype="<i2").astype(np.float64) / 32768.0
    elif bits == 24:
        b = np.frombuffer(raw[:len(raw) // 3 * 3], dtype=np.uint8).reshape(-1, 3).astype(np.int32)
        v = b[:, 0] | (b[:, 1] << 8) | (b[:, 2] << 16)
        v = np.where(v & 0x800000, v - 0x1000000, v)
        a = v.astype(np.float64) / 8388608.0
    elif bits == 32:
        a = np.frombuffer(raw, dtype="<i4").astype(np.float64) / 2147483648.0
    else:
        raise ValueError("unsupported wav: %s" % (fmt,))
    a = a[:len(a) // ch * ch].reshape(-1, ch)
    return a, sr


def write_wav(path, x, sr=SR, bits=24, dither=True, seed=1):
    """Write float array (n, 2) as PCM WAV with TPDF dither."""
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1:
        x = x[:, None]
    full = float(2 ** (bits - 1))
    y = x * full
    if dither:
        rng = np.random.default_rng(seed)
        y = y + rng.random(y.shape) - rng.random(y.shape)
    y = np.clip(np.round(y), -full, full - 1).astype(np.int32)
    if bits == 16:
        raw = y.astype("<i2").tobytes()
    else:
        b = np.empty(y.shape + (3,), dtype=np.uint8)
        b[..., 0] = y & 0xFF
        b[..., 1] = (y >> 8) & 0xFF
        b[..., 2] = (y >> 16) & 0xFF
        raw = b.tobytes()
    with wave.open(path, "wb") as w:
        w.setnchannels(x.shape[1])
        w.setsampwidth(bits // 8)
        w.setframerate(sr)
        w.writeframes(raw)


def fit(x, n):
    """Trim or zero-pad to exactly n samples."""
    if len(x) >= n:
        return x[:n].copy()
    return np.vstack([x, np.zeros((n - len(x), x.shape[1]))])


def db(v):
    return 20.0 * np.log10(np.maximum(np.abs(v), 1e-12))


def lin(d):
    return 10.0 ** (d / 20.0)


# ------------------------------------------------------------------- spectral tools
def fft_filter(x, gain_fn, sr=SR):
    """Zero-phase filter: multiply the spectrum by gain_fn(freqs)."""
    n = len(x)
    nfft = 1 << int(np.ceil(np.log2(n + 1)))
    f = np.fft.rfftfreq(nfft, 1.0 / sr)
    g = gain_fn(f)
    out = np.empty_like(x)
    for c in range(x.shape[1]):
        out[:, c] = np.fft.irfft(np.fft.rfft(x[:, c], nfft) * g, nfft)[:n]
    return out


def shelf(f, f0, gain_db, high=True, order=2):
    """Smooth shelving gain curve."""
    r = (f / f0) ** (2 * order)
    w = r / (1.0 + r) if high else 1.0 / (1.0 + r)
    return 10.0 ** (gain_db * w / 20.0)


def bell(f, f0, gain_db, q=1.0):
    ff = np.maximum(f, 1e-3)
    return 10.0 ** (gain_db * np.exp(-0.5 * (np.log2(ff / f0) * q * 1.6) ** 2) / 20.0)


def highpass(f, f0, order=2):
    r = (f / f0) ** (2 * order)
    return np.sqrt(r / (1.0 + r))


def lowpass(f, f0, order=2):
    r = (f / f0) ** (2 * order)
    return np.sqrt(1.0 / (1.0 + r))


def convolve(x, ir):
    n = len(x) + len(ir) - 1
    nfft = 1 << int(np.ceil(np.log2(n)))
    return np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(ir, nfft), nfft)[:n]


# ----------------------------------------------------------------------------- reverb
def hall_ir(sr=SR, rt_low=2.9, rt_mid=2.4, rt_high=1.2, predelay=0.022, length=3.6, seed=7):
    """Synthetic concert-hall impulse response (stereo, decorrelated).
    Early reflections + diffuse tail with frequency-dependent decay."""
    rng = np.random.default_rng(seed)
    n = int(length * sr)
    t = np.arange(n) / sr
    ir = np.zeros((n, 2))
    edges = [0, 150, 400, 1000, 2500, 5000, 9000, 24000]
    rts = [rt_low, rt_low * 0.97, rt_mid, rt_mid * 0.92, (rt_mid + rt_high) / 2, rt_high, rt_high * 0.6]
    lvls = [0.8, 1.0, 1.0, 0.95, 0.8, 0.6, 0.35]
    nfft = 1 << int(np.ceil(np.log2(n)))
    f = np.fft.rfftfreq(nfft, 1.0 / sr)
    for c in range(2):
        spec = np.fft.rfft(rng.standard_normal(n), nfft)
        for (lo, hi), rt, lv in zip(zip(edges, edges[1:]), rts, lvls):
            # smooth band mask
            m = 1.0 / (1.0 + (lo / np.maximum(f, 1e-3)) ** 6) if lo > 0 else np.ones_like(f)
            m = m / (1.0 + (f / hi) ** 6)
            band = np.fft.irfft(spec * m, nfft)[:n]
            ir[:, c] += lv * band * np.exp(-6.908 * t / rt)
        # diffuse build-up
        ir[:, c] *= np.minimum(1.0, t / 0.07) ** 1.2
    ir /= np.sqrt((ir ** 2).sum(axis=0).mean())
    # early reflections (different pattern per side)
    er = np.zeros((n, 2))
    for c in range(2):
        for k in range(14):
            d = 0.006 + rng.random() * 0.085
            a = (0.75 * np.exp(-d / 0.05)) * rng.choice([-1.0, 1.0])
            er[int(d * sr), c] += a
    er /= np.sqrt((er ** 2).sum(axis=0).mean())
    ir = ir + 0.42 * er
    pd = int(predelay * sr)
    ir = np.vstack([np.zeros((pd, 2)), ir])[:n]
    ir *= np.linspace(1, 0, n)[:, None] ** 0.25      # make sure the tail reaches zero
    # normalise so that the hall has unity gain in the mid band (300 Hz - 3 kHz)
    nf = 1 << int(np.ceil(np.log2(n)))
    fr = np.fft.rfftfreq(nf, 1.0 / sr)
    band = (fr > 300) & (fr < 3000)
    for c in range(2):
        ir[:, c] /= np.sqrt((np.abs(np.fft.rfft(ir[:, c], nf)[band]) ** 2).mean())
    return ir


def reverb(x, ir):
    out = np.zeros((len(x) + len(ir) - 1, 2))
    for c in range(2):
        out[:, c] = convolve(x[:, c], ir[:, c])
    # a little cross-feed so that hard-panned sources still excite both sides
    out = np.stack([0.82 * out[:, 0] + 0.18 * out[:, 1], 0.82 * out[:, 1] + 0.18 * out[:, 0]], axis=1)
    return out


# ------------------------------------------------------------------- stereo / dynamics
def widen(x, amount=1.15, mono_below=110.0, sr=SR):
    """Mid/side width; keeps the low end centred."""
    mid = 0.5 * (x[:, 0] + x[:, 1])
    side = 0.5 * (x[:, 0] - x[:, 1])
    side = fft_filter(side[:, None], lambda f: highpass(f, mono_below, 2) * amount, sr)[:, 0]
    return np.stack([mid + side, mid - side], axis=1)


def _control_env(x, sr, hop):
    n = len(x) // hop
    blk = x[:n * hop].reshape(n, hop, -1)
    return n, blk


def compressor_gain(x, thresh_db=-22.0, ratio=1.6, knee_db=8.0, attack=0.04, release=0.35, sr=SR):
    """Gentle feed-forward RMS bus compressor (linked stereo).
    Returns the per-sample linear gain so the same gain can be applied to every stem."""
    hop = 48
    n, blk = _control_env(x, sr, hop)
    lvl = 10.0 * np.log10(np.maximum((blk ** 2).mean(axis=(1, 2)), 1e-12))
    over = lvl - thresh_db
    gr = np.where(over <= -knee_db / 2, 0.0,
                  np.where(over >= knee_db / 2, over * (1 - 1 / ratio),
                           (1 - 1 / ratio) * (over + knee_db / 2) ** 2 / (2 * knee_db)))
    a_att = np.exp(-1.0 / (attack * sr / hop))
    a_rel = np.exp(-1.0 / (release * sr / hop))
    sm = np.empty(n)
    s = 0.0
    for i in range(n):
        g = gr[i]
        s = a_att * s + (1 - a_att) * g if g > s else a_rel * s + (1 - a_rel) * g
        sm[i] = s
    gain_db = np.interp(np.arange(len(x)), np.arange(n) * hop + hop / 2, -sm)
    return lin(gain_db)


def sliding_min(x, w):
    """Minimum over every window of w samples (len(x) - w + 1 results), O(n log w)."""
    m = x
    span = 1
    while span * 2 <= w:
        m = np.minimum(m[:-span], m[span:])
        span *= 2
    extra = w - span
    if extra:
        m = np.minimum(m[:len(m) - extra], m[extra:])
    return m


def limiter_gain(x, ceiling_db=-1.5, lookahead=0.004, release=0.12, sr=SR):
    """Look-ahead brick-wall limiter (linked stereo): per-sample linear gain.
    Sample peaks of x * gain never exceed the ceiling."""
    ceil = lin(ceiling_db)
    peak = np.max(np.abs(x), axis=1)
    need = np.minimum(1.0, ceil / np.maximum(peak, 1e-12))
    L = max(2, int(lookahead * sr))
    # slow stage: instant attack, smooth release, at control rate
    hop = 24
    n = len(need) // hop
    blk = need[:n * hop].reshape(n, hop).min(axis=1)
    a_rel = np.exp(-1.0 / (release * sr / hop))
    sm = np.empty(n)
    s = 1.0
    for i in range(n):
        g = blk[i]
        s = g if g < s else a_rel * s + (1 - a_rel) * g
        sm[i] = s
    slow = np.interp(np.arange(len(need)), np.arange(n) * hop + hop / 2, sm)
    need = np.minimum(need, slow)
    # fast stage: sliding minimum over the look-ahead, then a moving average of the same length
    pad = np.concatenate([np.ones(L - 1), need, np.ones(L)])
    win = sliding_min(pad, 2 * L - 1)[:len(need)]                                # min over (n-L, n+L)
    padded = np.concatenate([np.full(L // 2, win[0]), win, np.full(L, win[-1])])
    cs = np.cumsum(np.concatenate([[0.0], padded]))
    g = ((cs[L:] - cs[:-L]) / L)[:len(need)]
    return np.minimum(g, need)


# ----------------------------------------------------------------------------- loudness (ITU-R BS.1770)
def _k_weight_mag2(f, sr=SR):
    w = np.exp(-2j * np.pi * f / sr)
    b1 = [1.53512485958697, -2.69169618940638, 1.19839281085285]
    a1 = [1.0, -1.69065929318241, 0.73248077421585]
    b2 = [1.0, -2.0, 1.0]
    a2 = [1.0, -1.99004745483398, 0.99007225036621]
    h = (b1[0] + b1[1] * w + b1[2] * w * w) / (a1[0] + a1[1] * w + a1[2] * w * w)
    h = h * (b2[0] + b2[1] * w + b2[2] * w * w) / (a2[0] + a2[1] * w + a2[2] * w * w)
    return np.abs(h)


def k_weighted_power(x, sr=SR):
    """Sum over channels of K-weighted squared signal (per sample)."""
    y = fft_filter(x, lambda f: _k_weight_mag2(f, sr), sr)
    return (y ** 2).sum(axis=1)


def _block_loudness(pw, win, hop):
    cs = np.concatenate([[0.0], np.cumsum(pw)])
    starts = np.arange(0, len(pw) - win + 1, hop)
    ms = (cs[starts + win] - cs[starts]) / win
    return starts, -0.691 + 10.0 * np.log10(np.maximum(ms, 1e-14)), ms


def lufs_integrated(x, sr=SR):
    pw = k_weighted_power(x, sr)
    _, l, ms = _block_loudness(pw, int(0.4 * sr), int(0.1 * sr))
    keep = l > -70.0
    if not keep.any():
        return -120.0
    rel = -0.691 + 10.0 * np.log10(ms[keep].mean()) - 10.0
    keep2 = keep & (l > rel)
    return float(-0.691 + 10.0 * np.log10(ms[keep2].mean()))


def loudness_curve(x, window=3.0, hop=0.1, sr=SR):
    """(times at window end, loudness in LUFS) -- window 3.0 = short-term, 0.4 = momentary."""
    pw = k_weighted_power(x, sr)
    starts, l, _ = _block_loudness(pw, int(window * sr), int(hop * sr))
    return (starts + int(window * sr)) / sr, l


def true_peak_db(x, oversample=4, chunk=1 << 17, guard=2048):
    """Inter-sample (true) peak in dBTP by band-limited 4x oversampling, done in overlapping chunks."""
    pk = float(np.abs(x).max())
    n = len(x)
    step = chunk - 2 * guard
    for c in range(x.shape[1]):
        for a in range(-guard, n, step):
            seg = x[max(a, 0):min(a + chunk, n), c]
            if len(seg) < 16 or np.abs(seg).max() < pk * 0.5:
                continue                                    # cannot hold the peak
            lead = guard if a >= 0 else 0
            buf = np.zeros(chunk)
            buf[:len(seg)] = seg
            sp = np.fft.rfft(buf)
            up = np.fft.irfft(np.concatenate([sp, np.zeros(chunk * oversample // 2 + 1 - len(sp))]), chunk * oversample)
            up = up[lead * oversample:(len(seg) - (guard if a + chunk < n else 0)) * oversample] * oversample
            if len(up):
                pk = max(pk, float(np.abs(up).max()))
    return float(db(pk))


# ----------------------------------------------------------------------------- analysis
def rms_db(x):
    return 10.0 * np.log10(max(float((x ** 2).mean()), 1e-12))


def window_db(x, t0, t1, sr=SR):
    a, b = int(max(0, t0) * sr), int(t1 * sr)
    return rms_db(x[a:b]) if b > a else -120.0


def per_second_rms(x, sr=SR):
    n = len(x) // sr
    return [rms_db(x[i * sr:(i + 1) * sr]) for i in range(n)]
