const { chromium } = require('playwright');
const fs = require('fs');
const D = '/tmp/claude-0/s/174053081317/scratchpad/redaktion';
(async () => {
  const b = await chromium.launch(); const errs = [];
  const src = fs.readFileSync(D + '/mock.js', 'utf8');
  const shots = [];
  for (const [name, w, h] of [['d2', 1280, 520], ['p2', 400, 700]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on('pageerror', e => errs.push(name + ' PAGEERR: ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(src); await p.goto('file:///home/user/raas-video/redaktion/index.html'); await p.waitForTimeout(1900);
    await p.screenshot({ path: `${D}/${name}.png` }); shots.push(`${D}/${name}.png`);
    if (name === 'd2') {
      const ov = await p.evaluate(() => { const w = document.querySelector('.wrap'); return [w.scrollWidth, w.clientWidth]; }); console.log('rail scroll/client', ov);
      await p.setViewportSize({ width: 1280, height: 900 });
      await p.click('.card >> nth=0 >> text=Freigeben'); await p.waitForTimeout(260);
      await p.screenshot({ path: `${D}/d_stamp.png`, clip: { x: 0, y: 100, width: 1280, height: 800 } });
      await p.waitForTimeout(1200);
      await p.screenshot({ path: `${D}/d_ok.png`, clip: { x: 0, y: 100, width: 640, height: 300 } });
    }
    if (name === 'p2') { await p.evaluate(() => window.scrollTo(0, 880)); await p.waitForTimeout(300); await p.screenshot({ path: `${D}/p3.png` }); }
    await p.close();
  }
  console.log('ERRORS', JSON.stringify(errs)); await b.close();
})();
