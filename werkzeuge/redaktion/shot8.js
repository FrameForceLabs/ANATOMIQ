// Prüfer und parallele Produktion auf der Redaktionsseite
const { chromium } = require('playwright');
const fs = require('fs');
const serve = require('/home/user/raas-video/werkstatt/animation/engine/_server.js');
const D = '/tmp/claude-0/s/174053081317/scratchpad/redaktion';
const src = fs.readFileSync(D + '/mock8.js', 'utf8');
const log = []; const ok = (c, m) => log.push((c ? 'PASS ' : 'FAIL ') + m);
(async () => {
  const srv = await serve(D); const URL = srv.url + '/index.test.html';
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  p.on('pageerror', e => log.push('PAGEERR ' + e.message));
  await p.route('**/_blob/**', r => r.fulfill({ path: D + '/blob/cover.jpg', contentType: 'image/jpeg' }));
  await p.clock.install({ time: new Date('2026-12-19T07:30:00Z') });
  await p.addInitScript(m => { window.__mcpMode = m; }, 'ok');
  await p.addInitScript(src);
  await p.addInitScript(() => { window.__extra = true; });
  await p.goto(URL); await p.waitForTimeout(1500);
  // Daten: fertiges Video mit Prüfbericht, eine laufende Produktion im Schritt Prüfer, eine im Schritt Stimme
  await p.evaluate(() => {
    const st = window.__store, put = (k, v) => st.set(k, JSON.parse(JSON.stringify(v)));
    const a = st.get('produktion/n20261218-01');
    put('produktion/n20261218-01', { ...a, pruefung: { urteil: 'nacharbeit', fehler: 2, warnungen: 3, zusammenfassung: 'Ton gut. Tafel B2 zeigt den Pfeil falsch herum, Zahl 47 % steht nicht im Dossier.', nacharbeit_erfolgt: true } });
    put('pruefungen/n20261218-01', { urteil: 'nacharbeit', fehler: [{ bereich: 'inhalt', was: 'Zahl 47 steht nicht im Dossier', wo: 'Bild cells.js:120' }], warnungen: [{ bereich: 'ton', was: 'Zeile c2 im Mix schwer verständlich (0.83)' }], sichtpruefung: { urteil: 'nacharbeit', zusammenfassung: 'Ton gut. Tafel B2 zeigt den Pfeil falsch herum.', fehler: [{ zeile: 'b2', t: 23.3, art: 'fachlich', was: 'Pfeil zeigt von der Nebenniere zur Niere', korrektur: 'Pfeil umdrehen' }], warnungen: ['Untertitel in d1 knapp am Rand'] }, boegen: [{ url: '/_blob/bogen1', id: 'bogen1' }] });
    const now = new Date().toISOString();
    for (const [id, schritt] of [['n20261218-02', 'pruefer'], ['n20261218-03', 'stimme']]) put('produktion/' + id, { thema: id, titel: 'Test ' + id, stand: 'laeuft', schritt, aktualisiert: now, gestartet: now });
    for (const id of ['n20261218-02', 'n20261218-03']) put('skripte/' + id, { thema: id, stand: 'fertig', dauer: 71, videotitel: 'Test ' + id, aktualisiert: '2026-12-19T05:00:00.000Z' });
    put('agenten/pruefer', { ...st.get('agenten/pruefer'), status: 'aktiv', zustand: 'sucht', taetigkeit: 'PRÜFT', nachricht: 'Ich prüfe ...', trigger: 'trig_01STIMMESTIMME' });
    window.__notify && window.__notify();
  });
  await p.waitForTimeout(800);
  ok(await p.evaluate(() => typeof window.__S !== 'undefined'), 'Seite geladen');
  await p.click('[data-tab="freigegeben"]').catch(() => {}); await p.waitForTimeout(500);
  const badge = await p.$$eval('.pf', xs => xs.map(x => x.textContent));
  ok(badge.some(t => /PRÜFER: 2 Fehler/.test(t)), 'Abzeichen auf der Karte: ' + JSON.stringify(badge));
  const live = await p.$$eval('.rc.vd.run', xs => xs.map(x => x.textContent.replace(/\s+/g, ' ').trim()));
  ok(live.length >= 1, 'laufende Produktionen auf Karten: ' + JSON.stringify(live));
  await p.screenshot({ path: D + '/p8_karten.png', fullPage: false });
  const vb = await p.$('.card[data-id="n20261218-01"] [data-act="video"]');
  ok(!!vb, 'Video-Knopf da');
  if (vb) { await vb.click(); await p.waitForTimeout(1200); }
  const pf = await p.$eval('.pfb', x => x.textContent.replace(/\s+/g, ' ').trim()).catch(() => '');
  ok(/Nacharbeit nötig/.test(pf) && /Pfeil umdrehen/.test(pf) && /Zahl 47/.test(pf), 'Prüfbericht im Video: ' + pf.slice(0, 200));
  const dl = await p.$eval('dl', x => x.textContent).catch(() => '');
  ok(/einmal nachgebessert/.test(dl), 'Prüfer-Zeile in den Daten');
  await p.screenshot({ path: D + '/p8_video.png', fullPage: false }); const el = await p.$('.pfb'); if (el) { await el.scrollIntoViewIfNeeded(); await el.screenshot({ path: D + '/p8_pfb.png' }); }
  const T = await p.evaluate(() => { const L = window.__tasksOf('pruefer'); return L && { A: L.A.map(x => x.m), N: L.N.map(x => x.m), E: L.E.map(x => x.m) }; });
  ok(T && T.A.length === 1 && T.E.length >= 1, 'Aufgaben Prüfer: ' + JSON.stringify(T));
  const q = await p.evaluate(() => ({ st: window.__Q.stimme(), pr: window.__Q.pruefer() }));
  ok(true, 'Warteschlangen ' + JSON.stringify(q));
  await b.close(); srv.close && srv.close();
  console.log(log.join('\n')); const f = log.filter(x => !x.startsWith('PASS')).length;
  console.log(`PASS ${log.length - f} FAIL ${f}`);
})().catch(e => { console.log(log.join('\n')); console.log('ERR', e.message); process.exit(1); });
