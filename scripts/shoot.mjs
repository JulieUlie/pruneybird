// Renders the game for review: the intro, the room, a preening round, the close-up and each age. From the project root:
//   node apps/pruneybird/scripts/shoot.mjs <outdir>
// Borrows the Playwright install of apps/applytrack.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, '../../applytrack/package.json'));
const { chromium } = require('@playwright/test');
const out = resolve(process.argv[2] || join(here, '../renders'));
const url = pathToFileURL(join(here, '../site/index.html')).href;
const browser = await chromium.launch(), errs = [];
const open = async (save, opt = {}) => {
  const page = await (await browser.newContext({ viewport: { width: 1400, height: 900 }, ...opt })).newPage();
  page.on('pageerror', e => errs.push(e.message));
  if (save) await page.addInitScript(s => localStorage.setItem('pruneybird.v2', JSON.stringify(s)), { v: 2, hatched: true, name: 'Piko', hits: 20, ...save });
  await page.goto(url); await page.waitForTimeout(700); return page;
};
const shot = (page, name) => page.locator('.stage').screenshot({ path: join(out, name + '.png') });
await Promise.all([
  (async () => { const p = await open(); await shot(p, 'egg'); for (let i = 0; i < 4; i++) { await p.click('#eggBtn'); await p.waitForTimeout(400); } await p.waitForTimeout(2300); await shot(p, 'hatched'); })(),
  (async () => { const p = await open({ lv: 1, feathers: 4, spot: 'shoulder', glow: 'shoulder' }); await p.click('#tag'); await p.waitForTimeout(1200); await shot(p, 'hatchling-details'); })(),
  (async () => { const p = await open({ lv: 4, feathers: 90, spot: 'tv', glow: 'cage' }); await p.click('#tag'); await p.waitForTimeout(1200); await shot(p, 'fledgling-details'); })(),
  (async () => { const p = await open({ lv: 8, feathers: 460, spot: 'shoulder', glow: 'tv' }); await p.waitForTimeout(3500); await shot(p, 'room'); await p.click('#tag'); await p.waitForTimeout(1200); await shot(p, 'grown-details'); })(),
  (async () => { const p = await open({ lv: 8, feathers: 460, spot: 'cageTop', glow: 'cageTop', sky: 'night', lamp: true, tv: true }); await p.waitForTimeout(3000); await shot(p, 'room-night'); await p.click('#go'); await p.waitForTimeout(1150); await shot(p, 'preening'); })(),
  (async () => { const p = await open({ lv: 2, feathers: 14, spot: 'shoulder', glow: 'sofaBack' }, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); await p.waitForTimeout(3000); await p.screenshot({ path: join(out, 'mobile.png') }); })(),
]);
console.log(errs.length ? 'errors: ' + errs.join(' | ') : 'no page errors');
await browser.close();
