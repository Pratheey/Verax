"""Still-life scenes for the explainer, in the team's studio look.
usage: scenes.py <width> <height> <spp> name [name...]   names: kitchen kitchen_run form bottles5 twoforms sheets
"""
import sys, json
from props import *
from PIL import Image, ImageDraw, ImageFont
DOCS = "../assets/docs"
OUT = "../assets/plates"
LS = "/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf"


def homography(src, dst):
    """3x3 matrix taking page pixels to picture pixels (4 point pairs)"""
    A = []
    for (x, y), (u, v) in zip(src, dst):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y, -u]); A.append([0, 0, 0, x, y, 1, -v * x, -v * y, -v])
    _, _, Vt = np.linalg.svd(np.array(A, float)); H = Vt[-1].reshape(3, 3); return (H / H[2, 2]).tolist()


def page_world(pw, ph, cx, cy, wmm, rotz, z=.5):
    """corner positions of a page lying flat: pixel (u, v) -> world"""
    hmm = wmm * ph / pw; c, s = math.cos(math.radians(rotz)), math.sin(math.radians(rotz))
    def at(u, v):
        x, y = (u / pw - .5) * wmm, (.5 - v / ph) * hmm; return (cx + c * x - s * y, cy + s * x + c * y, z)
    return at, hmm


def lay(S, name, png, cx, cy, wmm, rotz=0., z=.5):
    pw, ph = Image.open(png).size; at, hmm = page_world(pw, ph, cx, cy, wmm, rotz, z)
    S[name] = sheet(png, cx, cy, z, wmm, hmm, rotz)
    S[name + "_t"] = obj(box(-wmm / 2, wmm / 2, -hmm / 2, hmm / 2, -.3, 0), "paper", tr(cx, cy, z - .02) @ rot('z', rotz))   # paper thickness, for the contact shadow
    return dict(pw=pw, ph=ph, at=at)


def kitchen(run=False):
    S = {}
    ctr = box(-700, 700, -260, 330, -200, 0).cut(box(-350, -70, 30, 262, -62, 5))
    S["counter"] = obj(ctr, "white"); S["splash"] = obj(box(-700, 700, 330, 346, 0, 620), "trim")
    basin = box(-354, -66, 26, 266, -64, 1.6).cut(box(-348, -72, 32, 260, -60, 6)); S["basin"] = obj(basin, "steel")
    S["drain"] = obj(cyl(14, -60, -59, -210, 196), "slate")
    x, y = -210, 296
    tap = cyl(24, 0, 12, x, y).union(tube((x, y, 12), (x, y, 196), 12)).union(ball((x, y, 196), 12)).union(tube((x, y, 196), (x, 150, 196), 12)).union(ball((x, 150, 196), 12)).union(tube((x, 150, 196), (x, 150, 158), 12))
    S["tap"] = obj(tap, "steel"); S["lever"] = obj(tube((x + 12, y, 60), (x + 62, y - 8, 78), 6).union(ball((x + 62, y - 8, 78), 6)), "steel")
    S.update(place(bottle(), "b_", tr(x, 150, -60)))
    del S["b_cap"]
    cap = cyl(33, 0, 23)
    for i in range(60):
        a = math.radians(i * 6); cap = cap.cut(cyl(.8, -1, 21, 33.3 * math.cos(a), 33.3 * math.sin(a)))
    S["cap"] = obj(cap, "capblue", tr(-10, 110, 0))
    if run: S["stream"] = obj(tube((x, 150, 157), (x, 150, 60), 5.5), "water")
    c = (-190, 140, 60); S.update(studio(c, k=3.4, env=.62)); S["front"] = light([200, -2200, 700], c, 1800, 1100, 1.2)
    C = cam((380, -1330, 620), (-150, 140, 98), 25.5, W, H)
    return S, C, dict(bottle=(x, 104, 60), tap=(x, 150, 196), cap=(-10, 110, 20), mouth=(x, 150, 128)), {}


def form():
    """the real EPA instruction sheet on a table, close on the part the resident fills in"""
    S = {}; P = lay(S, "page", f"{DOCS}/page_16_p1.png", 0, 0, 215.9, -4.)
    pen = tube((0, 0, 0), (132, 0, 0), 4.6).union(WP("YZ", origin=(132, 0, 0)).circle(4.6).workplane(offset=14).circle(.9).loft()).union(tube((-8, 0, 0), (0, 0, 0), 4.9))
    S["pen"] = obj(pen, "slate", tr(96, -112, 5.2) @ rot('z', 196)); S["penclip"] = obj(box(8, 46, -1.2, 1.2, 4.6, 6.2), "steel", tr(96, -112, 5.2) @ rot('z', 196))
    c = (0, -60, 0); S.update(studio(c, k=1.5, floor=0, bg="c2c9cf"))
    C = cam((16, -300, 520), (-4, -66, 0), 26, W, H)
    corners = [(0, 0), (P["pw"], 0), (P["pw"], P["ph"]), (0, P["ph"])]
    return S, C, {}, dict(H=("page", corners, P))


