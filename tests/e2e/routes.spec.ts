import { expect, test } from '@playwright/test';
import { countryCodes, expectNoBrokenText, expectNoSideScroll, watchProblems } from './helpers';

const fixed = [
  '/',
  '/country/USA',
  '/country/WLD',
  '/country/USA/shape',
  '/country/USA/watch',
  '/country/WLD/shape',
  '/country/WLD/watch',
  '/tables',
  '/how-it-works',
  '/nowhere',
];

for (const route of fixed) {
  test(`page ${route} is healthy`, async ({ page }) => {
    const problems = watchProblems(page);
    await page.goto(`/#${route}`);
    await page.waitForTimeout(1500);
    await expect(page.locator('h1, h2').first()).toBeVisible();
    await expectNoBrokenText(page);
    await expectNoSideScroll(page);
    expect(problems()).toEqual([]);
  });
}

// Bulk: every country, three screens. One browser context, so it stays quick.
test.describe('every country', () => {
  test.skip(
    ({ viewport }) => (viewport?.width ?? 0) > 1500,
    'the laptop size is enough for the bulk run',
  );
  test.setTimeout(600_000);
  for (const screen of ['', '/shape', '/watch']) {
    test(`country${screen || ' page'} for all countries`, async ({ page }) => {
      const problems = watchProblems(page);
      const failures: string[] = [];
      for (const code of countryCodes()) {
        const before = problems().length;
        await page.goto(`/#/country/${code}${screen}`);
        if (screen === '/watch') {
          await page.getByRole('slider', { name: 'Month' }).waitFor();
        }
        await page.waitForTimeout(screen === '/watch' ? 1200 : 400);
        const text = await page.locator('body').innerText();
        if (/NaN|undefined|Infinity|\[object|\bnull\b/.test(text)) {
          failures.push(`${code}: broken text`);
        }
        if (text.includes('This page does not exist')) {
          failures.push(`${code}: page missing`);
        }
        const fresh = problems().slice(before);
        if (fresh.length > 0) {
          failures.push(`${code}: ${fresh.length} problem(s), first: ${fresh[0]}`);
        }
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        if (overflow > 1) {
          failures.push(`${code}: wider than the window by ${overflow}px`);
        }
      }
      expect(failures).toEqual([]);
    });
  }
});
