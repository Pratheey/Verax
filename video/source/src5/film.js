// Verax, cut 5: BlenderKit surfaces on every set. One short line at a time, set straight on the picture. No subtitle bar, no section badges.
const W = 1920, H = 1080, FPS = 24, DUR = 91;
const cv = document.getElementById('c'), x = cv.getContext('2d'); x.imageSmoothingQuality = 'high';
const cl = v => Math.max(0, Math.min(1, v)), ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); }, lerp = (a, b, k) => a + (b - a) * k;
const eo = v => 1 - Math.pow(1 - cl(v), 3), eio = v => { v = cl(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }, TAU = Math.PI * 2;
const INK = '#17212B', SUB = '#4A5866', WHITE = '#FFFFFF', BLUE = '#1479CF', WATER = '#58B4F5', AMBER = '#F0A029', AMBERD = '#A86200', GREEN = '#1B8F57', F = 'Figtree';
const rgba = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;
const pad = (n, k = 4) => String(n).padStart(k, '0');
const CACHE = new Map();
async function img(p) { if (!CACHE.has(p)) { if (CACHE.size > 60) for (const k of CACHE.keys()) if (/\/\d{4}\.jpg$/.test(k)) { CACHE.delete(k); break; } const i = new Image(); i.src = p; CACHE.set(p, i.decode().then(() => i)); } return CACHE.get(p); }
const J = {}; async function json(p) { return J[p] || (J[p] = await (await fetch(p)).json()); }

// ---------------------------------------------------------------- type
function measure(s, size, wt, ls) { x.font = `${wt} ${size}px ${F}`; x.letterSpacing = ls + 'px'; return x.measureText(s).width; }
function T(s, px, py, o = {}) { const { size = 34, wt = 500, col = INK, a = 1, al = 'left', ls = 0 } = o; if (a <= .004) return; x.save(); x.globalAlpha *= a; x.font = `${wt} ${size}px ${F}`; x.letterSpacing = ls + 'px'; x.textAlign = al; x.fillStyle = col; x.fillText(s, px, py); x.restore(); }
// a headline: each line slides up a little out of a soft fade, one after another
function Hd(t, t0, t1, str, px, py, o = {}) { const { size = 84, wt = 600, col = INK, lh = 1.08, out = .3 } = o; if (t < t0 || t > t1) return; const k1 = 1 - ss(t1 - out, t1, t);
  str.split('\n').forEach((l, i) => { const k = eo((t - t0 - i * .09) / .55); T(l, px, py + i * size * lh + (1 - k) * 26, { size, wt, col, a: k * k1, ls: -size * .022 }); }); }
function note(t, t0, t1, str, px, py, o = {}) { if (t < t0 || t > t1) return; T(str, px, py, { size: 30, wt: 500, col: SUB, ...o, a: ss(t0, t0 + .45, t) * (1 - ss(t1 - .3, t1, t)) * (o.a ?? 1) }); }

// ---------------------------------------------------------------- pictures
let V = { k: 1, ox: 0, oy: 0 };
async function seq(name, f, o = {}) { const i = await img(`../assets/plates5/${name}/${pad(f)}.jpg`); x.save(); x.globalAlpha = o.a ?? 1; x.drawImage(i, 0, 0, W, H); x.restore(); V = { k: W / i.width, ox: 0, oy: 0 }; }
async function still(name, s, fx, fy, a = 1) { const i = await img(`../assets/plates5/${name}.jpg`), k = W / i.width * s; const ox = Math.min(0, Math.max(W - i.width * k, W / 2 - fx * i.width * k)), oy = Math.min(0, Math.max(H - i.height * k, H / 2 - fy * i.height * k));
  x.save(); x.globalAlpha = a; x.drawImage(i, ox, oy, i.width * k, i.height * k); x.restore(); V = { k, ox, oy }; }
const S2 = (p) => [V.ox + p[0] * V.k, V.oy + p[1] * V.k];
function HP(M, u, v) { const w = M[2][0] * u + M[2][1] * v + M[2][2]; return S2([(M[0][0] * u + M[0][1] * v + M[0][2]) / w, (M[1][0] * u + M[1][1] * v + M[1][2]) / w]); }
function quad(M, r, k, col, a = .75, p = 4) { if (k <= .004) return; const x1 = r[0] - p + (r[2] - r[0] + 2 * p) * k, q = [HP(M, r[0] - p, r[1] - p), HP(M, x1, r[1] - p), HP(M, x1, r[3] + p), HP(M, r[0] - p, r[3] + p)]; x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = rgba(col, a); x.beginPath(); q.forEach((c, i) => i ? x.lineTo(c[0], c[1]) : x.moveTo(c[0], c[1])); x.fill(); x.restore(); }
function studio() { const g = x.createRadialGradient(W * .5, H * .45, 0, W * .5, H * .45, W * .78); g.addColorStop(0, '#F3F5F7'); g.addColorStop(.45, '#E6EAEE'); g.addColorStop(1, '#C3CCD4'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
function label(s, tx, ty, px, py, a, o = {}) { if (a <= .004) return; const { col = INK, al = 'left', size = 34 } = o; x.save(); x.globalAlpha = a; const w = measure(s, size, 600, -.3); const ex = al === 'left' ? tx - 14 : tx + 14, ey = ty - size * .33;
  x.strokeStyle = col; x.lineWidth = 2.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke(); x.fillStyle = col; x.beginPath(); x.arc(px, py, 6, 0, TAU); x.fill(); x.restore(); T(s, tx, ty, { size, wt: 600, col, a, al, ls: -.3 }); }
function path(pts) { x.beginPath(); pts.forEach((p, i) => { const q = S2(p); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); }
function run(pts, k, t, w = 9) { if (k <= .004) return; x.save(); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = rgba(WATER, .95 * k); x.lineWidth = w; path(pts); x.stroke(); x.setLineDash([12, 20]); x.lineDashOffset = -t * 115; x.strokeStyle = `rgba(255,255,255,${.95 * k})`; x.lineWidth = w * .36; path(pts); x.stroke(); x.restore(); }

function shade(col, a, x1 = 1150) { if (a <= .004) return; const g = x.createLinearGradient(0, 0, x1, 0); g.addColorStop(0, rgba(col, a)); g.addColorStop(.55, rgba(col, a * .72)); g.addColorStop(1, rgba(col, 0)); x.save(); x.fillStyle = g; x.fillRect(0, 0, x1, H); x.restore(); }
function under(col, a, y0 = 700) { if (a <= .004) return; const g = x.createLinearGradient(0, y0, 0, H); g.addColorStop(0, rgba(col, 0)); g.addColorStop(.5, rgba(col, a * .8)); g.addColorStop(1, rgba(col, a)); x.save(); x.fillStyle = g; x.fillRect(0, y0, W, H - y0); x.restore(); }
async function wall(t, t0) { await still('wall', lerp(1.0, 1.03, cl((t - t0) / 10)), .5, .5); x.save(); x.fillStyle = 'rgba(246,244,240,.58)'; x.fillRect(0, 0, W, H); x.restore(); }

// ---------------------------------------------------------------- scenes
const LX = 120;                                                       // left edge of all type
async function sKitchen(t) { await still('kitchen', lerp(1, 1.06, eio(t / 4)), .55, .5); shade('#EEF3F4', .80); Hd(t, .25, 3.75, 'A home lead test\nneeds water that\nhas sat unused\nfor six hours.', LX, 360, { size: 88 }); }
async function sForm(t, a = 1) { await still('form', lerp(1, 1.05, eio((t - 3.6) / 3.6)), .32, .56, a); shade('#F2DCC6', .55 * a, 900); const M = (await json('../assets/plates5/form.json')).H.page; const n = Math.floor(170 * eio((t - 4.5) / 1.7));
  if (n > 1) { x.save(); x.globalAlpha = a; x.strokeStyle = '#1546A8'; x.lineWidth = 4.2; x.lineCap = x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= n; i++) { const u = i / 170, q = HP(M, 395 + u * 430 + 9 * Math.sin(u * 23 + .4), 1690 - 25 * (.55 + .45 * Math.sin(u * Math.PI)) * Math.sin(u * 15.5 + .7) - 7 * Math.sin(u * 33 + 1.4)); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); } x.stroke(); x.restore(); }
  Hd(t, 3.85, 7.05, 'But nobody\nmeasures it.\nThe resident\njust signs.', LX, 360, { size: 88 }); }
async function sReveal(t) { const u = t - 7; await seq('reveal', Math.min(119, Math.round(u * 24))); const k = eo((u - .5) / .8); T('Verax', LX - 8, 500 + (1 - k) * 36, { size: 236, wt: 700, col: WHITE, a: k * (1 - ss(4.75, 5, u)), ls: -9 }); Hd(t, 8.5, 12, 'A pressure logger\nfor your outdoor spigot.', LX, 604, { size: 56, wt: 500, col: '#D5DCE2', lh: 1.2, out: .25 }); note(t, 9.4, 12, '3D model', LX, 990, { size: 26, col: '#AEB8C1' }); }
async function sInstall(t) { const u = t - 12; await seq('install', Math.min(311, Math.round(u * 24))); shade('#1B120D', .62);
  Hd(t, 12.4, 16.2, 'Screw it on\nthe evening\nbefore the test.', LX, 400, { size: 88, col: WHITE }); Hd(t, 16.3, 17.95, 'Open the spigot.', LX, 496, { size: 88, col: WHITE, out: .22 }); Hd(t, 18.0, 20.3, 'Green means\nit’s recording.', LX, 448, { size: 88, col: WHITE });
  Hd(t, 21.0, 24.85, 'It’s designed to\nlog the water\npressure all night.', LX, 400, { size: 88, col: WHITE }); }

const dipAt = u => ss(.30, .335, u) * (1 - ss(.66, .73, u));
function trace(px, py, w, h, u, a) { if (a <= .004) return; x.save(); x.globalAlpha = a; x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py + h + 26); x.lineTo(px + w, py + h + 26); x.stroke();
  x.strokeStyle = WHITE; x.lineWidth = 6; x.lineCap = x.lineJoin = 'round'; x.beginPath(); const N = 260, wob = i => 2.2 * Math.sin(i * .31) + 1.6 * Math.sin(i * .83 + 1); let q; for (let i = 0; i <= N * u; i++) { q = [px + w * i / N, py + h * dipAt(i / N) + wob(i)]; i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); } x.stroke();
  if (q) { x.fillStyle = AMBER; x.beginPath(); x.arc(q[0], q[1], 11, 0, TAU); x.fill(); } x.restore(); T('Pressure at the spigot', px, py - 40, { size: 30, wt: 600, col: WHITE, a }); T('illustration', px + w, py + h + 66, { size: 24, col: 'rgba(255,255,255,.75)', a, al: 'right' }); }
