"""Tiny score-writing toolkit: a Standard MIDI File writer plus helpers for
expressive orchestral programming (expression curves, humanised timing,
attack compensation, rolls, glissandi).  Standard library + nothing else.

Time is always given in seconds from picture start.  The file is written at a
fixed 120 BPM / 960 PPQ, i.e. 1920 ticks per second, so musical tempo lives
entirely in the note positions (see the tempo map in score.py).
"""
import random
import struct
import zlib

TICKS_PER_SEC = 1920
PPQ = 960
LEAD_IN = 1.0          # seconds of silence before picture start (room for early attacks)


def _vlq(n):
    n = int(n)
    out = [n & 0x7F]
    n >>= 7
    while n:
        out.append((n & 0x7F) | 0x80)
        n >>= 7
    return bytes(reversed(out))


class Part:
    """One instrument on one MIDI channel."""

    def __init__(self, stem, name, channel, program, pan=64, bank=0, lead=0.0,
                 jitter=0.008, vel_jitter=5, volume=100, bend_range=2):
        self.stem = stem
        self.name = name
        self.ch = channel
        self.program = program
        self.bank = bank
        self.pan = pan
        self.lead = lead            # seconds the patch needs to "speak": notes start this early
        self.jitter = jitter        # +- random timing in seconds
        self.vel_jitter = vel_jitter
        self.volume = volume
        self.bend_range = bend_range
        self.events = []            # (time_sec, order, bytes)
        self.rng = random.Random(zlib.crc32(name.encode()))     # deterministic humanisation

    # -- raw events ---------------------------------------------------------
    def _ev(self, t, order, data):
        self.events.append((max(0.0, t + LEAD_IN), order, bytes(data)))

    def cc(self, t, num, val):
        self._ev(t, 1, [0xB0 | self.ch, num, max(0, min(127, int(round(val))))])

    def bend(self, t, semis):
        v = int(round(8192 + 8191 * max(-1.0, min(1.0, semis / self.bend_range))))
        v = max(0, min(16383, v))
        self._ev(t, 1, [0xE0 | self.ch, v & 0x7F, v >> 7])

    # -- notes ----------------------------------------------------------------
    def note(self, t, dur, pitch, vel, exact=False, lead=None):
        """Play `pitch` (MIDI number or list for a chord) at time t for dur seconds."""
        if isinstance(pitch, (list, tuple)):
            for p in pitch:
                self.note(t, dur, p, vel, exact=exact, lead=lead)
            return
        ld = self.lead if lead is None else lead
        j = 0.0 if exact else self.rng.uniform(-self.jitter, self.jitter)
        v = vel if exact else vel + self.rng.randint(-self.vel_jitter, self.vel_jitter)
        v = max(1, min(127, int(round(v))))
        t0 = t - ld + j
        t1 = max(t0 + 0.03, t + dur + (0.0 if exact else self.rng.uniform(-0.01, 0.01)))
        self._ev(t0, 2, [0x90 | self.ch, int(pitch), v])
        self._ev(t1, 0, [0x80 | self.ch, int(pitch), 0])

    # -- continuous controllers ---------------------------------------------------
    def curve(self, num, points, step=0.03, shape=1.0):
        """Piecewise curve of a controller through (time, value) points."""
        for (ta, va), (tb, vb) in zip(points, points[1:]):
            n = max(1, int((tb - ta) / step))
            for i in range(n):
                x = i / n
                x = x ** shape if shape != 1.0 else x
                self.cc(ta + (tb - ta) * i / n - self.lead, num, va + (vb - va) * x)
        self.cc(points[-1][0] - self.lead, num, points[-1][1])

    def expr(self, points, **kw):
        self.curve(11, points, **kw)

    def vib(self, points, **kw):
        self.curve(1, points, **kw)

    def slide(self, t, dur, from_semis, to_semis=0.0, step=0.012):
        """Pitch-bend portamento (scoops and falls on the solo lines)."""
        n = max(2, int(dur / step))
        for i in range(n + 1):
            x = i / n
            s = x * x * (3 - 2 * x)
            self.bend(t - self.lead + dur * x, from_semis + (to_semis - from_semis) * s)

    def nrpn(self, t, generator, value):
        """SoundFont 2.01 NRPN: offset a generator on this channel (fluidsynth honours these)."""
        v = max(0, min(16383, 8192 + int(value)))
        self.cc(t, 99, 120)
        self.cc(t, 98, generator)
        self.cc(t, 38, v & 0x7F)
        self.cc(t, 6, v >> 7)

    def roll(self, t0, t1, pitch, v0, v1, rate=13.0, accel=0.0, shape=1.5):
        """Timpani / taiko roll with a velocity ramp (optional accelerando)."""
        t = t0
        while t < t1 - 1e-6:
            x = (t - t0) / (t1 - t0)
            self.note(t, 0.12, pitch, v0 + (v1 - v0) * x ** shape, lead=0.0)
            t += (1.0 / (rate * (1.0 + accel * x))) * self.rng.uniform(0.93, 1.07)

    def gliss(self, t0, t1, pitches, v0, v1, dur=1.6):
        """Harp / koto glissando through a list of pitches, landing on t1."""
        n = len(pitches)
        for i, p in enumerate(pitches):
            x = i / max(1, n - 1)
            self.note(t0 + (t1 - t0) * x ** 0.9, dur, p, v0 + (v1 - v0) * x, lead=0.0)


