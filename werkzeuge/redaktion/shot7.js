// Zusatztests: Startknopf lässt die Sperre der Cloud-Produktion stehen; „Neu produzieren“ bei abgenommenem Thema.
const { chromium } = require('playwright');
const fs = require('fs');
const serve = require('/home/user/raas-video/werkstatt/animation/engine/_server.js');
const D = '/tmp/claude-0/s/174053081317/scratchpad/redaktion';
const src = fs.readFileSync(D + '/mock5.js', 'utf8');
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
  await p.goto(URL); await p.waitForTimeout(1500);
  // 1) Die Cloud setzt im Hintergrund ein Feld, das die Seite noch nicht kennt (veralteter Zwischenspeicher).
  await p.evaluate(() => { const k = 'steuerung/produktion'; window.__store.set(k, { ...(window.__store.get(k) || {}), probe: 'cloud' }); });
  await p.click('[data-tab="freigegeben"]'); await p.waitForTimeout(400);
  const btn = await p.$('.card[data-id="n20261218-05"] .rc.vd [data-act="prstart"]');
  ok(!!btn, 'T1 Knopf „Jetzt produzieren“ da');
  if (btn) { await btn.click(); await p.waitForTimeout(1500); }
  const ctl = await p.evaluate(() => window.__store.get('steuerung/produktion'));
  ok(ctl && ctl.probe === 'cloud' && ctl.angestossen, 'T2 Feld der Cloud bleibt, angestossen gesetzt: ' + JSON.stringify(ctl));
  // 2) Abgenommenes Thema (Status produziert) mit Wunsch kommt in die Warteschlange, ohne Wunsch nicht.
  const r = await p.evaluate(() => {
    const id = 'n20261218-01', S = window.__S, t = { ...(S.themen ? {} : {}), status: 'produziert' };
    const old = S.prod.get(id); const res = [];
    S.prod.set(id, { ...old, stand: 'wunsch' }); res.push(window.__needsProd(id, t));
    S.prod.set(id, { ...old, stand: 'fertig' }); res.push(window.__needsProd(id, t));
    S.prod.set(id, old); return res;
  });
  ok(r[0] === true && r[1] === false, 'T3 produziert+wunsch → Warteschlange, produziert+fertig → nicht: ' + JSON.stringify(r));
  await b.close(); srv.close && srv.close();
  console.log(log.join('\n')); const f = log.filter(x => !x.startsWith('PASS')).length;
  console.log(`PASS ${log.length - f} FAIL ${f}`);
})().catch(e => { console.log(log.join('\n')); console.log('ERR', e.message); process.exit(1); });
