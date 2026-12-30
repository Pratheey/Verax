// Cut 3 scenes: rendered plates with animation on top, and the team's own renders for the model tour.
const TEAM = '../assets/team/';
function Hraw(M, u, v) { const w = M[2][0] * u + M[2][1] * v + M[2][2]; return [(M[0][0] * u + M[0][1] * v + M[0][2]) / w, (M[1][0] * u + M[1][1] * v + M[1][2]) / w]; }
function quoteCard(px, py, w, quote, source, a, o = {}) { if (a <= .004) return; const size = o.size || 30; const lines = wrap(quote, size, 600, w - 84); const h = lines.length * size * 1.34 + 92;
  card(px, py, w, h, { alpha: a }); x.save(); x.globalAlpha = a; x.fillStyle = C.amber; rr(px + 24, py + 26, 7, h - 52, 3.5); x.fill(); x.restore();
  lines.forEach((l, i) => text(l, px + 50, py + 30 + size + i * size * 1.34, { size, weight: 600, alpha: a })); text(source, px + 50, py + h - 26, { size: 20, weight: 600, color: C.sub, alpha: a }); }
function clockCard(px, py, min, a, o = {}) { if (a <= .004) return; const m = Math.floor(min); let h = 22 + Math.floor(m / 60); const pm = h < 24; h %= 24; const h12 = h % 12 === 0 ? 12 : h % 12; const hm = `${h12}:${String(m % 60).padStart(2, '0')}`;
  card(px, py, 380, o.bar === false ? 120 : 232, { alpha: a }); const tw = text(hm, px + 32, py + 80, { size: 66, weight: 700, alpha: a }); text(pm ? 'PM' : 'AM', px + 42 + tw, py + 80, { size: 28, weight: 700, color: C.sub, alpha: a });
  if (o.bar === false) return; text('SINCE WATER WAS LAST USED', px + 32, py + 120, { size: 14.5, weight: 700, color: C.sub, ls: 1.5, alpha: a });
  const hrs = min / 60, done = hrs >= 6; text(`${Math.floor(hrs)} h ${String(m % 60).padStart(2, '0')} min`, px + 32, py + 164, { size: 34, weight: 700, color: done ? C.green : C.ink, alpha: a });
  x.save(); x.globalAlpha = a; x.fillStyle = '#E3E8EF'; rr(px + 32, py + 184, 316, 14, 7); x.fill(); x.fillStyle = done ? C.green : C.cobalt; rr(px + 32, py + 184, Math.max(14, 316 * Math.min(1, hrs / 7)), 14, 7); x.fill(); x.fillStyle = C.ink; x.fillRect(px + 32 + 316 * 6 / 7 - 1.5, py + 178, 3, 26); x.restore();
  text('6 h', px + 32 + 316 * 6 / 7, py + 222, { size: 15, weight: 700, color: C.sub, align: 'center', alpha: a }); }
function numDot(px, py, n, a, col = C.cobalt, r = 24) { if (a <= .004) return; x.save(); x.globalAlpha = a; x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(px, py, r + 4, 0, TAU); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); x.restore(); text(String(n), px, py + r * .38, { size: r * 1.1, weight: 800, color: '#FFFFFF', align: 'center', alpha: a }); }
const SHORTN = { 16: 'U.S. EPA', 17: 'New York City', 18: 'Denver Water', 19: 'Cleveland Water', 20: 'Grand Rapids', 21: 'Kentucky', 22: 'Minnesota', 23: 'Texas', 24: 'Maryland', 25: 'North Carolina', 26: 'Nebraska', 27: 'New Mexico', 28: 'Vermont', 29: 'Alaska', 30: 'North Dakota' };

