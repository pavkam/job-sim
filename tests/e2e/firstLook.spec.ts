import { test, expect } from '@playwright/test';
import { GROUP_IDS, type Run, type WorkTaken } from '../../src/contract';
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
  await expect(sheet.getByRole('heading', { name: 'With a different source' })).toBeVisible();
  await expect(sheet).toContainText('We change one figure at a time');
  await expect(sheet).toContainText('International Monetary Fund');
  await expect(sheet).toContainText('United Nations Department of Economic and Social Affairs');
  await expect(sheet).not.toContainText(/NaN|Infinity|undefined/);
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

test('monthly calculations keep the month, fit the phone and finish their shared range', async ({
  page,
}) => {
  test.setTimeout(240_000);
  const problems = watchProblems(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const paths: string[] = [];
  page.on('request', req => {
    if (/\/assets\/replay-[^/]+\.js/.test(req.url())) {
      paths.push(req.url());
    }
  });
  await page.goto('/#/country/USA/watch?s=' + desk + '&at=2037-08');
  const current = page.getByRole('slider', { name: 'Month' });
  await expect(current).toBeVisible({ timeout: 30000 });
  const selected = await current.inputValue();
  expect(paths).toEqual([]);
  for (const [name, rule] of [
    ['Average pay', 'W1b'],
    ['Pay of the person in the middle', 'Q3'],
  ] as const) {
    const button = page
      .getByRole('button', {
        name: 'Where this comes from: ' + name + ', United States',
        exact: true,
      })
      .filter({ visible: true })
      .first();
    await expect(button).toBeVisible({ timeout: 30000 });
    if (name === 'Average pay') {
      await button.focus();
      await page.keyboard.press('Enter');
    } else {
      await button.click();
    }
    const sheet = page.getByRole('dialog').last();
    await expect(sheet).toContainText('How it was worked out', { timeout: 30000 });
    await expect(sheet).toContainText(rule, { timeout: 30000 });
    await expect(sheet).toContainText('the same world run');
    await expect(sheet).toContainText('How far the result varies');
    await expect(sheet).toContainText('the result lies between', { timeout: 160000 });
    await expect(sheet).not.toContainText(/NaN|Infinity|could not be loaded|undefined/);
    const wide = await sheet.evaluate(element =>
      [element, ...element.querySelectorAll('ol li span')]
        .filter(el => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1)
        .map(el => el.textContent?.slice(0, 40)),
    );
    expect(wide).toEqual([]);
    if (name === 'Average pay') {
      await sheet.getByRole('button', { name: 'Previous month' }).click();
      await expect(sheet.locator('article').first()).toContainText('July 2037', { timeout: 30000 });
      await expect(sheet.getByRole('button', { name: 'Previous month' })).toBeFocused();
      await expect(sheet).toContainText(rule, { timeout: 30000 });
      expect(await current.inputValue()).toBe(selected);
      await sheet.getByRole('button', { name: 'Back to August 2037' }).click();
      await expect(sheet.locator('article').first()).toContainText('August 2037', {
        timeout: 30000,
      });
      await expect(sheet.getByRole('button', { name: 'Previous month' })).toBeFocused();
      await expect(sheet).toContainText(rule, { timeout: 30000 });
    }
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    expect(await current.inputValue()).toBe(selected);
  }
  expect(paths).toHaveLength(1);
  expect(problems()).toEqual([]);
});

// The new work split stays off until both employment and earnings rules are enabled.
// Inject only their three output arrays. The story, navigation and worker still run.
for (const width of [390, 768, 1440]) {
  test(
    'work taken over keeps jobs and earnings separate at ' + String(width) + 'px',
    async ({ page }) => {
      test.setTimeout(90000);
      const problems = watchProblems(page);
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((groups: number) => {
        window.Worker = class extends Worker {
          constructor(url: string | URL, options?: WorkerOptions) {
            super(url, options);
            this.addEventListener(
              'message',
              ({
                data,
              }: MessageEvent<{
                value?: Partial<Pick<Run, 'metrics'>> & { ownWork?: { workTaken: WorkTaken } };
              }>) => {
                const run = data.value;
                if (run?.metrics?.jobsLostShock.values instanceof Float64Array) {
                  const lost = run.metrics.jobsLostShock.values;
                  run.ownWork = {
                    workTaken: {
                      employees: new Float64Array(groups).fill(0.75),
                      drawn: lost.map(n => n / 0.75),
                      alone: lost.map(n => n / 3),
                    },
                  };
                }
              },
            );
          }
        };
      }, GROUP_IDS.length);
      await page.goto('/#/country/USA/watch?s=' + desk + '&at=2037-08');
      const trigger = page
        .getByRole('button', { name: 'Working people', exact: true })
        .filter({ visible: true })
        .first();
      await expect(trigger).toBeVisible({ timeout: 30000 });
      if (width === 1440) {
        await trigger.focus();
        await page.keyboard.press('Enter');
      } else {
        await trigger.click();
      }
      const breakdown = page.getByRole('region', { name: 'Work taken over' });
      await expect(breakdown).toBeVisible();
      await expect(breakdown).toContainText('lost jobs to machines');
      await expect(breakdown).toContainText('worked for themselves');
      await expect(breakdown).toContainText('took new jobs');
      const numbers = (await breakdown.innerText()).match(/[\d.]+(?=%)/g)?.map(Number);
      expect(numbers).toHaveLength(4);
      const [drawn, lost, own] = numbers!;
      expect(lost!).toBeGreaterThan(0);
      expect(own!).toBeGreaterThan(0);
      const rounding = numbers!.slice(0, 3).reduce((sum, n) => sum + (n >= 10 ? 0.5 : 0.05), 0);
      expect(Math.abs(drawn! - lost! - own!)).toBeLessThanOrEqual(rounding + 1e-8);
      const over = await breakdown.evaluate(node => node.scrollWidth - node.clientWidth);
      expect(over).toBeLessThanOrEqual(1);
      if (width === 1440) {
        await page.keyboard.press('Escape');
        await expect(trigger).toBeFocused();
      } else {
        await breakdown.getByRole('button', { name: 'Close' }).click();
      }
      await expect(breakdown).toBeHidden();
      await page.goto('/#/country/USA/shape?s=' + desk);
      await expect(page.getByText('Work taken over', { exact: true }).first()).toBeVisible({
        timeout: 30000,
      });
      await expect(page.getByText('New work', { exact: true }).first()).toBeVisible();
      await expect(page.getByText(/of work taken over by/).first()).toBeVisible();
      await expect(page.getByText(/lose jobs,/).first()).toBeVisible();
      expect(problems()).toEqual([]);
    },
  );
}
