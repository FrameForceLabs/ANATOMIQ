// node render.js <folgeordner> film <ziel.mp4> | bilder <ordner> <t> [t ...] | klang <ziel.json>      (Ton kommt aus ton.py)
const { chromium } = require('playwright'), { spawn } = require('child_process'), path = require('path'), fs = require('fs'), os = require('os');
const [ordner, was, ziel, ...rest] = process.argv.slice(2), FPS = 30;
const url = 'file://' + path.join(__dirname, 'index.html') + '?folge=' + encodeURIComponent(path.relative(__dirname, path.resolve(ordner)));
const seite = async (skala = 1) => { const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: skala });
  pg.on('pageerror', e => { console.log('[Fehler]', e.message); process.exitCode = 1; }); await pg.goto(url); await pg.waitForFunction(() => window.READY === true, null, { timeout: 30000 }); return { b, pg }; };
const lauf = (args, stdin) => { const p = spawn('ffmpeg', ['-y', '-v', 'error', ...args], { stdio: [stdin ? 'pipe' : 'ignore', 'inherit', 'inherit'] }); p.ende = new Promise((ok, nein) => p.on('close', c => c ? nein(new Error('ffmpeg ' + c)) : ok())); return p; };
(async () => {
  if (was === 'klang') { const { b, pg } = await seite(); fs.writeFileSync(ziel, JSON.stringify(await pg.evaluate(() => KLANG))); return b.close(); }
  if (was === 'bilder') { const { b, pg } = await seite(+(process.env.SKALA || 1)); fs.mkdirSync(ziel, { recursive: true });
    const zeiten = rest[0] === 'schnitte' ? await pg.evaluate(() => SCHNITT.flatMap(s => [s.von + (s.bis - s.von) * .35, s.bis - .08])) : rest.map(Number);
    for (const [i, t] of zeiten.entries()) { await pg.evaluate(t => renderFrame(t), t); await pg.screenshot({ path: `${ziel}/${String(i).padStart(3, '0')}_${t.toFixed(2)}.png` }); } return b.close(); }
  const n = os.cpus().length, seiten = await Promise.all([...Array(n)].map(() => seite())), total = Math.round(await seiten[0].pg.evaluate(() => TOTAL) * FPS), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'eig_')), S = 90, k = Math.ceil(total / S); let next = 0;
  await Promise.all(seiten.map(async ({ b, pg }) => { const cdp = await pg.context().newCDPSession(pg);
    while (next < k) { const i = next++, p = lauf(['-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'faster', '-crf', '17', '-pix_fmt', 'yuv420p', '-threads', '1', `${tmp}/${i}.mp4`], true);
      for (let f = i * S; f < Math.min(total, (i + 1) * S); f++) { await pg.evaluate(t => { renderFrame(t); }, f / FPS); const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95, optimizeForSpeed: true }); if (!p.stdin.write(Buffer.from(r.data, 'base64'))) await new Promise(ok => p.stdin.once('drain', ok)); }
      p.stdin.end(); await p.ende; console.log(`Stück ${i + 1}/${k}`); } await b.close(); }));
  fs.writeFileSync(`${tmp}/l.txt`, [...Array(k)].map((_, i) => `file '${tmp}/${i}.mp4'`).join('\n')); await lauf(['-f', 'concat', '-safe', '0', '-i', `${tmp}/l.txt`, '-c', 'copy', path.resolve(ziel)]).ende; console.log('fertig', total / FPS, 's');
})();
