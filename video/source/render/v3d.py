"""Studio renders for the Verax explainer, cut 3.

The lighting rig, materials, tone curve and background follow the recipe in the Verax team's own
render.py (their CadQuery workspace), so new scenes match their CAD stills and clips.
"""
import os, math, json, time, hashlib
import numpy as np
import mitsuba as mi
mi.set_variant("llvm_ad_rgb")
from mitsuba import ScalarTransform4f as T
import cadquery as cq
from OCP.BRep import BRep_Tool
from OCP.BRepMesh import BRepMesh_IncrementalMesh
from OCP.TopLoc import TopLoc_Location
from OCP.TopAbs import TopAbs_REVERSED

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, ".cache"); os.makedirs(CACHE, exist_ok=True)
WP = cq.Workplane


def srgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]


def plastic(h, a=.25, ior=1.5):
    return dict(type="roughplastic", distribution="ggx", alpha=a, int_ior=ior, nonlinear=True,
                diffuse_reflectance=dict(type="rgb", value=srgb(h)))


def metal(m, a=.18):
    return dict(type="roughconductor", material=m, distribution="ggx", alpha=a)


def matte(h):
    return dict(type="diffuse", reflectance=dict(type="rgb", value=srgb(h)))


# same colours and roughness as the team's material table, plus a few for the house model
MATS = dict(
    blue=plastic("0083d6", .22), white=plastic("f8f9f8", .3), slate=plastic("2b3440", .3), slate2=plastic("46525f", .35),
    gasket=plastic("3b4148", .6), rubber=plastic("17181a", .45), steel=metal("Cr", .2), copper=plastic("c4763a", .2),
    brass=dict(type="roughconductor", material="none", specular_reflectance=dict(type="rgb", value=[.72, .50, .22]), alpha=.24),
    red=plastic("b3201c", .2), siding=plastic("8fa3ad", .5), trim=plastic("f6f7f5", .45), hdpe=plastic("f2f4f3", .4),
    card=plastic("c79a68", .8), label=plastic("ffffff", .5), capblue=plastic("0083d6", .3), inkd=plastic("26303a", .5),
    paper=plastic("f3f1ea", .6), lead=plastic("6f757c", .45), iron=plastic("3a4048", .5), soil=plastic("b9ab94", .9),
    road=plastic("5a616b", .8), grass=plastic("8fb573", .9), wood=plastic("d9c6a5", .6), water=plastic("6db8f2", .08),
    amber=plastic("f2a93b", .3), glass=dict(type="roughdielectric", alpha=.08, int_ior=1.49),
)
MATS = {k: (dict(type="twosided", bsdf=v) if k != "glass" else v) for k, v in MATS.items()}


def box(x0, x1, y0, y1, z0, z1):
    return WP("XY").box(x1 - x0, y1 - y0, z1 - z0, centered=False).translate((x0, y0, z0))


def cyl(r, z0, z1, x=0, y=0):
    return WP("XY").circle(r).extrude(z1 - z0).translate((x, y, z0))


def rev(prof):
    """revolve an (r, z) profile about the Z axis"""
    return WP("XZ").polyline(prof).close().revolve(360, (0, 0, 0), (0, 1, 0))


def tube(p0, p1, r):
    """a round pipe between two points"""
    p0, p1 = np.array(p0, float), np.array(p1, float); d = p1 - p0; L = float(np.linalg.norm(d))
    s = cq.Solid.makeCylinder(r, L, cq.Vector(*p0), cq.Vector(*(d / L)))
    return WP(obj=s)


def ball(p, r):
    return WP("XY").sphere(r).translate(tuple(p))


