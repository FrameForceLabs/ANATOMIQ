// Dumps the SFX cue list (window.SFX) collected while the cells are built → ../audio/sfx_cues.json
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const srv = await require('./_server')(process.cwd());
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto(process.env.PAGE || srv.url + '/index.html');
  await pg.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const cues = await pg.evaluate(() => window.SFX.map(c => ({ ...c })).sort((a, b) => a.t - b.t));
  fs.writeFileSync('../audio/sfx_cues.json', JSON.stringify(cues, null, 1));
  const by = {}; cues.forEach(c => by[c.type] = (by[c.type] || 0) + 1);
  console.log(cues.length, 'cues', JSON.stringify(by));
  await b.close(); srv.close();
})();
