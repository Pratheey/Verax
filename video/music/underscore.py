"""EXPLAINER UNDERSCORE -- original music, written as code.

Key    : F major (D minor colour for "who checks?"), 3/4 throughout
Tempo  : 90 BPM (bar = 2.0 s); the night section relaxes to 80 BPM (bar = 2.25 s)
Idea   : one eight-bar tune that keeps coming back, whole or in fragments
             A G A | C . . | A G F | D' . .      (the question: a step down and back, then a lift)
             Bb A Bb | C . A | D' C' A | G . .   (the answer: the same shape one step higher, then home)
         A third lower the same tune gives the D minor version, which also works as a harmony in
         thirds under the major one (used that way at the warmest point).

Running this module writes one MIDI file per stem into work/midi/.
"""
import os

from scorelib import Stem

TOTAL = 200.0
TAIL = 4.0

_PC = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def P(names):
    out = []
    for s in names.split():
        pc = _PC[s[0]]
        rest = s[1:]
        while rest[0] in "#b":
            pc += 1 if rest[0] == "#" else -1
            rest = rest[1:]
        out.append(12 * (int(rest) + 1) + pc)
    return out[0] if len(out) == 1 else out


def L(names):
    v = P(names)
    return v if isinstance(v, list) else [v]


class Sec:
    """A section of the tempo map: beat number -> seconds (3 beats to the bar)."""

    def __init__(self, t0, durs):
        self.times = [t0]
        for d in durs:
            self.times.append(self.times[-1] + d)

    def t(self, b):
        i = int(b)
        if i >= len(self.times) - 1:
            last = self.times[-1] - self.times[-2]
            return self.times[-1] + (b - (len(self.times) - 1)) * last
        return self.times[i] + (b - i) * (self.times[i + 1] - self.times[i])

    def d(self, b, length):
        return self.t(b + length) - self.t(b)

    def bar(self, k, beat=0.0):
        return self.t(3 * k + beat)


Q = 2.0 / 3.0                                             # one beat at 90 BPM
S1 = Sec(1.0, [Q] * 24)                                   #   1 -  17   8 bars (after a 1 s pick-up)
S2 = Sec(17.0, [0.75] * 36)                               #  17 -  44  12 bars at 80 BPM
S3 = Sec(44.0, [Q] * 48)                                  #  44 -  76  16 bars
S4 = Sec(76.0, [Q] * 45)                                  #  76 - 106  15 bars
S5 = Sec(106.0, [Q] * 48)                                 # 106 - 138  16 bars
S6 = Sec(138.0, [Q] * 54)                                 # 138 - 174  18 bars
S7 = Sec(174.0, [0.655] * 24 + [0.70, 0.76, 0.82] + [Q] * 12)   # 174 - 192 (9 bars, easing), then free

for _s, _b, _want in [(S1, 24, 17.0), (S2, 36, 44.0), (S3, 48, 76.0), (S4, 45, 106.0), (S5, 48, 138.0),
                      (S6, 54, 174.0), (S7, 27, 192.0)]:
    assert abs(_s.t(_b) - _want) < 1e-6, (_b, _s.t(_b), _want)

