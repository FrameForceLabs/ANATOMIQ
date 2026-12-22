// node schau.js <web-Ordner> <ziel.jpg> <spalten> t1,t2,… – Bilder zu Zeitpunkten nebeneinander
const { chromium } = require('playwright'); const { spawnSync } = require('child_process'); const fs = require('fs');
(async () => { const [web, ziel, sp, zt] = process.argv.slice(2); const srv = await require(web + '/_server')(web); const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: .6 });
  await pg.goto(srv.url + '/index.html'); await pg.waitForFunction(() => window.READY === true);
  const ts = await pg.evaluate(z => z === 'ende' ? window.SCENES.map((s, i) => { const x = s.segs[s.segs.length - 1]; return TIMING.segments.find(q => q.id === x).end - .05; }) : z.split(',').map(x => /^[a-z]\d$/.test(x) ? TIMING.segments.find(q => q.id === x).end - .05 : +x), zt);
  const d = fs.mkdtempSync('/tmp/schau_'); let k = 0; for (const t of ts) { await pg.evaluate(t => renderFrame(t), t); await pg.screenshot({ path: `${d}/f_${k++}.png` }); }
  await b.close(); srv.close(); spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', `${d}/f_%d.png`, '-frames:v', '1', '-vf', `tile=${sp}x${Math.ceil(k / sp)}:padding=6`, '-q:v', '3', ziel]); fs.rmSync(d, { recursive: true }); })();
