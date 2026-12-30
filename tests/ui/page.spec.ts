// The page around the game: what link previews and phones read, the 404 page and the way to the other apps.
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { open } from '../support';

test.beforeEach(({ page }) => page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort()));

test('the head has its address, colour, icons and a described share picture', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const meta = (n: string) => page.locator(`meta[name="${n}"], meta[property="${n}"]`).getAttribute('content');
  expect(await page.locator('link[rel=canonical]').getAttribute('href')).toBe('https://pruneybird.julietous.workers.dev/');
  expect(await meta('theme-color')).toBe('#24182d');
  expect((await meta('description'))!.length).toBeGreaterThan(70);
  expect((await meta('description'))!.length).toBeLessThanOrEqual(200);
  expect(await meta('og:image:alt')).toContain('Pruneybird');
  for (const [rel, type] of [['icon', 'image/svg+xml'], ['apple-touch-icon', 'image/png']]) {
    const r = await page.request.get(new URL((await page.locator(`link[rel=${rel}]`).getAttribute('href'))!, page.url()).href);
    expect(r.status()).toBe(200);
    expect(r.headers()['content-type']).toContain(type);
  }
});

test('an unknown address answers 404 with a page of its own that leads back @mobile', async ({ page }) => {
  const r = await page.goto('/no/such-page');
  expect(r!.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
  await page.getByRole('link', { name: 'Back to the bird' }).click();
  await expect(page).toHaveTitle(/^Pruneybird: /);
});

test('Cloudflare is told to send the 404 page and the safety headers', () => {
  expect(readFileSync('wrangler.jsonc', 'utf8')).toContain('"not_found_handling": "404-page"');
  const headers = readFileSync('site/_headers', 'utf8');
  expect(headers).toContain('X-Content-Type-Options: nosniff');
  expect(headers).toContain('Referrer-Policy: strict-origin-when-cross-origin');
});

for (const [name, save] of [['egg', undefined], ['room', { lv: 4, feathers: 80 }]] as const) {
  test(`More apps is easy to tap, and axe finds nothing, best practices and the logo included: ${name} @mobile`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, save);
    const more = page.getByRole('contentinfo').getByRole('link', { name: 'More apps' });
    await expect(more).toHaveAttribute('href', 'https://apps.julietous.workers.dev/');
    expect((await more.boundingBox())!.height).toBeGreaterThanOrEqual(24);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pruneybird');
    await page.waitForTimeout(800);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  });
}

test('on a desktop screen the line under the room is not cut off', async ({ page }) => {
  for (const [width, height] of [[1440, 900], [1440, 789], [1920, 953], [2560, 1313]]) {
    await page.setViewportSize({ width, height });
    await open(page, { lv: 4, feathers: 80 });
    const box = (await page.getByRole('contentinfo').boundingBox())!;
    expect(box.y + box.height, `${width}x${height}`).toBeLessThanOrEqual(height + 1);
  }
});
