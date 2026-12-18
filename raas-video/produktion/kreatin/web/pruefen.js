// Prüfung einer Fassung: Seitenfehler, falsche Wort-Zeitpunkte, Überlauf aus der Tafel, Text-Überlappungen,
// dazu Kontaktbögen (Standbilder) zum Ansehen.  Aufruf im web/-Ordner:
//   node pruefen.js [--out ../pruefung] [--zeiten 1.5,7,12.3]   → ../pruefung/bogen_1.png …, ../pruefung/bericht.json
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const { spawnSync } = require('child_process'); const serve = require('./_server');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
(async () => {
  const out = path.resolve(arg('out', '../pruefung')); fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(out)) if (/^(f_|bogen_).*\.png$/.test(f)) fs.unlinkSync(path.join(out, f));
  const srv = await serve(process.cwd()); const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const warn = [], errs = [];
  pg.on('console', m => { const t = m.text(); if (m.type() === 'warning' || m.type() === 'warn') warn.push(t); if (m.type() === 'error') errs.push(t); });
  pg.on('pageerror', e => errs.push(e.message));
  await pg.goto(`${srv.url}/index.html`);
  try { await pg.waitForFunction(() => window.READY === true, null, { timeout: 60000 }); }
  catch (e) { console.log(JSON.stringify({ ok: false, fehler: errs.concat(['Seite wurde nicht fertig (READY fehlt)']) }, null, 1)); await b.close(); srv.close(); process.exit(1); }
  // Zeitpunkte: je Zeile kurz nach dem letzten betonten Wort (oder Zeilenmitte) + Ende jeder Zeile
  let times = arg('zeiten', null);
  if (times) times = times.split(',').map(Number);
  else times = await pg.evaluate(() => {
    const ts = [0.6];
    for (const s of TIMING.segments) { ts.push(Math.min(s.end - .05, s.start + (s.end - s.start) * .55)); ts.push(s.end + .15); }
    return ts.sort((a, b) => a - b).filter((t, i, a) => !i || t - a[i - 1] > 1.2);
  });
  const rep = { ok: true, seitenfehler: errs, wort_warnungen: [...new Set(warn.filter(w => /word/.test(w)))], ueberlauf: [], ueberlappung: [], bilder: [] };
  let k = 0;
  for (const t of times) {
    const r = await pg.evaluate(t => {
      window.renderFrame(t);
      const eff = e => { let o = 1; for (let x = e; x && x.tagName !== 'svg'; x = x.parentElement) { const cs = getComputedStyle(x); if (cs.display === 'none') return 0; o *= +cs.opacity; } return o; };
      const res = { over: [], lap: [] };
      for (const cell of (window.CELLS || [])) {
        if (cell.g.style.display === 'none') continue;
        for (const ch of cell.g.children) {
          if (eff(ch) < .3) continue;
          let bb; try { bb = ch.getBBox(); } catch (e) { continue; }
          if (!bb.width && !bb.height) continue;
          // getBBox ist ohne eigenes transform → über CTM in Tafel-Koordinaten umrechnen
          const m = cell.g.getCTM().inverse().multiply(ch.getCTM());
          const p = [[bb.x, bb.y], [bb.x + bb.width, bb.y + bb.height]].map(([x, y]) => ({ x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }));
          const x0 = Math.min(p[0].x, p[1].x), x1 = Math.max(p[0].x, p[1].x), y0 = Math.min(p[0].y, p[1].y), y1 = Math.max(p[0].y, p[1].y);
          const o = Math.max(36 - x0, x1 - (1080 - 36), 36 - y0, y1 - (960 - 36));
          if (o > 6) res.over.push({ tafel: cell.code, um_px: Math.round(o), was: (ch.textContent || ch.tagName).trim().slice(0, 40) });
        }
        const texts = [...cell.g.querySelectorAll('text')].filter(e => eff(e) > .5).map(e => ({ e, r: e.getBoundingClientRect() }))
          .filter(o => o.r.width > 2 && o.r.top < 1150 && o.r.bottom > 292);
        for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
          const a = texts[i].r, c = texts[j].r;
          const w = Math.min(a.right, c.right) - Math.max(a.left, c.left), h = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
          if (w > 4 && h > 4 && w * h > .18 * Math.min(a.width * a.height, c.width * c.height))
            res.lap.push({ tafel: cell.code, a: texts[i].e.textContent.slice(0, 30), b: texts[j].e.textContent.slice(0, 30) });
        }
      }
      // Zeitstempel für den Kontaktbogen
      const lab = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      lab.setAttribute('x', 16); lab.setAttribute('y', 70); lab.setAttribute('font-size', 54); lab.setAttribute('font-family', 'Plex Mono');
      lab.setAttribute('fill', '#B5382B'); lab.setAttribute('id', '_stamp'); lab.textContent = t.toFixed(1) + ' s';
      document.getElementById('stage').appendChild(lab);
      return res;
    }, t);
    const f = path.join(out, `f_${String(k++).padStart(3, '0')}.png`);
    await pg.screenshot({ path: f }); await pg.evaluate(() => document.getElementById('_stamp').remove());
    rep.bilder.push({ t: +t.toFixed(2), datei: path.basename(f) });
    r.over.forEach(o => rep.ueberlauf.push({ t: +t.toFixed(1), ...o }));
    r.lap.forEach(o => rep.ueberlappung.push({ t: +t.toFixed(1), ...o }));
  }
  await b.close(); srv.close();
  // Duplikate zusammenfassen
  const uniq = (xs, key) => { const m = new Map(); xs.forEach(x => { const k = key(x); if (!m.has(k)) m.set(k, x); }); return [...m.values()]; };
  rep.ueberlauf = uniq(rep.ueberlauf, x => x.tafel + x.was); rep.ueberlappung = uniq(rep.ueberlappung, x => x.tafel + x.a + x.b);
  // Kontaktbögen: 6 × 2 Bilder je Bogen
  const n = rep.bilder.length, per = 12;
  for (let s = 0; s * per < n; s++) {
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-start_number', String(s * per), '-i', path.join(out, 'f_%03d.png'), '-frames:v', '1',
      '-vf', `scale=300:533,tile=6x2:padding=6:color=0x231F1C`, '-vframes', '1', path.join(out, `bogen_${s + 1}.png`)]);
    if (r.status) console.log(String(r.stderr));
  }
  rep.ok = !rep.seitenfehler.length && !rep.wort_warnungen.length;
  rep.boegen = fs.readdirSync(out).filter(f => f.startsWith('bogen_')).sort();
  fs.writeFileSync(path.join(out, 'bericht.json'), JSON.stringify(rep, null, 1));
  console.log(JSON.stringify({ ok: rep.ok, seitenfehler: rep.seitenfehler.length, wort_warnungen: rep.wort_warnungen, ueberlauf: rep.ueberlauf.length, ueberlappung: rep.ueberlappung.length, bilder: n, boegen: rep.boegen }, null, 1));
})();
