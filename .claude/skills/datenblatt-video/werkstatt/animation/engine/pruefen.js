// Prüfung der Tafeln vor dem Rendern. Aufruf im web/-Ordner:
//   node pruefen.js [--out ../pruefung] [--alle]     Prüfung; nach einer Korrektur zeigen die Bögen nur Tafeln, die sich seit den letzten Bögen geändert haben
//   node pruefen.js --bild 1.5,7,12.3                nur diese Sekunden groß zeigen (höchstens 6), ohne Prüfung
// Prüft automatisch: Seitenfehler, falsche Wörter in W(…), Überlauf aus der Tafel, links/rechts angeschnittene Texte,
// leere Tafeln, Dinge, die außerhalb des Kamerabilds erscheinen, überlappende oder verdeckte Texte, zu kleine Schrift, lange Ruhe.
// Ergebnis: <out>/bericht.json und Kontaktbögen <out>/bogen_1.jpg … (6 × 2 Bilder); auf dem Bildschirm nur eine Kurzfassung.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const { spawnSync } = require('child_process'); const serve = require('./_server');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };

// ---------- läuft in der Seite ----------
function messen() {
  const X0 = 6, X1 = 1074, Y0 = 286, Y1 = 1156, TOTAL = window.TOTAL, CELLS = window.CELLS || [];
  const hud = document.getElementById('hud'); hud.style.pointerEvents = 'none';
  const eff = e => { let o = 1; for (let x = e; x && x.tagName !== 'svg'; x = x.parentElement) { const cs = getComputedStyle(x); if (cs.display === 'none') return 0; o *= +cs.opacity; } return o; };
  const name = e => (e.textContent || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  const ruht = t => { const a = camAt(t), b = camAt(t + .1); return Math.abs(a.cx - b.cx) + Math.abs(a.cy - b.cy) < 3 && Math.abs(a.s - b.s) < .004; };
  const aktiv = t => { const c = camAt(t); return CELLS.find(k => c.cx >= k.box[0] && c.cx <= k.box[2] && c.cy >= k.box[1] && c.cy <= k.box[3]); };
  const out = { angeschnitten: [], ueberlauf: [], leer: [], unsichtbar: [], ueberlappung: [], verdeckt: [], klein: [], ruhig: [] };
  const seen = new Set(), add = (art, key, o) => { const k = art + '|' + key; if (!seen.has(k)) { seen.add(k); out[art].push(o); } };
  let leerSeit = null;
  for (let t = .3; t < TOTAL - .15; t += .4) {
    if (!ruht(t)) { leerSeit = null; continue; }
    window.renderFrame(t);
    const cell = aktiv(t); if (!cell) continue;
    const s = camAt(t).s, T1 = +t.toFixed(1);
    // Inhalt der Tafel (ohne Rahmen und Etikett)
    let inhalt = 0;
    for (const ch of cell.g.children) {
      if (ch === cell.tag || ch === cell.g.firstElementChild || eff(ch) < .3) continue;
      const r = ch.getBoundingClientRect(); if (r.width < 3 && r.height < 3) continue;
      if (r.right > X0 && r.left < X1 && r.bottom > Y0 && r.top < Y1) inhalt++;
      const bb = ch.getBBox(), m = cell.g.getCTM().inverse().multiply(ch.getCTM());
      const xs = [], ys = [];
      for (const [x, y] of [[bb.x, bb.y], [bb.x + bb.width, bb.y], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y + bb.height]]) { xs.push(m.a * x + m.c * y + m.e); ys.push(m.b * x + m.d * y + m.f); }
      const o = Math.max(36 - Math.min(...xs), Math.max(...xs) - 1044, 36 - Math.min(...ys), Math.max(...ys) - 924);
      if (o > 24) add('ueberlauf', cell.code + name(ch), { t: T1, tafel: cell.code, um_px: Math.round(o), was: name(ch) });
    }
    if (!inhalt) { if (leerSeit == null) leerSeit = t; if (t < .5 || t - leerSeit > 1.1) add('leer', cell.code + leerSeit, { t: +leerSeit.toFixed(1), tafel: cell.code }); } else leerSeit = null;
    const texte = [...cell.g.querySelectorAll('text')].filter(e => !cell.tag.contains(e) && name(e).length && eff(e) > .5).map(e => ({ e, r: e.getBoundingClientRect(), n: name(e) }))
      .filter(o => o.r.width > 2 && o.r.right > X0 && o.r.left < X1 && o.r.top < Y1 && o.r.bottom > Y0);
    for (const o of texte) {
      const m = o.e.getCTM(), fs = parseFloat(o.e.getAttribute('font-size') || 0) * Math.hypot(m.a, m.b);
      if (fs && fs < 16 && o.n.length > 2) add('klein', cell.code + o.n, { t: T1, tafel: cell.code, was: o.n, px: Math.round(fs) });
      // liegt eine Fläche über dem Text?
      if (o.n.length > 1 && o.r.top > Y0 && o.r.bottom < Y1 && Math.abs(m.b) < .02) {
        let zu = 0, wer = null;
        for (const f of [.25, .5, .75]) {
          const h = document.elementFromPoint(o.r.left + o.r.width * f, o.r.top + o.r.height * .52);
          if (h && !o.e.contains(h) && !h.contains(o.e) && h.tagName !== 'text' && h.tagName !== 'tspan' && (h.compareDocumentPosition(o.e) & Node.DOCUMENT_POSITION_PRECEDING) && eff(h) > .6) { zu++; wer = h; }
        }
        if (zu >= 2) add('verdeckt', cell.code + o.n, { t: T1, tafel: cell.code, was: o.n, durch: wer.tagName });
      }
    }
    // Textkästen auf die sichtbaren Buchstaben verkleinern (ohne Ober- und Unterlänge), dann paarweise vergleichen
    const eng = texte.filter(o => o.n.length > 2).map(o => { const m = o.e.getCTM(), fs = parseFloat(o.e.getAttribute('font-size') || 0) * Math.hypot(m.a, m.b), k = Math.abs(m.b) < .02 ? 1 : 0; return { n: o.n, l: o.r.left, r: o.r.right, t: o.r.top + .3 * fs * k, b: o.r.bottom - .26 * fs * k }; });
    for (let i = 0; i < eng.length; i++) for (let j = i + 1; j < eng.length; j++) {
      const a = eng[i], c = eng[j], w = Math.min(a.r, c.r) - Math.max(a.l, c.l), h = Math.min(a.b, c.b) - Math.max(a.t, c.t);
      if (w > 4 && h > 3 && w * h > .1 * Math.min((a.r - a.l) * (a.b - a.t), (c.r - c.l) * (c.b - c.t))) add('ueberlappung', cell.code + a.n + c.n, { t: T1, tafel: cell.code, a: a.n, b: c.n });
    }
  }
  // erscheint etwas, während die Kamera woanders ist?
  const zeiten = [];
  for (const cell of CELLS) for (const k of cell.A.marks) {
    if (!isFinite(k.t0)) continue;
    zeiten.push(k.t0);
    if (k.t0 < .2) continue;
    if (k.e.tagName === 'g' && !k.e.childNodes.length) continue;      // leere Gruppe: nichts zu sehen
    let ok = false, rand = false;
    for (const dt of [.2, .7, 1.3, 2, 2.8]) {
      const t = k.t0 + k.d + dt; if (t > TOTAL - .05 || (k.t1 != null && t > k.t1)) { ok = ok || dt > .2; break; }
      window.renderFrame(t); if (eff(k.e) < .05) { ok = true; break; }
      const r = k.e.getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
      if (x > 0 && x < 1080 && y > Y0 - 20 && y < Y1 + 20) ok = true;
      if (!ok || rand || !ruht(t) || aktiv(t) !== cell) continue;
      // frisch erschienene Texte müssen ganz im Bild sein
      rand = true;
      for (const e of (k.e.tagName === 'text' ? [k.e] : k.e.querySelectorAll('text'))) {
        if (!e.textContent.trim()) continue;      // noch leeres Textfeld
        const n = name(e); if (n.length < 2 || eff(e) < .5) continue;
        const m = e.getCTM(), fs = parseFloat(e.getAttribute('font-size') || 0) * Math.hypot(m.a, m.b), q = e.getBoundingClientRect();
        const um = { links: X0 - q.left, rechts: q.right - X1, oben: Y0 - (q.top + .3 * fs), unten: q.bottom - .26 * fs - Y1 }, seite = Object.keys(um).reduce((a, b) => um[a] > um[b] ? a : b);
        if (um[seite] > 4) add('angeschnitten', cell.code + n, { t: +t.toFixed(1), tafel: cell.code, was: n, seite, um_px: Math.round(um[seite]), zoom: +camAt(t).s.toFixed(2) });
      }
    }
    if (!ok) add('unsichtbar', cell.code + name(k.e) + k.t0.toFixed(1), { t: +k.t0.toFixed(1), tafel: cell.code, was: name(k.e) });
  }
  // lange nichts Neues (weder Auftritt noch Kamerafahrt)
  (window.KAMERA || []).forEach(t => zeiten.push(t)); zeiten.push(0, TOTAL); zeiten.sort((a, b) => a - b);
  for (let i = 1; i < zeiten.length; i++) if (zeiten[i] - zeiten[i - 1] > 5) out.ruhig.push({ von: +zeiten[i - 1].toFixed(1), bis: +zeiten[i].toFixed(1) });
  hud.style.pointerEvents = '';
  return out;
}

