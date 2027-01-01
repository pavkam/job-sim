import { expect, test } from '@playwright/test';
import { FIRST_STORY } from '../../src/curves/stories';
import { encode } from '../../src/share/code';
import { watchProblems } from './helpers';

const address = (outputKept: number) =>
  '/#/country/MEX/watch?s=' +
  encode({ draft: FIRST_STORY.draft, outputKept, benefits: 1 }) +
  '&at=2037-08';
const waiting = 'Still working out what other countries buy. Numbers may still change.';

test('a ready-made story reads just the requested country from the saved world', async ({
  page,
}) => {
  const problems = watchProblems(page);
  const files: string[] = [];
  page.on('request', request => {
    if (request.url().includes('/stories/')) {
      files.push(request.url());
    }
  });
  await page.goto(address(0.8));
  await expect(page.getByRole('slider', { name: 'Month' })).toBeVisible({ timeout: 30000 });
  expect(files.filter(path => path.endsWith('/desk/MEX.json'))).toHaveLength(1);
  expect(files.filter(path => /\/[A-Z]{3}\.json$/.test(path))).toHaveLength(1);
  await expect(page.getByText(waiting)).toHaveCount(0);
  expect(problems()).toEqual([]);
});

test('a changed dial starts with the large buyers then stays in the same month and view', async ({
  page,
}) => {
  test.setTimeout(180000);
  const problems = watchProblems(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(address(0.7));
  const pending = page.getByText(waiting);
  await expect(pending).toBeVisible({ timeout: 60000 });
  const month = page.getByRole('slider', { name: 'Month' });
  const selected = await month.inputValue();
  await page
    .getByRole('button', { name: /look closer/i })
    .first()
    .click();
  const business = page.getByRole('tab', { name: 'Business' });
  await business.click();
  await expect(pending).toHaveCount(0, { timeout: 100000 });
  await expect(business).toHaveAttribute('aria-selected', 'true');
  await expect(month).toHaveValue(selected);
  await expect(page.getByText(/only a rough estimate/)).toHaveCount(0);
  expect(problems()).toEqual([]);
});

test('a failed world leaves the estimate available on a narrow phone', async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 390, height: 844 });
  // Fail just the background question on the worker boundary. The first run and its data are real.
  await page.addInitScript(() => {
    window.Worker = class extends Worker {
      override postMessage(
        message: { id: number; call: string; args: { buyers?: string }[] },
        options: Transferable[] | StructuredSerializeOptions = {},
      ) {
        if (message.call === 'run' && message.args[0]?.buyers === 'world') {
          queueMicrotask(() =>
            this.dispatchEvent(
              new MessageEvent('message', {
                data: { id: message.id, ok: false, error: 'world unavailable' },
              }),
            ),
          );
          return;
        }
        super.postMessage(message, Array.isArray(options) ? { transfer: options } : options);
      }
    };
  });
  await page.goto(address(0.7));
  await expect(page.getByText('What other countries buy is only a rough estimate.')).toBeVisible({
    timeout: 60000,
  });
  const month = page.getByRole('slider', { name: 'Month' });
  await month.press('End');
  expect(Number(await month.inputValue())).toBeGreaterThan(200);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
