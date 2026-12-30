// node render.js <first> <last> <outdir>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const [a, b, out] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4]]; fs.mkdirSync(out, { recursive: true });
  const br = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto('file://' + path.join(__dirname, 'film.html')); await pg.evaluate(() => window.ready); const t0 = Date.now(); let n = 0;
  for (let f = a; f <= b; f++) { await pg.evaluate(f => window.renderFrame(f), f); await pg.screenshot({ path: path.join(out, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 93 }); n++;
    if (errs.length) { console.log('ERR at frame', f, errs.join('\n').slice(0, 800)); process.exit(1); } }
  console.log(`frames ${a}-${b}: ${n} rendered, ${((Date.now() - t0) / n).toFixed(0)} ms each`); await br.close(); })().catch(e => { console.log('FAILED', String(e).slice(0, 1200)); process.exit(1); });