async function sHouse(t) { const u = t - 25, f = Math.min(359, Math.round(u * 24)); await seq('house', f); const m = await json(`../assets/plates5/house/${pad(f)}.json`);
  const fl = ss(1.5, 2.1, u) * (1 - ss(13.6, 14.4, u)), sh = ss(4.3, 4.9, u) * (1 - ss(9.6, 10.4, u)); const zk = 1 + 2.2 * eio((u - 10.2) / 4.6);
  const spur = [m.routes.shared[2], m.anchors.spigot];
  if (sh > .004) { x.save(); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = rgba(AMBER, .85 * sh); x.lineWidth = 24; path([...m.routes.shared, m.anchors.spigot]); x.stroke(); x.restore(); }
  run(m.routes.toilet, fl, t, 9 * zk);
  Hd(t, 25.5, 29.0, 'Say someone\nflushes at 3 AM.', LX, 210, { size: 76, col: WHITE }); Hd(t, 29.1, 32.7, 'The toilet and\nthe spigot share\nthis pipe.', LX, 180, { size: 76, col: WHITE }); Hd(t, 32.8, 35.9, 'So pressure at\nthe spigot drops.', LX, 210, { size: 76, col: WHITE }); Hd(t, 36.0, 39.8, 'Verax is designed\nto record that drop.', LX, 210, { size: 76, col: WHITE });
  trace(LX, 450, 560, 120, cl((u - 7.8) / 5.4), ss(7.6, 8.2, u) * (1 - ss(14.4, 14.8, u))); }
