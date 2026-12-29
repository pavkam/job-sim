import { expect, test } from '@playwright/test';
import { watchProblems } from './helpers';

test.use({ viewport: { width: 390, height: 760 } });

test('on a phone a row opens its occupations in one sheet, and Escape leads back to the row', async ({
  page,
}) => {
  const problems = watchProblems(page);
  await page.goto('/#/country/DEU/watch');
  const row = (name: RegExp) => page.getByRole('button', { name });
  const sheet = page.getByRole('region', { name: /: occupations$/ });

  await row(/^Office/).click();
  await expect(sheet).toHaveAccessibleName(/^Office/);
  await expect(sheet.getByRole('listitem').first()).toContainText(/a year/);
  await row(/^Farming/).click();
  await expect(sheet).toHaveCount(1);
  await expect(sheet).toHaveAccessibleName(/^Farming/);
  for (const item of await sheet.getByRole('listitem').all()) {
    expect((await item.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }

  // Where a number comes from opens over it, and closes first.
  await sheet.getByRole('listitem').first().getByRole('button').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(sheet).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(sheet).toHaveCount(0);
  await expect(row(/^Farming/)).toBeFocused();
  expect(problems()).toEqual([]);
});