# --------------------------------------------------------------------------- harmony
V = {            # broken-chord voicings, low -> high
    "F9": "F2 C3 F3 A3 C4", "F": "F2 C3 F3 A3 C4", "C/E": "E2 C3 G3 C4 E4", "Dm7": "D2 A2 F3 A3 C4",
    "Bb7M": "Bb1 Bb2 F3 A3 D4", "Bb9M": "Bb1 Bb2 D3 A3 C4", "Gm7": "G2 D3 F3 Bb3 D4", "Gm9": "G2 D3 F3 A3 D4",
    "F/A": "A2 C3 F3 A3 C4", "Csus": "C2 G2 F3 G3 C4", "C": "C2 G2 E3 G3 C4", "C7sus": "C2 G2 Bb2 F3 G3",
    "C9": "C2 G2 D3 E3 G3", "Am7": "A2 E3 G3 C4 E4", "Dm9": "D2 A2 F3 A3 E4", "Dm/C": "C2 A2 D3 F3 A3",
    "Em7b5": "E2 Bb2 D3 G3 Bb3", "Dm/F": "F2 D3 F3 A3 D4", "Asus": "A1 E2 A2 D3 A3", "A": "A1 E2 A2 C#3 E3",
    "A7sus": "A1 E2 G2 D3 A3",
}
PADV = {         # sustained string voicings (kept below the tune)
    "F9": "F3 A3 C4 G4", "F": "F3 A3 C4 F4", "C/E": "E3 G3 C4 G4", "Dm7": "D3 A3 C4 F4", "Bb7M": "Bb2 F3 A3 D4",
    "Bb9M": "Bb2 D3 F3 A3 C4", "Gm7": "D3 F3 Bb3 D4", "Gm9": "Bb2 F3 A3 D4", "F/A": "F3 A3 C4 F4",
    "Csus": "C3 G3 C4 F4", "C": "C3 G3 C4 E4", "C7sus": "C3 G3 Bb3 F4", "C9": "C3 G3 D4 E4", "Am7": "E3 G3 C4 E4",
    "Dm9": "D3 F3 A3 E4", "Dm/C": "C3 F3 A3 D4", "Em7b5": "E3 G3 Bb3 D4", "Dm/F": "F3 A3 D4 F4",
    "Asus": "A2 E3 A3 D4", "A": "A2 E3 A3 C#4", "A7sus": "A2 E3 G3 D4",
}
MV = {           # marimba: three notes in the middle octave
    "F9": "G4 A4 C5", "F": "C4 F4 A4", "C/E": "E4 G4 C5", "Dm7": "F4 A4 C5", "Bb7M": "D4 F4 A4", "Gm7": "D4 F4 Bb4",
    "F/A": "C4 F4 A4", "Csus": "C4 F4 G4", "C": "E4 G4 C5", "C9": "D4 E4 G4", "Am7": "C4 E4 G4", "C7sus": "F4 G4 Bb4",
}

# the tune (beats from the start of the phrase, length in beats, pitch[, velocity offset])
A1 = [(0, 1.5, "A4"), (1.5, .5, "G4", -6), (2, 1, "A4"), (3, 2.7, "C5", 3),
      (6, 1.5, "A4"), (7.5, .5, "G4", -6), (8, 1, "F4", -2), (9, 2.7, "D5", 5)]
A2 = [(0, 1.5, "Bb4"), (1.5, .5, "A4", -6), (2, 1, "Bb4"), (3, 2, "C5", 3), (5, 1, "A4", -3),
      (6, 1.5, "D5", 5), (7.5, .5, "C5", -4), (8, 1, "A4", -2), (9, 2.7, "G4")]
M1 = [(0, 1.5, "F4"), (1.5, .5, "E4", -6), (2, 1, "F4"), (3, 2.7, "A4", 3),
      (6, 1.5, "F4"), (7.5, .5, "E4", -6), (8, 1, "D4", -2), (9, 2.7, "Bb4", 4)]
M2 = [(0, 1.5, "G4"), (1.5, .5, "F4", -6), (2, 1, "G4"), (3, 2, "A4", 3), (5, 1, "F4", -3),
      (6, 1.5, "Bb4", 4), (7.5, .5, "A4", -4), (8, 1, "F4", -2), (9, 2.7, "E4")]