// ---------------------------------------------------------------- 1. kitchen and form
function sceneOpen(t) {
  if (t < 7.3) { const s = lerp(1.0, 1.1, eio(cl(t / 7))); const b = PL.kitchen.meta.anchors.bottle; plate('kitchen', { s, fx: lerp(960, b[0], .5), fy: lerp(540, b[1], .35) }); plate('kitchen_run', { s, fx: lerp(960, b[0], .5), fy: lerp(540, b[1], .35), alpha: ss(1.5, 2.3, t) });
    const a = ss(2.6, 3.3, t) * (1 - ss(6.2, 6.7, t)); let p = AN('kitchen', 'bottle'); callout('Sample bottle', p[0] - 470, p[1] + 30, p[0] - 30, p[1] + 10, { alpha: a, sub: 'one litre' }); p = AN('kitchen', 'tap'); callout('Kitchen tap', p[0] + 150, p[1] - 70, p[0] + 10, p[1] - 6, { alpha: a }); }
  if (t > 6.6) { const M = PL.form.meta.H.page, sg = Hraw(M, 640, 1660), k = eio(ss(13.2, 17.4, t)); const s = lerp(lerp(1.0, 1.06, cl((t - 6.6) / 6.6)), 1.38, k);
    plate('form', { s, fx: lerp(960, sg[0], k), fy: lerp(540, sg[1] + 40, k), alpha: ss(6.6, 7.3, t) });
    if (t > 7.3) { quadHL(M, [189, 1388, 433, 1417], ss(8.0, 8.9, t)); quadHL(M, [189, 1578, 1410, 1608], ss(9.5, 11.0, t));
      const n = Math.floor(160 * eio(ss(11.2, 12.9, t))); if (n > 1) { x.save(); x.strokeStyle = '#1646AA'; x.lineWidth = 3.4 * VIEW.k; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath();
        for (let i = 0; i <= n; i++) { const u = i / 160; const [sx, sy] = Hpt(M, 400 + u * 440 + 9 * Math.sin(u * 23 + .4), 1688 - 25 * (.55 + .45 * Math.sin(u * Math.PI)) * Math.sin(u * 15.5 + .7) - 7 * Math.sin(u * 33 + 1.4)); i ? x.lineTo(sx, sy) : x.moveTo(sx, sy); } x.stroke(); x.restore(); }
      const a1 = ss(8.4, 9.0, t) * (1 - ss(12.9, 13.4, t)); let p = Hpt(M, 433, 1402); callout('The resident writes the times', p[0] + 330, p[1] - 150, p[0] + 6, p[1], { alpha: a1 });
      const a2 = ss(14.2, 14.9, t) * (1 - ss(17.6, 18.1, t)); p = Hpt(M, 850, 1682); callout('The resident’s signature', p[0] + 110, p[1] - 150, p[0], p[1], { alpha: a2, sub: 'attested, not observed' });
      const la = ss(7.4, 8.0, t) * (1 - ss(17.6, 18.1, t)); card(40, 112, 470, 50, { alpha: la * .94, r: 25 }); text('Real document: U.S. EPA template', 64, 146, { size: 22, weight: 700, color: C.sub, alpha: la }); } }
}

