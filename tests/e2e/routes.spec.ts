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

// One context per group. Waiting for 181 simulations in a single test can run
// out of time before the last countries get a turn, even when each one loads.
test.describe('every country', () => {
  test.skip(
    ({ viewport }) => (viewport?.width ?? 0) > 1500,
    'the laptop size is enough for the bulk run',
  );
  test.setTimeout(600_000);
  for (const screen of ['', '/shape', '/watch']) {
    const groups = screen === '/watch' ? 6 : 1;
    for (let group = 0; group < groups; group++) {
      const part = groups === 1 ? '' : ', group ' + String(group + 1) + ' of ' + String(groups);
      test(`country${screen || ' page'} for all countries${part}`, async ({ page }) => {
        const problems = watchProblems(page);
        const failures: string[] = [];
        const all = countryCodes();
        const boundary = (n: number) => Math.floor((n * all.length) / groups);
        const countries = all.slice(boundary(group), boundary(group + 1));
        expect(countries.length).toBeGreaterThan(0);
        for (const code of countries) {
          await test.step(code, async () => {
            const before = problems().length;
            await page.goto(`/#/country/${code}${screen}`);
            if (screen === '/watch') {
              await page.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 90_000 });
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
          });
        }
        expect(failures).toEqual([]);
      });
    }
  }
});
