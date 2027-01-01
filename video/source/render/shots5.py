"""Animated 3D shots for cut 5, with BlenderKit surfaces.  usage: shots5.py <shot> <first> <last> [step] [w h spp] [outdir]
Shots: reveal (120f) install (312f, evening then night) explode (192f) house (360f) end (97f)
Frames are skipped when they already exist, so two processes can share a shot and a run can be resumed."""
import sys, os, math, shutil
from m4 import *
from m4 import _shape
from tx import surf, uvply
FPS = 24
cl = lambda v: max(0., min(1., v))
def ss(a, b, v): v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v)
def eo(v): return 1 - (1 - cl(v)) ** 3
def eio(v): v = cl(v); return 4 * v ** 3 if v < .5 else 1 - (-2 * v + 2) ** 3 / 2
lerp = lambda a, b, k: a + (b - a) * k
def L3(a, b, k): return tuple(lerp(x, y, k) for x, y in zip(a, b))
GREEN, AMBER = (.02, 1., .16), (1., .33, .0)
OFF = P("5f6b68", .2)
INNER = {'cable', 'sensor', 'sensor_oring', 'sensor_screws', 'nut', 'tray', 'cells', 'pcb_screws', 'desiccant', 'pcb', 'lightpipe', 'tape', 'gasket_'}
ENV = lambda v: dict(type="constant", radiance=dict(type="rgb", value=list(v) if np.ndim(v) else [v] * 3))


def product(A, col=GREEN, lit=2.6, off=None, inner=False, ring=0., still=None):
    """the logger; ring = rotation of the blue ring in degrees, off = exploded offsets per group"""
    d = {}
    for n, (m, p, g) in parts().items():
        if not inner and g in INNER: continue
        B = np.array(A, float)
        if off and g in off: B = B @ tr(*off[g])
        if g == 'collar' and ring: B = B @ rot('z', ring)
        if m == 'light':
            d['p' + n] = shp(p, (P("30ff90", .2) if col[1] > .9 else P("e8961a", .2)) if lit > .05 else OFF, B, emit=[lit * c for c in col] if lit > .05 else None)
        else: d['p' + n] = shp(p, m, B, key=(still + n) if still else None)
    return d


def tex(w, tile, mat, A=None, key=None, rot=0, off=(0, 0)):
    """new geometry with a BlenderKit surface on it"""
    if key and key in _shape: return _shape[key]
    return shp(uvply(save(mesh(w if isinstance(w, list) else [w])), tile, rot, off), mat, A, key=key)
DARKWALL = lambda: surf('concrete', gain=.50, sat=.35, relief=1.6, tint=(.92, .97, 1.06)); LIGHTWALL = lambda: surf('plaster', gain=1.62, sat=.45, relief=1.2, soft=.55)
def rig(c=(0, 0, -35), k=1., gain=1., env=.3, side=1.):
    """the team's softboxes, a little lower in fill so the wall texture shows"""
    S = studio(c=c, k=k, gain=gain, env=env); return S


def aim(o, subj, shift, fov, w, h, up=(0, 0, 1)):
    """look so that `subj` lands at screen fraction `shift` (0..1, 0..1)"""
    o, s = np.array(o, float), np.array(subj, float); f = s - o; D = np.linalg.norm(f); f /= D
    r = np.cross(f, up); r /= np.linalg.norm(r); u = np.cross(r, f); half = math.tan(math.radians(fov / 2)) * D
    t = s - r * (shift[0] - .5) * 2 * half + u * (shift[1] - .5) * 2 * half * h / w
    return cam(o, t, fov, w, h, up)


# ------------------------------------------------------------------ reveal: the logger turns to face you and its light comes on
def reveal(t, W, H):
    k = eo(t / 3.6); yaw = lerp(118, -26, k) - 5 * ss(3.0, 5.2, t)
    lit = 2.6 * ss(2.1, 2.7, t)
    S = {**product(rot('z', yaw), GREEN, lit), **rig(env=.34), 'wallp': tex(box(-1400, 1400, 150, 170, -900, 900), 900, DARKWALL(), key='dw')}
    C = aim((0, lerp(-470, -440, eio(t / 5)), 58), (0, 0, -34), (.70, .51), 28, W, H)
    return S, C, dict(ev=1.12, glow=GREEN if lit > .5 else None, opaque=True)


# ------------------------------------------------------------------ install: screw on, open the spigot, light goes green, night falls
CZ = 49.6; AX = (0, -math.sin(math.radians(52)), math.cos(math.radians(52)))
def about(axis, c, deg):
    a = math.radians(deg); x, y, z = axis; K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); R = np.eye(3) + math.sin(a) * K + (1 - math.cos(a)) * K @ K
    A = np.eye(4); A[:3, :3] = R; A[:3, 3] = np.array(c) - R @ np.array(c); return A
