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
const url = pathToFileURL(join(here, '../site/index.html')).href;
const browser = await chromium.launch();

// the hatching egg comes from the intro
const intro = await (await browser.newContext()).newPage();
await intro.goto(url);
for (let i = 0; i < 4; i++) { await intro.click('#eggBtn'); await intro.waitForTimeout(400); }
await intro.waitForTimeout(1500);
const egg = await intro.evaluate(() => { document.getElementById('eCap').remove(); document.getElementById('eWhole').remove(); return document.getElementById('eggSvg').innerHTML; });

const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 } })).newPage();
await page.addInitScript(() => localStorage.setItem('pruneybird.v2', JSON.stringify({ v: 2, hatched: true, name: 'Piko', feathers: 460, lv: 8, spot: 'shoulder', glow: 'tv' })));
await page.goto(url);
await page.waitForTimeout(500);
await page.addStyleTag({ content: `
  header,footer,.dock,.pop,.bubble,.toast,#spots,#poops,#cosy,.wash{display:none!important}
  main{display:block;padding:0;max-width:none}
  .stage{border:0;border-radius:0;box-shadow:none}
  .scene{width:1200px;height:630px;aspect-ratio:auto}
  .scene .layer{height:auto!important;inset:auto!important;left:0!important;top:0!important}
  .cam{transform:scale(1.45) translate(-218px,-188px)!important;transition:none!important}
  .pet *{animation-play-state:paused!important}
  .og{position:absolute;left:36px;top:34px;z-index:9;background:#24182d;border:4px solid #14101a;border-radius:24px;padding:20px 26px 22px;box-shadow:0 6px 0 #14101a;width:372px;box-sizing:border-box}
  .og h1{font:700 62px/1 Fredoka,Nunito,sans-serif;color:#8be04e;-webkit-text-stroke:2px #14101a;paint-order:stroke fill;transform:skew(-6deg);margin:0}
  .og h1 span{color:#ffc93c}
  .og p{font:800 21px/1.35 Nunito,system-ui,sans-serif;color:#fff3e4;margin:12px 0 0}
  .port2{position:absolute;left:36px;bottom:36px;width:372px;height:318px;border:4px solid #14101a;border-radius:24px;overflow:hidden;box-shadow:0 6px 0 #14101a;z-index:9;background:radial-gradient(circle at 50% 42%,#74506a,#2b1a35 72%);box-sizing:border-box}
  .port2 svg{width:100%;height:100%;display:block}
` });
await page.evaluate(egg => {
  const scene = document.getElementById('scene');
  const d = document.createElement('div'); d.className = 'og';
  d.innerHTML = '<h1>Pruney<span>bird</span></h1><p>Hatch a baby conure, name her, and preen along to her rhythm.</p>';
  scene.appendChild(d);
  const p = document.createElement('div'); p.className = 'port2';
  p.innerHTML = `<svg viewBox="340 180 520 440">${egg}</svg>`; scene.appendChild(p);
}, egg);
await page.evaluate(() => Promise.all([document.fonts.load('700 62px Fredoka'), document.fonts.load('800 21px Nunito'), document.fonts.ready]));
await page.waitForTimeout(400);
await page.locator('#scene').screenshot({ path: out, type: 'jpeg', quality: 88 });
console.log('wrote', out);
await browser.close();
