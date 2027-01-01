import { expect, test } from '@playwright/test';
import { STORIES } from '../../src/curves/stories';
import { encode } from '../../src/share/code';
import { watchProblems } from './helpers';

const desk = encode({
  draft: STORIES.find(story => story.id === 'desk')!.draft,
  outputKept: 0.8,
  benefits: 1,
});

for (const size of [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
]) {
  test(
    'who bought less at restaurants and shops at ' + String(size.width) + 'px',
    async ({ page }) => {
      test.setTimeout(120000);
      const problems = watchProblems(page);
      await page.setViewportSize(size);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/#/country/USA/watch?s=' + desk + '&at=2037-08');
      await page
        .getByRole('button', { name: /look closer/i })
        .first()
        .click({ timeout: 90000 });
      await page.getByRole('tab', { name: 'Business' }).click();
      await page.getByRole('button', { name: 'Sales', exact: true }).click();
      const sales = page.getByRole('list', { name: 'Kinds of business, most sales lost first' });
      await expect(sales).toBeVisible();
      await expect(sales.getByText('Expensive ones sell', { exact: false })).toHaveCount(2);
      await expect(page.getByText(/cut spending most among working groups/).first()).toBeVisible();
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBeLessThanOrEqual(size.width);
      await sales.getByRole('button', { name: /Sales in Restaurants and cafes/i }).click();
      await expect(page.getByText(/Orders include the work of suppliers/).first()).toBeVisible();
      await expect(page.getByText(/cut their spending here the most/).first()).toBeVisible();
      expect(problems()).toEqual([]);
    },
  );
}
