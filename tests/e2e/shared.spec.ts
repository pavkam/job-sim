import { expect, test, type Page } from '@playwright/test';
import { watchProblems } from './helpers';

/** Everything the Watch screen says at one moment, as one string. */
async function screen(page: Page, month: number) {
  const slider = page.getByRole('slider', { name: 'Month' });
  await slider.fill(String(month));
  await expect(slider).toHaveValue(String(month));
  // Then wait until nothing on the screen changes any more: the range comes in pieces.
  // The range and the world result come in a few seconds after the rest, so wait for two quiet seconds.
  let text = '';
  let quiet = 0;
  for (let tries = 0; tries < 80 && quiet < 4; tries++) {
    await page.waitForTimeout(500);
    const now = (await page.locator('main').first().innerText()).replace(/\s+/g, ' ');
    quiet = now === text ? quiet + 1 : 0;
    text = now;
  }
  return text;
}

/** The first words at which two screens differ, with a little around them. */
function whereDifferent(a: string, b: string) {
  const x = a.split(' ');
  const y = b.split(' ');
  let i = 0;
  while (i < x.length && i < y.length && x[i] === y[i]) {
    i++;
  }
  return (
    'first difference at word ' +
    i +
    ': [' +
    x.slice(Math.max(0, i - 4), i + 8).join(' ') +
    '] against [' +
    y.slice(Math.max(0, i - 4), i + 8).join(' ') +
    ']'
  );
}

// The range key also exists while it is hidden. Wait for the final buyers, then the
// visible range belonging to that run, before comparing it with a different browser.
async function rangeReady(page: Page) {
  await expect(
    page.getByText('Still working out what other countries buy.', { exact: false }),
  ).toBeHidden({ timeout: 120000 });
  await expect(page.getByText(/only a rough estimate|buyers abroad are unavailable/)).toHaveCount(
    0,
  );
  await expect(page.getByRole('button', { name: 'less sure', exact: true })).toBeVisible({
    timeout: 120000,
  });
}

async function pause(page: Page) {
  await page
    .getByRole('button', { name: /^pause/i })
    .first()
    .click({ timeout: 2000 })
    .catch(() => undefined);
}

test('a shared link shows the same run in another browser', async ({ browser }) => {
  test.setTimeout(300_000);
  const owner = await browser.newContext({
    permissions: ['clipboard-read', 'clipboard-write'],
    viewport: { width: 1440, height: 900 },
  });
  const page = await owner.newPage();
  const problems = watchProblems(page);
  await page.goto('/#/country/DEU/shape');
  await page.getByRole('button', { name: 'Sudden' }).click();
  await page.getByRole('button', { name: 'Watch what happens' }).click();
  await page.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 90_000 });
  await pause(page);
  await rangeReady(page);
  await page.getByRole('button', { name: /copy link/i }).click();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link, 'the copied link').toMatch(/#\/country\/DEU/);
  const mine = { a: await screen(page, 24), b: await screen(page, 120) };

  const guest = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const other = await guest.newPage();
  const otherProblems = watchProblems(other);
  await other.goto(link);
  await other.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 90_000 });
  await pause(other);
  // Only the guest has this banner. It takes a row away from the canvas and changes
  // how many people a mark represents. Compare every word, including its scale, at equal heights.
  const banner = other.getByRole('status').filter({ hasText: 'This link shows' });
  await expect(banner).toContainText('someone’s own scenario');
  await banner.getByRole('button', { name: 'Close' }).click();
  await expect(banner).toBeHidden();
  await rangeReady(other);
  const guestA = await screen(other, 24);
  expect(
    guestA === mine.a ? 'same' : whereDifferent(mine.a, guestA),
    'month 24 in the second browser',
  ).toBe('same');
  const guestB = await screen(other, 120);
  expect(
    guestB === mine.b ? 'same' : whereDifferent(mine.b, guestB),
    'month 120 in the second browser',
  ).toBe('same');
  const fresh = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const plain = await fresh.newPage();
  await plain.goto('/#/country/DEU/watch');
  await plain.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 90_000 });
  await pause(plain);
  await rangeReady(plain);
  const byDefault = await screen(plain, 24);
  expect(byDefault, 'the default run must differ from the sudden one').not.toBe(mine.a);
  await fresh.close();
  expect(problems()).toEqual([]);
  expect(otherProblems()).toEqual([]);
  await owner.close();
  await guest.close();
});

test('scrubbing back and forth gives the same picture every time', async ({ page }) => {
  test.setTimeout(300_000);
  const problems = watchProblems(page);
  await page.goto('/#/country/USA/watch');
  await page.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 90_000 });
  await pause(page);
  await rangeReady(page);
  const seen = new Map<number, string>();
  for (const month of [0, 60, 120, 228, 120, 12, 228, 0, 60, 12, 120, 228, 0]) {
    const now = await screen(page, month);
    const before = seen.get(month);
    if (before === undefined) {
      seen.set(month, now);
    } else {
      expect(
        now === before ? 'same' : whereDifferent(before, now),
        'month ' + month + ' again',
      ).toBe('same');
    }
  }
  expect(problems()).toEqual([]);
});