// ---------------------------------------------------------------- 2. the rule: night, then five bottles
function sceneRule(t) {
  if (t < 33.2) { const s = lerp(1.0, 1.05, cl((t - 18) / 15)); const o = { s, fx: 1300, fy: 650 }; plate('house_day', { ...o, alpha: ss(18.0, 18.7, t) }); plate('house_night', { ...o, alpha: ss(19.8, 22.8, t) });
    quoteCard(60, 150, 600, '“Have stood motionless in the plumbing system and/or service line for at least six hours.”', 'U.S. EPA fact sheet, Lead and Copper Rule Improvements (2024)', during(t, 3, .6, .5));
    quoteCard(60, 150, 600, '“Do not use any water in your home (e.g., drinking, cooking, washing, flushing toilets) for at least 6 hours before collecting your sample”', 'Kentucky Division of Water, sampling instructions', during(t, 4, .6, .5), { size: 26 });
    const min = t < 25.6 ? 0 : Math.min(360, 360 * (t - 25.6) / 6.4); clockCard(60, 452, min, ss(21.6, 22.4, t) * (1 - ss(32.5, 33.0, t)));
    const ba = ss(26.2, 27.0, t) * (1 - ss(32.2, 32.8, t)); for (const k of ['faucet', 'toilet', 'shower']) { const p = AN('house_night', k); ban(p[0], p[1] + (k === 'shower' ? 34 : 0), 44, ba); }
    const wa = ss(22.8, 23.5, t) * (1 - ss(25.0, 25.5, t)); const p = AN('house_night', 'joint'); callout('Water standing still in the pipes', p[0] + 90, p[1] - 150, p[0], p[1] + 80, { alpha: wa }); }
  if (t > 32.6) { const s = lerp(1.0, 1.07, cl((t - 32.6) / 11.6)); plate('bottles5', { s, fy: 430, alpha: ss(32.6, 33.3, t) }); const U = VIEW.k * PL.bottles5.meta.w / 1920;
    for (let i = 1; i <= 5; i++) { const p = AN('bottles5', 'b' + i); numDot(p[0], p[1] - 46 * U, i, ss(33.5 + i * .32, 33.9 + i * .32, t) * (1 - ss(43.6, 44.1, t)) * (i === 1 || i === 5 ? 1 : 1 - ss(38.2, 38.8, t)), (i === 1 || i === 5) && t > 37.4 ? C.amberD : C.cobalt); }
    const ha = ss(37.4, 38.2, t) * (1 - ss(43.6, 44.1, t)); for (const i of [1, 5]) { const c = AN('bottles5', 'c' + i), tp = AN('bottles5', 't' + i), g = AN('bottles5', 'g' + i); x.save(); x.globalAlpha = ha; x.strokeStyle = C.amber; x.lineWidth = 9; rr(c[0] - 132 * U, tp[1] - 26 * U, 264 * U, g[1] - tp[1] + 70 * U, 30); x.stroke(); x.restore(); }
    pill(590, 112, 740, 84, '1 and 5', C.amberD, 'are tested for lead', ha * ss(38.8, 39.5, t));
    text('Homes with a lead service line: first- and fifth-litre samples', 960, 236, { size: 24, weight: 600, color: C.sub, align: 'center', alpha: ha * ss(39.4, 40.1, t), halo: .8 }); }
}

