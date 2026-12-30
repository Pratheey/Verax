// Verax explainer, cut 3. Rendered 3D plates in the team's studio look, with 2D animation placed on them.
const W = 1920, H = 1080, FPS = 30, DUR = 200;
const cv = document.getElementById('c'); const x = cv.getContext('2d');
const cl = v => Math.max(0, Math.min(1, v));
const ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const lerp = (a, b, k) => a + (b - a) * k;
const eio = v => (v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const TAU = Math.PI * 2;
const F = 'Inter';
// colours taken from the team's renders and labels
const C = { bg: '#E9EDF0', ink: '#1C2630', sub: '#465462', hair: '#C3CCD4', water: '#2F8FE8', waterD: '#006EBE', cobalt: '#0083D6', dot: '#006EBE', amber: '#F2A93B', amberD: '#B26E00', red: '#B3201C', green: '#1E9E62', lead: '#6F757C' };
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mixc = (a, b, k) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k))).join(',')})`; };
const rgba = (h, a) => { const p = hex(h); return `rgba(${p[0]},${p[1]},${p[2]},${a})`; };
const srnd = n => { const v = Math.sin(n * 91.7 + 13.3) * 43758.5453; return v - Math.floor(v); };

const IMG = new Map();
function image(path) { if (!IMG.has(path)) IMG.set(path, new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('image ' + path)); i.src = path; })); return IMG.get(path); }
const pad3 = n => String(n).padStart(3, '0');
let DOCS = null, NIGHTS = null, MAINS = null;

function bgStudio(a = 1) {                               // the plain studio backdrop of the team's stills
  x.save(); x.globalAlpha = a; const g = x.createRadialGradient(W * .5, H * .45, 0, W * .5, H * .45, W * .78);
  g.addColorStop(0, '#F3F5F7'); g.addColorStop(.45, '#E6EAEE'); g.addColorStop(1, '#C3CCD4'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); }

// ------------------------------------------------------------------ text and shapes
function text(str, px, py, o = {}) {
  const { size = 40, weight = 600, color = C.ink, alpha = 1, align = 'left', ls = 0, base = 'alphabetic', halo = 0 } = o;
  if (alpha <= .004) return 0;
  x.save(); x.globalAlpha *= alpha; x.font = `${weight} ${size}px ${F}`; x.textAlign = align; x.textBaseline = base; x.letterSpacing = ls + 'px';
  if (halo) { x.strokeStyle = `rgba(255,255,255,${halo})`; x.lineWidth = size * .28; x.lineJoin = 'round'; x.strokeText(str, px, py); }
  x.fillStyle = color; x.fillText(str, px, py); const w = x.measureText(str).width; x.restore(); return w;
}
function wrap(str, size, weight, maxW) { x.save(); x.font = `${weight} ${size}px ${F}`; const words = str.split(' '); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); x.restore(); return lines; }
function para(str, px, py, o = {}) { const { size = 40, weight = 600, maxW = 800, lh = 1.28 } = o; const lines = wrap(str, size, weight, maxW);
  lines.forEach((l, i) => text(l, px, py + i * size * lh, o)); return lines.length * size * lh; }
function rr(px, py, w, h, r) { x.beginPath(); x.roundRect(px, py, w, h, r); }
function card(px, py, w, h, o = {}) { const { r = 16, fill = '#FFFFFF', alpha = 1, shadow = .16, stroke = null } = o; if (alpha <= .004) return;
  x.save(); x.globalAlpha *= alpha; x.shadowColor = `rgba(28,38,48,${shadow})`; x.shadowBlur = 30; x.shadowOffsetY = 8; x.fillStyle = fill; rr(px, py, w, h, r); x.fill();
  x.shadowColor = 'transparent'; if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); } x.restore(); }
// a label in the style of the team's exploded view: blue dot with a white ring, thin leader, plain dark text
function callout(str, tx, ty, px, py, o = {}) { const { alpha = 1, size = 28, align = 'left', sub = null } = o; if (alpha <= .004) return;
  x.save(); x.globalAlpha *= alpha; x.font = `600 ${size}px ${F}`; const w = x.measureText(str).width; let sw = 0; if (sub) { x.font = `500 ${size * .76}px ${F}`; sw = x.measureText(sub).width; }
  const bw = Math.max(w, sw) + 30, bh = sub ? size * 2.2 + 16 : size + 22; const bx = align === 'right' ? tx - bw : align === 'center' ? tx - bw / 2 : tx, by = ty - size - 8;
  const ex = Math.max(bx, Math.min(bx + bw, px)), ey = py < by ? by : py > by + bh ? by + bh : py;
  for (const [col, lw] of [['rgba(255,255,255,.95)', 6], ['#465462', 2.2]]) { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke(); }
  x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(px, py, 9.5, 0, TAU); x.fill(); x.fillStyle = C.dot; x.beginPath(); x.arc(px, py, 6.5, 0, TAU); x.fill();
  x.fillStyle = 'rgba(255,255,255,.92)'; x.shadowColor = 'rgba(28,38,48,.16)'; x.shadowBlur = 14; x.shadowOffsetY = 3; rr(bx, by, bw, bh, 9); x.fill(); x.restore();
  text(str, bx + 15, ty, { size, weight: 600, alpha }); if (sub) text(sub, bx + 15, ty + size * 1.08, { size: size * .76, weight: 500, color: C.sub, alpha }); }
function hilite(px, py, w, h, k, col = C.amber) { if (k <= .004) return; x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = rgba(col, .62); x.fillRect(px - 3, py - 2, (w + 6) * k, h + 4); x.restore(); }
function pill(px, py, w, h, big, bigCol, str, a) { if (a <= .004) return; card(px, py, w, h, { alpha: a, r: h / 2, shadow: .16 }); const bw = text(big, px + 34, py + h / 2 + 17, { size: 48, weight: 800, color: bigCol, alpha: a }); text(str, px + 34 + bw + 18, py + h / 2 + 11, { size: 30, weight: 600, alpha: a }); }
function scribble(px, py, w, a, col = '#1646AA') { if (a <= .004) return; x.save(); x.globalAlpha *= a; x.strokeStyle = col; x.lineWidth = 2.6; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath();
  for (let i = 0; i <= 60; i++) { const u = i / 60; const sx = px + u * w + 7 * Math.sin(u * 23 + .4), sy = py - 13 * (.55 + .45 * Math.sin(u * Math.PI)) * Math.sin(u * 15.5 + .7) - 4 * Math.sin(u * 33 + 1.4); i ? x.lineTo(sx, sy) : x.moveTo(sx, sy); } x.stroke(); x.restore(); }
function loggerIcon(px, py, sc = 1, a = 1) {
  if (a <= .004) return; x.save(); x.globalAlpha *= a; x.translate(px, py); x.scale(sc, sc);
  x.fillStyle = '#0083D6'; rr(-15, 0, 30, 17, 4); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = -10; i <= 10; i += 5) x.fillRect(i - 1, 2, 2, 13);
  x.beginPath(); x.moveTo(-13, 17); x.lineTo(13, 17); x.quadraticCurveTo(34, 38, 31, 66); x.arc(0, 64, 31, .06, Math.PI - .06); x.quadraticCurveTo(-34, 38, -13, 17); x.closePath();
  x.fillStyle = '#F8F9F8'; x.strokeStyle = '#9AA6B8'; x.lineWidth = 2; x.fill(); x.stroke();
  x.fillStyle = '#1D2430'; x.beginPath(); x.arc(0, 64, 20, 0, TAU); x.fill();
  x.strokeStyle = '#3BE08A'; x.lineWidth = 4.5; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(-8, 63); x.lineTo(-2, 70); x.lineTo(9, 56); x.stroke(); x.restore(); }
function ban(px, py, r, a) { if (a <= .004) return; x.save(); x.globalAlpha *= a; x.fillStyle = 'rgba(255,255,255,.78)'; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); x.strokeStyle = '#D6402F'; x.lineWidth = r * .17; x.beginPath(); x.arc(px, py, r, 0, TAU); x.stroke();
  x.beginPath(); x.moveTo(px - r * .7, py - r * .7); x.lineTo(px + r * .7, py + r * .7); x.stroke(); x.restore(); }
function tag3d(px, py, a, col = C.ink, bgc = 'rgba(255,255,255,.86)') { if (a <= .004) return; x.save(); x.globalAlpha = a; x.fillStyle = bgc; rr(px, py, 352, 46, 8); x.fill(); x.strokeStyle = col; x.lineWidth = 2.5; rr(px, py, 352, 46, 8); x.stroke(); x.restore(); text('3D MODEL · NOT BUILT YET', px + 176, py + 31, { size: 19, weight: 800, color: col, align: 'center', ls: 2, alpha: a }); }

// ------------------------------------------------------------------ plates: rendered stills with their camera data
const PL = {}; let VIEW = { k: 1, ox: 0, oy: 0 };
async function loadPlate(n) { PL[n] = { img: await image(`../assets/plates/${n}.png`), meta: await (await fetch(`../assets/plates/${n}.json`)).json() }; }
function plate(name, o = {}) { const { s = 1, fx = null, fy = null, alpha = 1 } = o; const p = PL[name], pw = p.meta.w, ph = p.meta.h; const k = Math.max(W / pw, H / ph) * s;
  let ox = W / 2 - (fx == null ? pw / 2 : fx) * k, oy = H / 2 - (fy == null ? ph / 2 : fy) * k; ox = Math.min(0, Math.max(W - pw * k, ox)); oy = Math.min(0, Math.max(H - ph * k, oy));
  if (alpha > .004) { x.save(); x.globalAlpha = alpha; x.drawImage(p.img, ox, oy, pw * k, ph * k); x.restore(); } VIEW = { k, ox, oy, name }; }
const P2S = (px, py) => [VIEW.ox + px * VIEW.k, VIEW.oy + py * VIEW.k];
const AN = (name, key) => P2S(...PL[name].meta.anchors[key]);
function Hpt(M, u, v) { const w = M[2][0] * u + M[2][1] * v + M[2][2]; return P2S((M[0][0] * u + M[0][1] * v + M[0][2]) / w, (M[1][0] * u + M[1][1] * v + M[1][2]) / w); }
function quadHL(M, r, k, col = C.amber, pad = 3) { if (k <= .004) return; const x1 = r[0] - pad + (r[2] - r[0] + 2 * pad) * k; const q = [Hpt(M, r[0] - pad, r[1] - pad), Hpt(M, x1, r[1] - pad), Hpt(M, x1, r[3] + pad), Hpt(M, r[0] - pad, r[3] + pad)];
  x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = rgba(col, .7); x.beginPath(); q.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fill(); x.restore(); }
function routePath(pts) { x.beginPath(); pts.forEach((p, i) => { const [sx, sy] = P2S(p[0], p[1]); i ? x.lineTo(sx, sy) : x.moveTo(sx, sy); }); }
function flow(name, key, k, t, o = {}) { if (k <= .004) return; const pts = PL[name].meta.routes[key], sc = VIEW.k * PL[name].meta.w / 1920; x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  x.strokeStyle = rgba(o.col || '#2F8FE8', .9 * k); x.lineWidth = 11 * sc; routePath(pts); x.stroke();
  x.setLineDash([14 * sc, 22 * sc]); x.lineDashOffset = -t * 120 * sc; x.strokeStyle = `rgba(255,255,255,${.95 * k})`; x.lineWidth = 4.4 * sc; routePath(pts); x.stroke(); x.restore(); }
function glowRoute(name, key, k, col = C.amber) { if (k <= .004) return; const pts = PL[name].meta.routes[key], sc = VIEW.k * PL[name].meta.w / 1920; x.save(); x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = rgba(col, .5 * k); x.lineWidth = 30 * sc; routePath(pts); x.stroke(); x.restore(); }
// a picture (one of the team's own renders) fitted into a box
async function pic(path, bx, by, bw, bh, o = {}) { const { alpha = 1, cover = false, r = 0, zoom = 1, fx = .5, fy = .5 } = o; if (alpha <= .004) return; const im = await image(path); const k = (cover ? Math.max : Math.min)(bw / im.width, bh / im.height) * zoom;
  const dw = im.width * k, dh = im.height * k; let dx = bx + bw / 2 - dw * fx, dy = by + bh / 2 - dh * fy; if (cover || zoom > 1) { dx = Math.min(bx, Math.max(bx + bw - dw, dx)); dy = Math.min(by, Math.max(by + bh - dh, dy)); }
  x.save(); x.globalAlpha *= alpha; if (cover || zoom > 1 || r) { rr(bx, by, bw, bh, r); x.clip(); } x.drawImage(im, dx, dy, dw, dh); x.restore(); return { k, dx, dy }; }

// ------------------------------------------------------------------ script
const SCENES = [
  { t0: 0, t1: 18.2, n: 1, title: 'A sample from the kitchen' },
  { t0: 18.2, t1: 44, n: 2, title: 'The six-hour rule' },
  { t0: 44, t1: 76, n: 3, title: 'Who checks the six hours?' },
  { t0: 76, t1: 106, n: 4, title: 'How often is a home quiet for six hours?' },
  { t0: 106, t1: 150, n: 5, title: 'The idea: Verax' },
  { t0: 150, t1: 180, n: 6, title: 'Would the pressure drop be big enough?' },
  { t0: 180, t1: 200, n: 7, title: 'What it could claim, and what comes next' },
];
const CAPS = [
  [0.8, 6.6, 'When a city tests tap water for lead, the sample commonly comes from someone’s home.'],
  [7.0, 13.0, 'A resident fills the bottle and signs that the water sat unused for six hours.'],
  [13.4, 18.0, 'The lab can measure the lead. It cannot check the six hours.'],
  [18.4, 25.0, 'The rule: water must stand motionless in the plumbing for at least six hours before the sample.'],
  [25.4, 32.4, 'Often that means overnight. Ten of 15 instruction sheets say no water anywhere in the home.'],
  [32.8, 43.4, 'In a home with a lead service line, the new rule calls for five one-litre bottles in a row. The lab tests the first and the fifth.'],
  [44.4, 50.6, 'Now picture 3 a.m. Someone flushes a toilet, and fresh water moves through the pipes.'],
  [51.0, 61.4, 'By morning the form is still signed. A bottle from a quiet night and one filled three hours after a flush reach the lab with identical paperwork.'],
  [61.8, 68.0, 'These are 15 real instruction sheets: one federal, ten state, four city.'],
  [68.4, 75.4, 'All 15 require at least six hours. None describes a measurement of it.'],
  [76.4, 83.8, 'How often is a home quiet for six hours? Meter records from 31 Utah homes give one answer.'],
  [84.2, 90.2, 'Each row is one night. Each mark is water flowing through the meter.'],
  [90.6, 99.0, 'Out of 2,020 ordinary nights, only 17.7% had six hours in a row with no flow.'],
  [99.4, 105.6, 'Nobody had asked these residents to avoid water. This is the everyday default.'],
  [106.4, 113.8, 'Our design, Verax, is a small logger that screws onto an outdoor spigot, where a garden hose would go.'],
  [114.2, 122.4, 'The night before the test, the resident would screw on the blue ring and open the spigot. That is all.'],
  [122.8, 131.0, 'Inside: a pressure sensor, a Bluetooth logger board, two AAA batteries. A tamper seal would show if it was opened.'],
  [131.4, 140.6, 'Opening any fixture pulls water through pipe the spigot shares. Friction lowers the pressure there, and the logger is designed to record that drop.'],
  [141.0, 150.0, 'The green check means recording. It does not mean the sample is valid. This is a 3D model: nothing has been built yet.'],
  [150.4, 159.4, 'Would the drop be big enough? Calculated for three assumed homes: 0.14 to 1.9 psi per toilet refill.'],
  [159.8, 170.6, 'But the main moves by itself. In two recordings, 0.5 to 1.1 psi dips lasted ten seconds or more in nine of ten windows.'],
  [171.0, 179.6, 'A flush could stand out in some homes and hide in others. A slow trickle would be too small in all three.'],
  [180.0, 188.0, 'So a clean record could not prove no water was used: only that no drop above a stated size was recorded.'],
  [188.4, 193.4, 'Nothing has been tested yet. Next: a pressure gauge on a real spigot.'],
];
const during = (t, i, fin = .5, fout = .5) => ss(CAPS[i][0], CAPS[i][0] + fin, t) * (1 - ss(CAPS[i][1] - fout, CAPS[i][1], t));
function captionBar(t) {
  for (const [a, b, str] of CAPS) { const k = ss(a, a + .35, t) * (1 - ss(b - .3, b, t)); if (k <= .004) continue;
    let size = 44, lines = wrap(str, size, 600, 1500); if (lines.length > 2) { size = 40; lines = wrap(str, size, 600, 1560); }
    const lh = size * 1.3, bh = lines.length * lh + 44, by = 1046 - bh, bw = 1680, bx = (W - bw) / 2;
    card(bx, by, bw, bh, { alpha: k * .97, r: 22, shadow: .22 });
    x.save(); x.globalAlpha = k; x.fillStyle = C.cobalt; rr(bx, by + 18, 7, bh - 36, 3.5); x.fill(); x.restore();
    lines.forEach((l, i) => text(l, W / 2, by + 22 + size * .98 + i * lh, { size, weight: 600, align: 'center', alpha: k })); }
}
function chrome(t) {
  const sc = SCENES.find(s => t >= s.t0 && t < s.t1) || SCENES[SCENES.length - 1]; const k = ss(sc.t0 + .1, sc.t0 + .7, t) * (1 - ss(sc.t1 - .5, sc.t1, t)) * (t < 193.6 ? 1 : 0);
  x.save(); x.font = `700 30px ${F}`; const tw = x.measureText(sc.title).width; x.restore();
  card(40, 34, tw + 112, 64, { alpha: k * .94, r: 32, shadow: .16 });
  x.save(); x.globalAlpha = k; x.fillStyle = C.cobalt; x.beginPath(); x.arc(76, 66, 22, 0, TAU); x.fill(); x.restore();
  text(String(sc.n), 76, 76, { size: 26, weight: 800, color: '#FFFFFF', align: 'center', alpha: k }); text(sc.title, 112, 77, { size: 30, weight: 700, alpha: k });
  x.save(); x.fillStyle = 'rgba(28,38,48,.10)'; x.fillRect(0, 0, W, 6); x.fillStyle = C.cobalt; x.fillRect(0, 0, W * t / DUR, 6); x.restore();
  const va = t < 193.6 ? .94 : 0; card(W - 236, 34, 196, 64, { alpha: va, r: 32, shadow: .16 });
  text('VERAX', W - 138, 68, { size: 22, weight: 800, align: 'center', ls: 5, alpha: va }); text('DRAFT CUT 3', W - 138, 87, { size: 11, weight: 700, color: C.sub, align: 'center', ls: 2.2, alpha: va });
}