def mesh(wps, tol=.05, ang=.15):
    """triangulate with per-face normals from the surface, so curved faces shade smoothly and edges stay crisp"""
    V, N, F = [], [], []; n0 = 0
    for w in wps:
        for v in w.vals():
            BRepMesh_IncrementalMesh(v.wrapped, tol, False, ang, True)
            for f in v.Faces():
                loc = TopLoc_Location(); t = BRep_Tool.Triangulation_s(f.wrapped, loc)
                if t is None: continue
                tr = loc.Transformation(); rv = f.wrapped.Orientation() == TopAbs_REVERSED
                k = t.NbNodes(); P = []
                for i in range(1, k + 1):
                    p = t.Node(i).Transformed(tr); P.append((p.X(), p.Y(), p.Z()))
                P = np.array(P, np.float64); tris = []
                for i in range(1, t.NbTriangles() + 1):
                    a, b, c = t.Triangle(i).Get(); tris.append((a - 1, c - 1, b - 1) if rv else (a - 1, b - 1, c - 1))
                tris = np.array(tris, np.int64)
                g = np.cross(P[tris[:, 1]] - P[tris[:, 0]], P[tris[:, 2]] - P[tris[:, 0]])     # area-weighted face normals
                nn = np.zeros_like(P)
                for j in range(3): np.add.at(nn, tris[:, j], g)
                ln = np.linalg.norm(nn, axis=1, keepdims=True); nn = nn / np.maximum(ln, 1e-12)
                V.append(P); N.append(nn); F.append(tris + n0); n0 += k
    return np.vstack(V).astype(np.float32), np.vstack(N).astype(np.float32), np.vstack(F).astype(np.uint32)


def save(m):
    V, N, F = m; k = hashlib.md5(V.tobytes() + N.tobytes() + F.tobytes()).hexdigest(); p = f"{CACHE}/{k}.ply"
    if not os.path.exists(p):
        with open(p, "wb") as f:
            f.write((f"ply\nformat binary_little_endian 1.0\nelement vertex {len(V)}\nproperty float x\nproperty float y\nproperty float z\n"
                     f"property float nx\nproperty float ny\nproperty float nz\nelement face {len(F)}\nproperty list uchar int vertex_indices\nend_header\n").encode())
            f.write(np.hstack([V, N]).astype("<f4").tobytes())
            a = np.empty(len(F), dtype=[("n", "u1"), ("i", "<i4", 3)]); a["n"] = 3; a["i"] = F; f.write(a.tobytes())
    return p


def obj(wps, mat, tf=None, emit=None):
    if not isinstance(wps, (list, tuple)): wps = [wps]
    d = dict(type="ply", filename=save(mesh(wps)), bsdf=MATS[mat] if isinstance(mat, str) else mat)
    if tf is not None: d["to_world"] = T(np.array(tf, float))
    if emit is not None: d["emitter"] = dict(type="area", radiance=dict(type="rgb", value=list(emit)))
    return d


def tr(x=0, y=0, z=0):
    A = np.eye(4); A[:3, 3] = (x, y, z); return A


def rot(ax, deg):
    c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg)); A = np.eye(4)
    i, j = {'x': (1, 2), 'y': (2, 0), 'z': (0, 1)}[ax]; A[i, i] = c; A[i, j] = -s; A[j, i] = s; A[j, j] = c; return A


def scl(s):
    A = np.eye(4); A[0, 0] = A[1, 1] = A[2, 2] = s; return A


def light(o, t, w, h, p, c=(1, 1, 1)):
    return dict(type="rectangle", to_world=T().look_at(origin=list(o), target=list(t), up=[0, .01, 1]) @ T().scale([w / 2, h / 2, 1]),
                emitter=dict(type="area", radiance=dict(type="rgb", value=[p * x for x in c])))


def studio(c=(0, 0, 0), k=1., floor=None, bg="cfd4d8", env=.62, gain=1.):
    """softbox key, long strip rim, top fill, and a seamless floor that curves up behind the subject"""
    x, y, z = c; S = {}
    S["key"] = light([x - 320 * k, y - 330 * k, z + 380 * k], c, 330 * k, 330 * k, 11. * gain)
    S["strip"] = light([x + 420 * k, y - 120 * k, z + 90 * k], c, 90 * k, 520 * k, 8. * gain)
    S["top"] = light([x + 30 * k, y + 120 * k, z + 560 * k], c, 420 * k, 300 * k, 4. * gain)
    S["env"] = dict(type="constant", radiance=dict(type="rgb", value=env))
    if floor is not None:
        r = 900 * k; n = 24
        prof = [(y - 3000 * k, floor)] + [(y + 500 * k + r * math.sin(a), floor + r * (1 - math.cos(a))) for a in np.linspace(0, math.pi / 2, n)] + [(y + 500 * k + r, floor + 4000 * k)]
        V = []; F = []
        for (yy, zz) in prof: V += [(x - 5000 * k, yy, zz), (x + 5000 * k, yy, zz)]
        for i in range(len(prof) - 1): a = 2 * i; F += [(a, a + 1, a + 3), (a, a + 3, a + 2)]
        V = np.array(V, np.float32); F = np.array(F, np.uint32); N = np.zeros_like(V)
        for f in F:
            nn = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]); nn /= np.linalg.norm(nn)
            for q in f: N[q] += nn
        N /= np.linalg.norm(N, axis=1, keepdims=True)
        S["floor"] = dict(type="ply", filename=save((V, N, F)), bsdf=dict(type="twosided", bsdf=matte(bg)))
    return S


