// Renders close-ups of the conure for review. From the project root:
//   node apps/pruneybird/scripts/shoot.mjs <outdir>
// Borrows the Playwright install of apps/applytrack.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, '../../applytrack/package.json'));
const { chromium } = require('@playwright/test');
const out = resolve(process.argv[2] || here);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 });
const errs = []; page.on('pageerror', e => errs.push(e.message));
await page.goto(pathToFileURL(join(here, '../site/index.html')).href);
await page.addStyleTag({ content: '.pet *{animation-play-state:paused!important}' });
await page.waitForTimeout(900);
await page.locator('.stage').screenshot({ path: join(out, 'room.png') });
// open Piko's details popup for the portrait and a popup shot
await page.evaluate(() => { document.getElementById('pop').hidden = false; });
await page.locator('#port').screenshot({ path: join(out, 'portrait.png') });
await page.locator('.stage').screenshot({ path: join(out, 'room-popup.png') });
// big standalone close-up of the bird
await page.evaluate(() => {
  const s = document.getElementById('portSvg').cloneNode(true);
  s.id = 'big'; s.setAttribute('viewBox', '20 40 200 200'); s.style.cssText = 'position:fixed;left:0;top:0;width:900px;height:900px;z-index:99;background:#ffe08a';
  document.body.appendChild(s);
});
await page.locator('#big').screenshot({ path: join(out, 'closeup.png') });
console.log(errs.length ? 'errors: ' + errs.join(' | ') : 'no page errors');
await browser.close();
