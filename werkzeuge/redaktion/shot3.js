const { chromium } = require('playwright');
const fs = require('fs');
const D = '/tmp/claude-0/s/174053081317/scratchpad/redaktion';
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const src = fs.readFileSync(D + '/mock2.js', 'utf8');
  for (const [name, w, h] of [['f_desk', 1280, 900], ['f_phone', 400, 860]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    p.on('pageerror', e => errs.push(name + ' PAGEERR: ' + e.message));
    await p.addInitScript(src);
    await p.goto('file:///home/user/raas-video/redaktion/index.html');
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${D}/${name}_stage.png` });
    await p.click('[data-tab="freigegeben"]'); await p.waitForTimeout(700);
    const cards = await p.$('#liste'); await cards.scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${D}/${name}_cards.png`, fullPage: name === 'f_desk' });
    await p.click('.card[data-id="n20261218-01"] [data-act="dossier"]'); await p.waitForTimeout(900);
    await p.screenshot({ path: `${D}/${name}_dz1.png` });
    const H = await p.evaluate(() => document.querySelector('#pn').scrollHeight);
    for (let y = 1; y * (h - 100) < H; y++) { await p.evaluate(v => document.querySelector('#pn').scrollTop = v, y * (h - 160)); await p.waitForTimeout(250); await p.screenshot({ path: `${D}/${name}_dz${y + 1}.png` }); }
    if (name === 'f_desk') {
      await p.click('[data-p="nochmal"]'); await p.waitForTimeout(400);
      const r = await p.evaluate(() => window.__store.get('recherchen/n20261218-01'));
      console.log('WUNSCH', r.stand, !!r.gewuenscht);
      await p.screenshot({ path: `${D}/${name}_wunsch.png` });
      await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      await p.click('.st[data-ag="fakten"]'); await p.waitForTimeout(500);
      await p.screenshot({ path: `${D}/${name}_agent.png` });
      await p.keyboard.press('Escape');
      // Dossier fehlt
      await p.click('.card[data-id="n20261218-05"] [data-act="dossier"]'); await p.waitForTimeout(700);
      await p.screenshot({ path: `${D}/${name}_miss.png` });
    }
    await p.close();
  }
  console.log('ERRORS', JSON.stringify(errs));
  await b.close();
})();