def sheet(png, cx, cy, z, w, h, rotz=0.):
    """a flat printed page lying on the floor, textured with a real image"""
    A = tr(cx, cy, z) @ rot('z', rotz) @ np.diag([w / 2, h / 2, 1, 1])
    from PIL import Image
    fl = os.path.join(CACHE, "flip_" + hashlib.md5(png.encode()).hexdigest() + ".png")          # the renderer reads images bottom-up
    Image.open(png).convert("RGB").transpose(Image.FLIP_TOP_BOTTOM).save(fl); png = fl
    return dict(type="rectangle", to_world=T(A), bsdf=dict(type="twosided", bsdf=dict(type="diffuse", reflectance=dict(type="bitmap", filename=png, filter_type="bilinear"))))


def cam(o, t, fov, w, h, up=(0, 0, 1)):
    return dict(type="perspective", fov=fov, fov_axis="larger", to_world=T().look_at(origin=list(o), target=list(t), up=list(up)),
                film=dict(type="hdrfilm", width=w, height=h, rfilter=dict(type="gaussian"), pixel_format="rgba"), sampler=dict(type="independent", sample_count=16))


def tone(a, ev=1.):
    a = a * ev; m = a.max(2, keepdims=True); k = .72
    f = np.where(m > k, k + (1 - k) * (1 - np.exp(-(m - k) / (1 - k))), m); a = a * f / np.maximum(m, 1e-6)
    over = np.clip((m - 1.6) / 8, 0, .55); a = a * (1 - over) + over
    a = np.clip(a, 0, 1); return np.where(a <= .0031308, 12.92 * a, 1.055 * a ** (1 / 2.4) - .055)


def projection(c):
    A = np.linalg.inv(np.array(c["to_world"].matrix)); w, h = c["film"]["width"], c["film"]["height"]
    f = .5 * max(w, h) / math.tan(math.radians(c["fov"] / 2))
    return dict(A=[[float(v) for v in row] for row in A], f=f, w=w, h=h)


def project(c, pts):
    P = projection(c); A = np.array(P["A"]); r = []
    for p in pts:
        q = A @ np.array([*p, 1.]); r.append((P["w"] / 2 - P["f"] * q[0] / q[2], P["h"] / 2 - P["f"] * q[1] / q[2]))
    return r


def shoot(S, c, path, spp, ev=1.15, depth=10, anchors=None, bg=('f3f5f7', 'c3ccd4')):
    """render, tone-map like the team's stills, save PNG, and save the camera so 2D overlays can be placed on 3D points"""
    from PIL import Image
    t = time.time(); sc = mi.load_dict(dict(type="scene", integrator=dict(type="path", max_depth=depth), sensor=c, **S)); acc = 0; n = max(1, spp // 64)
    for i in range(n): acc = acc + np.array(mi.render(sc, spp=min(spp, 64), seed=i))
    acc = acc / n; al = np.clip(acc[..., 3:4], 0, 1)
    rgb = tone(acc[..., :3], ev)
    h, w = al.shape[:2]; yy, xx = np.mgrid[0:h, 0:w]; d = np.clip(np.hypot((xx - w * .5) / w, (yy - h * .45) / h) / .75, 0, 1)[..., None] ** 1.5
    B = [np.array([int(q[i:i + 2], 16) / 255 for i in (0, 2, 4)]) for q in bg]
    a = rgb * al + (B[0] * (1 - d) + B[1] * d) * (1 - al)
    Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(path)
    meta = projection(c); meta["anchors"] = {k: [float(v) for v in project(c, [p])[0]] for k, p in (anchors or {}).items()}
    json.dump(meta, open(os.path.splitext(path)[0] + ".json", "w"))
    print(os.path.basename(path), f"{time.time() - t:.0f}s", flush=True)
