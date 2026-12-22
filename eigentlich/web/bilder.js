// Einzelbilder der Szenen: node bilder.js <ausgabeordner> [szene ...]   (im Ordner web/ aufrufen)
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
(async () => {
  const ziel = path.resolve(process.argv[2] || '../pruefung'), nur = process.argv.slice(3); fs.mkdirSync(ziel, { recursive: true });
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: +(process.env.SKALA || 1) });
  pg.on('pageerror', e => { console.log('[Fehler]', e.message); process.exitCode = 1; });
  await pg.goto('file://' + path.join(__dirname, 'index.html')); await pg.waitForFunction(() => window.READY === true);
  const alle = await pg.evaluate(() => Object.keys(SZENEN));
  for (const [i, s] of alle.entries()) if (!nur.length || nur.includes(s)) {
    await pg.evaluate(s => zeige(s, 1), s); await pg.screenshot({ path: `${ziel}/${i + 1}_${s}.png` });
  }
  await b.close();
})();
