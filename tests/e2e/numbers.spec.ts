import { expect, test, type Page } from '@playwright/test';
import { parseShown, watchProblems, type Shown } from './helpers';

async function read(page: Page) {
  const lines = (await page.locator('main').first().innerText())
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);
  // The people of a group, a comma for screen readers, the bar of the pay without words, then its pay.
  const groups = lines.flatMap((line, i) =>
    /^[\d.,]+[mk]?$/.test(line) &&
    lines[i + 1] === ',' &&
    /^(same pay|pay )/.test(lines[i + 2] ?? '')
      ? [parseShown(line)]
      : [],
  );
  const after = (label: string) =>
    lines.flatMap((line, i) => (line === label ? [parseShown(lines[i + 1] ?? '')] : []));
  return {
    groups,
    outOfWork: after('Out of work'),
    stopped: after('Stopped looking'),
    ill: after('Too ill to work'),
    working: after('Working people'),
  };
}

const sum = (list: Shown[]) => ({
  value: list.reduce((total, item) => total + item.value, 0),
  tolerance: list.reduce((total, item) => total + item.tolerance, 0),
});

const COUNTRIES = ['USA', 'DEU', 'BRA', 'IND', 'NGA', 'JPN', 'GBR', 'ZAF', 'IDN', 'MEX'];
const MONTHS = [0, 12, 60, 120, 228];

for (const iso of COUNTRIES) {
  test(
    'watch ' + iso + ': the groups add up to the working people, and nobody is lost or added',
    async ({ page }) => {
      test.setTimeout(180_000);
      const problems = watchProblems(page);
      await page.addInitScript(() => localStorage.setItem('visited', 'yes'));
      await page.goto('/#/country/' + iso + '/watch');
      const month = page.getByRole('slider', { name: 'Month' });
      await month.waitFor({ timeout: 90_000 });
      await page
        .getByRole('button', { name: /^pause/i })
        .first()
        .click({ timeout: 2000 })
        .catch(() => undefined);
      let first: Shown | undefined;
      for (const m of MONTHS) {
        await month.fill(String(m));
        await expect(page.locator('main').first()).toContainText(/Working people/);
        await page.waitForTimeout(350);
        const s = await read(page);
        expect(s.groups, iso + ' month ' + m + ': eight groups').toHaveLength(8);
        expect(s.working, 'working people').toHaveLength(1);
        const groups = sum(s.groups);
        const working = s.working[0]!;
        expect(
          Math.abs(groups.value - working.value),
          iso +
            ' month ' +
            m +
            ': groups ' +
            groups.value +
            ' against working people ' +
            working.value,
        ).toBeLessThanOrEqual(groups.tolerance + working.tolerance);
        const everyone = sum([...s.groups, ...s.outOfWork, ...s.stopped, ...s.ill]);
        first ??= everyone;
        expect(
          Math.abs(everyone.value - first.value),
          iso +
            ' month ' +
            m +
            ': all people ' +
            everyone.value +
            ' against the first month ' +
            first.value,
        ).toBeLessThanOrEqual(everyone.tolerance + first.tolerance);
      }
      expect(problems()).toEqual([]);
    },
  );
}