PITCH = 25.4 / 11.5; TURNS = 3.
def wheel_parts():
    def fn():
        import cadspigot as s; sp = s.make_spigot(); return {"wh_red": ("red", sp["red"], "w"), "wh_scr": ("steel", sp["steel"][:1], "w"), "fx_brass": ("brass", sp["brass"], "f"), "fx_steel": ("steel", sp["steel"][1:], "f")}
    return v3d_cache("cad_wheel", fn)
def v3d_cache(tag, fn):
    import m4; return m4._cache(tag, fn)


def install(t, W, H):
    # 0-1.5 rises, 1.5-3.8 three turns, 4.3-5.7 wheel opens, 5.9 green, 7.6-9.4 night falls, ..13
    turn = eio((t - 1.4) / 2.4); z = -TURNS * PITCH * (1 - turn) - 95 * (1 - eo(t / 1.5)); ring = -360 * TURNS * (1 - turn)
    opened = eio((t - 4.3) / 1.4)
    if t < 5.75: col, lit = AMBER, 1.5 * (.25 + .75 * ss(-.2, .5, math.sin(t * math.tau / 1.2)))
    else: col, lit = GREEN, 2.7 * ss(5.75, 6.1, t) * (1 if t < 8 else .72 + .28 * math.sin((t - 8) * math.tau / 2.2))
    n = ss(7.7, 9.5, t)
    A = tr(0, -10 * (1 - eo(t / 1.5)), z); S = product(A, col, lit, ring=ring)
    pr = props(); wp = wheel_parts(); W0 = about(AX, (0, 0, CZ), 250 * opened + 20)
    S['wall'] = tex(box(-1500, 1500, 70, 90, -1200, 1200), 1500, surf('brick4k', gain=.80, relief=1.5), key='i_wall', off=(.13, .31)); S['blk'] = shp(uvply(pr['blk'][1], 260), surf('plaster', gain=2.5, sat=.3, relief=1.2), key='i_blk')
    SK = dict(wh_red=(75, surf('red', gain=.62, rough=.8, relief=.8)), fx_brass=(85, surf('brass', gain=.95, rough=2.0, relief=2.)), wh_scr=(40, surf('steel')), fx_steel=(40, surf('steel')))
    for nme, (m, p, g) in wp.items(): S[nme] = shp(uvply(p, SK[nme][0]), SK[nme][1], W0 if g == "w" else None, key=None if g == "w" else "i_" + nme)
    d = 1 - n
    if d > .003: S["sun"] = light([-420, -520, 640], [0, 0, 0], 200, 200, 62 * d, L3((1, .94, .84), (1, .62, .34), ss(7.4, 8.6, t))); S["fill"] = light([500, -700, 200], [0, 0, 0], 600, 600, 1.6 * d, (.85, .92, 1))
    if n > .003: S["moon"] = light([-500, -500, 700], [0, 0, 0], 300, 300, 4.2 * n, (.55, .7, 1)); S["porch"] = light([420, -260, 420], [0, 0, 0], 80, 80, 40 * n, (1, .66, .36))
    S["env"] = ENV(L3((.55, .6, .68), (.040, .056, .100), n))
    k = eio(t / 7.6); k2 = eio((t - 7.0) / 6.0); o = L3(L3((-330, -600, -30), (-262, -560, 10), k), (-205, -470, -26), k2)
    C = aim(o, L3((4, 10, 4), (2, 0, -28), k2), (.70, lerp(.50, .54, k2)), lerp(33, 30, k2), W, H)
    return S, C, dict(ev=lerp(1.15, 1.45, n), glow=tuple(col) if lit > .5 else None, opaque=True)


# ------------------------------------------------------------------ exploded view
OFFS = dict(washer=(0, 0, 112), stem=(0, 0, 78), collar=(0, 0, 36), panel=(0, -98, 0), tape=(0, -76, 0), lightpipe=(0, -56, 0), seal=(0, 262, 0), cover_screws=(0, 250, 0), cover=(0, 224, 0), gasket=(0, 194, 0),
            desiccant=(0, 172, 0), cells=(0, 146, 0), pcb_screws=(0, 130, 0), tray=(0, 112, 0), pcb=(0, 72, 0), cable=(0, 72, 0), sensor_screws=(0, 70, 12), sensor=(0, 70, 24), sensor_oring=(0, 70, 34), nut=(0, 33, 10))
