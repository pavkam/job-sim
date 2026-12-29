import { expect, test } from '@playwright/test';
import { watchProblems } from './helpers';

// Six place cards: the words never run into the figures. Made from Dev 3's check (lead, task 179).
const SIZES = [
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
] as const;
const PAIRS = ['', 'IND', 'ARE', 'BIH'];

for (const [width, height] of SIZES) {
  for (const pair of PAIRS) {
    test(
      'place cards at ' +
        width +
        'x' +
        height +
        ' ' +
        (pair ? 'with ' + pair : 'alone') +
        ': nothing runs out of its card',
      async ({ page }, info) => {
        test.skip(info.project.name !== 'laptop', 'the sizes are set here, one project is enough');
        test.setTimeout(120_000);
        const problems = watchProblems(page);
        await page.addInitScript(() => localStorage.setItem('visited', 'yes'));
        await page.setViewportSize({ width, height });
        await page.goto('/#/country/DEU/watch?s=2BB&at=2042-01' + (pair ? '&with=' + pair : ''));
        const heads = page.locator('[class*=placeHead], [class*=fineHead]');
        await expect(heads).toHaveCount(6, { timeout: 60_000 });
        // The cards draw their figures a moment after they appear, so look until two looks agree.
        const look = () =>
          page.evaluate(() =>
            [...document.querySelectorAll('[class*=placeHead], [class*=fineHead]')].map(head => {
              const box = head.getBoundingClientRect();
              const parts = [...head.querySelectorAll('h3, p')].filter(
                e => e.getBoundingClientRect().height > 0,
              );
              return {
                name: head.querySelector('h3')?.textContent ?? '',
                below: Math.round(
                  Math.max(...parts.map(e => e.getBoundingClientRect().bottom)) - box.bottom,
                ),
                right: Math.round(
                  Math.max(...parts.map(e => e.getBoundingClientRect().right)) - box.right,
                ),
              };
            }),
          );
        let found = await look();
        for (let tries = 0; tries < 20; tries++) {
          await page.waitForTimeout(1000);
          const again = await look();
          const same = JSON.stringify(again) === JSON.stringify(found);
          found = again;
          if (same && tries >= 2) {
            break;
          }
        }
        expect(found, 'six cards').toHaveLength(6);
        expect(
          found.filter(card => card.below > 1 || card.right > 1),
          'cards whose last line ends outside the head box (pixels past the edge)',
        ).toEqual([]);
        expect(problems()).toEqual([]);
      },
    );
  }
}
