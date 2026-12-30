// Sections 3 to 7.
const SHORT = { 16: 'U.S. EPA', 17: 'New York City', 18: 'Denver Water', 19: 'Cleveland Water', 20: 'Grand Rapids', 21: 'Kentucky', 22: 'Minnesota', 23: 'Texas', 24: 'Maryland', 25: 'North Carolina', 26: 'Nebraska', 27: 'New Mexico', 28: 'Vermont', 29: 'Alaska', 30: 'North Dakota' };
function hilite(px, py, w, h, k, col = C.amber) { if (k <= .004) return; x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = rgba(col, .62); x.fillRect(px - 3, py - 2, (w + 6) * k, h + 4); x.restore(); }
function pill(px, py, w, h, big, bigCol, str, a) { if (a <= .004) return; card(px, py, w, h, { alpha: a, r: h / 2, shadow: .14 }); const bw = text(big, px + 34, py + h / 2 + 17, { size: 48, weight: 800, color: bigCol, alpha: a }); text(str, px + 34 + bw + 18, py + h / 2 + 11, { size: 30, weight: 600, alpha: a }); }
function scribble(px, py, w, a, col = C.cobalt) { if (a <= .004) return; x.save(); x.globalAlpha *= a; x.strokeStyle = col; x.lineWidth = 2.6; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath();
  for (let i = 0; i <= 60; i++) { const u = i / 60; const sx = px + u * w + 7 * Math.sin(u * 23 + .4), sy = py - 13 * (.55 + .45 * Math.sin(u * Math.PI)) * Math.sin(u * 15.5 + .7) - 4 * Math.sin(u * 33 + 1.4); i ? x.lineTo(sx, sy) : x.moveTo(sx, sy); } x.stroke(); x.restore(); }

// ---------------------------------------------------------------- 4. real meter data
let BARCODE = null;
function buildBarcode() { const nights = NIGHTS.nights, per = 674, cw = 384, c = document.createElement('canvas'); c.width = cw * 3; c.height = per; const k = c.getContext('2d');
  nights.forEach((n, i) => { const col = Math.floor(i / per), row = i % per; k.fillStyle = n.quiet6 ? '#DDF3E6' : '#FFFFFF'; k.fillRect(col * cw, row, cw, 1); k.fillStyle = n.quiet6 ? '#1F8A58' : C.cobalt; for (let b = 0; b < 96; b++) if (n.bins[b] === '1') k.fillRect(col * cw + b * 4, row, 4, 1); }); BARCODE = c; }