# --------------------------------------------------------------------------- the band
class Band:
    def __init__(self):
        s = self.s_piano = Stem("piano")
        self.pf = s.part("felt piano", 0, 0, pan=62, jitter=0.010, vel_jitter=4)
        self.pf.nrpn(-0.9, 8, -1300)                # soundfont low-pass down ~2600 cents: the felt
        s = self.s_strings = Stem("strings")
        self.pad = s.part("string pad", 0, 49, pan=64, lead=0.22)
        self.hi = s.part("high violins", 1, 49, pan=44, lead=0.22)
        self.vc = s.part("celli", 2, 48, pan=88, lead=0.09)
        self.vn = s.part("violins", 3, 48, pan=40, lead=0.08)
        self.cb = s.part("basses (bowed)", 4, 43, pan=92, lead=0.09)
        for p, cents in ((self.pad, -2100), (self.hi, -2100), (self.vc, -1700), (self.vn, -1700), (self.cb, -1500)):
            p.nrpn(-0.9, 8, cents)
        s = self.s_plucks = Stem("plucks")
        self.hp = s.part("harp", 0, 46, pan=34, jitter=0.011, vel_jitter=5)
        self.mb = s.part("marimba", 1, 12, pan=88, jitter=0.009, vel_jitter=5)
        self.pz = s.part("pizzicato strings", 2, 45, pan=74, lead=0.035, jitter=0.009, vel_jitter=5)
        s = self.s_bass = Stem("bass")
        self.ab = s.part("upright bass", 0, 32, pan=64, jitter=0.008, vel_jitter=4)
        s = self.s_winds = Stem("winds")
        self.cl = s.part("clarinet", 0, 71, pan=54, lead=0.05)
        self.cl.nrpn(-0.9, 8, -1800)                # subtone: no reed edge
        self.hn = s.part("horn", 1, 60, pan=42, lead=0.08)
        self.hn.nrpn(-0.9, 8, -1200)
        self.stems = [self.s_piano, self.s_strings, self.s_plucks, self.s_bass, self.s_winds]


def seq(part, sec, notes, vel, bar=0, octv=0, overlap=0.06):
    for nt in notes:
        b, ln, name = nt[0], nt[1], nt[2]
        dv = nt[3] if len(nt) > 3 else 0
        part.note(sec.t(3 * bar + b), sec.d(3 * bar + b, ln) + overlap, P(name) + 12 * octv, vel + dv)


def pad_chord(o, sec, bar, chord, bars=1, vel=50, part=None, extra=0.12):
    part = part or o.pad
    part.note(sec.bar(bar), sec.d(3 * bar, 3 * bars) + extra, L(PADV[chord]), vel)


def common_tone(v, nxt, default=2):
    """For the last eighth of a bar: prefer a note that also belongs to the next chord,
    so nothing rings on a semitone away from the new harmony."""
    if nxt is None:
        return v[default]
    nxt_notes = L(PADV[nxt]) + L(V[nxt])
    pcs = {p % 12 for p in nxt_notes}
    for idx in (default, 1, 3, 4, 2):
        if v[idx] % 12 in pcs and all(abs(v[idx] - q) != 1 for q in nxt_notes):
            return v[idx]
    return v[default]


def arp(part, sec, bar, chord, pat, vel, ring=1.25, shift=0, nxt=None):
    """Six eighths of broken chord; the first (bass) note is held for the bar."""
    v = L(V[chord])
    for i, idx in enumerate(pat):
        if idx is None:
            continue
        acc = 5 if i == 0 else (1 if i % 2 == 0 else -2)
        dur = sec.d(3 * bar, 3) * 0.97 if i == 0 else (ring if i < 5 else 0.7)
        pitch = common_tone(v, nxt, idx) if (i == 5 and nxt) else v[idx]
        part.note(sec.bar(bar, i * 0.5), dur, pitch + shift, vel + acc)


def bass(o, sec, bar, chord, vel=62, pickup=None, octave=0):
    root = L(V[chord])[0] + octave
    o.ab.note(sec.bar(bar), sec.d(3 * bar, 2.4), root, vel)
    if pickup is not None:
        o.ab.note(sec.bar(bar, 2.5), 0.3, pickup, vel - 10)


def sus_resolve(o, sec, k, vel=48, arpeggio=True, pvel=48):
    """C sus4 -> C inside one bar: the fourth is released before the third sounds."""
    o.pad.note(sec.bar(k), sec.d(3 * k, 3) + 0.12, L("C3 G3 C4"), vel)
    o.pad.note(sec.bar(k), sec.d(3 * k, 2) - 0.08, P("F4"), vel)
    o.pad.note(sec.bar(k, 2), sec.d(3 * k + 2, 1) + 0.12, P("E4"), vel)
    if arpeggio:
        for i, (name, dur) in enumerate([("C2", 1.9), ("G2", 1.2), ("F3", 0.6), ("G3", 1.0), ("E3", 1.0), ("G2", 0.8)]):
            o.pf.note(sec.bar(k, i * 0.5), dur, P(name), pvel + (5 if i == 0 else 0))
    else:
        o.pf.note(sec.bar(k), sec.d(3 * k, 2.8), P("C2"), pvel + 4)
        o.pf.note(sec.bar(k, 1), 0.6, P("F3 G3"), pvel - 4)
        o.pf.note(sec.bar(k, 2), 1.0, P("E3 G3"), pvel - 4)


