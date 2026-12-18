// node katalog.js [ausgabe-ordner]  → katalog_1.png … (Musterkatalog aller Piktogramme)
const { chromium } = require('playwright'); const path = require('path'); const serve = require('./_server');
(async () => {
  const out = path.resolve(process.argv[2] || '.');
  const srv = await serve(__dirname); const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('console', m => { if (m.type() === 'error') console.log('[page]', m.text()); });
  pg.on('pageerror', e => console.log('[pageerror]', e.message));
  let n = 1;
  for (let i = 1; i <= n; i++) {
    await pg.goto(`${srv.url}/katalog.html?seite=${i}`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForFunction(() => window.READY === true, null, { timeout: 30000 });
    n = await pg.evaluate(() => window.N_PAGES);
    await pg.screenshot({ path: `${out}/katalog_${i}.png` }); console.log('katalog', i, '/', n);
  }
  await b.close(); srv.close();
})();