// ---------------------------------------------------------------- 3. the flush, the paperwork, the fifteen sheets
function sceneCheck(t) {
  if (t < 51.4) { const s = lerp(1.06, 1.16, cl((t - 44) / 7)); const o = { s, fx: 1420, fy: 590 }; plate('house_night', o); plate('house_flush', { ...o, alpha: ss(45.2, 45.9, t) });
    clockCard(60, 150, 300, ss(44.2, 44.9, t) * (1 - ss(50.6, 51.2, t)), { bar: false });
    const fl = ss(46.2, 46.8, t) * (1 - ss(50.4, 51.0, t)); flow('house_flush', 'toilet', fl, t);
    const p = AN('house_flush', 'toilet'); callout('Toilet flushed', p[0] + 150, p[1] - 150, p[0] + 10, p[1], { alpha: fl }); text('Example', 92, 300, { size: 24, weight: 700, color: C.sub, alpha: ss(44.6, 45.2, t) * (1 - ss(50.6, 51.2, t)), halo: .7 }); }
  if (t > 50.8 && t < 62.2) { plate('twoforms', { s: lerp(1.0, 1.05, cl((t - 50.8) / 11)), alpha: ss(50.8, 51.5, t) });
    const labs = [['Home 1', 'Example: no water all night'], ['Home 2', 'Example: a flush at 3:00 AM']];
    labs.forEach(([a, b], j) => { const k = ss(51.8 + j * 1.5, 52.5 + j * 1.5, t) * (1 - ss(61.2, 61.8, t)); const p = AN('twoforms', 'bot' + j); const cx0 = p[0] + 150; card(cx0 - 250, 108, 500, 116, { alpha: k }); text(a, cx0 - 220, 158, { size: 34, weight: 800, alpha: k }); text(b, cx0 - 220, 198, { size: 25, weight: 600, color: j ? C.amberD : C.sub, alpha: k }); });
    const e = ss(56.4, 57.1, t) * (1 - ss(61.2, 61.8, t)); const m = AN('twoforms', 'mid'); x.save(); x.globalAlpha = e; x.fillStyle = C.ink; x.beginPath(); x.arc(m[0], m[1] - 40, 46, 0, TAU); x.fill(); x.restore(); text('=', m[0], m[1] - 18, { size: 64, weight: 800, color: '#FFFFFF', align: 'center', alpha: e });
    text('Identical paperwork', m[0], m[1] + 60, { size: 32, weight: 800, align: 'center', alpha: e * ss(57.0, 57.6, t), halo: .85 }); }
  if (t > 61.6) { plate('sheets', { s: lerp(1.0, 1.04, cl((t - 61.6) / 14)), fy: 610, alpha: ss(61.6, 62.3, t) }); const Hs = PL.sheets.meta.H; const hk = ss(68.6, 70.0, t);
    DOCS.thumbs.forEach((d, i) => { const M = Hs[String(d.id)]; const a = ss(62.4 + i * .16, 62.9 + i * .16, t); const p = Hpt(M, d.w / 2, d.h + 46); text(SHORTN[d.id], p[0], p[1], { size: 21, weight: 700, color: C.ink, align: 'center', alpha: a, halo: .7 });
      for (const r of d.q1_rects || []) { quadHL(M, r, hk, C.amber, 6); if (hk > .5) { const q = [Hpt(M, r[0] - 8, r[1] - 8), Hpt(M, r[2] + 8, r[1] - 8), Hpt(M, r[2] + 8, r[3] + 8), Hpt(M, r[0] - 8, r[3] + 8)]; x.save(); x.globalAlpha = (hk - .5) * 2; x.strokeStyle = C.amberD; x.lineWidth = 2.5; x.beginPath(); q.forEach((v, j) => j ? x.lineTo(v[0], v[1]) : x.moveTo(v[0], v[1])); x.closePath(); x.stroke(); x.restore(); } } });
    pill(250, 782, 700, 84, '15 of 15', C.green, 'require at least six hours', ss(69.2, 69.9, t)); pill(990, 782, 700, 84, '0 of 15', C.red, 'describe a measurement of it', ss(71.4, 72.1, t)); }
}

// ---------------------------------------------------------------- 5. the model tour, with the team's own renders
function miniGraph(px, py, w, h, u, a) { if (a <= .004) return; card(px, py, w, h, { alpha: a }); text('Pressure at the spigot', px + 28, py + 48, { size: 26, weight: 800, alpha: a });
  const gx = px + 30, gy = py + 76, gw = w - 60, gh = h - 150; x.save(); x.globalAlpha = a; x.fillStyle = '#EEF2F7'; x.fillRect(gx, gy, gw, gh); x.strokeStyle = C.cobalt; x.lineWidth = 4; x.lineJoin = 'round'; x.beginPath();
  const now = cl(u); for (let i = 0; i <= 200; i++) { const v = i / 200; if (v > now) break; const dip = ss(.22, .27, v) * (1 - ss(.74, .82, v)); const yy = gy + gh * (.26 + .46 * dip); i ? x.lineTo(gx + gw * v, yy) : x.moveTo(gx + gw * v, yy); } x.stroke();
  x.fillStyle = C.cobalt; const dn = ss(.22, .27, now) * (1 - ss(.74, .82, now)); x.beginPath(); x.arc(gx + gw * now, gy + gh * (.26 + .46 * dn), 7, 0, TAU); x.fill(); x.restore();
  text('toilet refilling', gx + gw * .5, gy + gh * .26 - 12, { size: 19, weight: 700, color: C.amberD, align: 'center', alpha: a * ss(.24, .32, now) }); text('Illustration of the idea. Not a measurement.', px + 28, py + h - 26, { size: 18, weight: 700, color: C.red, alpha: a }); }