P1, P2, P3 = [0, 1, 2, 3, 2, 1], [0, 1, 3, 4, 3, 1], [0, 2, 3, 4, 3, 2]
THEME_CHORDS = ["F9", "C/E", "Dm7", "Bb7M", "Gm7", "F/A", "Bb7M", "Csus"]


# =========================================================================== SECTIONS
def s1_opening(o):
    """0 - 17  Where lead comes from.  Light and clear: felt piano states the tune once."""
    S = S1
    # pick-up: do - fa -> la
    o.pad.expr([(0.0, 0), (0.25, 24), (2.5, 72), (9.0, 76), (17.0, 66)])
    o.pad.note(0.22, 0.95, P("F3 C4"), 52)
    o.pf.note(0.34, 1.2, P("C4"), 50)
    o.pf.note(0.67, 1.2, P("F4"), 56)
    for k, ch in enumerate(THEME_CHORDS):
        if k == 7:                                    # Csus -> C: the 4th falls to the 3rd on the last beat
            sus_resolve(o, S, k, vel=52)
        else:
            pad_chord(o, S, k, ch, vel=52)
            arp(o.pf, S, k, ch, [P1, P2][k % 2], 48, nxt=THEME_CHORDS[k + 1])
        if k >= 4:
            bass(o, S, k, ch, 56)
    seq(o.pf, S, A1, 70, bar=0)
    seq(o.pf, S, A2, 70, bar=4)
    # marimba answers in the bars where the tune holds a long note
    for k, names in [(1, "E4 G4 C5"), (3, "D4 F4 A4"), (7, "C4 E4 G4")]:
        for i, p in enumerate(L(names)):
            o.mb.note(S.bar(k, 1.5 + i * 0.5), 0.4, p, 48 + 3 * i)


def s2_night(o):
    """17 - 44  The six-hour rule, a house at night.  80 BPM, slow rocking piano, low clarinet."""
    S = S2
    units = ["Bb9M", "F/A", "Gm9", "Dm7", "Bb9M", "C7sus"]
    o.pad.expr([(16.9, 62), (18.5, 66), (30.0, 70), (41.0, 68), (44.0, 64)])
    o.hi.expr([(17.0, 0), (20.5, 52), (38.0, 52), (43.6, 12)])
    o.hi.note(17.4, 26.2, P("C5"), 40)                        # one held note high up: still night air
    o.cb.expr([(16.9, 50), (30.0, 58), (44.0, 54)])
    for u, ch in enumerate(units):
        k = 2 * u
        v = L(V[ch])
        pad_chord(o, S, k, ch, bars=2, vel=54)
        o.cb.note(S.bar(k), S.d(3 * k, 6) + 0.05, v[0] if v[0] >= 36 else v[0] + 12, 46)
        # piano: quarter notes, rocking up and back
        o.pf.note(S.bar(k), S.d(3 * k, 5.5), v[0], 52)
        o.pf.note(S.bar(k, 1), 2.4, v[2], 50)
        o.pf.note(S.bar(k, 2), 2.4, v[3], 52)
        if u % 2 == 0:
            o.pf.note(S.bar(k + 1), 2.6, v[4], 54)
        o.pf.note(S.bar(k + 1, 1), 2.2, v[3], 48)
        o.pf.note(S.bar(k + 1, 2), 2.0, v[2], 46)
    # clarinet, low register: the tune in three unhurried pieces
    o.cl.expr([(21.0, 70), (22.6, 92), (25.6, 86), (26.2, 50)])
    seq(o.cl, S, [(0, 1.5, "A3"), (1.5, .5, "G3", -4), (2, 1, "A3"), (3, 2.8, "C4", 4)], 56, bar=2)
    o.cl.expr([(30.0, 70), (31.6, 92), (34.6, 86), (35.3, 50)])
    seq(o.cl, S, [(0, 1.5, "A3"), (1.5, .5, "G3", -4), (2, 1, "F3"), (3, 2.8, "D4", 4)], 56, bar=6)
    o.cl.expr([(39.0, 70), (40.6, 92), (43.0, 84), (43.9, 40)])
    seq(o.cl, S, [(0, 1.5, "Bb3"), (1.5, .5, "A3", -4), (2, 1, "Bb3"), (3, 2.7, "C4", 4)], 56, bar=10)
    # harp: a few single notes, far apart
    for k, beat, name, v in [(0, 2, "F5", 46), (1, 1.5, "C5", 40), (4, 2, "D5", 46), (5, 1, "A4", 40),
                             (8, 2, "F5", 46), (9, 1.5, "D5", 40), (11, 2, "G4", 42)]:
        o.hp.note(S.bar(k, beat), 3.0, P(name), v)


