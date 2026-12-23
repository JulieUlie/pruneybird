import { test, expect } from '@playwright/test';
import { open, preenInTime, saved } from '../support';

test('preening in time earns feathers, fun, a streak and stars @mobile', async ({ page }) => {
  await open(page, { spot: 'shoulder', glow: 'shoulder' });
  const round = preenInTime(page);
  await page.locator('#go').click();
  expect(await round).toBe(4);
  await expect.poll(async () => (await saved(page)).stars.shoulder ?? 0).toBeGreaterThanOrEqual(2);
  const s = await saved(page);
  expect(s.best).toBeGreaterThanOrEqual(3);
  expect(s.feathers).toBeGreaterThanOrEqual(3);
  expect(s.fun).toBeGreaterThan(0);
});

test('missing every beat costs fun and gives no feathers or stars, but takes nothing else', async ({ page }) => {
  await open(page, { spot: 'shoulder', glow: 'shoulder', fun: 50, feathers: 5 });
  await page.locator('#go').click();
  await expect(page.locator('#funN')).toHaveText('30%', { timeout: 20_000 });
  await expect(page.locator('#goTxt')).toHaveText(/Preen here|Fly|Flutter/);
  expect(await saved(page)).toMatchObject({ feathers: 5, fun: 30, lv: 1 });
});

test('the green button sends her to the golden light first', async ({ page }) => {
  await open(page, { lv: 2, feathers: 12, spot: 'shoulder', glow: 'sofaBack' });
  await expect(page.locator('#goTxt')).toHaveText('Flutter to the sofa');
  await page.locator('#go').click();
  await expect(page.locator('#goTxt')).toHaveText(/Get ready…|Preen!/);
  await expect(page.locator('#target')).toBeAttached();
});

test('enough feathers bring the next level and a new perch', async ({ page }) => {
  // cleaning gives 2 feathers: from 9 to 11 passes the 10 for level 2
  await open(page, { feathers: 9, spot: 'shoulder', glow: null, poops: [{ s: 'shoulder', x: 733, y: 434, r: 0 }] });
  await page.locator('#go').click();
  await expect(page.locator('#banT')).toHaveText('Level 2');
  await expect(page.locator('#banS')).toContainText('New perch: the sofa');
  await expect(page.locator('#tagStage')).toHaveText('Hatchling · level 2');
  await expect.poll(async () => (await saved(page)).lv).toBe(2);
});

for (const [lv, feathers, title, stage] of [
  [2, 31, 'Kiwi is a fledgling!', 'Fledgling · level 3'],
  [5, 199, 'Kiwi is all grown up!', 'Grown up · level 6'],
] as const) {
  test(`she changes age at level ${lv + 1}`, async ({ page }) => {
    await open(page, { lv, feathers, spot: 'shoulder', glow: null, poops: [{ s: 'shoulder', x: 733, y: 434, r: 0 }] });
    await page.locator('#poops .poo').first().waitFor({ state: 'attached' });
    // click the dropping itself: with more perches open the button flies to the light instead
    await page.evaluate(() => {
      const r = document.querySelector('#poops .poo')!.getBoundingClientRect();
      document.getElementById('scene')!.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }));
    });
    await expect(page.locator('#banT')).toHaveText(title);
    await expect(page.locator('#tagStage')).toHaveText(stage);
  });
}

test('at 100% fun she sings, pays bonus feathers and the day moves on', async ({ page }) => {
  await open(page, { spot: 'shoulder', glow: 'shoulder', fun: 98, sky: 'sunny' });
  const round = preenInTime(page);
  await page.locator('#go').click();
  await round;
  await expect(page.locator('#goTxt')).toHaveText('Singing…');
  await expect.poll(async () => (await saved(page)).songs, { timeout: 15_000 }).toBe(1);
  expect(await saved(page)).toMatchObject({ sky: 'cloudy', fun: 0 });
});

test('she leaves a dropping after five minutes of play, and the golden light skips that perch', async ({ page }) => {
  await open(page, { lv: 2, feathers: 12, spot: 'shoulder', glow: 'shoulder', pooIn: 1000 });
  await expect(page.locator('#poops .poo')).toHaveCount(1);
  const s = await saved(page);
  expect(s.poops[0].s).toBe('shoulder');
  expect(s.glow).toBe('sofaBack');
});

test('nothing runs down while the player is away', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-23T10:00:00') });
  await open(page, { fun: 60, feathers: 20, lv: 2 });
  await page.clock.fastForward('02:00:00');
  await expect(page.locator('#funN')).toHaveText('60%');
  await expect(page.locator('#ftN')).toHaveText('20');
});

test('golden feathers count on after the last level', async ({ page }) => {
  await open(page, { lv: 8, feathers: 650 });
  await expect(page.locator('#nxt')).toHaveText('Golden feather 3 at 730');
  await page.locator('#tag').click();
  await expect(page.locator('#pFacts')).toContainText('Golden feathers2');
});

test('a damaged save is repaired instead of breaking the game', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await open(page, { lv: 99, feathers: 'abc', fun: -5, spot: 'moon', glow: 'moon', stars: null, poops: [{ s: 'moon' }, null] });
  await expect(page.locator('#tagStage')).toHaveText('Grown up · level 8');
  await expect(page.locator('#ftN')).toHaveText('0');
  await expect(page.locator('#funN')).toHaveText('0%');
  await expect(page.locator('#poops .poo')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('unreadable saved data starts a new egg', async ({ page }) => {
  await open(page, undefined, { 'pruneybird.v2': '{not json' });
  await expect(page.getByText('Tap the egg to help.')).toBeVisible();
});
