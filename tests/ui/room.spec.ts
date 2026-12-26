import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { open, saved } from '../support';

const MID = { lv: 4, feathers: 80, fun: 40, spot: 'sofaBack', glow: 'tv', stars: { shoulder: 3, sofaBack: 1 }, best: 12 };

test('her details show level, facts, perches and song, and close with Escape @mobile', async ({ page }) => {
  await open(page, MID);
  await page.locator('#tag').click();
  const details = page.getByRole('dialog', { name: "Kiwi's details" });
  await expect(details).toBeVisible();
  await expect(details.locator('#pStage')).toHaveText('Fledgling · level 4 of 8');
  await expect(details.locator('#pFacts')).toContainText('Best streak12');
  await expect(details.locator('#pFacts')).toContainText('4 of 24');
  await expect(details.locator('#perches li:not(.locked)')).toHaveCount(4);
  await expect(details.locator('#perches li.locked')).toHaveCount(4);
  await expect(details.locator('#songTxt')).toHaveText('10 of 24 notes learned');
  await page.keyboard.press('Escape');
  await expect(details).toBeHidden();
  await expect(page.locator('#tag')).toBeFocused();
});

test('she can be renamed; an empty name is ignored', async ({ page }) => {
  await open(page, MID);
  await page.locator('#tag').click();
  await page.getByLabel('Rename your bird').fill('Lime');
  await expect(page.locator('#tagName')).toHaveText('Lime');
  await page.getByLabel('Rename your bird').fill('');
  expect((await saved(page)).name).toBe('Lime');
});

test('starting over needs a second click', async ({ page }) => {
  await open(page, MID);
  await page.locator('#tag').click();
  await page.locator('#newEgg').click();
  await expect(page.locator('#newEgg')).toHaveText('Really start over? Click again');
  expect((await saved(page)).hatched).toBe(true);
  await page.locator('#newEgg').click();
  await expect(page.getByText('Tap the egg to help.')).toBeVisible();
  expect(await saved(page)).toMatchObject({ hatched: false, feathers: 0, lv: 1 });
});

test('the lamp, the TV and the window are switches, by keyboard too', async ({ page }) => {
  await open(page, MID);
  await page.getByRole('button', { name: 'Lamp on or off' }).press('Enter');
  await page.getByRole('button', { name: 'TV on or off' }).press('Enter');
  await page.getByRole('button', { name: 'Change the weather outside' }).press('Enter');
  expect(await saved(page)).toMatchObject({ lamp: true, tv: true, sky: 'cloudy' });
});

test('the sound button is a toggle that is remembered', async ({ page }) => {
  await open(page, { ...MID, snd: true });
  const sound = page.locator('#tSnd');
  await expect(sound).toHaveAttribute('aria-pressed', 'true');
  await sound.click();
  await expect(sound).toHaveText('Sound off');
  await page.reload();
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
});

for (const [name, save, details] of [['egg', undefined, false], ['room', MID, false], ['details', MID, true]] as const) {
  test(`no WCAG A/AA problems: ${name}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, save);
    if (details) { await page.locator('#tag').click(); await expect(page.locator('#pop')).toBeVisible(); }
    await page.waitForTimeout(800);
    const { violations } = await new AxeBuilder({ page }).exclude('.logo') /* axe takes the logo's dark outline for its text colour */.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '')).join(' | ')}`)).toEqual([]);
  });
}

test('dragging the portrait turns her all the way round, then the painted bird comes back; a click still scritches', async ({ page }) => {
  await open(page, MID);
  await page.locator('#tag').click();
  const port = page.locator('#port'), box = (await port.boundingBox())!;
  const y = box.y + box.height / 2, picture = () => page.locator('#portTurn').evaluate((c: HTMLCanvasElement) => c.toDataURL());
  await page.mouse.move(box.x + 20, y);
  await page.mouse.down();
  await page.mouse.move(box.x + 50, y, { steps: 3 });
  await expect(port).toHaveClass(/turning/);
  await page.waitForTimeout(150);
  const side = await picture();
  await page.mouse.move(box.x + 100, y, { steps: 5 });
  await expect.poll(picture).not.toBe(side);
  await page.mouse.up();
  await expect(page.locator('#pfx .fxp')).toHaveCount(0);     // letting go after a turn is not a click
  await expect(port).not.toHaveClass(/turning/, { timeout: 15_000 });
  await port.click();
  await expect(page.locator('#pfx .fxp').first()).toBeAttached();
});