async function sPayoff(t, a = 1) { await still('payoff', lerp(1, 1.06, eio((t - 39.8) / 7.4)), .7, .5, a); shade('#F2DCC6', .50 * a, 1050); Hd(t, 40.4, 46.8, 'So the sample\ncomes with a\npressure record,\nnot just a signature.', LX, 230, { size: 80 }); }
async function sInside(t) { const u = t - 47, f = Math.min(191, Math.round(u * 24)); await seq('explode', f); const A = (await json(`../assets/plates5/explode/${pad(f)}.json`)).anchors; const p = k => S2(A[k]); Hd(t, 47.4, 54.7, 'What’s inside', LX, 200, { size: 88 }); const o = 1 - ss(7.4, 7.7, u);
  let q = p('sensor'); label('Pressure sensor', q[0] - 250, q[1] - 150, q[0] - 8, q[1] - 6, ss(3.0, 3.4, u) * o, { al: 'right' }); q = p('board'); label('Bluetooth logger board', q[0] - 40, q[1] + 176, q[0], q[1], ss(3.5, 3.9, u) * o, { al: 'right' }); q = p('cells'); label('Two AAA batteries', q[0] - 130, q[1] + 190, q[0], q[1] + 4, ss(4.0, 4.4, u) * o, { al: 'right' }); }
