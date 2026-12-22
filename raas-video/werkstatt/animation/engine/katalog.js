// node katalog.js [ausgabe-ordner] [--kompakt]  → katalog_1.png … (Musterkatalog aller Piktogramme) oder katalog.png (alles auf einem Bild)
const { chromium } = require('playwright'); const path = require('path'); const serve = require('./_server');
(async () => {
  const kompakt = process.argv.includes('--kompakt'), out = path.resolve(process.argv.slice(2).find(a => !a.startsWith('--')) || '.');
  const srv = await serve(__dirname); const b = await chromium.launch();
  const pg = await b.newPage({ viewport: kompakt ? { width: 1600, height: 1600 } : { width: 1080, height: 1920 } });
  pg.on('console', m => { if (m.type() === 'error') console.log('[page]', m.text()); });
  pg.on('pageerror', e => console.log('[pageerror]', e.message));
  let n = 1;
  for (let i = 1; i <= n; i++) {
    await pg.goto(`${srv.url}/katalog.html?${kompakt ? 'kompakt=1' : 'seite=' + i}`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForFunction(() => window.READY === true, null, { timeout: 30000 });
    n = await pg.evaluate(() => window.N_PAGES);
    if (kompakt) { await pg.locator('#stage').screenshot({ path: `${out}/katalog.png` }); console.log(JSON.stringify(await pg.evaluate(() => window.KATALOG))); break; }
    await pg.screenshot({ path: `${out}/katalog_${i}.png` }); console.log('katalog', i, '/', n);
  }
  await b.close(); srv.close();
})();