async function sceneModel(t) {
  if (t < 114.3) { const sa = ss(109.6, 110.3, t);
    if (sa < 1) await pic(TEAM + 'spigot.png', 1100, 112, 750, 750, { alpha: ss(106.0, 106.7, t), cover: true, r: 18, zoom: lerp(1, 1.06, cl((t - 106) / 4)) });
    if (sa > 0) { const f = Math.max(1, Math.min(150, 1 + Math.round((t - 109.6) * 30))); card(840, 176, 1010, 568, { alpha: sa, r: 18 }); x.save(); x.globalAlpha = sa; rr(840, 176, 1010, 568, 18); x.clip(); x.drawImage(await image(`../assets/spin/${pad3(f)}.jpg`), 840, 176, 1010, 568); x.restore(); }
    const a = ss(106.3, 107.0, t) * (1 - ss(113.7, 114.2, t)); text('Verax', 90, 330, { size: 120, weight: 800, alpha: a }); para('A pressure logger that screws onto the outdoor spigot.', 94, 410, { size: 40, weight: 600, color: C.sub, maxW: 680, alpha: a });
    text('Render by the Verax team', 94, 590, { size: 22, weight: 600, color: C.sub, alpha: a }); }
  else if (t < 122.7) { const z = eio(ss(117.0, 119.2, t)); await pic(TEAM + 'kit.png', 285, 0, 1350, 1080, { alpha: ss(114.0, 114.7, t), cover: true, zoom: lerp(1, 2.05, z), fx: lerp(.5, .676, z), fy: lerp(.5, .70, z) });
    const a = ss(114.6, 115.3, t) * (1 - ss(116.6, 117.2, t)); card(40, 176, 430, 150, { alpha: a }); para('The kit: sample bottle, logger and instruction card.', 68, 230, { size: 28, weight: 700, maxW: 380, alpha: a }); text('Render by the Verax team', 68, 308, { size: 18, weight: 600, color: C.sub, alpha: a }); }
  else if (t < 131.3) { const a0 = 1 - ss(124.8, 125.4, t), a1 = ss(124.8, 125.4, t) * (1 - ss(128.0, 128.6, t)), a2 = ss(128.0, 128.6, t);
    if (a0 > .004) { const f = Math.max(1, Math.min(295, 120 + Math.round((t - 122.5) * 62))); x.save(); x.globalAlpha = a0 * ss(122.5, 123.0, t); x.drawImage(await image(`../assets/explode/${pad3(f)}.jpg`), 0, 0, W, H); x.restore(); }
    await pic(TEAM + 'exploded_labeled.png', 150, 96, 1620, 790, { alpha: a1, r: 14 }); const v = await pic(TEAM + 'section.png', 430, 96, 1053, 790, { alpha: a2, r: 14 });
    if (v) { const Q = (u, w) => [v.dx + u * v.k, v.dy + w * v.k]; let q = Q(1000, 490); callout('Pressure sensor', q[0] + 330, q[1] - 60, q[0], q[1], { alpha: a2 * ss(128.4, 129.0, t) }); q = Q(1083, 812); callout('Bluetooth logger board', q[0] + 300, q[1] + 30, q[0], q[1], { alpha: a2 * ss(128.9, 129.5, t) }); q = Q(945, 918); callout('Two AAA batteries', q[0] - 330, q[1] + 40, q[0], q[1], { alpha: a2 * ss(129.4, 130.0, t), align: 'right' }); } }
  else if (t < 140.9) { const s = lerp(1.08, 1.16, cl((t - 131.2) / 9.6)); plate('house_day', { s, fx: 1160, fy: 690, alpha: ss(131.2, 131.9, t) });
    const fl = ss(133.0, 133.6, t) * (1 - ss(139.6, 140.3, t)); glowRoute('house_day', 'shared', fl); flow('house_day', 'toilet', fl, t);
    let p = AN('house_day', 'toilet'); callout('Toilet flushed', p[0] + 160, p[1] - 160, p[0] + 10, p[1], { alpha: fl }); p = AN('house_day', 'service'); callout('Pipe shared with the spigot', p[0] - 470, p[1] - 150, p[0], p[1] - 4, { alpha: fl, sub: 'friction lowers the pressure here' });
    p = AN('house_day', 'logger'); callout('Logger', p[0] - 250, p[1] - 150, p[0] - 4, p[1], { alpha: ss(132.0, 132.7, t) * (1 - ss(140.0, 140.5, t)) });
    miniGraph(40, 176, 450, 330, (t - 133.2) / 6.4, ss(132.6, 133.3, t) * (1 - ss(140.0, 140.5, t))); }
  else { const a0 = ss(140.8, 141.5, t) * (1 - ss(144.8, 145.4, t)), a1 = ss(144.8, 145.5, t);
    await pic(TEAM + 'states.png', 110, 110, 1700, 780, { alpha: a0, r: 14 });
    await pic(TEAM + 'night.png', 1090, 112, 750, 750, { alpha: a1, cover: true, r: 18, zoom: lerp(1, 1.05, cl((t - 145) / 5)) });
    para('Green check = recording.', 90, 300, { size: 62, weight: 800, maxW: 880, lh: 1.15, alpha: a1 }); para('It does not mean the sample is valid.', 92, 390, { size: 38, weight: 600, color: C.sub, maxW: 860, alpha: a1 * ss(145.8, 146.4, t) });
    text('Nothing has been built yet.', 94, 500, { size: 38, weight: 800, color: C.red, alpha: a1 * ss(147.4, 148.0, t) }); text('Renders by the Verax team', 94, 560, { size: 22, weight: 600, color: C.sub, alpha: a1 }); }
}

