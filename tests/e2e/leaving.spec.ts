import { expect, test } from '@playwright/test';
import { watchProblems } from './helpers';

const SCREENS = [
  '/',
  '/country/DEU',
  '/questions',
  '/tables',
  '/questions/tenfold',
  '/country/USA/shape',
  '/country/USA/watch',
  '/how-it-works',
  '/tables/countries/DEU',
  '/country/USA/abroad',
  '/welcome',
];
/** Milliseconds on a screen: before it has loaded, while it moves in, and once it stands. */
const STAYS = [40, 250, 900];

for (const [name, viewport] of [
  ['laptop', { width: 1440, height: 900 }],
  ['phone', { width: 390, height: 760 }],
] as const) {
  test(`no screen leaves an error behind when it is left early, ${name}`, async ({ page }) => {
    test.setTimeout(240_000);
    const problems = watchProblems(page);
    await page.setViewportSize(viewport);
    await page.addInitScript(() => localStorage.setItem('visited', 'yes'));
    await page.goto('/#/');
    const found: string[] = [];
    let hop = 0;
    for (const from of SCREENS) {
      for (const to of SCREENS.filter(screen => screen !== from)) {
        for (const screen of [from, to]) {
          const before = problems().length;
          await page.evaluate(hash => (location.hash = hash), screen);
          await page.waitForTimeout(STAYS[hop++ % STAYS.length]!);
          const fresh = problems().slice(before);
          if (fresh.length > 0) {
            found.push(`${from} to ${to}, at ${screen}: ${fresh[0]}`);
          }
        }
      }
    }
    await page.waitForTimeout(1000);
    expect(found).toEqual([]);
    expect(problems()).toEqual([]);
  });
}
