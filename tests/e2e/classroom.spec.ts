import { expect, test, type Locator } from '@playwright/test';
import { watchProblems } from './helpers';

/** What a teacher needs in front of a class: hold the story, step through it, compare two countries at one month. */

test('the story can be held, stepped through, and ends with two ways on', async ({ page }) => {
  const problems = watchProblems(page);
  await page.goto('/#/welcome');
  const says = (text: RegExp) => expect(page.getByRole('heading', { name: text })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Pause the story' })).toBeVisible();

  await page.keyboard.press('ArrowRight');
  await says(/^Software takes over/);
  await page.keyboard.press('Space');
  await expect(page.getByRole('button', { name: 'Go on with the story' })).toBeVisible();
  const date = page.getByText(/^\w+ 20\d\d$/).first();
  const held = await date.innerText();
  await page.waitForTimeout(1200);
  await expect(date).toHaveText(held);

  // Held, it can still go on and back.
  await page.getByRole('button', { name: 'One step on' }).click();
  await says(/buy less/);
  await page.getByRole('button', { name: 'One step back' }).click();
  await says(/^Software takes over/);
  // The space bar goes on with the story, also right after a click on an arrow.
  const begins = await date.innerText();
  await page.keyboard.press('Space');
  await expect(page.getByRole('button', { name: 'Pause the story' })).toBeVisible();
  await expect(date).not.toHaveText(begins);

  for (const text of [/buy less/, /reaches everyone|spreads/, /^Now you/]) {
    await page.keyboard.press('PageDown');
    await says(text);
  }
  await expect(page.getByRole('button', { name: 'Pick a country' })).toBeVisible();
  await page.getByRole('button', { name: 'Guess first' }).click();
  await expect(page).toHaveURL(/#\/questions$/);
  expect(problems()).toEqual([]);
});

test('every number of the story has its (i), and reading one holds the story until someone goes on', async ({
  page,
}) => {
  const problems = watchProblems(page);
  await page.goto('/#/welcome');
  await expect(page.getByRole('button', { name: 'Pause the story' })).toBeVisible();
  await page.keyboard.press('ArrowRight');
  const date = page.getByText(/^\w+ 20\d\d$/).first();
  const infos = page.getByRole('button', { name: /^Where this comes from/ });
  await infos.first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const held = await date.innerText();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.waitForTimeout(1200);
  await expect(date).toHaveText(held);
  await expect(page).toHaveURL(/#\/welcome$/);
  await page.getByRole('button', { name: 'Go on with the story' }).click();
  await expect(date).not.toHaveText(held);
  await page.keyboard.press('ArrowRight');
  // Four places, eight kinds of work and six tiles.
  await expect(infos).toHaveCount(18);
  expect(problems()).toEqual([]);
});

test('the map asks the first question that nobody has guessed yet, and steps aside for a closer look', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('visited', 'yes'));
  await page.goto('/#/');
  const guess = page.getByRole('link', { name: 'Draw your guess' });
  await expect(guess).toBeVisible();
  const [asked, legend] = [
    (await page.getByRole('region', { name: 'Guess first' }).boundingBox())!,
    (await page.getByLabel(/^Colour the map by/).boundingBox())!,
  ];
  expect(asked.x + asked.width).toBeLessThan(legend.x - 16);
  await page.mouse.move(700, 300);
  await page.mouse.wheel(0, -300);
  await expect(guess).toBeHidden();
  await page.mouse.wheel(0, 3000);
  await expect(guess).toBeVisible();
  await guess.click();
  await expect(page).toHaveURL(/questions\/spending$/);

  await page.setViewportSize({ width: 1100, height: 760 });
  await page.goto('/#/');
  await expect(page.getByRole('link', { name: 'Guess first: six questions' })).toBeVisible();
  await expect(guess).toHaveCount(0);
});

test('another country goes through the same curves, and only shares are compared', async ({
  page,
}) => {
  await page.goto('/#/country/USA/watch');
  await page.getByRole('button', { name: 'Compare with' }).click();
  await page
    .getByRole('list', { name: 'Countries to compare with' })
    .getByRole('button', { name: 'Germany' })
    .click();
  await expect(page.getByRole('region', { name: 'United States and Germany' })).toBeVisible();
  await expect(page.getByText('Compared with Germany')).toBeVisible();
  await expect(page.getByText(/^\d+ of 100( in both|, \d+ in Germany)$/)).toBeVisible();

  // The maps speak of one month, and a click goes there.
  const month = page.getByTitle('Show this month');
  await month.click();
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
  const [name, year] = (await month.innerText()).split(' ');
  await expect(page.getByRole('heading', { level: 2, name: `${name} ${year}` })).toBeVisible();

  // Another country is found by its name, and takes the place of the first.
  await page.getByText('Compared with Germany').click();
  await page.getByRole('list', { name: 'Other futures' }).getByRole('combobox').fill('Brazil');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('region', { name: 'United States and Brazil' })).toBeVisible();

  // One comparison at a time.
  await page.getByRole('button', { name: 'What could be done?' }).click();
  await page.getByRole('radio', { name: 'Help into other work' }).click();
  await expect(page.getByText('Compared with Brazil')).toHaveCount(0);
});