class Stem:
    """A group of parts rendered to one audio stem (one MIDI file)."""

    def __init__(self, name):
        self.name = name
        self.parts = []

    def part(self, name, channel, program, **kw):
        p = Part(self, name, channel, program, **kw)
        self.parts.append(p)
        return p

    def write(self, path, total_seconds):
        tracks = []
        # conductor track
        t0 = b"\x00\xff\x51\x03" + struct.pack(">I", 500000)[1:]
        t0 += b"\x00\xff\x58\x04\x04\x02\x18\x08"
        end_tick = int((total_seconds + LEAD_IN) * TICKS_PER_SEC)
        t0 += _vlq(end_tick) + b"\xff\x2f\x00"
        tracks.append(t0)
        for p in self.parts:
            data = bytearray()
            head = [
                [0xB0 | p.ch, 0, p.bank], [0xB0 | p.ch, 32, 0], [0xC0 | p.ch, p.program],
                [0xB0 | p.ch, 7, p.volume], [0xB0 | p.ch, 10, p.pan], [0xB0 | p.ch, 11, 100],
                [0xB0 | p.ch, 91, 0], [0xB0 | p.ch, 93, 0], [0xB0 | p.ch, 1, 0],
                [0xB0 | p.ch, 101, 0], [0xB0 | p.ch, 100, 0], [0xB0 | p.ch, 6, p.bend_range],
                [0xB0 | p.ch, 38, 0],
            ]
            name = p.name.encode("ascii", "replace")
            data += b"\x00\xff\x03" + _vlq(len(name)) + name
            for h in head:
                data += b"\x00" + bytes(h)
            last = 0
            for t, order, ev in sorted(p.events, key=lambda e: (int(round(e[0] * TICKS_PER_SEC)), e[1])):
                tick = int(round(t * TICKS_PER_SEC))
                data += _vlq(tick - last) + ev
                last = tick
            # keep the renderer running to the very end so release tails are captured
            data += _vlq(max(0, end_tick - last)) + bytes([0xB0 | p.ch, 123, 0])
            data += b"\x00\xff\x2f\x00"
            tracks.append(bytes(data))
        with open(path, "wb") as f:
            f.write(b"MThd" + struct.pack(">IHHH", 6, 1, len(tracks), PPQ))
            for tr in tracks:
                f.write(b"MTrk" + struct.pack(">I", len(tr)) + tr)
