// The egg, the room and her details fit the most used phones, tablets and desktop screens (see formats.ts).
import { test, expect } from '@playwright/test';
import { FORMATS, expectFits, watchErrors } from './formats';
import { open } from '../support';

for (const f of FORMATS) {
  test.describe(f.name, () => {
    test.use({ ...f.use, reducedMotion: 'reduce' });

    test('egg, room and details fit the screen', async ({ page }) => {
      const errors = watchErrors(page);
      await open(page);
      await expect(page.getByText('Tap the egg to help.')).toBeVisible();
      await expectFits(page, f.touch, 'egg');

      await page.evaluate(() => localStorage.setItem('pruneybird.v2', JSON.stringify({ v: 2, hatched: true, name: 'Kiwi', lv: 8, feathers: 650, snd: false, spot: 'shoulder', glow: 'tv' })));
      // pagehide saves the egg again, so block that one write
      await page.evaluate(() => { Storage.prototype.setItem = () => {}; });
      await page.reload();
      await expect(page.locator('#tagName')).toHaveText('Kiwi');
      await expect(page.locator('#go')).toBeVisible();
      await expectFits(page, f.touch, 'room');

      await page.locator('#tag').click();
      await expect(page.locator('#pop')).toBeVisible();
      await expectFits(page, f.touch, 'details');
      expect(errors).toEqual([]);
    });
  });
}
