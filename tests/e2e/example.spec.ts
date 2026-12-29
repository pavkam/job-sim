import { expect, test, type Locator, type Page } from '@playwright/test';
import { watchProblems } from './helpers';

// The user's own first example (docs/REQUEST.md): United States, one group. Jobs lost 2% in 2027 and 5% in 2028.
// New jobs appear in 2030 with 1% at half the old pay and in 2031 with 3% at 60% of it. Everything else none.
const GROUP = 'Professionals and knowledge workers';
const FIRST = 2027;
const LAST = 2045;

const line = (page: Page, name: string, group: string) =>
  page.getByRole('slider', { name: new RegExp('^' + name + ', ' + group + '\\.') });

/** Walks one line from its first possible year to its last and reads what each year alone says. */
async function readBack(slider: Locator): Promise<Record<number, number>> {
  await slider.focus();
  for (let i = 0; i < LAST - FIRST; i++) {
    await slider.press('ArrowLeft');
  }
  const values: Record<number, number> = {};
  for (let year = FIRST; year <= LAST; year++) {
    const text = (await slider.getAttribute('aria-valuetext')) ?? '';
    expect(text.startsWith(String(year)), 'the slider says which year it reads: ' + text).toBe(
      true,
    );
    const value = Number(await slider.getAttribute('aria-valuenow'));
    if (value !== 0) {
      values[year] = value;
    }
    await slider.press('ArrowRight');
  }
  return values;
}

async function set(slider: Locator, year: number, presses: number, key: 'ArrowUp' | 'ArrowDown') {
  await slider.focus();
  await slider.press('Home');
  for (let i = 0; i < LAST - FIRST; i++) {
    await slider.press('ArrowLeft');
  }
  for (let y = FIRST; y < year; y++) {
    await slider.press('ArrowRight');
  }
  for (let i = 0; i < presses; i++) {
    await slider.press(key);
  }
}

async function everything(page: Page) {
  return {
    lost: await readBack(line(page, 'Jobs lost', GROUP)),
    created: await readBack(line(page, 'New jobs', GROUP)),
    pay: await readBack(line(page, 'Pay of new jobs', GROUP)),
  };
}

test("the user's first example: set by year, read back, and read back again after a reload", async ({
  page,
}) => {
  test.setTimeout(240_000);
  const problems = watchProblems(page);
  await page.goto('/#/country/USA/shape');
  await expect(line(page, 'Jobs lost', GROUP)).toBeVisible({ timeout: 60_000 });

  // Nothing else: both lines of every group are cleared first.
  const ready = page.getByRole('group', { name: 'Ready-made curves' }).first();
  await ready.getByRole('button', { name: 'None' }).click();
  await page.getByRole('radio', { name: 'New jobs' }).click();
  await ready.getByRole('button', { name: 'None' }).click();
  await page.getByRole('radio', { name: 'Jobs lost' }).click();

  await set(line(page, 'Jobs lost', GROUP), 2027, 4, 'ArrowUp');
  await set(line(page, 'Jobs lost', GROUP), 2028, 10, 'ArrowUp');
  await set(line(page, 'New jobs', GROUP), 2030, 2, 'ArrowUp');
  await set(line(page, 'New jobs', GROUP), 2031, 6, 'ArrowUp');
  const pay = line(page, 'Pay of new jobs', GROUP);
  for (const [year, wanted] of [
    [2030, 50],
    [2031, 60],
  ] as const) {
    await set(pay, year, 0, 'ArrowUp');
    const now = Number(await pay.getAttribute('aria-valuenow'));
    await set(
      pay,
      year,
      // Each press snaps to the next multiple of 5, so a start between two of them needs one press more.
      Math.ceil(Math.abs(now - wanted) / 5 - 1e-6),
      now > wanted ? 'ArrowDown' : 'ArrowUp',
    );
  }

  const expected = (all: Awaited<ReturnType<typeof everything>>) => {
    expect(all.lost, 'jobs lost').toEqual({ 2027: 2, 2028: 5 });
    expect(all.created, 'new jobs').toEqual({ 2030: 1, 2031: 3 });
    expect(
      all.pay[2030],
      'pay of the new jobs in 2030, whole line ' + JSON.stringify(all.pay),
    ).toBe(50);
    expect(all.pay[2031], 'pay of the new jobs in 2031').toBe(60);
  };
  expected(await everything(page));

  // No other group has a loss or a new job.
  const others = await page
    .getByRole('slider', { name: /^(Jobs lost|New jobs), .*\. Left and right change the year/ })
    .evaluateAll(sliders =>
      sliders.map(slider => [
        slider.getAttribute('aria-label'),
        slider.getAttribute('aria-valuenow'),
      ]),
    );
  const loud = others.filter(([label, now]) => !label!.includes(GROUP) && Number(now) !== 0);
  expect(loud, 'other groups with a loss or new jobs at their year').toEqual([]);

  const link = page.url();
  expect(link, 'the scenario is in the link').toMatch(/[?&]s=/);
  await page.reload();
  await expect(line(page, 'Jobs lost', GROUP)).toBeVisible({ timeout: 60_000 });
  expect(page.url()).toBe(link);
  expected(await everything(page));
  expect(problems()).toEqual([]);
});
