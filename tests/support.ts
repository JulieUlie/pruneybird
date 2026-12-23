import { expect, type Page } from '@playwright/test';

/** Opens the game with a saved bird (or, without `save`, as a first visit). Fonts stay local. */
export async function open(page: Page, save?: Record<string, unknown>, extra: Record<string, string> = {}) {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.addInitScript(([s, extra]) => {
    if (sessionStorage.getItem('seeded')) return;         // a reload keeps what the game saved itself
    sessionStorage.setItem('seeded', '1');
    for (const [k, v] of Object.entries(extra as Record<string, string>)) localStorage.setItem(k, v);
    if (s) localStorage.setItem('pruneybird.v2', JSON.stringify({ v: 2, hatched: true, name: 'Kiwi', hits: 10, snd: false, ...(s as object) }));
  }, [save ?? null, extra] as const);
  await page.goto('/');
}

export const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('pruneybird.v2')!));

/** Four taps on the egg (it ignores taps within 260 ms of each other), until the name form shows. */
export async function hatch(page: Page) {
  const egg = page.getByRole('button', { name: 'Tap the egg' });
  for (const next of ['Did you hear that?', "It's cracking!", 'Almost there…']) {
    await page.waitForTimeout(300);
    await egg.click();
    await expect(page.getByText(next)).toBeVisible();
  }
  await page.waitForTimeout(300);
  await egg.click();
  await expect(page.getByLabel('Her name')).toBeVisible();
}

/** Presses the green button each time a closing ring reaches the target ring, for one whole round. */
export function preenInTime(page: Page) {
  return page.evaluate(() => new Promise<number>((resolve, reject) => {
    const go = document.getElementById('go')!, tapped = new Set<string>(), t0 = performance.now();
    let seen = false;
    (function look() {
      const target = document.getElementById('target');
      if (target) {
        seen = true;
        const r = Number(target.getAttribute('r'));
        for (const ring of document.querySelectorAll('.rg')) {
          if (tapped.has(ring.id) || Number(ring.getAttribute('opacity')) === 0) continue;
          if (Number(ring.getAttribute('r')) <= r + 1.5) {
            tapped.add(ring.id);
            go.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }));
          }
          break;                                          // rings close in order
        }
      } else if (seen) return resolve(tapped.size);
      if (performance.now() - t0 > 30_000) return reject(new Error('no preening round within 30 s'));
      requestAnimationFrame(look);
    })();
  }));
}