def s3_gap(o):
    """44 - 76  Who checks?  D minor colour: pizzicato pulse, the tune a third lower (piano, then celli)."""
    S = S3
    chords = ["Dm7", "Dm/C", "Bb7M", "Gm7", "Em7b5", "Dm/F", "Gm7", "Asus",
              "Dm7", "Dm/C", "Bb7M", "Gm7", "Em7b5", "A7sus", "Dm7", "Dm/C"]
    o.pad.expr([(43.9, 60), (46.0, 64), (60.0, 66), (74.0, 64), (76.0, 62)])
    for k, ch in enumerate(chords):
        v = L(V[ch])
        if k == 7:                                   # Asus -> A: one gentle leading tone
            o.pad.note(S.bar(k), S.d(3 * k, 2) + 0.05, L(PADV["Asus"]), 48)
            o.pad.note(S.bar(k, 2), S.d(3 * k + 2, 1) + 0.1, L(PADV["A"]), 48)
        else:
            pad_chord(o, S, k, ch, vel=48)
        # pizzicato: bass, then two soft answers; an eighth-note pick-up every other bar
        bass(o, S, k, ch, 54)
        o.pz.note(S.bar(k, 1), 0.5, [v[2], v[3]], 46)
        o.pz.note(S.bar(k, 2), 0.5, [v[3], v[4]] if k % 2 == 0 else [v[2], v[4]], 42)
        if k % 2 == 1:
            o.pz.note(S.bar(k, 2.5), 0.4, v[2], 38)
        if k % 4 == 0:
            o.pf.note(S.bar(k), 3.5, [v[0], v[0] + 12], 46)   # piano: low octave, every four bars
    seq(o.pf, S, M1, 66, bar=0)                               # piano: first half of the tune
    o.vc.expr([(51.8, 72), (54.5, 96), (59.4, 90), (60.0, 64)])
    seq(o.vc, S, M2, 64, bar=4, octv=-1)                      # celli answer, an octave down
    o.vc.expr([(59.9, 72), (62.5, 96), (67.4, 92), (68.0, 60)])
    seq(o.vc, S, M1, 64, bar=8, octv=-1)                      # celli take the first half
    seq(o.pf, S, [(0, 1.5, "G4"), (1.5, .5, "F4", -6), (2, 1, "G4"), (3, 2.7, "A4", 3),
                  (6, 1.5, "F4"), (7.5, .5, "E4", -6), (8, 3.6, "D4", -2)], 66, bar=12)   # piano closes on D


