// Frame-accurate renderer: N Chromium workers -> PNG via CDP -> ffmpeg (x264) segments -> concat
// Aufruf im web/-Ordner (startet selbst einen kleinen Webserver): node render.js [--workers 3] …
// usage: node render.js [--workers 3] [--fps 30] [--from 0] [--to <sec>] [--out ../out/video.mp4] [--bench 40]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const FPS = +arg('fps', 30), WORKERS = +arg('workers', 3), BENCH = +arg('bench', 0);
const OUT = path.resolve(arg('out', '../out/video_noaudio.mp4'));
const TMP = path.resolve(arg('tmp', path.join(require('os').tmpdir(), 'render_segs_' + process.pid)));
let URL = process.env.PAGE || '';

async function openPage(browser) {
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => console.log('[pageerror]', e.message));
  await pg.goto(URL);
  await pg.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const cdp = await pg.context().newCDPSession(pg);
  return { pg, cdp };
}
async function grab(pg, cdp, t) {
  await pg.evaluate(t => window.renderFrame(t), t);
  const r = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, captureBeyondViewport: false });
  return Buffer.from(r.data, 'base64');
}
function ffmpegSeg(file) {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-threads', '1', file],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  return ff;
}
const write = (ff, buf) => new Promise(res => { if (!ff.stdin.write(buf)) ff.stdin.once('drain', res); else res(); });

(async () => {
  let srv = null; if (!URL) { srv = await require('./_server')(process.cwd()); URL = srv.url + '/index.html'; }
  const browser = await chromium.launch();
  const probe = await openPage(browser);
  const total = await probe.pg.evaluate(() => window.TOTAL);
  const t0 = +arg('from', 0), t1 = Math.min(+arg('to', total), total);
  const f0 = Math.round(t0 * FPS), f1 = Math.ceil(t1 * FPS);
  if (BENCH) {
    const s = Date.now();
    for (let i = 0; i < BENCH; i++) await grab(probe.pg, probe.cdp, (f0 + i * 7) / FPS);
    console.log(`bench: ${((Date.now() - s) / BENCH).toFixed(1)} ms/frame (capture only)`);
    await browser.close(); if (srv) srv.close(); return;
  }
  await probe.pg.close();
  fs.mkdirSync(TMP, { recursive: true });
  const n = f1 - f0, per = Math.ceil(n / WORKERS);
  console.log(`render ${n} frames (${t0}-${t1.toFixed(2)} s) with ${WORKERS} workers`);
  let done = 0; const start = Date.now();
  const segs = [];
  await Promise.all([...Array(WORKERS).keys()].map(async w => {
    const a = f0 + w * per, b = Math.min(f1, a + per); if (a >= b) return;
    const file = path.join(TMP, `seg_${String(w).padStart(2, '0')}.mp4`); segs[w] = file;
    const { pg, cdp } = await openPage(browser);
    const ff = ffmpegSeg(file);
    const closed = new Promise(res => ff.on('close', res));
    for (let f = a; f < b; f++) {
      const buf = await grab(pg, cdp, f / FPS);
      await write(ff, buf);
      if (++done % 300 === 0) { const el = (Date.now() - start) / 1000; console.log(`${done}/${n}  ${(done / el).toFixed(1)} fps  eta ${((n - done) / (done / el)).toFixed(0)} s`); }
    }
    ff.stdin.end(); await closed; await pg.close();
  }));
  await browser.close();
  const list = path.join(TMP, 'list.txt');
  fs.writeFileSync(list, segs.filter(Boolean).map(f => `file '${f}'`).join('\n') + '\n');
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  await new Promise((res, rej) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', OUT], { stdio: 'inherit' }).on('close', c => c ? rej(c) : res()));
  console.log(`done in ${((Date.now() - start) / 1000).toFixed(0)} s -> ${OUT}`);
  if (srv) srv.close();
})();
