// Renders Pruneybird's 1200x630 share banner. From the project root:
//   node apps/pruneybird/scripts/og.mjs apps/pruneybird/site/og-YYYYMMDD.jpg
// Borrows the Playwright install of apps/applytrack.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, '../../applytrack/package.json'));
const { chromium } = require('@playwright/test');
const out = resolve(process.argv[2] || join(here, '../site/og.jpg'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.addInitScript(() => localStorage.setItem('pruneybird.v1', JSON.stringify({ spot: 'shoulder', last: Date.now(), pooAt: Date.now() + 6e5 })));
await page.goto(pathToFileURL(join(here, '../site/index.html')).href);
await page.waitForTimeout(400);
await page.addStyleTag({ content: `
  header,footer,.dock,.pop,.bubble,.toast,#spots,#poops,.wash{display:none!important}
  main{display:block;padding:0;max-width:none}
  .stage{border:0;border-radius:0;box-shadow:none}
  .scene{width:1200px;height:630px;aspect-ratio:auto}
  .scene .layer{height:auto!important;inset:auto!important;left:0!important;top:-60px!important}
  .pet *{animation-play-state:paused!important}
  .og{position:absolute;left:36px;top:30px;z-index:9;background:#24182d;border:4px solid #14101a;border-radius:22px;padding:18px 24px 20px;box-shadow:0 6px 0 #14101a;max-width:430px}
  .og h1{font:400 64px/1 "Lilita One",Impact,sans-serif;color:#8be04e;-webkit-text-stroke:2px #14101a;paint-order:stroke fill;transform:skew(-6deg);margin:0}
  .og h1 span{color:#ffc93c}
  .og p{font:800 21px/1.35 Nunito,system-ui,sans-serif;color:#fff3e4;margin:10px 0 0}
  .port2{position:absolute;right:36px;top:30px;width:300px;height:300px;border:4px solid #14101a;border-radius:22px;overflow:hidden;box-shadow:0 6px 0 #14101a;z-index:9}
  .port2 svg{width:100%;height:100%;display:block}
` });
await page.evaluate(() => {
  const scene = document.getElementById('scene');
  const d = document.createElement('div'); d.className = 'og';
  d.innerHTML = '<h1>Pruney<span>bird</span></h1><p>Look after Piko, a green-cheeked conure, and find the comfiest spots in the living room for preening.</p>';
  scene.appendChild(d);
  const p = document.createElement('div'); p.className = 'port2';
  const s = document.getElementById('portSvg'); s.setAttribute('viewBox','20 40 200 200'); p.appendChild(s); scene.appendChild(p);
});
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.locator('#scene').screenshot({ path: out, type: 'jpeg', quality: 88, clip: undefined });
console.log('wrote', out);
await browser.close();