(async () => {
  const out = path.resolve(arg('out', '../pruefung')); fs.mkdirSync(out, { recursive: true });
  const bild = arg('bild', null);
  for (const f of fs.readdirSync(out)) if ((bild ? /^f_.*\.png$/ : /^(f_|bogen_).*\.(png|jpg)$/).test(f)) fs.unlinkSync(path.join(out, f));
  const sha = crypto.createHash('sha1').update(fs.readFileSync('cells.js')).digest('hex');
  const srv = await serve(process.cwd()); const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: bild ? 1 / 2 : 1 / 3 });
  const warn = [], errs = [];
  pg.on('console', m => { const t = m.text(); if (m.type() === 'warning' || m.type() === 'warn') warn.push(t); if (m.type() === 'error') errs.push(t); });
  pg.on('pageerror', e => errs.push(e.stack ? e.stack.split('\n').slice(0, 3).join(' ').replace(/http:\/\/127\.0\.0\.1:\d+\//g, '') : e.message));
  const schreibe = rep => fs.writeFileSync(path.join(out, 'bericht.json'), JSON.stringify(rep, null, 1));
  await pg.goto(`${srv.url}/index.html`);
  try { await pg.waitForFunction(() => window.READY === true, null, { timeout: 25000 }); }
  catch (e) {
    schreibe({ ok: false, sha, seitenfehler: errs.concat(['Seite wurde nicht fertig']) });
    console.log('TAFELN FEHLER · Die Seite lädt nicht:'); errs.concat(errs.length ? [] : ['READY fehlt']).slice(0, 5).forEach(x => console.log('- ' + x));
    await b.close(); srv.close(); process.exit(1);
  }
  const mess = bild ? null : await pg.evaluate(messen);
  // Zeitpunkte für die Bögen: jede Zeile kurz vor ihrem Ende (alles eingeblendet, Kamera ruht), lange Zeilen zusätzlich in der Mitte
  let times = bild;
  if (times) times = times.split(/[ ,]+/).map(Number).filter(isFinite).slice(0, 6);
  else times = await pg.evaluate(() => {
    const ts = [.6];
    for (const s of TIMING.segments) { if (s.end - s.start > 4.2) ts.push(s.start + (s.end - s.start) * .5); ts.push(s.end - .08); }
    ts.push(TOTAL - .4);
    return ts.sort((a, b) => a - b).filter((t, i, a) => !i || t - a[i - 1] > 1);
  });
  const FEHLER = ['seitenfehler', 'wort_warnungen', 'angeschnitten', 'ueberlauf', 'leer', 'unsichtbar'], HINWEIS = ['ueberlappung', 'verdeckt', 'klein', 'ruhig'];
  const rep = Object.assign({ ok: true, sha, seitenfehler: errs, wort_warnungen: [...new Set(warn.filter(w => /word/.test(w)))] }, mess || {});
  rep.ok = !bild && FEHLER.every(f => !rep[f].length);
  // Welche Tafeln hat der Redakteur schon genau so gesehen? Verglichen wird der Code der Tafel samt der eigenen Funktionen, die sie benutzt (nicht die Sekunden).
  const gemerkt = path.join(out, 'gesehen.json'); let gesehen = {}, tafeln = {}, neu = null;
  if (!bild) {
    try { gesehen = JSON.parse(fs.readFileSync(gemerkt, 'utf8')); } catch (e) {}
    tafeln = await pg.evaluate(namen => {
      const code = {}; for (const n of namen) { try { const v = (0, eval)(n); code[n] = typeof v === 'function' || typeof v === 'string' ? String(v) : JSON.stringify(v) || ''; } catch (e) { code[n] = ''; } }
      const aus = {}; CELLS.forEach((c, i) => {
        const da = new Set(), sammle = s => { for (const n of namen) if (!da.has(n) && new RegExp('(^|[^\\w.])' + n.replace(/\$/g, '\\$') + '(?![\\w])').test(s)) { da.add(n); sammle(code[n]); } };
        const s = String(c.build) + c.title + c.c + c.r; sammle(s);
        aus[c.code] = s + [...da].sort().map(n => code[n]).join('') + (i ? '' : JSON.stringify(window.HOOK || 0)) + (i === CELLS.length - 1 ? JSON.stringify(window.CTA || 0) : '');
      }); return aus;
    }, [...new Set([...fs.readFileSync('cells.js', 'utf8').matchAll(/^(?:function|const|let|var)\s+([\w$]+)/gm)].map(m => m[1]))]);
    for (const c in tafeln) tafeln[c] = crypto.createHash('sha1').update(tafeln[c]).digest('hex');
    neu = Object.keys(tafeln).filter(c => gesehen[c] !== tafeln[c]);
    if (process.argv.includes('--alle')) neu = Object.keys(tafeln);
    const zu = await pg.evaluate(ts => ts.map(t => { const c = camAt(t), z = CELLS.find(k => c.cx >= k.box[0] && c.cx <= k.box[2] && c.cy >= k.box[1] && c.cy <= k.box[3]); return z ? z.code : ''; }), times);
    times = rep.ok ? times.filter((t, i) => !zu[i] || neu.includes(zu[i])) : [];      // mit Fehlern gibt es noch keine Bögen: Die Zeichnung ändert sich ohnehin
  }
  let k = 0;
  for (const t of times) {
    await pg.evaluate(t => {
      window.renderFrame(t);
      const lab = document.createElementNS('http://www.w3.org/2000/svg', 'text'), st = document.getElementById('stage');
      for (const [a, v] of Object.entries({ id: '_stamp', x: 16, y: 74, 'font-size': 60, 'font-family': 'Plex Mono', 'font-weight': 600, fill: '#B5382B' })) lab.setAttribute(a, v);
      const c = camAt(t), z = (window.CELLS || []).find(k => c.cx >= k.box[0] && c.cx <= k.box[2] && c.cy >= k.box[1] && c.cy <= k.box[3]);
      lab.textContent = `${t.toFixed(1)} s ${z ? z.code : ''}`; st.appendChild(lab);
    }, t);
    await pg.screenshot({ path: path.join(out, `f_${String(k++).padStart(3, '0')}.png`) });
    await pg.evaluate(() => document.getElementById('_stamp').remove());
  }
  const total = await pg.evaluate(() => window.TOTAL), ntaf = await pg.evaluate(() => window.CELLS.length);
  await b.close(); srv.close();
  if (bild) {
    const ziel = path.join(out, `bild_${Date.now().toString(36)}.jpg`), sp = Math.min(3, k);
    spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(out, 'f_%03d.png'), '-frames:v', '1', '-vf', `tile=${sp}x${Math.ceil(k / sp)}:padding=6:color=0x231F1C`, '-q:v', '3', ziel]);
    for (const f of fs.readdirSync(out)) if (/^f_.*\.png$/.test(f)) fs.unlinkSync(path.join(out, f));
    errs.concat(rep.wort_warnungen).slice(0, 5).forEach(x => console.log('- ' + x)); console.log('Bild: ' + ziel); return;
  }
  for (let s = 0; s < k; s += 12) {
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-start_number', String(s), '-i', path.join(out, 'f_%03d.png'), '-frames:v', '1',
      '-vf', 'scale=300:533:flags=lanczos,tile=6x2:padding=6:color=0x231F1C', '-q:v', '4', path.join(out, `bogen_${s / 12 + 1}.jpg`)]);
    if (r.status) console.log(String(r.stderr));
  }
  for (const f of fs.readdirSync(out)) if (/^f_.*\.png$/.test(f)) fs.unlinkSync(path.join(out, f));
  rep.boegen = fs.readdirSync(out).filter(f => f.startsWith('bogen_')).sort((a, b) => parseInt(a.slice(6)) - parseInt(b.slice(6)));
  schreibe(rep);
  const zeile = { seitenfehler: x => x, wort_warnungen: x => `Wort nicht gefunden: ${x.replace(/^wordE?\?\s*/, '')}`,
    angeschnitten: x => `${x.tafel} bei ${x.t} s: „${x.was}“ ${x.seite} um ${x.um_px} px abgeschnitten (Zoom ${x.zoom})`,
    ueberlauf: x => `${x.tafel}: „${x.was}“ ragt ${x.um_px} px aus der Tafel`, leer: x => `${x.tafel} ist ab ${x.t} s leer`,
    unsichtbar: x => `${x.tafel}: „${x.was}“ (ab ${x.t} s) erscheint außerhalb des Kamerabilds`,
    ueberlappung: x => `${x.tafel} bei ${x.t} s: „${x.a}“ überlappt „${x.b}“`, verdeckt: x => `${x.tafel} bei ${x.t} s: „${x.was}“ liegt hinter einer Fläche`,
    klein: x => `${x.tafel}: „${x.was}“ nur ${x.px} px groß`, ruhig: x => `${x.von}–${x.bis} s passiert nichts Neues` };
  const drucke = (kopf, arten) => { const zs = []; arten.forEach(a => rep[a].slice(0, 8).forEach(x => zs.push('- ' + zeile[a](x))), 0); if (zs.length) { console.log(kopf); zs.forEach(z => console.log(z)); } };
  console.log(`TAFELN ${rep.ok ? 'ok' : 'FEHLER'} · ${ntaf} Tafeln · ${total.toFixed(1)} s · ${k} Bilder`);
  drucke('Fehler (beheben):', FEHLER); drucke('Hinweise (ansehen):', HINWEIS);
  if (rep.ok) {
    fs.writeFileSync(gemerkt, JSON.stringify(tafeln));
    if (!k) console.log('Seit den letzten Bögen hat sich keine Tafel geändert.');
    else console.log(`Bögen${neu.length < Object.keys(tafeln).length ? ' (nur geänderte Tafeln: ' + neu.join(', ') + ')' : ''}: ` + rep.boegen.map(f => path.join(out, f)).join(' '));
  } else console.log('Bögen kommen, sobald die Fehler behoben sind.');
})();
