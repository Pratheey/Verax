"""A tabletop cutaway model of a house and its plumbing, rendered in the same studio as the team's CAD stills.
usage: house.py <width> <height> <spp> <variant> [variant...]   variants: day night flush
World: X right, Y away from the camera, Z up, millimetres at model scale (about 1:15).
"""
import sys
from props import *

PY = 45.          # the plane the visible plumbing runs in, just behind the cut face
PIPES = {         # centre-lines, also exported so the video can draw moving water on them
    "service": [(-430, PY, -55), (-150, PY, -55)],
    "riser": [(-150, PY, -55), (-150, PY, 142)],
    "spigot": [(-150, PY, 62), (-236, PY, 62)],
    "kitchen": [(-150, PY, -28), (262, PY, -28), (262, PY, 66)],
    "bath": [(-150, PY, 142), (96, PY, 142), (96, PY, 188)],
    "shower": [(96, PY, 142), (284, PY, 142), (284, PY, 276)],
}
ROUTES = {
    "kitchen": [(-430, PY, -55), (-150, PY, -55), (-150, PY, -28), (262, PY, -28), (262, PY, 66)],
    "toilet": [(-430, PY, -55), (-150, PY, -55), (-150, PY, 142), (96, PY, 142), (96, PY, 188)],
    "shower": [(-430, PY, -55), (-150, PY, -55), (-150, PY, 142), (284, PY, 142), (284, PY, 276)],
    "shared": [(-430, PY, -55), (-150, PY, -55), (-150, PY, 62)],
}
ANCHORS = {"main": (-430, -30, -55), "meter": (-300, PY - 14, -55), "service": (-240, PY, -55), "joint": (-150, PY, 142), "spigot": (-246, PY, 62), "logger": (-246, PY, 34),
           "faucet": (262, PY, 92), "toilet": (104, 50, 196), "shower": (284, PY, 276), "bed": (-110, 120, 196), "kitchen": (262, 60, 70), "roof": (40, 0, 420)}


def build():
    S = {}
    def add(name, w, mat, **kw): S[name] = obj(w, mat, **kw)
    # ground: a block of soil cut back so the buried pipes show, with a road and grass on top
    add("soil", box(-560, 360, 60, 270, -92, -4), "soil")
    add("road", box(-560, -330, 60, 270, -4, 1), "road"); add("walk", box(-330, -292, 60, 270, -4, 3), "trim"); add("grass", box(-292, 360, 60, 270, -4, 2), "grass")
    # house shell, front wall removed
    add("slab", box(-220, 300, 0, 240, -4, 2), "wood"); add("mid", box(-220, 300, 0, 240, 150, 158), "trim")
    add("back", box(-220, 300, 232, 240, 2, 300), "trim"); add("left", box(-220, -212, 0, 240, 2, 300), "trim"); add("right", box(292, 300, 0, 240, 2, 300), "trim")
    add("skinL", box(-223, -220, -3, 243, -4, 300), "siding"); add("skinR", box(300, 303, -3, 243, -4, 300), "siding"); add("part", box(36, 44, 70, 232, 158, 300), "trim")
    gable = WP("XZ", origin=(0, 240, 0)).polyline([(-223, 300), (40, 424), (303, 300)]).close().extrude(8)
    add("gable", gable, "trim")
    roofL = WP("XZ", origin=(0, 246, 0)).polyline([(-250, 288), (40, 426), (40, 438), (-250, 300)]).close().extrude(252)
    roofR = WP("XZ", origin=(0, 246, 0)).polyline([(330, 288), (40, 426), (40, 438), (330, 300)]).close().extrude(252)
    add("roof", [roofL, roofR], "slate2")
    add("ceil", box(-220, 300, 0, 240, 300, 306), "trim")
    # ground floor: door, sofa, kitchen counter with tap
    add("door", box(70, 130, 228, 232, 2, 118), "slate2"); add("knob", ball((120, 226, 60), 3), "steel")
    add("sofa", [box(-100, 20, 140, 214, 2, 30), box(-100, 20, 204, 226, 2, 62), box(-108, -98, 140, 226, 2, 46), box(18, 28, 140, 226, 2, 46)], "siding")
    add("rug", box(-110, 60, 60, 124, 2, 3.2), "slate2")
    add("counter", box(214, 292, 14, 200, 2, 62), "white"); add("top", box(210, 292, 10, 204, 62, 67), "slate")
    add("sink", box(236, 286, 60, 120, 66, 68.2), "steel")
    f = tube((262, PY, 67), (262, PY, 100), 3.2).union(tube((262, PY, 100), (262, 70, 100), 3.2)).union(tube((262, 70, 100), (262, 70, 90), 3.2)).union(ball((262, PY, 100), 3.2)).union(ball((262, 70, 100), 3.2))
    add("tap", f, "steel"); add("fridge", box(214, 292, 204, 232, 2, 132), "trim")
    # upper floor: bed, toilet, bath with shower
    add("bed", box(-196, -60, 96, 226, 158, 180), "slate2"); add("matt", box(-194, -62, 98, 224, 180, 192), "white")
    add("blanket", box(-196, -60, 96, 180, 190, 196), "siding"); add("pillow", box(-180, -76, 188, 220, 192, 202).edges().fillet(3), "white")
    add("lamp", [cyl(7, 158, 196, -30, 212), cyl(11, 196, 212, -30, 212)], "trim")
    add("wc", [box(74, 90, 28, 72, 172, 216), cyl(17, 158, 178, 112, 50), box(92, 112, 33, 67, 172, 180)], "white"); add("wcseat", cyl(18.5, 178, 181, 112, 50), "trim")
    tub = box(170, 290, 16, 120, 158, 196).cut(box(178, 282, 24, 112, 166, 200)); add("tub", tub, "white")
    add("showerhead", [cyl(9, 272, 276, 268, PY), tube((284, PY, 276), (268, PY, 276), 2.6)], "steel")
    # plumbing
    add("mainpipe", [tube((-430, -32, -55), (-430, 268, -55), 17), tube((-430, -36, -55), (-430, -30, -55), 20)], "iron")
    add("mainwater", tube((-430, -36.5, -55), (-430, -36, -55), 14), "water")
    add("p_service", tube(*PIPES["service"], 6.2), "lead")
    cu = None
    for k in ("riser", "spigot", "kitchen", "bath", "shower"):
        pts = PIPES[k]
        for a, b in zip(pts, pts[1:]):
            t = tube(a, b, 4.6); cu = t if cu is None else cu.union(t)
    for p in [(-150, PY, -55), (-150, PY, -28), (-150, PY, 62), (-150, PY, 142), (96, PY, 142), (262, PY, -28), (284, PY, 142)]: cu = cu.union(ball(p, 6.2))
    add("p_copper", cu, "copper")
    add("meter", [WP("XZ", origin=(-300, PY - 12, -55)).circle(15).extrude(-24), box(-312, -288, PY - 6, PY + 6, -55, -34)], "steel")
    add("meterface", WP("XZ", origin=(-300, PY - 12.2, -55)).circle(11.5).extrude(.6), "label")
    # outdoor spigot on the left wall, with the logger hanging from it (not to scale: enlarged so it can be seen)
    add("sp_body", [tube((-223, PY, 62), (-246, PY, 62), 5), tube((-246, PY, 66), (-246, PY, 50), 5.2), ball((-246, PY, 62), 6)], "brass")
    add("sp_wheel", [WP("XY", origin=(-246, PY, 72)).circle(9).extrude(2.6), tube((-246, PY, 66), (-246, PY, 72), 1.8)], "red")
    return S