ORDER = ['seal', 'cover_screws', 'cover', 'gasket', 'washer', 'panel', 'desiccant', 'tape', 'cells', 'stem', 'pcb_screws', 'lightpipe', 'tray', 'collar', 'pcb', 'cable', 'sensor_screws', 'sensor', 'sensor_oring', 'nut']
def explode(t, W, H):
    off = {}
    for i, g in enumerate(ORDER):
        i = {'cable': ORDER.index('pcb'), 'sensor_oring': ORDER.index('sensor'), 'sensor_screws': ORDER.index('sensor')}.get(g, i)
        k = eio((t - .35 - i * .075) / 1.9); off[g] = tuple(v * k for v in OFFS[g])
    S = {**product(np.eye(4), GREEN, 1.6, off=off, inner=True), **rig(c=(0, 60, -20), k=1.9, env=.5), 'wallp': tex(box(-2600, 2600, 0, 20, -1800, 1800), 1500, LIGHTWALL(), tr(520, 470, 0) @ rot('z', -53.1), key='lw')}
    k = eio(t / 3.4); o = L3((-420, -560, 150), (-745, -485, 330), k); o = L3(o, (-700, -540, 330), ss(3, 8, t))
    C = aim(o, L3((0, 0, -30), (0, 80, 6), k), L3((.62, .52, 0), (.560, .478, 0), k)[:2], lerp(26, 29.6, k), W, H)
    at = lambda g, p: tuple(np.array(p) + np.array(off.get(g, (0, 0, 0))))
    pts = dict(sensor=at('sensor', (0, 0, -11)), board=at('pcb', (12, -8, -62)), cells=at('cells', (-14, 6, -47)), ring=at('collar', (-14, -12, 12)))
    return S, C, dict(ev=1.05, glow=GREEN, pts=pts, opaque=True)


# ------------------------------------------------------------------ the house at night; a toilet is flushed
SKIN = dict(soil=(210, lambda: surf('soil', gain=1.15, relief=1.3)), road=(190, lambda: surf('asphalt', gain=1.3, relief=1.4)), walk=(70, lambda: surf('walk')), grass=(150, lambda: surf('grass', gain=1.1, relief=.8)), slab=(170, lambda: surf('parquet', gain=1.3)),
    back=(330, lambda: surf('plaster', gain=2.5, sat=.5)), left=(330, lambda: surf('plaster', gain=2.5, sat=.5)), right=(330, lambda: surf('plaster', gain=2.5, sat=.5)), part=(330, lambda: surf('plaster', gain=2.5, sat=.5)), gable=(230, lambda: surf('brick', gain=.9, relief=1.3)), skinL=(230, lambda: surf('brick', gain=.9, relief=1.3)), skinR=(230, lambda: surf('brick', gain=.9, relief=1.3)),
    roof=(150, lambda: surf('roof', gain=1.25, metal=0., relief=1.4)), door=(120, lambda: surf('darkoak', gain=.9), 1), sofa=(60, lambda: surf('sofa', gain=2.2, relief=0)), rug=(70, lambda: surf('bed', gain=.9, metal=0.)), counter=(200, lambda: surf('oak')), top=(110, lambda: surf('marble')), bed=(160, lambda: surf('oak', gain=.7)), blanket=(60, lambda: surf('bed', gain=1.6, metal=0.)), p_copper=(45, lambda: surf('copper', gain=2.6, rough=.8, tint=(1.05, .72, .58))), sink=(40, lambda: surf('steel')), tap=(40, lambda: surf('steel')), mid=(330, lambda: surf('plaster', gain=2.6, sat=.4)))
