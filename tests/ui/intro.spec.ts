import { test, expect } from '@playwright/test';
import { hatch, open, saved } from '../support';

test('a first visit starts with an egg; four taps hatch her and she gets a name @mobile', async ({ page }) => {
  await open(page);
  await expect(page.getByText('Tap the egg to help.')).toBeVisible();
  await hatch(page);
  await page.getByLabel('Her name').fill('Mango');
  await page.getByRole('button', { name: 'Say hello' }).click();
  await expect(page.locator('#tagName')).toHaveText('Mango');
  await expect(page.locator('#tagStage')).toHaveText('Hatchling · level 1');
  await expect(page.locator('#goTxt')).toHaveText('Preen here');
  expect(await saved(page)).toMatchObject({ hatched: true, name: 'Mango', lv: 1, feathers: 0 });
});

test('an empty name becomes Piko', async ({ page }) => {
  await open(page);
  await hatch(page);
  await page.getByLabel('Her name').fill('   ');
  await page.getByRole('button', { name: 'Say hello' }).click();
  await expect(page.locator('#tagName')).toHaveText('Piko');
});

test('the egg can be hatched with the space bar', async ({ page }) => {
  await open(page);
  for (const next of ['Did you hear that?', "It's cracking!", 'Almost there…', null]) {
    await page.waitForTimeout(320);                       // taps within 260 ms count as one
    await page.keyboard.press('Space');
    if (next) await expect(page.getByText(next)).toBeVisible();
  }
  await expect(page.getByLabel('Her name')).toBeVisible();
});

test('a bird from version 1 keeps her name as the suggestion', async ({ page }) => {
  await open(page, undefined, { 'pruneybird.v1': JSON.stringify({ name: 'Coco' }) });
  await hatch(page);
  await expect(page.getByLabel('Her name')).toHaveValue('Coco');
});

test('a hatched bird is still there after a reload', async ({ page }) => {
  await open(page, { feathers: 40, lv: 3 });
  await page.reload();
  await expect(page.locator('#tagName')).toHaveText('Kiwi');
  await expect(page.locator('#ftN')).toHaveText('40');
  await expect(page.getByRole('button', { name: 'Tap the egg' })).toBeHidden();
});
