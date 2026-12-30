# Explainer underscore: notes

Calm, warm underscore for the 200-second explainer cut. Music only: no sound effects, no percussion,
no brass hits, no choir, no risers. Original composition, written as code; the instruments are the
General MIDI soundfont FluidR3_GM played by fluidsynth. Nothing was downloaded.

## Files

| File | What it is |
|---|---|
| `underscore_master.wav` | The music. 48 kHz, 24-bit stereo, exactly 200.000 s (9,600,000 samples) |
| `make_underscore.py` | Run this to regenerate everything (about 55 s) |
| `underscore.py` | The composition: tempo map, chords, the tune, every note, section by section |
| `scorelib.py`, `audiolib.py` | Helpers copied from the first score (MIDI writer; WAV I/O, reverb, EQ, limiter, loudness meters) |
| `work/` | MIDI (`work/midi`), dry stems from fluidsynth (`work/raw`, 1 s lead-in), `report.txt`, `spectrogram.png` |

Regenerate: `python3 make_underscore.py` (python3 with numpy, fluidsynth, `/usr/share/sounds/sf2/FluidR3_GM.sf2`).
The build is deterministic: two runs give a byte-identical file.

## Key, tempo, the tune

- **Key:** F major. The "who checks?" section leans to D minor (the relative minor), using the same tune a third lower.
- **Metre and tempo:** 3/4 throughout. 90 BPM (one bar = 2.0 s), relaxing to 80 BPM (one bar = 2.25 s) for the night section.
  Every section change is a bar line.
- **The tune** (eight bars, comes back whole or in pieces in every section):
  - question: `A G A | C | A G F | D'` (a step down and back, then a lift of a sixth)
  - answer: `Bb A Bb | C . A | D' C' A | G` (the same shape one step higher, then home)
- It is stated whole at the opening (piano), at the brightest point (piano with horn, then violins) and at the close.
  Everywhere else only two- or four-bar pieces appear, with gaps between them, so that a voice has room.

## Instruments (General MIDI programs)

- **Felt piano:** grand piano (0) with the soundfont's low-pass filter pulled down so the hammers are soft
- **Strings:** slow strings (49) as a sustained bed, string ensemble (48) for celli and violins, contrabass (43) bowed; all filtered dark
- **Harp** (46), **marimba** (12), **pizzicato strings** (45), **upright bass** (32) for gentle motion
- **Clarinet** (71), filtered to a soft low-register tone, and **horn** (60), both quiet colours

## Section map

| Time (s) | Picture | Bars | Harmony | What plays |
|---|---|---|---|---|
| 0 to 1 | | pick-up | | String bed fades in; piano pick-up C, F |
| 1 to 17 | Where lead comes from | 8 | F, C/E, Dm7, Bbmaj7, Gm7, F/A, Bbmaj7, Csus to C | Whole tune on felt piano over broken chords; marimba answers the long notes; bass joins halfway |
| 17 to 44 | Six-hour rule, house at night | 12 at 80 BPM | Bbmaj9, F/A, Gm9, Dm7, Bbmaj9, C7sus (two bars each) | Slow rocking piano in quarter notes, one high held violin note, low clarinet with three pieces of the tune (21.5, 30.5, 39.5), a few single harp notes |
| 44 to 76 | Who checks? The gap | 16 | Dm7, Dm/C, Bbmaj7, Gm7, Em7b5, Dm/F, Gm7, Asus to A; second time ending A7sus, Dm, Dm/C | Minor colour. Soft pizzicato in three; the tune a third lower on piano (44), celli answer (52), celli lead (60), piano closes on D (68) |
| 76 to 106 | Real data | 15 | Bbmaj7, C, Dm7, Am7 (twice, second time ending F/A); Gm7, Am7, Bbmaj7, C; Dm7, Bbmaj7, C7sus | A little more motion: marimba figures and bass. Tune fragments on piano (80, 88), then the whole answer on piano with clarinet (92). Harp enters at 100 and leads on |
| 106 to 138 | The idea, the 3D model | 16 | The tune's own chords, twice | Brightest and warmest. Flowing harp, full string bed. First time: tune on piano with horn an octave below. Second time (122): violins sing it, piano doubles, horn holds an inner line, clarinet adds thirds below the answer (130) |
| 138 to 174 | Would it work? | 18 | Dm7, Bbmaj7, F, C/E (three times, varied); Gm7, Am7, Bbmaj7, Csus to C; Bbmaj7, C7sus | Measured. Pizzicato in three. Piano fragments (138, 146), low clarinet has the question (154), piano the answer (162). Two linking bars with harp (170) |
| 174 to 192 | Limits and next steps | 9, easing in the last bar | The tune's chords, ending on C7sus | Whole tune once more on piano with harp and strings; horn inner line from 182 |
| 192 to 200 | End card | | F add9 | Last chord at 192.0 (piano, harp, strings, horn, all soft); two piano notes at 194.0 and 195.3; strings fade to silence by 200 |

Section changes are a new chord colour and an instrument entering or leaving, not hits: the level step at each
boundary (0.5 s after against 0.5 s before) is between -2 and +6 dB, the same size as an ordinary bar line in
this piece. The last chord at 192 is +7 dB on that measure, after a bar that slows down.

## Mix

- Five stems (piano, strings, plucked, bass, winds), one small hall (about 1.9 s decay), instruments placed left to right.
- Voice room: every sustaining instrument is filtered dark at the source, and the master has a shallow, wide 2 dB dip
  centred on 2.3 kHz. Energy in 1 to 4 kHz is 14 to 17 dB below the total in every section; 2 to 4 kHz is 26 dB below.
- Gentle bus compression (ratio 1.5, at most 2.9 dB). The limiter never acts.

## Measured result (from `work/report.txt`)

- Integrated loudness -19.00 LUFS (ffmpeg ebur128 reads -19.0).
- Loudness range 4.4 LU (ffmpeg: 4.4), target was under 8.
- True peak -4.14 dBTP (limit -1.5). No clipped samples.
- Length 200.0000 s. Starts from silence with a 40 ms ramp and the bed fading in (no click); ends in silence.
- Short-term loudness by section (mean, LUFS): opening -18.3, night -20.8, who checks -20.3, data -19.0,
  the idea -17.2, would it work -20.1, close -17.7.
- RMS per 10 seconds (dBFS):

```
  0-100 s | -20.9 -21.2 -23.5 -22.8 -22.5 -22.6 -22.0 -23.1 -21.3 -20.8
100-200 s | -20.5 -19.5 -19.3 -19.6 -22.8 -22.9 -21.6 -19.7 -19.8 -24.1
```

- No empty stretches: the quietest 2-second block before the final fade is -24.7 dBFS (at 74 s).
- Largest change between neighbouring 2-second blocks from 0 to 196 s: 3.1 dB (at 80 s). None above 4 dB.
  The only larger steps are the final fade to silence (196 to 200 s), which is intended.

## Known limits

- Nobody has listened to this: it was checked by measurement only (loudness, peaks, block levels, spectrogram,
  a chroma analysis of the rendered harmony, and a scan of the written notes for clashes).
- FluidR3_GM piano has one velocity layer; the "felt" tone is a low-pass filter, not a real felt piano.
- The top end is deliberately dark (little above 4 kHz) to stay out of the way of a voice. If it reads as dull
  with no voice-over, raise the shelf in `master()` in `make_underscore.py`.
- Balance against the voice-over is untested because there is no voice-over yet. Start with the music 12 to 15 dB
  under the voice and adjust by ear.
