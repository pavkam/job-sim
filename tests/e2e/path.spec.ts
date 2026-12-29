import { expect, test } from '@playwright/test';
import { watchProblems } from './helpers';

test('map: search finds a country and opens it', async ({ page }) => {
  const problems = watchProblems(page);
  await page.goto('/#/');
  await page.getByPlaceholder('Find a country').fill('mald');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/country\/MDV/);
  await expect(page.getByRole('heading', { name: 'Maldives', exact: true })).toBeVisible();
  expect(problems()).toEqual([]);
});

test('map: the menu leads to the whole world', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('link', { name: /whole world/i }).click();
  await expect(page).toHaveURL(/#\/country\/WLD/);
});

test('country: tabs switch the table and keep one selected', async ({ page }) => {
  await page.goto('/#/country/USA');
  for (const name of [
    'What they earn',
    'Who pays the tax',
    'Who owns the wealth',
    'What they do',
  ]) {
    await page.getByRole('tab', { name }).click();
    await expect(page.getByRole('tab', { name })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tab', { selected: true })).toHaveCount(1);
  }
});

test('the (i) panel opens, takes focus, closes on Escape and gives focus back', async ({
  page,
}) => {
  await page.goto('/#/country/USA');
  const opener = page.getByRole('button', { name: 'Where this comes from: People' });
  await opener.focus();
  await page.keyboard.press('Enter');
  const close = page.getByRole('button', { name: 'Close' });
  await expect(close).toBeFocused();
  await expect(page.getByText('Records used')).toBeVisible();
  await expect(page.getByText('How it was worked out')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(close).toBeHidden();
  await expect(opener).toBeFocused();
});

test('the (i) panel is announced to screen readers as a dialog', async ({ page }) => {
  await page.goto('/#/country/USA');
  await page.getByRole('button', { name: 'Where this comes from: People' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('every (i) on the country page opens a panel with records', async ({ page }) => {
  await page.goto('/#/country/USA');
  const buttons = page.getByRole('button', { name: /^Where this comes from/ });
  await expect(buttons.first()).toBeVisible();
  const count = await buttons.count();
  expect(count).toBeGreaterThanOrEqual(5);
  for (let i = 0; i < count; i++) {
    await buttons.nth(i).click();
    await expect(page.getByText('Records used')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByText('Records used')).toBeHidden();
  }
});

test('shape: a ready-made curve changes the lost jobs and undo brings them back', async ({
  page,
}) => {
  const problems = watchProblems(page);
  await page.goto('/#/country/USA/shape');
  const last = page.getByRole('slider', {
    name: /^Jobs lost, Factory and production\. Left and right/,
  });
  const before = await last.getAttribute('aria-valuenow');
  await page.getByRole('button', { name: 'Sudden' }).click();
  await expect(last).not.toHaveAttribute('aria-valuenow', before ?? '');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(last).toHaveAttribute('aria-valuenow', before ?? '');
  await page.getByRole('button', { name: 'Redo' }).click();
  await expect(last).not.toHaveAttribute('aria-valuenow', before ?? '');
  expect(problems()).toEqual([]);
});

test('shape: a slider works from the keyboard and cannot cross its partner', async ({ page }) => {
  await page.goto('/#/country/USA/shape');
  const first = page.getByRole('slider', { name: /Jobs lost, Farming and fishing: first year/ });
  const last = page.getByRole('slider', { name: /Jobs lost, Farming and fishing: last year/ });
  await first.focus();
  await page.keyboard.press('ArrowRight');
  await expect(first).toHaveAttribute('aria-valuenow', '2028');
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('ArrowRight');
  }
  const a = Number(await first.getAttribute('aria-valuenow'));
  const b = Number(await last.getAttribute('aria-valuenow'));
  expect(a).toBeLessThanOrEqual(b);
});

test('shape leads to watch, and the run starts at the first year', async ({ page }) => {
  await page.goto('/#/country/USA/shape');
  await page
    .getByRole('link', { name: 'Watch what happens' })
    .or(page.getByRole('button', { name: 'Watch what happens' }))
    .click();
  await expect(page).toHaveURL(/#\/country\/USA\/watch/);
  await expect(page.getByText(/2027/).first()).toBeVisible();
});

test('watch: pause stops the clock, play moves it on, the scrubber jumps', async ({ page }) => {
  const problems = watchProblems(page);
  await page.goto('/#/country/USA/watch');
  await page.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 30_000 });
  const month = page.getByRole('slider', { name: 'Month' });
  await page.getByRole('button', { name: 'Pause' }).click();
  const paused = await month.inputValue();
  await page.waitForTimeout(1200);
  expect(await month.inputValue()).toBe(paused);
  await page.getByRole('button', { name: 'Play' }).click();
  await expect.poll(async () => Number(await month.inputValue())).toBeGreaterThan(Number(paused));
  await page.getByRole('button', { name: 'Pause' }).click();
  await month.focus();
  await page.keyboard.press('End');
  const end = Number(await month.inputValue());
  expect(end).toBeGreaterThan(Number(paused));
  await page.keyboard.press('Home');
  expect(Number(await month.inputValue())).toBe(0);
  expect(problems()).toEqual([]);
});

test('watch: the three speeds exist and one is chosen', async ({ page }) => {
  await page.goto('/#/country/USA/watch');
  await page.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 30_000 });
  const group = page.getByRole('radiogroup', { name: 'Speed' });
  await expect(group.getByRole('radio')).toHaveCount(3);
  await expect(group.getByRole('radio', { checked: true })).toHaveCount(1);
});

test('the app opens with the map only, and the story and the questions are in the menu', async ({
  page,
}) => {
  await page.goto('/#/');
  await expect(page.getByPlaceholder('Find a country')).toBeVisible();
  await expect(page).toHaveURL(/#\/$/);
  const story = page.getByRole('link', { name: 'Play the short story' });
  await expect(story).toBeHidden();
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('link', { name: 'Questions' })).toBeVisible();
  await story.click();
  await expect(page).toHaveURL(/#\/welcome$/);
});

test('shape: dragging a handle with the mouse moves it, and undo puts it back', async ({
  page,
}) => {
  const problems = watchProblems(page);
  await page.goto('/#/country/USA/shape');
  const first = page.getByRole('slider', { name: /Jobs lost, Farming and fishing: first year/ });
  const last = page.getByRole('slider', { name: /Jobs lost, Farming and fishing: last year/ });
  await expect(last).toBeVisible();
  const startFirst = await first.getAttribute('aria-valuenow');
  const startLast = Number(await last.getAttribute('aria-valuenow'));
  // The dot, as a hand takes it. The year beside it leans away from the edge, so the middle of both is off the handle.
  const box = await last.locator('circle').boundingBox();
  if (!box) {
    throw new Error('the last-year handle has no box');
  }
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 80, y, { steps: 8 });
  await page.mouse.up();
  const movedLast = Number(await last.getAttribute('aria-valuenow'));
  expect(movedLast).toBeLessThan(startLast);
  expect(movedLast).toBeGreaterThanOrEqual(Number(await first.getAttribute('aria-valuenow')));
  expect(await first.getAttribute('aria-valuenow')).toBe(startFirst);
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(last).toHaveAttribute('aria-valuenow', String(startLast));
  expect(problems()).toEqual([]);
});