def logger():
    """the logger as a small drop with a blue ring; the real model is shown in the team's own renders"""
    d = {}
    ring = cyl(7.4, 40, 50, -246, PY)
    body = WP("XZ", origin=(-246, PY + 6, 0)).polyline([(-5.5, 40), (5.5, 40), (13, 24), (13, 18), (-13, 18), (-13, 24)]).close().extrude(12).union(WP("XZ", origin=(-246, PY + 6, 18)).circle(13).extrude(12))
    face = WP("XZ", origin=(-246, PY - 6.1, 18)).circle(8.6).extrude(.5)
    d["lg_ring"] = obj(ring, "blue"); d["lg_body"] = obj(body.edges("|Y").fillet(1.2), "white"); d["lg_face"] = obj(face, "slate")
    chk = WP("XZ", origin=(-246, PY - 6.5, 18)).polyline([(-4.6, .2), (-1.6, -3.2), (4.8, 4.2), (3.4, 5.4), (-1.6, -.4), (-3.4, 1.6)]).close().extrude(.5)
    d["lg_check"] = obj(chk, plastic("30ff90", .2), emit=[.05, 2.6, .42])
    return d


def scene(variant, with_logger=True):
    S = build()
    if with_logger: S.update(logger())
    c = (-90, 110, 120)
    if variant == "day":
        S.update(studio(c, k=6.0, floor=-92, bg="c2c9cf"))
        S["front"] = light([-300, -3200, 500], c, 2600, 1500, 2.4)
    else:
        S.update(studio(c, k=6.0, floor=-92, bg="cfd4d8", env=[.030, .044, .082], gain=0.))
        S["moon"] = light([-2400, -2600, 3400], c, 1700, 1700, 3.6, (.55, .7, 1.))
        S["fill"] = light([200, -3200, 700], c, 2800, 1800, .42, (.6, .75, 1.))
        S["nightlamp"] = obj(cyl(9, 212.2, 213, -30, 212), "label", emit=[5., 3.3, 1.6])
        if variant == "flush":
            S["bathlight"] = dict(type="rectangle", to_world=T(tr(168, 120, 299) @ rot('x', 180) @ np.diag([60, 70, 1, 1])), emitter=dict(type="area", radiance=dict(type="rgb", value=[3.4, 2.7, 1.9])))
    return S


CAM = dict(o=(-540, -2200, 760), t=(-100, 70, 74), fov=30.5)
if __name__ == "__main__":
    w, h, spp = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
    for v in sys.argv[4:]:
        C = cam(CAM["o"], CAM["t"], CAM["fov"], w, h)
        shoot(scene(v), C, f"../assets/plates/house_{v}.png", spp, ev=.80 if v == "day" else 1.3, anchors=ANCHORS)
        meta = json.load(open(f"../assets/plates/house_{v}.json")); meta["routes"] = {k: [list(p) for p in project(C, pts)] for k, pts in ROUTES.items()}
        meta["pipes"] = {k: [list(p) for p in project(C, pts)] for k, pts in PIPES.items()}; json.dump(meta, open(f"../assets/plates/house_{v}.json", "w"))
