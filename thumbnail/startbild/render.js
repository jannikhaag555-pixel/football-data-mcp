// node render.js [A|B] [out.png] [titel] [rotesWort] [zusatz] [label]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [v = 'A', out = `startbild_neu_${v}.png`, titel, rot, zusatz, label] = process.argv.slice(2);
  const q = new URLSearchParams({ v });
  if (titel) q.set('titel', titel); if (rot) q.set('rot', rot);
  if (zusatz) q.set('zusatz', zusatz); if (label) q.set('label', label);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, (process.env.TPL || 'startbild.html')) + '?' + q);
  await page.waitForFunction(() => window.READY === true);
  await page.screenshot({ path: path.resolve(__dirname, out) });
  await browser.close();
  console.log('wrote', out);
})();