async function sceneData(t) {
  if (!NIGHTS) return false; if (!BARCODE) buildBarcode(); const ex = NIGHTS.example;
  const ea = 1 - ss(83.8, 84.4, t), ba = ss(84.0, 84.6, t);
  const src = 'Data: Bastidas Pacheco, Atallah & Horsburgh (2023), HydroShare, CC BY 4.0. Analysis from the team’s research brief.';
  if (ea > .004) { card(120, 150, 1680, 690, { alpha: ea }); text('One real night in one home', 180, 222, { size: 40, weight: 800, alpha: ea });
    text('Water-meter record, one reading every four seconds. Clocks may be an hour off.', 180, 266, { size: 25, weight: 500, color: C.sub, alpha: ea });
    const ax = 220, aw = 1480, ay = 656, X = s => ax + aw * s / 28800; x.save(); x.globalAlpha = ea; x.fillStyle = '#E9EDF3'; x.fillRect(ax, ay - 250, aw, 250); x.fillStyle = C.ink; x.fillRect(ax, ay, aw, 3);
    for (let h = 0; h <= 8; h++) { x.fillRect(X(h * 3600) - 1, ay, 2, 12); x.fillStyle = 'rgba(20,35,59,.08)'; x.fillRect(X(h * 3600) - 1, ay - 250, 2, 250); x.fillStyle = C.ink; } x.restore();
    ['10 PM', '11 PM', '12 AM', '1 AM', '2 AM', '3 AM', '4 AM', '5 AM', '6 AM'].forEach((s, i) => text(s, X(i * 3600), ay + 44, { size: 22, weight: 600, color: C.sub, align: 'center', alpha: ea }));
    ex.runs.forEach((r, i) => { const k = ss(77.6 + i * .28, 78.1 + i * .28, t); const hgt = (34 + 170 * Math.sqrt(r.gal / 2)) * k; x.save(); x.globalAlpha = ea; x.fillStyle = C.cobalt; rr(X(r.start_s) - 3, ay - hgt, Math.max(7, aw * r.dur_s / 28800), hgt, 3); x.fill(); x.restore();
      if (r.gal >= 1) text(r.gal.toFixed(1) + ' gal', X(r.start_s) + 2, ay - hgt - 14, { size: 22, weight: 700, color: C.cobalt, align: 'center', alpha: ea * k }); });
    const ga = ea * ss(80.2, 81.0, t), g0 = X(ex.gap_start_s) + 4, g1 = X(ex.gap_end_s) - 8; x.save(); x.globalAlpha = ga; x.strokeStyle = C.green; x.lineWidth = 4; x.beginPath(); x.moveTo(g0, ay - 300); x.lineTo(g0, ay - 318); x.lineTo(g1, ay - 318); x.lineTo(g1, ay - 300); x.stroke(); x.restore();
    const gm = Math.floor(ex.gap_end_s - ex.gap_start_s) / 60; text(`Longest stretch with no flow: ${Math.floor(gm / 60)} h ${Math.floor(gm % 60)} min`, (g0 + g1) / 2, ay - 334, { size: 26, weight: 700, color: C.green, align: 'center', alpha: ga });
    text('Each bar is water flowing through the meter. Total for the night: ' + ex.gallons.toFixed(1) + ' gallons.', 220, ay + 96, { size: 23, weight: 500, color: C.sub, alpha: ea });
    text(src, 220, ay + 152, { size: 18, weight: 500, color: C.sub, alpha: ea }); }
  if (ba > .004) { const per = 674, cw = 384, gx = 36, x0 = 110, y0 = 168; const shown = Math.round(ss(84.4, 88.6, t) * NIGHTS.nights.length); const qk = ss(90.9, 91.9, t), nq = NIGHTS.n_quiet6;
    for (let c = 0; c < 3; c++) { const px = x0 + c * (cw + gx); const rows = Math.max(0, Math.min(per, shown - c * per)); x.save(); x.globalAlpha = ba; x.fillStyle = '#E4E9F0'; x.fillRect(px, y0, cw, per); if (rows > 0) x.drawImage(BARCODE, c * cw, 0, cw, rows, px, y0, cw, rows); x.restore();
      text('10 PM', px, y0 - 12, { size: 17, weight: 700, color: C.sub, alpha: ba }); text('6 AM', px + cw, y0 - 12, { size: 17, weight: 700, color: C.sub, align: 'right', alpha: ba }); text('2 AM', px + cw / 2, y0 - 12, { size: 17, weight: 700, color: C.sub, align: 'center', alpha: ba }); }
    x.save(); x.globalAlpha = ba * qk; x.strokeStyle = C.green; x.lineWidth = 5; x.strokeRect(x0 - 5, y0 - 3, cw + 10, nq + 6); x.restore();
    const rx = 1410; card(rx, 168, 440, 674, { alpha: ba });
    text('2,020 nights', rx + 36, 232, { size: 40, weight: 800, alpha: ba }); para('31 homes in Utah. One row per night, sorted from the longest quiet stretch to the shortest.', rx + 36, 276, { size: 22, weight: 500, color: C.sub, maxW: 370, alpha: ba });
    x.save(); x.globalAlpha = ba; x.fillStyle = C.cobalt; x.fillRect(rx + 36, 396, 34, 8); x.fillStyle = '#DDF3E6'; x.fillRect(rx + 36, 432, 34, 16); x.fillStyle = '#1F8A58'; x.fillRect(rx + 44, 436, 10, 8); x.restore();
    text('water flowing through the meter', rx + 84, 408, { size: 20, weight: 600, alpha: ba }); text('a night with six hours of no flow', rx + 84, 448, { size: 20, weight: 600, alpha: ba });
    text((NIGHTS.share_quiet6_pct * qk).toFixed(1) + '%', rx + 36, 590, { size: 104, weight: 800, color: C.green, alpha: ba * qk });
    para(`${nq} of 2,020 nights had six hours in a row with no flow.`, rx + 36, 640, { size: 25, weight: 600, maxW: 370, alpha: ba * qk });
    para('Ordinary nights: no one had been asked to avoid water.', rx + 36, 742, { size: 22, weight: 600, color: C.amberD, maxW: 370, alpha: ba * ss(97.8, 98.6, t) });
    text(src, x0, 866, { size: 17, weight: 500, color: C.sub, alpha: ba }); }
  return false;
}

