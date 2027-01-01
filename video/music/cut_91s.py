"""Cut the 200-second underscore to the 91 seconds of cut 4, joining at bar lines.
usage: cut_91s.py underscore_master.wav underscore_91s.wav   (needs numpy and ffmpeg)"""
import sys, subprocess, wave, numpy as np
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 'f32le', '-ac', '2', '-ar', '48000', '-'], capture_output=True).stdout
a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float); sr = 48000
segs = [(0, 17), (106, 138), (76, 92), (174, 200)]; out = np.zeros((92 * sr, 2)); t = 0; pre, tail = int(.02 * sr), int(.9 * sr)
for i, (p, q) in enumerate(segs):
    last = i == len(segs) - 1; s = a[int(p * sr) - (pre if i else 0):int(q * sr) + (0 if last else tail)].copy()
    if i: s[:2 * pre] *= np.sin(np.linspace(0, np.pi / 2, 2 * pre))[:, None]
    if not last: s[-tail:] *= (np.cos(np.linspace(0, np.pi / 2, tail)) ** 1.4)[:, None]
    b = int(t * sr) - (pre if i else 0); out[b:b + len(s)] += s; t += q - p
w = wave.open(sys.argv[2], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((np.clip(out[:91 * sr], -1, 1) * 32767).astype('<i2').tobytes()); w.close()