def s4_data(o):
    """76 - 106  Real data.  A little more motion: marimba figures, bass, tune fragments."""
    S = S4
    chords = ["Bb7M", "C9", "Dm7", "Am7", "Bb7M", "C9", "Dm7", "F/A", "Gm7", "Am7", "Bb7M", "C9",
              "Dm7", "Bb7M", "C7sus"]
    o.pad.expr([(75.9, 64), (78.0, 70), (90.0, 68), (100.0, 70), (104.5, 76), (106.0, 72)])
    figs = [[None, 0, 1, 2, None, 1], [None, 0, 2, 1, 0, 2], [None, 1, 2, 1, None, 0], [None, 0, 1, 2, 1, 0]]
    for k, ch in enumerate(chords):
        v = L(V[ch])
        pad_chord(o, S, k, ch, vel=52)
        bass(o, S, k, ch, 55, pickup=(v[1] if k % 2 == 1 else None))
        m = L(MV[ch])
        for i, idx in enumerate(figs[k % 4]):
            if idx is not None:
                o.mb.note(S.bar(k, i * 0.5), 0.35, m[idx], 54 + (4 if i == 1 else 0))
        if k % 2 == 0:
            o.pf.note(S.bar(k), 2.8, [v[1], v[2]], 46)
    seq(o.pf, S, A1[:4], 68, bar=2)                           # A G A | C     over Dm7 | Am7
    seq(o.pf, S, A1[4:], 68, bar=4)                           # shifted to start at bar 6
    seq(o.pf, S, A2, 68, bar=8)                               # the whole answer, with clarinet
    o.cl.expr([(91.8, 76), (94.0, 92), (99.0, 88), (99.9, 50)])
    seq(o.cl, S, A2, 56, bar=8, octv=-1)
    # harp joins for the last three bars, leading into the bright section
    for j, k in enumerate((12, 13, 14)):
        v = L(V[chords[k]])
        for i, idx in enumerate([1, 2, 3, 4, 3, 2] if k < 14 else [1, 2, 3, 4, 3, 1]):
            p = common_tone(v, chords[k + 1]) if (i == 5 and k < 14) else v[idx]
            o.hp.note(S.bar(k, i * 0.5), 1.3, p + (12 if (k == 14 and i in (3, 4)) else 0), 46 + 3 * j)


def s5_idea(o):
    """106 - 138  The idea and the model.  Brightest, warmest: full tune twice (piano+horn, then violins)."""
    S = S5
    o.pad.expr([(105.9, 72), (108.0, 74), (122.0, 78), (130.0, 80), (136.0, 74), (138.0, 66)])
    o.cb.expr([(105.9, 60), (122.0, 68), (138.0, 56)])
    o.vc.expr([(105.9, 70), (122.0, 80), (136.0, 72), (138.0, 60)])
    for rep in range(2):
        for j, ch in enumerate(THEME_CHORDS):
            k = 8 * rep + j
            if j == 7 and rep == 1:
                ch = "C"
            v = L(V[ch])
            if j == 7 and rep == 0:
                sus_resolve(o, S, k, vel=52, arpeggio=False, pvel=48)
            else:
                pad_chord(o, S, k, ch, vel=52)
            root = v[0] if v[0] >= 36 else v[0] + 12
            o.cb.note(S.bar(k), S.d(3 * k, 3) + 0.04, root, 48)
            o.vc.note(S.bar(k), S.d(3 * k, 3) + 0.04, v[1] if v[1] >= 43 else v[1] + 12, 50)
            bass(o, S, k, ch, 58, pickup=(v[1] if j in (1, 5) else None))
            # harp: flowing eighths (second time: reaching an octave higher on alternate bars)
            pat = [1, 2, 3, 4, 3, 2]
            for i, idx in enumerate(pat):
                up = 12 if (rep == 1 and j % 2 == 1 and i in (2, 3, 4)) else 0
                hv = L(V["C"]) if (j == 7 and rep == 0 and i >= 4) else v
                nxt = THEME_CHORDS[j + 1] if j < 7 else ("F9" if rep == 0 else "Dm7")
                p = common_tone(hv, nxt) if i == 5 else hv[idx]
                o.hp.note(S.bar(k, i * 0.5), 1.3 if not (j == 7 and rep == 0 and i < 4) else 0.6, p + up,
                          48 + (3 if i == 0 else 0) + 2 * rep)
            # piano left hand: bass, then a soft chord on beat two
            if not (j == 7 and rep == 0):
                o.pf.note(S.bar(k), S.d(3 * k, 2.8), v[0], 52)
                o.pf.note(S.bar(k, 1), 1.6, [v[2], v[3]], 44)
    # first time: piano has the tune, horn shadows it an octave below
    seq(o.pf, S, A1, 72, bar=0)
    seq(o.pf, S, A2, 72, bar=4)
    o.hn.expr([(105.8, 70), (110.0, 88), (120.0, 90), (122.0, 78), (130.0, 90), (137.0, 76), (138.0, 50)])
    seq(o.hn, S, A1, 50, bar=0, octv=-1)
    seq(o.hn, S, A2, 50, bar=4, octv=-1)
    # second time: violins sing it, piano doubles lightly, horn holds an inner line,
    # clarinet adds thirds below for the answer (the minor version of the tune is exactly that)
    o.vn.expr([(121.8, 70), (124.0, 86), (130.0, 96), (135.0, 86), (138.0, 56)])
    seq(o.vn, S, A1, 62, bar=8)
    seq(o.vn, S, A2, 62, bar=12)
    seq(o.pf, S, A1, 60, bar=8)
    seq(o.pf, S, A2, 60, bar=12)
    for j, name in enumerate(["C4", "C4", "A3", "A3", "Bb3", "A3", "D4", "C4"]):
        o.hn.note(S.bar(8 + j), S.d(3 * (8 + j), 3) + 0.03, P(name), 48)
    o.cl.expr([(129.8, 74), (132.0, 92), (136.5, 86), (137.9, 46)])
    seq(o.cl, S, M2, 58, bar=12)
    for k, names in [(1, "E4 G4 C5"), (3, "D4 F4 A4"), (7, "C4 E4 G4"), (9, "G4 C5 E5"), (11, "F4 A4 D5"), (15, "C4 E4 G4")]:
        for i, p in enumerate(L(names)):
            o.mb.note(S.bar(k, 1.5 + i * 0.5), 0.4, p, 46 + 3 * i)