// ---------------------------------------------------------------- 6. would it work?
const USES = [['Toilet refill', .136, 1.889], ['Shower', .0947, 1.344], ['Faucet', .0129, .2461], ['Slow trickle', .00175, .0305]];
async function sceneCalc(t) {
  const A1 = 1 - ss(153.3, 153.9, t), A2 = ss(153.6, 154.2, t) * (1 - ss(165.5, 166.1, t)), A3 = ss(165.8, 166.4, t);
  if (A1 > .004) { const homes = [['Home A', '20 ft of shared 1-inch copper, multi-jet meter', 20, 24, '#B87333', .136], ['Home B', '60 ft of shared 3/4-inch copper, disk meter', 60, 17, '#B87333', .744], ['Home C', '100 ft of shared 3/4-inch PEX, disk meter', 100, 17, '#4D86B8', 1.889]];
    text('Three assumed homes', 110, 196, { size: 38, weight: 800, alpha: A1 }); text('Calculated drop at the spigot for one toilet refill', 1150, 196, { size: 27, weight: 700, alpha: A1 * ss(145.9, 146.6, t) });
    const bx = 1150, ppp = 330; x.save(); x.globalAlpha = A1 * ss(145.9, 146.6, t); x.fillStyle = C.ink; x.fillRect(bx, 770, ppp * 2, 2); for (let v = 0; v <= 2.001; v += .5) x.fillRect(bx + v * ppp - 1, 770, 2, 10); x.restore();
    for (let v = 0; v <= 2.001; v += .5) text(v.toFixed(1), bx + v * ppp, 806, { size: 20, weight: 600, color: C.sub, align: 'center', alpha: A1 * ss(145.9, 146.6, t) }); text('psi', bx + 2 * ppp + 44, 806, { size: 20, weight: 600, color: C.sub, alpha: A1 * ss(145.9, 146.6, t) });
    homes.forEach(([nm, desc, ft, th, col, psi], i) => { const a = A1 * ss(138.8 + i * .9, 139.5 + i * .9, t), y = 320 + i * 170; card(90, y - 78, 980, 146, { alpha: a, shadow: .1 });
      text(nm, 124, y - 22, { size: 34, weight: 800, alpha: a }); text(desc, 124, y + 22, { size: 22, weight: 500, color: C.sub, alpha: a });
      const px0 = 660, len = ft * 3.3; x.save(); x.globalAlpha = a; x.lineCap = 'butt'; x.strokeStyle = col; x.lineWidth = th; x.beginPath(); x.moveTo(px0, y - 16); x.lineTo(px0 + len, y - 16); x.stroke(); x.strokeStyle = C.water; x.lineWidth = th - 8; x.beginPath(); x.moveTo(px0, y - 16); x.lineTo(px0 + len, y - 16); x.stroke();
      x.fillStyle = C.water; x.strokeStyle = '#2D3A55'; x.lineWidth = 5; x.beginPath(); x.arc(px0, y - 16, 19, 0, TAU); x.fill(); x.stroke(); x.restore(); loggerIcon(px0 + len + 20, y - 54, .62, a);
      const k = eio(ss(146.2 + i * .8, 147.4 + i * .8, t)); x.save(); x.globalAlpha = A1; x.fillStyle = C.cobalt; if (k > 0) { rr(bx, y - 40, Math.max(6, psi * ppp * k), 48, 8); x.fill(); } x.restore();
      text((psi * k).toFixed(psi < 1 ? 2 : 1) + ' psi', bx + psi * ppp * k + 16, y - 4, { size: 30, weight: 800, color: C.cobalt, alpha: A1 * ss(146.2 + i * .8, 146.8 + i * .8, t) }); });
    text('Calculated from plumbing-code friction charts. Not measured.', 110, 806, { size: 22, weight: 700, color: C.red, alpha: A1 * ss(141.5, 142.2, t) }); }
  if (A2 > .004 && MAINS) { const p = MAINS.psi, gx = 250, gw = 1460, gy = 296, gh = 400, lo = 64, hi = 87, Y = v => gy + gh * (hi - v) / (hi - lo), X = i => gx + gw * i / (p.length - 1);
    card(110, 150, 1700, 700, { alpha: A2 }); text('The rougher of two real mains: 30 minutes at night', 160, 216, { size: 36, weight: 800, alpha: A2 }); text('One reading per second, 2012 record. No household is involved.', 160, 256, { size: 24, weight: 500, color: C.sub, alpha: A2 });
    x.save(); x.globalAlpha = A2; x.fillStyle = '#F1F4F8'; x.fillRect(gx, gy, gw, gh); for (let v = 65; v <= 85; v += 5) { x.fillStyle = 'rgba(20,35,59,.10)'; x.fillRect(gx, Y(v), gw, 2); } x.fillStyle = C.ink; x.fillRect(gx, gy + gh, gw, 2);
    for (let m = 0; m <= 30; m += 5) x.fillRect(X(m * 60 >= p.length ? p.length - 1 : m * 60) - 1, gy + gh, 2, 10);
    const n = Math.round(ss(154.0, 157.6, t) * (p.length - 1)); x.strokeStyle = C.cobalt; x.lineWidth = 2.4; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= n; i++) i ? x.lineTo(X(i), Y(p[i])) : x.moveTo(X(i), Y(p[i])); x.stroke(); x.restore();
    for (let v = 65; v <= 85; v += 5) text(v + ' psi', gx - 16, Y(v) + 7, { size: 20, weight: 600, color: C.sub, align: 'right', alpha: A2 }); for (let m = 0; m <= 30; m += 5) text(m + ' min', X(Math.min(p.length - 1, m * 60)), gy + gh + 40, { size: 20, weight: 600, color: C.sub, align: 'center', alpha: A2 });
    const e = MAINS.event_index, ka = A2 * ss(158.8, 159.6, t); let si = 0; for (let i = 200; i < 700; i++) if (Math.abs(p[i] - MAINS.mean_psi) > Math.abs(p[si] - MAINS.mean_psi)) si = i;
    const sa = A2 * ss(156.2, 157, t); callout('Brief swings, a few seconds each', X(si) + 50, gy + 44, X(si), Y(p[si]) + (p[si] > MAINS.mean_psi ? 8 : -8), { alpha: sa, size: 22 });
    x.save(); x.globalAlpha = ka; x.fillStyle = rgba(C.amber, .35); x.fillRect(X(e) - 6, gy, 30, gh); x.restore();
    callout(`Largest dip that held for 10 seconds: ${MAINS.held_drop_psi.toFixed(2)} psi`, X(e) + 70, gy + gh - 28, X(e) + 9, Y(MAINS.mean_psi - 1), { alpha: ka, size: 24 });
    pill(335, 766, 1250, 74, '0.5 to 1.1 psi', C.amberD, 'held dips, in 9 of 10 six-hour windows on two mains', A2 * ss(160.4, 161.2, t));
    text('Data: Jara Arriagada & Stoianov (2025); Meniconi et al. (2023), Zenodo, CC BY 4.0', 160, 826, { size: 17, weight: 500, color: C.sub, alpha: A2 * (1 - ss(160.2, 160.8, t)) }); }
  if (A3 > .004) { const bx = 520, ppp = 560, y0 = 330, rowH = 96, X = v => bx + v * ppp; card(110, 150, 1700, 700, { alpha: A3 }); text('Calculated pressure drop at the spigot, across the three assumed homes', 160, 216, { size: 34, weight: 800, alpha: A3 });
    x.save(); x.globalAlpha = A3 * ss(166.4, 167.2, t); x.fillStyle = rgba(C.amber, .30); x.fillRect(X(.53), y0 - 56, X(1.05) - X(.53), rowH * 4 + 60); x.restore();
    text('Background dips, 9 of 10 windows', (X(.53) + X(1.05)) / 2, y0 - 70, { size: 21, weight: 700, color: C.amberD, align: 'center', alpha: A3 * ss(166.4, 167.2, t) });
    x.save(); x.globalAlpha = A3; x.fillStyle = C.ink; x.fillRect(bx, y0 + rowH * 4 + 4, ppp * 2, 2); for (let v = 0; v <= 2.001; v += .5) x.fillRect(X(v) - 1, y0 + rowH * 4 + 4, 2, 10); x.restore();
    for (let v = 0; v <= 2.001; v += .5) text(v.toFixed(1), X(v), y0 + rowH * 4 + 44, { size: 21, weight: 600, color: C.sub, align: 'center', alpha: A3 }); text('psi', X(2) + 50, y0 + rowH * 4 + 44, { size: 21, weight: 600, color: C.sub, alpha: A3 });
    USES.forEach(([nm, lo, hi], i) => { const k = eio(ss(166.6 + i * .5, 167.8 + i * .5, t)), y = y0 + i * rowH; text(nm, bx - 28, y + 32, { size: 30, weight: 700, align: 'right', alpha: A3 });
      x.save(); x.globalAlpha = A3; x.fillStyle = C.cobalt; rr(X(lo), y, Math.max(8, (X(hi) - X(lo)) * k), 44, 8); x.fill(); x.restore();
      text(`${lo < .01 ? lo.toFixed(3) : lo.toFixed(2)} to ${hi < .1 ? hi.toFixed(2) : hi < 1 ? hi.toFixed(2) : hi.toFixed(1)} psi`, X(lo) + Math.max(8, (X(hi) - X(lo)) * k) + 16, y + 32, { size: 24, weight: 700, color: C.cobalt, alpha: A3 * ss(167.2 + i * .5, 167.8 + i * .5, t) }); });
    text('Each bar runs from the home with short, wide pipes to the home with long, narrow pipes. Calculated, not measured. Trickle flow is an illustrative 0.2 gal/min.', 160, 814, { size: 19, weight: 500, color: C.sub, alpha: A3 }); }
  return false;
}