// ---------------------------------------------------------------- frame
const dataT = t => (t < 97 ? t : t - 1.6);
const calcT = t => (t < 159.6 ? 138.4 + (t - 150.4) * (15.0 / 9.2) : t < 170.8 ? 153.6 + (t - 159.6) * (12.2 / 11.2) : 165.8 + (t - 170.8) * (8.2 / 9.2));
const closeT = t => (t < 188.2 ? t - 6 : t < 193.6 ? 182.2 + (t - 188.2) * (9.6 / 5.4) : 192 + (t - 193.6) * (8 / 6.4));
async function renderFrame(f) {
  const t = f / FPS; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; bgStudio();
  if (t < 18.5) sceneOpen(t); if (t >= 18.0 && t < 44.2) sceneRule(t); if (t >= 44 && t < 76.2) sceneCheck(t);
  if (t >= 76 && t < 106) await sceneData(dataT(t)); if (t >= 106 && t < 150.2) await sceneModel(t);
  if (t >= 150.2 && t < 180) await sceneCalc(calcT(t)); if (t >= 180) { const end = t > 193.6; if (end) { x.save(); x.translate(0, 130); } await sceneClose(closeT(t)); if (end) { x.restore(); await pic(TEAM + 'hero.png', 795, 76, 330, 330, { alpha: ss(193.8, 194.6, t) * (1 - ss(199, 200, t)), cover: true, r: 165 }); } }
  for (const b of [76, 106, 150.2, 180]) { const d = Math.abs(t - b); if (d < .3) bgStudio(1 - d / .3); }
  if (t < .6) bgStudio(1 - t / .6);
  tag3d(40, 112, ss(106.4, 107.0, t) * (1 - ss(149.6, 150.1, t)));
  chrome(t); captionBar(t); return true;
}
window.renderFrame = renderFrame;
window.ready = (async () => { for (const w of [500, 600, 700, 800]) await document.fonts.load(`${w} 40px ${F}`); await document.fonts.ready;
  DOCS = await (await fetch('../assets/docs/docs.json')).json(); NIGHTS = await (await fetch('../assets/data/nights.json')).json(); MAINS = await (await fetch('../assets/data/mains.json')).json();
  for (const n of ['kitchen', 'kitchen_run', 'form', 'house_day', 'house_night', 'house_flush', 'bottles5', 'twoforms', 'sheets']) await loadPlate(n);
  return true; })();
