const { chromium } = require('playwright');
(async () => {
  const times = process.argv.slice(2).map(Number);
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log('[page]', m.text()); });
  pg.on('pageerror', e => console.log('[pageerror]', e.message));
  await pg.goto(process.env.PAGE || 'http://127.0.0.1:8767/index.html');
  await pg.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  for (const t of times) {
    await pg.evaluate(t => window.renderFrame(t), t);
    const dir = process.env.OUT_DIR || '/tmp/claude-0/s/174053081317/scratchpad/v3'; require('fs').mkdirSync(dir, { recursive: true });
    await pg.screenshot({ path: `${dir}/f_${t.toFixed(1)}.png` });
    console.log('shot', t);
  }
  await b.close();
})();