test('a shape stays as it was drawn when the hand lets go', async ({ page }) => {
  await page.goto('/#/country/PRT/shape');
  const office = page.getByRole('slider', { name: /^Jobs lost, Office and clerical\./ });
  const farming = page.getByRole('slider', { name: /^Jobs lost, Farming.*Left and right/ });
  await expect(office).toBeVisible();
  // The graphs draw themselves first.
  await page.waitForTimeout(1500);
  const before = await farming.getAttribute('d');
  const box = (await office.boundingBox())!;
  const x = box.x + box.width * 0.4;
  await page.mouse.move(x, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(x, box.y + box.height * 0.2, { steps: 6 });
  await page.waitForTimeout(600);
  const drawn = await office.getAttribute('d');
  await page.mouse.up();
  await page.waitForTimeout(1000);
  expect(await office.getAttribute('d')).toBe(drawn);
  expect(await farming.getAttribute('d')).toBe(before);
});

test('after "None" a curve can be drawn from exactly on the line, down or up', async ({ page }) => {
  await page.goto('/#/country/NGA/shape');
  const choose = (name: string) => page.getByRole('radio', { name, exact: true });
  const none = page.getByRole('button', { name: /^None/ });
  await none.click();
  await choose('New jobs').check({ force: true });
  await none.click();
  await choose('Jobs lost').check({ force: true });
  const [losses, newJobs] = [0, 1].map(k =>
    page
      .getByRole('region', { name: /^Farming/ })
      .locator('footer p')
      .nth(k),
  ) as [Locator, Locator];
  const line = page.getByRole('slider', { name: /^Jobs lost, Farming.*Left and right/ });
  // The graphs come to rest first.
  await page.waitForTimeout(1500);
  const flat = (await line.boundingBox())!;
  const zero = flat.y + flat.height / 2;
  const draw = async (from: number, to: number, by: number) => {
    await page.mouse.move(flat.x + flat.width * from, zero);
    await page.mouse.down();
    await page.mouse.move(flat.x + flat.width * to, zero + by, { steps: 15 });
    await page.mouse.up();
  };
  await draw(0.2, 0.6, 50);
  await expect(losses).not.toHaveText(/^0 of 100/);
  await expect(newJobs).toHaveText(/^0 new by/);
  await expect(choose('Jobs lost')).toBeChecked();
  await draw(0.75, 0.9, -40);
  await expect(newJobs).not.toHaveText(/^0 new by/);
  await expect(choose('New jobs')).toBeChecked();
});

test('another country in Watch stays at the same month, paused', async ({ page }) => {
  await page.goto('/#/country/PRT/watch');
  const month = page.getByRole('slider', { name: 'Month' });
  await expect(month).toHaveAttribute('aria-valuetext', /20(29|3\d)/, { timeout: 15_000 });
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  const held = (await month.getAttribute('aria-valuetext'))!;
  await page.getByRole('button', { name: /^Portugal\./ }).click();
  await page.keyboard.type('Spain');
  await page.getByRole('option', { name: /Spain/ }).first().click();
  await expect(page).toHaveURL(/ESP\/watch/);
  await expect(page.getByRole('heading', { name: /in Spain$/ })).toBeAttached();
  await expect(month).toHaveAttribute('aria-valuetext', held);
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
});