// ---------------------------------------------------------------- 7. claims and next steps
async function sceneClose(t) {
  const A1 = 1 - ss(182.0, 182.6, t), A2 = ss(182.3, 182.9, t) * (1 - ss(191.6, 192.2, t)), A3 = ss(192.0, 192.8, t) * (1 - ss(199, 200, t));
  if (A1 > .004) { text('What a clean pressure record could claim', 110, 216, { size: 40, weight: 800, alpha: A1 });
    const a = A1 * ss(174.8, 175.6, t), b = A1 * ss(177.2, 178.0, t); card(110, 280, 1700, 220, { alpha: a }); x.save(); x.globalAlpha = a; x.strokeStyle = C.red; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(170, 356); x.lineTo(226, 412); x.moveTo(226, 356); x.lineTo(170, 412); x.stroke(); x.restore();
    text('“No water was used.”', 280, 372, { size: 50, weight: 800, color: C.sub, alpha: a }); text('Small uses, like a slow trickle, would be far too small to see in any of the three homes.', 280, 432, { size: 26, weight: 500, color: C.sub, alpha: a });
    x.save(); x.globalAlpha = a * ss(176.0, 176.6, t); x.fillStyle = C.red; x.fillRect(270, 352, 640 * ss(176.0, 176.8, t), 5); x.restore();
    card(110, 540, 1700, 220, { alpha: b }); x.save(); x.globalAlpha = b; x.strokeStyle = C.green; x.lineWidth = 9; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(168, 644); x.lineTo(192, 670); x.lineTo(232, 618); x.stroke(); x.restore();
    text('“No pressure drop above a stated size was recorded.”', 280, 632, { size: 50, weight: 800, alpha: b }); text('The strongest claim a single-sensor record could support, according to the team’s research brief.', 280, 692, { size: 26, weight: 500, color: C.sub, alpha: b }); }
  if (A2 > .004) { text('Three measurements come next', 110, 216, { size: 40, weight: 800, alpha: A2 });
    const items = [['Put a pressure gauge on a real outdoor spigot.', 'Flush a toilet and run a faucet. Does the reading fall and recover?'], ['Log one full night at that spigot.', 'Ten readings a second or faster, with every water use written down.'], ['Repeat with and without a pressure regulator.', 'The sources disagree on how much a regulator matters.']];
    items.forEach(([h1, h2], i) => { const a = A2 * ss(183.0 + i * 1.5, 183.8 + i * 1.5, t), y = 280 + i * 188; card(110, y, 1700, 160, { alpha: a }); x.save(); x.globalAlpha = a; x.fillStyle = C.cobalt; x.beginPath(); x.arc(196, y + 80, 40, 0, TAU); x.fill(); x.restore();
      text(String(i + 1), 196, y + 97, { size: 46, weight: 800, color: '#FFFFFF', align: 'center', alpha: a }); text(h1, 280, y + 70, { size: 40, weight: 800, alpha: a }); text(h2, 280, y + 116, { size: 27, weight: 500, color: C.sub, alpha: a }); }); }
  if (A3 > .004) { text('VERAX', W / 2 + 12, 400, { size: 150, weight: 800, align: 'center', ls: 24, alpha: A3 });
    text('Designed to record pressure through the night before a home lead sample.', W / 2, 490, { size: 40, weight: 600, align: 'center', alpha: A3 });
    text('Design stage. Not built or tested.', W / 2, 560, { size: 36, weight: 800, color: C.red, align: 'center', alpha: A3 * ss(193.2, 194, t) });
    const cr = ['Home water-use data: Bastidas Pacheco, Atallah & Horsburgh (2023), HydroShare. Water-main pressure: Meniconi et al. (2023); Jara Arriagada & Stoianov (2025), Zenodo. All CC BY 4.0.', 'Instruction sheets: U.S. EPA, ten state agencies and four municipal utilities. 3D model: Verax team. Draft video made with AI assistance.', 'Conrad Challenge 2026–27'];
    cr.forEach((s, i) => text(s, W / 2, 760 + i * 36, { size: i === 2 ? 22 : 19, weight: i === 2 ? 800 : 500, color: C.sub, align: 'center', alpha: A3 * ss(193.6, 194.4, t) })); }
  return false;
}