def s6_test(o):
    """138 - 174  Would it work?  Measured: pizzicato in three, piano and clarinet trade fragments."""
    S = S6
    chords = ["Dm7", "Bb7M", "F", "C/E", "Dm7", "Bb7M", "F/A", "Csus", "Dm7", "Bb7M", "F", "C/E",
              "Gm7", "Am7", "Bb7M", "Csus", "Bb7M", "C7sus"]
    o.pad.expr([(137.9, 68), (140.0, 68), (160.0, 68), (169.5, 70), (172.5, 84), (174.0, 76)])
    for k, ch in enumerate(chords):
        v = L(V[ch])
        if k == 15:
            sus_resolve(o, S, k, vel=52, arpeggio=False, pvel=46)
        else:
            pad_chord(o, S, k, ch, vel=52 if k < 16 else 56)
        bass(o, S, k, ch, 54, pickup=(v[1] if k % 4 == 3 else None))
        if k < 15:
            o.pz.note(S.bar(k, 1), 0.5, [v[2], v[3]], 48)
            o.pz.note(S.bar(k, 2), 0.5, [v[3], v[4]] if k % 2 == 0 else [v[2], v[3]], 44)
        if k % 2 == 0:
            o.pf.note(S.bar(k), 3.0, [v[1], v[3]], 44)
    seq(o.pf, S, A1[:4], 66, bar=0)                           # A G A | C       (Dm7 | Bbmaj7)
    seq(o.pf, S, A1[4:], 66, bar=2)                           # A G F | D'      lands in bars 5-6
    o.cl.expr([(153.8, 74), (156.0, 92), (161.0, 88), (161.9, 50)])
    seq(o.cl, S, A1, 56, bar=8, octv=-1)                      # clarinet: first half, low
    seq(o.pf, S, A2, 66, bar=12)                              # piano: the answer
    # two linking bars: harp rises into the close
    for j, k in enumerate((16, 17)):
        v = L(V[chords[k]])
        for i, idx in enumerate([1, 2, 3, 4, 3, 2] if k < 17 else [1, 2, 3, 4, 3, 1]):
            p = common_tone(v, chords[k + 1]) if (i == 5 and k < 17) else v[idx]
            o.hp.note(S.bar(k, i * 0.5), 1.3, p + (12 if (k == 17 and i in (3, 4)) else 0), 54 + 5 * j)
        o.pf.note(S.bar(k, 1), 1.6, [v[2], v[3]], 48 + 4 * j)


