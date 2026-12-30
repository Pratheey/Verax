"""Props rebuilt from the dimensions in the team's spigot.py (their 1 L sample bottle), plus simple new ones."""
import math, numpy as np, cadquery as cq
from v3d import *
FONT = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"

def bottle(label=True, lines=("TAP SAMPLE", "1 litre")):
    """1 L wide-mouth HDPE sample bottle, about 91 mm dia x 200 mm, blue ribbed cap, white label band"""
    b = rev([(0, 0), (45.5, 0), (45.5, 158), (31, 176), (28, 177), (28, 186), (0, 186)])
    b = b.edges(cq.selectors.BoxSelector((-60, -60, -1), (60, 60, 170))).fillet(7)
    cap = cyl(33, 178, 201)
    for i in range(60):
        a = math.radians(i * 6); cap = cap.cut(cyl(.8, 170, 199, 33.3 * math.cos(a), 33.3 * math.sin(a)))
    band = cyl(45.75, 40, 135).cut(cyl(45.5, 0, 200))
    d = dict(body=(b, "hdpe"), cap=(cap, "capblue"))
    if label:
        d["band"] = (band, "label"); shell = cyl(45.95, 40, 135).cut(cyl(45.75, 0, 200)); ink = None
        for s, size, z in ((lines[0], 9.5, 104), (lines[1], 6.4, 86)):
            t = WP("XZ", origin=(0, 0, z)).text(s, size, 60, fontPath=FONT, halign="center", valign="center").intersect(shell)
            ink = t if ink is None else ink.union(t)
        d["ink"] = (ink, "inkd")
    return d

def place(parts, prefix, tf):
    return {prefix + k: obj(w, m, tf) for k, (w, m) in parts.items()}