async function sSheets(t, a = 1) { await still('sheets', lerp(1, 1.035, eio((t - 54.8) / 6.4)), .5, .4, a); under('#14110F', .55 * a); const Hs = (await json('../assets/plates5/sheets.json')).H, D = await json('../assets/docs/docs.json'); const k = ss(57.0, 58.0, t); for (const d of D.thumbs) for (const r of d.q1_rects || []) quad(Hs[String(d.id)], r, k, AMBER, .95 * a, 7);
  Hd(t, 55.2, 57.9, '15 real instruction sheets,\nfrom the EPA, states and cities.', LX, 880, { size: 68, col: WHITE }); Hd(t, 58.0, 60.85, 'All 15 require six hours.\nNone describes measuring it.', LX, 880, { size: 68, col: WHITE }); }

let BAR = null;
function bars(N) { const n = N.nights, c = document.createElement('canvas'); c.width = 96 * 8; c.height = n.length; const k = c.getContext('2d'); n.forEach((d, i) => { k.fillStyle = d.quiet6 ? '#CFEBDC' : '#FFFFFF'; k.fillRect(0, i, c.width, 1); k.fillStyle = d.quiet6 ? '#3FA873' : BLUE; for (let b = 0; b < 96; b++) if (d.bins[b] === '1') k.fillRect(b * 8, i, 8, 1); }); return c; }
async function sNights(t) { const u = t - 61; await wall(t, 61); const N = await json('../assets/data/nights.json'); BAR = BAR || bars(N); const px = 1010, py = 110, w = 790, h = 830, sh = eio(u / 2.2), a = ss(0, .4, u) * (1 - ss(7.7, 8, u));
  x.save(); x.globalAlpha = a; x.fillStyle = '#FFFFFF'; x.fillRect(px, py, w, h); x.drawImage(BAR, 0, 0, BAR.width, Math.max(1, BAR.height * sh), px, py, w, h * sh); const gh = h * N.n_quiet6 / N.n_nights, g = ss(3.4, 4.1, u); if (g > 0) { x.fillStyle = rgba('#E6EAEE', .72 * g); x.fillRect(px, py + gh, w, h - gh); x.strokeStyle = GREEN; x.globalAlpha = a * g; x.lineWidth = 6; x.strokeRect(px - 3, py - 3, w + 6, gh + 6); } x.restore();
  T('10 PM', px, py + h + 42, { size: 28, col: SUB, a }); T('2 AM', px + w / 2, py + h + 42, { size: 28, col: SUB, a, al: 'center' }); T('6 AM', px + w, py + h + 42, { size: 28, col: SUB, a, al: 'right' });
  Hd(t, 61.2, 64.3, '2,020 nights in\n31 Utah homes.\nBlue is water use.', LX, 400, { size: 80 }); const k = eo((u - 3.5) / .7); T(N.share_quiet6_pct + '%', LX - 8, 420 + (1 - k) * 30, { size: 220, wt: 700, col: GREEN, a: k * (1 - ss(7.7, 8, u)), ls: -9 }); Hd(t, 64.8, 69, 'had six straight hours\nwith no water use.', LX, 530, { size: 68 }); note(t, 65.6, 69, 'Ordinary nights. Nobody had been asked to stop.', LX, 700, { size: 32 }); }