def s7_close(o):
    """174 - 200  Limits and next steps.  The tune once more, a slow cadence, last chord at 192."""
    S = S7
    chords = THEME_CHORDS[:7] + ["C7sus", "C7sus"]
    o.pad.expr([(173.9, 74), (176.0, 72), (186.0, 74), (190.0, 78), (192.0, 78), (195.5, 76), (197.5, 50), (199.4, 0)])
    o.cb.expr([(173.9, 58), (186.0, 62), (192.0, 64), (196.0, 58), (199.2, 0)])
    o.vc.expr([(173.9, 66), (186.0, 72), (192.0, 72), (196.0, 66), (199.2, 0)])
    o.hi.expr([(181.5, 0), (184.0, 50), (192.0, 56), (196.0, 40), (199.2, 0)])
    o.hn.expr([(181.6, 60), (184.0, 84), (191.0, 80), (192.0, 84), (196.0, 52), (199.0, 0)])
    for k, ch in enumerate(chords):
        v = L(V[ch])
        pad_chord(o, S, k, ch, vel=50)
        root = v[0] if v[0] >= 36 else v[0] + 12
        o.cb.note(S.bar(k), S.d(3 * k, 3) + 0.04, root, 46)
        bass(o, S, k, ch, 58)
        arp(o.pf, S, k, ch, [P1, P2][k % 2] if k < 8 else [0, 1, 2, 3, None, None], 48,
            nxt=chords[k + 1] if k < 8 else None)
        for i, idx in enumerate([1, 2, 3, 4, 3, 2]):
            p = common_tone(v, chords[k + 1]) if (i == 5 and k < 8) else v[idx]
            o.hp.note(S.bar(k, i * 0.5), 1.4, p, 48)
    seq(o.pf, S, A1, 70, bar=0)
    seq(o.pf, S, A2[:-1], 70, bar=4)
    seq(o.pf, S, [(9, 5.0, "G4"), (14, 1.0, "Bb4", -4)], 68, bar=4)  # G held, the 7th leans on the last beat
    o.hi.note(S.bar(3), S.d(9, 18) + 0.3, P("C5"), 40)
    for j, name in enumerate(["Bb3", "A3", "D4", "C4", "C4"]):
        o.hn.note(S.bar(4 + j), S.d(3 * (4 + j), 3) + 0.03, P(name), 48)

    # ---- 192.0: F add9, soft, everything warm
    T = 192.0
    for i, p in enumerate(L("F2 C3 F3 A3 C4 G4 A4")):
        o.pf.note(T + 0.018 * i, 6.5, p, 46 if i < 6 else 54)
    o.hp.gliss(T + 0.02, T + 0.55, L("F2 C3 F3 A3 C4 F4 A4 C5"), 34, 44, dur=5.0)
    o.pad.note(T, 6.9, P("F3 A3 C4 G4"), 54)
    o.hi.note(T, 6.6, P("C5"), 40)
    o.vc.note(T, 6.8, P("C3"), 50)
    o.cb.note(T, 6.8, P("F2"), 48)
    o.hn.note(T, 5.6, P("A3"), 46)
    o.ab.note(T, 3.0, P("F2"), 46)
    # the first two notes of the tune's lift, as an afterthought
    o.pf.note(S.t(30), 4.5, P("C5"), 50)
    o.pf.note(S.t(32), 4.0, P("F5"), 44)


def build(outdir):
    o = Band()
    for fn in (s1_opening, s2_night, s3_gap, s4_data, s5_idea, s6_test, s7_close):
        fn(o)
    os.makedirs(outdir, exist_ok=True)
    paths = {}
    for st in o.stems:
        path = os.path.join(outdir, st.name + ".mid")
        st.write(path, TOTAL + TAIL)
        paths[st.name] = path
    return paths


if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    for k, v in build(os.path.join(here, "work", "midi")).items():
        print(k, v)
