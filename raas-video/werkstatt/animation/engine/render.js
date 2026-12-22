// Rendert die Animation Bild für Bild: mehrere Browser → JPEG über CDP → ffmpeg (x264), kleine Stücke, am Ende aneinandergehängt.
// Aufruf im web/-Ordner (startet selbst einen kleinen Webserver):
//   node render.js [--workers 4] [--fps 30] [--from 0] [--to <s>] [--out ../out/video.mp4] [--klein ../out/klein.mp4] [--crf <fest>]
// --klein schreibt im selben Durchgang eine Vorschau in 720 × 1280.
// Warum so: Teilen sich die Arbeiter einen Browser, bremst dessen eine Grafik-Hälfte alle (12,8 statt 37,6 Bilder/s bei 4 Kernen).
// Die Stücke holt sich jeder Arbeiter selbst; so wartet am Ende keiner auf den langsamsten.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const FPS = +arg('fps', 30), WORKERS = +arg('workers', Math.max(2, Math.min(8, os.cpus().length))), STUECK = 5 * FPS, CRF = arg('crf', '');
const OUT = path.resolve(arg('out', '../out/video_noaudio.mp4')), KLEIN = arg('klein', '') && path.resolve(arg('klein', ''));
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'render_'));

const ff = (args, stdin) => {
  const p = spawn('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: [stdin ? 'pipe' : 'ignore', 'inherit', 'inherit'] });
  p.ende = new Promise((ok, nein) => { p.on('error', nein); p.on('close', c => c ? nein(new Error('ffmpeg Code ' + c)) : ok()); });
  p.ende.catch(() => {}); if (stdin) p.stdin.on('error', () => {});
  return p;
};
const x264 = crf => ['-c:v', 'libx264', '-preset', 'faster', '-tune', 'animation', '-crf', crf, '-pix_fmt', 'yuv420p', '-r', String(FPS), '-threads', '1'];
const datei = (k, i) => path.join(TMP, `${k}_${String(i).padStart(4, '0')}.mp4`);

(async () => {
  const start = Date.now(), srv = process.env.PAGE ? null : await require('./_server')(process.cwd());
  const url = process.env.PAGE || srv.url + '/index.html';
  const browser = await Promise.all([...Array(WORKERS)].map(() => chromium.launch()));
  try {
    const seiten = await Promise.all(browser.map(async b => {
      const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
      pg.on('pageerror', e => console.log('[pageerror]', e.message));
      await pg.goto(url); await pg.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
      return { pg, cdp: await pg.context().newCDPSession(pg) };
    }));
    const total = await seiten[0].pg.evaluate(() => window.TOTAL);
    const f0 = Math.round(+arg('from', 0) * FPS), f1 = Math.ceil(Math.min(+arg('to', total), total) * FPS), n = f1 - f0, stuecke = Math.ceil(n / STUECK);
    console.log(`render ${n} Bilder mit ${WORKERS} Browsern`);
    // Zielgröße: höchstens rund 27 MB samt Ton (Upload-Grenze der Seite). Bis 85 s reicht CRF 21, längere Videos etwas sparsamer.
    const crf = CRF || (21 + Math.max(0, Math.log(total / 85) / .115)).toFixed(1);
    let naechstes = 0, done = 0; const t0 = Date.now();
    await Promise.all(seiten.map(async ({ pg, cdp }) => {
      while (naechstes < stuecke) {
        const i = naechstes++, a = f0 + i * STUECK, b = Math.min(f1, a + STUECK);
        const p = ff(['-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', ...x264(crf), datei('g', i),
          ...(KLEIN ? ['-vf', 'scale=720:1280:flags=bicubic', ...x264('24'), datei('k', i)] : [])], true);
        for (let f = a; f < b; f++) {
          await pg.evaluate(t => { window.renderFrame(t); }, f / FPS);
          const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 98, optimizeForSpeed: true, captureBeyondViewport: false });
          if (!p.stdin.write(Buffer.from(r.data, 'base64'))) await Promise.race([new Promise(ok => p.stdin.once('drain', ok)), p.ende]);
          if (++done % 150 === 0) { const s = (Date.now() - t0) / 1000; console.log(`${done}/${n}  ${(done / s).toFixed(1)} fps  noch ${((n - done) * s / done).toFixed(0)} s`); }
        }
        p.stdin.end(); await p.ende;
      }
    }));
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    for (const [k, ziel] of [['g', OUT], ['k', KLEIN]]) {
      if (!ziel) continue;
      const liste = path.join(TMP, k + '.txt'); fs.writeFileSync(liste, [...Array(stuecke).keys()].map(i => `file '${datei(k, i)}'\n`).join(''));
      await ff(['-f', 'concat', '-safe', '0', '-i', liste, '-c', 'copy', ziel]).ende;
    }
    console.log(`fertig in ${((Date.now() - start) / 1000).toFixed(0)} s -> ${OUT}`);
  } finally {
    await Promise.all(browser.map(b => b.close().catch(() => {}))); if (srv) srv.close(); fs.rmSync(TMP, { recursive: true, force: true });
  }
})().catch(e => { console.error('RENDER FEHLER', e.message || e); process.exit(1); });