const HOMES = [['Short, wide pipes', .136, '0.14'], ['In between', .744, '0.74'], ['Long, narrow pipes', 1.889, '1.9']];
async function sDip(t) { const u = t - 69; await wall(t, 69); const o = 1 - ss(9.7, 10, u), bx = 860, un = 440, y0 = 330, rh = 170; Hd(t, 69.2, 74.0, 'How big is the\ndrop from one\ntoilet flush?', LX, 400, { size: 80 }); Hd(t, 74.1, 79, 'Clear in some\nhomes. Hidden\nin others.', LX, 400, { size: 80 });
  const b = ss(5.0, 5.7, u) * o; x.save(); x.globalAlpha = b; x.fillStyle = rgba(AMBER, .30); x.fillRect(bx + .53 * un, y0 - 80, (1.05 - .53) * un, rh * 3 + 40); x.restore(); T('Normal swings in the street main', bx + .79 * un, y0 - 104, { size: 30, wt: 600, col: AMBERD, a: b, al: 'center' });
  HOMES.forEach(([nm, v, s], i) => { const k = eio((u - .9 - i * .55) / 1.1), a = ss(.6 + i * .55, 1.0 + i * .55, u) * o, y = y0 + i * rh; T(nm, bx, y - 18, { size: 32, wt: 600, a }); x.save(); x.globalAlpha = a; x.fillStyle = BLUE; x.fillRect(bx, y, Math.max(2, v * un * k), 58); x.restore(); T(s + ' psi', bx + v * un * k + 20, y + 42, { size: 40, wt: 700, a: a * ss(.4, .9, k) }); });
  note(t, 70.6, 79, 'Drops calculated for three example homes.', bx, 890, { size: 28 }); note(t, 74.2, 79, 'Shaded: recordings from two water mains, nine of ten six-hour windows.', bx, 930, { size: 28 }); }
async function sNext(t, a = 1) { await seq('install', 176, { a }); shade('#1B120D', .62 * a); Hd(t, 79.4, 82.9, 'Next: a pressure test\non a real spigot.', LX, 448, { size: 88, col: WHITE }); }
async function sEnd(t, a = 1) { const u = t - 83; await seq('end', Math.min(96, Math.max(0, Math.round(u * 24))), { a }); const k = eo((u - .3) / .8), o = 1; T('Verax', LX - 8, 430 + (1 - k) * 36, { size: 200, wt: 700, col: WHITE, a: k * o, ls: -7 }); Hd(t, 84.0, 99, 'A pressure record for\nevery home lead sample.', LX, 540, { size: 60, wt: 500, col: '#D5DCE2', lh: 1.18 });
  const c = ss(1.8, 2.4, u); ['Verax team, Conrad Challenge 2026–27. Draft made with AI assistance.', 'Home water use: Bastidas Pacheco, Atallah & Horsburgh (2023), HydroShare.', 'Water mains: Meniconi et al. (2023); Jara Arriagada & Stoianov (2025),', 'Zenodo. Datasets shared under CC BY 4.0. Surface materials: BlenderKit.'].forEach((s, i) => T(s, LX, 894 + i * 33, { size: 23, col: '#B4BEC7', a: c })); }

const CUTS = [[0, sKitchen], [3.65, sForm], [7, sReveal], [12, sInstall], [25, sHouse], [39.9, sPayoff], [47, sInside], [54.9, sSheets], [61, sNights], [69, sDip], [79, sNext], [83, sEnd]];
const XF = new Set([sForm, sPayoff, sSheets, sNext, sEnd]);                 // these dissolve in over a third of a second; the rest cut
async function renderFrame(f) { const t = f / FPS; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; let i = CUTS.length - 1; while (t < CUTS[i][0]) i--; const [t0, fn] = CUTS[i]; const a = XF.has(fn) ? ss(0, .34, t - t0) : 1; if (a < 1) await CUTS[i - 1][1](t); await fn(t, a);
  if (t < .35) { x.fillStyle = `rgba(243,245,247,${1 - t / .35})`; x.fillRect(0, 0, W, H); } if (t > DUR - 1) { x.fillStyle = `rgba(243,245,247,${ss(DUR - 1, DUR - .05, t)})`; x.fillRect(0, 0, W, H); } return true; }
window.renderFrame = renderFrame;
window.ready = (async () => { for (const w of [500, 600, 700]) await document.fonts.load(`${w} 40px ${F}`, 'Verax’–'); await document.fonts.ready; return true; })();
