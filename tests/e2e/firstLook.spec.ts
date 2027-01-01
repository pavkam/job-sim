import { test, expect } from '@playwright/test';
import { FIRST_STORY } from '../../src/curves/stories';
import { encode } from '../../src/share/code';
import { watchProblems } from './helpers';

const desk = encode({ draft: FIRST_STORY.draft, outputKept: 0.8, benefits: 1 });

test('the poverty line names its starting pay, and the full calculation fits a phone', async ({
  page,
}) => {
  test.setTimeout(60000);
  const problems = watchProblems(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/country/USA/watch?s=' + desk + '&at=2037-08');
  const why = page
    .getByRole('button', {
      name: 'Where this comes from: Poverty line, United States',
      exact: true,
    })
    .filter({ visible: true })
    .first();
  await expect(why).toBeVisible({ timeout: 30000 });
  await why.click();
  const sheet = page.getByRole('dialog').last();
  await expect(sheet).toContainText('average pay at the start (2027)');
  await expect(sheet).toContainText('All in one formula');
  await page.evaluate(() => document.fonts.ready);
  const wide = await sheet.evaluate(element =>
    [element, ...element.querySelectorAll('[data-formula]')]
      .filter(one => one.clientWidth > 0 && one.scrollWidth > one.clientWidth + 1)
      .map(one => one.getAttribute('data-formula') ?? 'details'),
  );
  expect(wide).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  expect(problems()).toEqual([]);
});
