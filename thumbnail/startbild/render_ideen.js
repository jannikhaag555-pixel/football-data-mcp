// node render_ideen.js  -> idee_1.png, idee_2.png, idee_3.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const c of ['1', '2', '3']) {
    await page.goto('file://' + path.join(__dirname, 'ideen.html') + '?c=' + c);
    await page.waitForFunction(() => window.READY === true);
    await page.screenshot({ path: path.join(__dirname, `idee_${c}.png`) });
    console.log('wrote idee_' + c);
  }
  await browser.close();
})();
