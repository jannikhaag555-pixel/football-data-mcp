// Render the 1080x1920 thumbnail.
// Usage: node render.js [config.json] [out.png]
// Image paths in the config are relative to this folder (e.g. "assets/kane.png").
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const dir = __dirname;
  const cfgPath = path.resolve(process.argv[2] || path.join(dir, 'config.json'));
  const out = path.resolve(process.argv[3] || path.join(dir, 'thumbnail.png'));
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  for (const k of ['background', 'logo', 'center', 'left', 'right']) {
    if (!cfg[k]) continue;
    const p = path.resolve(dir, cfg[k]);
    if (!fs.existsSync(p)) { console.warn(`missing ${k}: ${p} (placeholder used)`); delete cfg[k]; continue; }
    const ext = path.extname(p).slice(1).toLowerCase().replace('jpg', 'jpeg');
    cfg[k] = `data:image/${ext};base64,${fs.readFileSync(p).toString('base64')}`;
  }
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.addInitScript(c => { window.THUMB_CONFIG = c; }, cfg);
  await page.goto('file://' + path.join(dir, 'template.html'));
  await page.waitForFunction(() => window.RENDER_READY === true);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  await browser.close();
  console.log('wrote', out);
})();