def bottles5():
    S = {}
    for i in range(5): S.update(place(bottle(lines=("TAP SAMPLE", f"Bottle {i + 1} of 5")), f"b{i}_", tr(-260 + i * 130, 0, 0)))
    c = (0, 0, 100); S.update(studio(c, k=2.4, floor=0, bg="c2c9cf"))
    C = cam((-200, -1760, 500), (0, 0, 100), 23, W, H)
    A = {}
    for i in range(5):
        x0 = -260 + i * 130; A.update({f"b{i + 1}": (x0, 0, 214), f"f{i + 1}": (x0, -46, 100), f"c{i + 1}": (x0, 0, 100), f"t{i + 1}": (x0, 0, 205), f"g{i + 1}": (x0, 0, 0)})
    return S, C, A, {}


def record_png(path):
    """an example of a filled-in resident record, used twice, identically"""
    W0, H0 = 1480, 1040; im = Image.new("RGB", (W0, H0), (252, 252, 250)); d = ImageDraw.Draw(im)
    F = lambda k, s: ImageFont.truetype(LS % k, s)
    d.text((W0 / 2, 96), "TO BE COMPLETED BY RESIDENT", font=F("Bold", 50), fill=(28, 38, 48), anchor="mm"); d.line((90, 150, W0 - 90, 150), fill=(120, 130, 140), width=3)
    for i, (a, b) in enumerate((("Water was last used:", "10:00 PM"), ("Sample was collected:", "6:00 AM"))):
        y = 270 + i * 150; d.text((110, y), a, font=F("Regular", 50), fill=(28, 38, 48), anchor="lm"); d.text((640, y), "Time", font=F("Regular", 44), fill=(90, 100, 110), anchor="lm")
        d.line((760, y + 28, 1240, y + 28), fill=(120, 130, 140), width=3); d.text((800, y - 6), b, font=F("Italic", 66), fill=(22, 70, 170), anchor="lm")
    d.text((110, 610), "I have read the above directions and have taken a tap", font=F("Regular", 42), fill=(28, 38, 48), anchor="lm")
    d.text((110, 668), "sample in accordance with these directions.", font=F("Regular", 42), fill=(28, 38, 48), anchor="lm")
    d.text((110, 850), "Signature", font=F("Regular", 46), fill=(28, 38, 48), anchor="lm"); d.line((340, 880, 1180, 880), fill=(120, 130, 140), width=3)
    pts = []
    for i in range(240):
        u = i / 239; pts.append((390 + u * 620 + 20 * math.sin(u * 23 + .4), 852 - 44 * (.55 + .45 * math.sin(u * math.pi)) * math.sin(u * 15.5 + .7) - 12 * math.sin(u * 33 + 1.4)))
    d.line(pts, fill=(22, 70, 170), width=7, joint="curve"); im.save(path)


def twoforms():
    S = {}; B = bottle(); png = f"{OUT}/record_example.png"; record_png(png); anchors = {}
    for j, x0 in enumerate((-290, 290)):
        S.update(place(B, f"b{j}_", tr(x0 - 120, 70, 0))); lay(S, f"rec{j}", png, x0 + 56, -60, 250, -6.)
        anchors[f"g{j}"] = (x0 - 20, 130, 250); anchors[f"bot{j}"] = (x0 - 120, 70, 214); anchors[f"rec{j}"] = (x0 + 56, -60, 0)
    c = (0, 0, 60); S.update(studio(c, k=2.6, floor=0, bg="c2c9cf"))
    C = cam((0, -1700, 1180), (0, -70, 104), 29.5, W, H); anchors["mid"] = (0, -10, 40)
    return S, C, anchors, {}


def sheets():
    """fifteen real instruction sheets laid out on the studio floor"""
    S = {}; meta = json.load(open(f"{DOCS}/docs.json")); th = meta["thumbs"]; hs = {}; rs = [1.6, -2.2, .8, -1.2, 2.4, -.6, 1.2, -2., -1.4, 2., -.8, 1.6, -2.4, .6, 1.8]
    for i, d in enumerate(th):
        cx, cy = ((i - 3.5) * 236, 168) if i < 8 else ((i - 11) * 236, -170)
        P = lay(S, f"s{i}", f"{DOCS}/{d['file']}", cx, cy + (0 if d['h'] > d['w'] else 50), 206, rs[i], z=.6 + .5 * (i % 3))
        hs[str(d["id"])] = (f"s{i}", [(0, 0), (P["pw"], 0), (P["pw"], P["ph"]), (0, P["ph"])], P)
    c = (0, 0, 0); S.update(studio(c, k=9., floor=0, bg="c2c9cf"))
    C = cam((0, -860, 3400), (0, -70, 0), 33, W, H, up=(0, 1, 0))
    return S, C, {}, hs


SC = dict(kitchen=lambda: kitchen(False), kitchen_run=lambda: kitchen(True), form=form, bottles5=bottles5, twoforms=twoforms, sheets=sheets)
EV = dict(kitchen=.78, kitchen_run=.78, form=.9, bottles5=.8, twoforms=.82, sheets=.86)
if __name__ == "__main__":
    W, H, spp = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
    for n in sys.argv[4:]:
        S, C, anchors, hom = SC[n](); shoot(S, C, f"{OUT}/{n}.png", spp, ev=EV[n], anchors=anchors)
        if hom:
            meta = json.load(open(f"{OUT}/{n}.json")); meta["H"] = {}
            for k, (name, corners, P) in (hom.items() if not isinstance(hom.get("H"), tuple) else [("page", hom["H"])]):
                meta["H"][k] = homography(corners, project(C, [P["at"](u, v) for u, v in corners]))
            json.dump(meta, open(f"{OUT}/{n}.json", "w"))
