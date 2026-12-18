const { chromium } = require('playwright');
const fs = require('fs');
const D = '/tmp/claude-0/s/174053081317/scratchpad/redaktion';
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const [name, w, h, mock] of [['desk', 1280, 900, 1], ['phone', 400, 860, 1], ['empty', 720, 900, 2]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    p.on('pageerror', e => errs.push(name + ' PAGEERR: ' + e.message));
    let src = fs.readFileSync(D + '/mock.js', 'utf8');
    if (mock === 2) src = src.replace("ag.forEach(([id, d]) => put('agenten/' + id, d));", "ag.slice(0,2).forEach(([id, d]) => put('agenten/' + id, {...d, zustand:'bereit', nachricht:'Ich suche heute Nacht 10 neue Themen.'}));").replace("TT.forEach(", "[].forEach(").replace("put('themen/p-niere'", "0&&put('themen/p-niere'").replace("put('laeufe/", "0&&put('laeufe/");
    await p.addInitScript(src);
    await p.goto('file:///home/user/raas-video/redaktion/index.html');
    await p.waitForTimeout(1800);
    await p.screenshot({ path: `${D}/${name}.png`, fullPage: name !== 'desk' });
    if (name === 'desk') {
      await p.screenshot({ path: `${D}/desk_full.png`, fullPage: true });
      // Aktionen testen
      await p.click('.card >> nth=0 >> text=Freigeben'); await p.waitForTimeout(300);
      await p.screenshot({ path: `${D}/desk_stamp.png`, clip: { x: 0, y: 0, width: 1280, height: 900 } });
      await p.waitForTimeout(900);
      await p.click('.card >> nth=0 >> text=Ergänzen'); await p.keyboard.type('Bitte mit Fokus auf Kraftsportler.');
      await p.click('text=Notiz speichern'); await p.waitForTimeout(500);
      await p.click('.st[data-ag="scout"]'); await p.waitForTimeout(500);
      await p.screenshot({ path: `${D}/desk_panel.png` });
      await p.keyboard.press('Escape');
      await p.click('#addAg'); await p.waitForTimeout(300);
      await p.fill('#ag-name', 'Faktencheck'); await p.selectOption('#ag-form', 'geist'); await p.selectOption('#ag-acc', 'lupe');
      await p.screenshot({ path: `${D}/desk_add.png` });
      await p.click('text=Agent anlegen'); await p.waitForTimeout(500);
      await p.click('[data-tab="alle"]'); await p.waitForTimeout(400);
      const st = await p.evaluate(() => [...window.__store.entries()].filter(([k]) => k.startsWith('themen/n20261218-01') || k.startsWith('agenten/faktencheck')).map(([k, v]) => k + ' ' + v.status + ' ' + (v.notiz || '')));
      console.log('STORE', JSON.stringify(st));
      await p.screenshot({ path: `${D}/desk_after.png` });
    }
    await p.close();
  }
  console.log('ERRORS', JSON.stringify(errs));
  await b.close();
})();
