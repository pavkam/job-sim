import { expect, test } from '@playwright/test';

/** The panel on a laptop and on a phone. */
const WINDOWS = [
  { width: 1440, height: 900 },
  { width: 390, height: 800 },
] as const;

for (const size of WINDOWS) {
  test(`at ${size.width} wide, no formula is wider than the panel`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto('#/formulas');
    const boxes = page.locator('[data-formula]');
    await expect(boxes.first()).toBeVisible({ timeout: 20_000 });
    expect(await boxes.count()).toBeGreaterThan(100);
    // The maths font comes with the first formula; measure once it is there.
    await page.evaluate(() => document.fonts.ready);
    const wide = await page.locator('[data-formula] math').evaluateAll(all =>
      all.flatMap(math => {
        const box = math.closest('[data-formula]')!;
        const room = box.clientWidth;
        const width = Math.ceil(math.getBoundingClientRect().width);
        return width > room + 1 ? [`${box.getAttribute('data-formula')}: ${width} > ${room}`] : [];
      }),
    );
    expect(wide).toEqual([]);
  });
}
