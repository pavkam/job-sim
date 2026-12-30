import { expect, test } from '@playwright/test';
import { parseShown, watchProblems } from './helpers';

const NUMBER = /^(?=.*\d)[+\u2212-]?\$?[\d,]+(?:\.\d+)?\s*(k|m|million|billion|trillion)?%?$/i;
const signed = (line: string) => (/^[\u2212-]/.test(line.trim()) ? -1 : 1);

for (const iso of ['USA', 'DEU', 'IND', 'NGA', 'BRA']) {
  test(
    'watch ' + iso + ': every (i) calculation adds up to the number it explains',
    async ({ page }) => {
      test.setTimeout(240_000);
      const problems = watchProblems(page);
      await page.goto('/#/country/' + iso + '/watch');
      const month = page.getByRole('slider', { name: 'Month' });
      await month.waitFor({ timeout: 90_000 });
      await page
        .getByRole('button', { name: /^pause/i })
        .first()
        .click({ timeout: 2000 })
        .catch(() => undefined);
      await month.fill('120');
      await page.waitForTimeout(600);
      const names = await page
        .getByRole('button', { name: /^Where this comes from/ })
        .evaluateAll(nodes => nodes.map(node => node.getAttribute('aria-label') ?? ''));
      let checked = 0;
      const skipped: string[] = [];
      for (const name of names) {
        await page.getByRole('button', { name, exact: true }).click();
        const dialog = page.getByRole('dialog').first();
        await expect(dialog).toBeVisible();
        // A sheet that is still loading would look as if it had no steps, so wait until its text stops changing.
        let text = await dialog.innerText();
        for (let tries = 0; tries < 40; tries++) {
          await page.waitForTimeout(250);
          const again = await dialog.innerText();
          if (again === text) {
            break;
          }
          text = again;
        }
        const lines = text
          .split('\n')
          .map(line => line.trim())
          .filter(Boolean);
        const from = lines.indexOf('How it was worked out');
        // The steps end where the formula under them did, or where the records begin when a sheet has none.
        const end = lines.findIndex(
          (line, i) =>
            i > from &&
            [
              'start + all changes',
              'The rules behind it',
              'Records used',
              'Effects behind it',
            ].includes(line),
        );
        if (from >= 0 && end > from && lines.slice(from, end).some(line => line.includes('÷'))) {
          // A ratio, as the highest fifth over the lowest: the two shares divide into the result.
          const shown = lines.slice(from, end);
          const shares = shown.filter(line => /^[\d.]+%$/.test(line)).map(line => parseFloat(line));
          const times = shown
            .filter(line => /^[\d.]+ times$/.test(line))
            .map(line => parseFloat(line));
          expect(shares.length, name + ': the two shares of income').toBe(2);
          expect(times.length, name + ': the ratio before and after').toBeGreaterThanOrEqual(2);
          const ratio = shares[0]! / shares[1]!;
          expect(
            Math.abs(ratio - times.at(-1)!) / ratio,
            name + ': ' + shares.join(' ÷ '),
          ).toBeLessThan(0.08);
          checked++;
        } else if (from >= 0 && end > from) {
          const steps: { value: number; tolerance: number; label: string }[] = [];
          for (let i = from + 1; i < end - 1; i++) {
            // The formula under the last step is drawn in single characters, one to a line ("Z", "0", "="): no step has a label so short.
            if (
              NUMBER.test(lines[i]!) &&
              !NUMBER.test(lines[i + 1] ?? '') &&
              (lines[i + 1] ?? '').length > 3
            ) {
              const shown = parseShown(lines[i]!);
              steps.push({
                value: signed(lines[i]!) * shown.value,
                tolerance: shown.tolerance,
                label: lines[i + 1] ?? '',
              });
            }
          }
          if (steps.length < 2) {
            skipped.push(name);
            await page.keyboard.press('Escape');
            await expect(dialog).toBeHidden();
            continue;
          }
          const result = steps[steps.length - 1]!;
          const parts = steps.slice(0, -1);
          const total = parts.reduce((sum, step) => sum + step.value, 0);
          const tolerance = parts.reduce((sum, step) => sum + step.tolerance, 0) + result.tolerance;
          expect(
            Math.abs(total - result.value),
            iso +
              ' ' +
              name +
              ': ' +
              parts.map(step => step.value).join(' + ') +
              ' = ' +
              total +
              ' but it says ' +
              result.value,
          ).toBeLessThanOrEqual(tolerance);
          const headline = lines.find((line, i) => i > 0 && i < from && NUMBER.test(line));
          if (headline) {
            const shown = parseShown(headline);
            expect(
              Math.abs(Math.abs(result.value) - shown.value),
              iso +
                ' ' +
                name +
                ': the panel title number ' +
                headline +
                ' against its own calculation ' +
                result.value,
            ).toBeLessThanOrEqual(shown.tolerance + result.tolerance);
          }
          checked++;
        }
        await page.keyboard.press('Escape');
        await expect(dialog).toBeHidden();
      }
      expect(
        checked,
        'panels with a calculation that was checked; skipped for having no plain steps: ' +
          skipped.join(' | '),
      ).toBeGreaterThanOrEqual(8);
      expect(problems()).toEqual([]);
    },
  );
}