_H = {}; HL = tr(-244, 45, 62 - 49.6 * .36) @ scl(.36)
def house(t, W, H):
    import house as h
    if not _H:
        for n, d in h.build().items():
            if n in ('sp_body', 'sp_wheel'): continue
            if n in SKIN: sk = SKIN[n]; d = dict(type='ply', filename=uvply(d['filename'], sk[0], *(sk[2:] or [0])), bsdf=sk[1]())
            _H[n] = mi.load_dict(d)
        tl = lambda: surf('tile', gain=.95); _H['bathfloor'] = tex(box(44.5, 291.5, .5, 231.5, 158, 158.7), 150, tl()); _H['bathwall'] = tex([box(44.5, 291.5, 231, 231.9, 158.7, 252), box(291.1, 291.9, 1, 231, 158.7, 252)], 150, tl()); _H['kitwall'] = tex(box(291.1, 291.9, 1, 231, 67, 104), 90, tl())
        for n, (m, p, g) in props().items():                 # the team's spigot and logger, scaled up so they can be seen
            if g == 'spigot' and n != 'sp_steel': _H[n] = shp(uvply(p, 80), surf('brass', rough=2.) if 'brass' in n else surf('red', gain=.7), HL @ rot('z', -90))
        for n, d in product(HL, GREEN, 2.6).items(): _H['lg' + n] = d
    S = dict(_H); c = (-90, 110, 120); st = studio(c, k=6.0, floor=-92, bg="cfd4d8", env=[.052, .072, .125], gain=0.)
    for n in ('floor',): S[n] = _H.setdefault('_floor', mi.load_dict(st['floor']))
    S.pop('_floor', None); S['env'] = st['env']
    S["moon"] = light([-2400, -2600, 3400], c, 1700, 1700, 5.2, (.58, .72, 1.)); S["fill"] = light([200, -3200, 700], c, 2800, 1800, .75, (.62, .76, 1.))
    S["nightlamp"] = obj(cyl(9, 212.2, 213, -30, 212), "label", emit=[5., 3.3, 1.6])
    b = ss(1.0, 1.35, t)
    if b > .01: S["bathlight"] = dict(type="rectangle", to_world=T(tr(168, 120, 299) @ rot('x', 180) @ np.diag([60, 70, 1, 1])), emitter=dict(type="area", radiance=dict(type="rgb", value=[4.2 * b, 3.3 * b, 2.2 * b])))
    k = eio((t - 2.6) / 5.4); k2 = eio((t - 10.2) / 4.6)
    o = L3(L3((-640, -2150, 700), (-470, -1980, 560), k), (-520, -700, 150), k2); sub = L3(L3((40, 100, 140), (-40, 60, 90), k), (-244, 45, 36), k2)
    C = aim(o, sub, L3(L3((.64, .54, 0), (.62, .52, 0), k), (.70, .52, 0), k2)[:2], lerp(27, 22, k2), W, H)
    return S, C, dict(ev=1.45, glow=None, opaque=True, pts={**h.ANCHORS, 'logger': (-244, 38, 26), 'spigot': (-244, 45, 62)}, routes=h.ROUTES)


# ------------------------------------------------------------------ end card: the logger, facing you, turning slightly
def end(t, W, H):
    S = {**product(rot('z', lerp(-34, -14, eio(t / 4.0))), GREEN, 2.6), **rig(env=.34), 'wallp': tex(box(-1400, 1400, 150, 170, -900, 900), 900, DARKWALL(), key='dw', off=(.4, .2))}
    return S, aim((0, -470, 46), (0, 0, -34), (.71, .50), 28, W, H), dict(ev=1.12, glow=GREEN, opaque=True)


HOLD = dict(house=((0, 24), (33, 62), (192, 244), (356, 359)))
SHOTS = dict(reveal=(reveal, 120), install=(install, 312), explode=(explode, 192), house=(house, 360), end=(end, 97))
if __name__ == "__main__":
    name, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); step = int(sys.argv[4]) if len(sys.argv) > 4 else 1
    W, H, spp = (int(v) for v in sys.argv[5:8]) if len(sys.argv) > 7 else (1920, 1080, 16)
    out = sys.argv[8] if len(sys.argv) > 8 else f"../assets/plates5/{name}"; os.makedirs(out, exist_ok=True); fn = SHOTS[name][0]; t0 = time.time(); n = 0
    for f in range(a, b + 1, step):
        p = f"{out}/{f:04d}.jpg"
        if os.path.exists(p): continue
        same = next((lo for lo, hi in HOLD.get(name, ()) if lo < f <= hi), None)      # camera and light at rest: identical picture
        if same is not None and os.path.exists(f"{out}/{same:04d}.jpg"):
            for e in ('.jpg', '.json'):
                if os.path.exists(f"{out}/{same:04d}{e}"): shutil.copy(f"{out}/{same:04d}{e}", p[:-4] + e)
            continue
        S, C, o = fn(f / FPS, W, H); meta = None
        if 'pts' in o: meta = dict(anchors={k: [float(v) for v in project(C, [q])[0]] for k, q in o['pts'].items()})
        if 'routes' in o: meta['routes'] = {k: [[float(v) for v in q] for q in project(C, pts)] for k, pts in o['routes'].items()}
        frame(S, C, p + '.tmp.jpg', spp, ev=o['ev'], glow=o['glow'], opaque=o.get('opaque', False)); os.replace(p + '.tmp.jpg', p); n += 1
        if meta: json.dump(meta, open(p[:-4] + '.json', 'w'))
    print(name, a, b, 'rendered', n, round((time.time() - t0) / max(n, 1), 1), 's each', flush=True)
