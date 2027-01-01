/**
 * Every (i) explains exactly the number it stands beside: it opens each one on every screen and compares the number on
 * the screen with the number in the sheet. Every change ("1.4% lower") has to be in the sheet as well. And no number, chart or
 * scale of a run stands there without an (i).
 */
import { expect, test, type Locator, type Page } from '@playwright/test';
import { STORIES, type StoryId } from '../../src/curves/stories';
import { QUESTIONS } from '../../src/lessons/questions';
import { encode } from '../../src/share/code';
import { parseShown } from './helpers';

const code = (id: StoryId) =>
  encode({
    draft: STORIES.find(story => story.id === id)!.draft,
    outputKept: 0.8,
    benefits: 1,
  });
const link = (iso3: string, screen: string, more = '') =>
  `/#/country/${iso3}/${screen}?s=${code('desk')}&at=2037-08${more}`;

const LABEL = 'Where this comes from: ';
const OPENERS = '[aria-haspopup="dialog"]';
const NUMBER = /\$?\d[\d,]*(?:\.\d+)?(?:\s?(?:k|m|bn|million|billion|trillion)\b)?/gi;
const CHANGE = /\d[\d,]*(?:\.\d+)?(?:%| percentage points?) (?:lower|higher)/g;

interface Opener {
  /** What the (i) says it explains. Empty for a number that opens its own sheet. */
  readonly name: string;
  readonly beside: string;
}

/** The text around each sign, up to the smallest box with a number, but never as far as the number of another sign. */
const openersOn = (part: Locator): Promise<Opener[]> =>
  part.locator(OPENERS).evaluateAll(
    (all, label) =>
      all
        .filter(node => node.checkVisibility() && !node.closest('dialog, [inert]'))
        .map((node, at) => {
          node.setAttribute('data-opener', String(at));
          const said = node.getAttribute('aria-label') ?? '';
          const name = said.startsWith(label) ? said.slice(label.length) : '';
          // A comma with a space, so that a sum like $1,770,000 in a name is not cut.
          const own = name.replace(/, [^,]*$/, '');
          const textOf = (box: Element) =>
            (box as HTMLElement).innerText
              .replace(/\s+/g, ' ')
              .replace(own, ' ')
              // The heads of columns, and pay beside a number of people: that is a button with a sheet of its own.
              .replace(name ? /of (?:every )?\$?100 [a-z ]+|,? pay [−+]?[\d.]+%/gi : '', ' ');
          let box = name ? node.parentElement : node;
          while (box && !/\d/.test(textOf(box))) {
            box = box.parentElement;
          }
          // A whole table is explained by the list of its records, not by one number.
          const alone =
            box &&
            box.querySelectorAll(`[aria-label^="${label}"]`).length <= 1 &&
            (textOf(box).match(/\d[\d,.]*/g) ?? []).length <= 8;
          return { name, beside: alone ? textOf(box!).trim() : '' };
        }),
    LABEL,
  );

/** The text of a sheet that is still being worked out changes, so it is read until it stays the same. */
async function settled(sheet: Locator): Promise<string> {
  // A waiting heading can be stable while the worker is preparing this month's figures.
  await sheet.locator('#sheet-body[aria-busy="true"]').waitFor({ state: 'hidden', timeout: 60000 });
  let before = '';
  await expect(async () => {
    const now = await sheet.innerText();
    const same = now === before && now.length > 40;
    before = now;
    expect(same).toBe(true);
  }).toPass({ intervals: [80], timeout: 20_000 });
  return before.replace(/\s+/g, ' ');
}

const numbersIn = (text: string) =>
  [...text.matchAll(NUMBER)].map(([shown]) => ({
    ...parseShown(shown.replace(/bn$/i, ' billion')),
    isMoney: shown.startsWith('$'),
  }));

function holds(text: string, shown: string): boolean {
  const [wanted] = numbersIn(shown);
  return numbersIn(text).some(
    ({ value, tolerance, isMoney }) =>
      isMoney === wanted!.isMoney &&
      Math.abs(value - wanted!.value) <= (tolerance + wanted!.tolerance) * 1.001,
  );
}

/** Opens every sign and says which sheets are about another number than the one beside the sign. */
async function check(page: Page, where: string, least: number, part?: Locator): Promise<void> {
  const wrong: string[] = [];
  let compared = 0;
  const openers = await openersOn(part ?? page.locator('body'));
  for (const [at, { name, beside }] of openers.entries()) {
    await page
      .locator(`[data-opener="${at}"]`)
      .first()
      .evaluate(node => (node as HTMLElement).click());
    const sheet = page.locator('dialog[open]').first();
    await expect(sheet, `${where}: ${name || beside} opens a sheet`).toBeVisible();
    let text = await settled(sheet);
    const origin = sheet.getByRole('tab', { name: 'Where it comes from' });
    let numbers = text;
    if (await origin.count()) {
      await origin.click();
      numbers = await settled(sheet);
      text += ` ${numbers}`;
    }
    // The records further down hold many numbers, and one of them would always fit.
    const [head = ''] = numbers.split('Records used');
    // In the sheet of a group each occupation is one button, which begins with its name and how many work in it.
    const isRow = !name && part !== undefined && !beside.startsWith('Everyone else');
    // A caption that gives the scale of a picture ("100 working people.", "in coins of 1%") is no figure the sheet has to repeat.
    const isScale = /^(?:All income, in coins of 1%|100 [^.]*\.)/.test(beside);
    // "We gave the model the job losses of 7 real crises" counts the crises; the figure of this sign is the "5 of 46" after it.
    const said = beside.replace(
      /We gave the model the job losses of \d+ real crises and compared the rest\.\s*/,
      '',
    );
    const [first] = (name || isRow) && !isScale ? (said.match(NUMBER) ?? []) : [];
    if (first) {
      compared += 1;
      if (!holds(head, first)) {
        wrong.push(`${name}: "${beside.slice(0, 90)}", but the sheet says "${head.slice(0, 200)}"`);
      }
    }
    const change = beside.match(CHANGE)?.[0];
    if (change && /\babout as before\b/.test(beside.split(change)[0]!)) {
      // Then the change is the one of the other run, and this sheet has to say why the own one has no direction.
      compared += 1;
      if (!text.includes('too close to say')) {
        wrong.push(`${name}: "about as before" beside it, but the sheet doesn't say why`);
      }
    } else if (change) {
      compared += 1;
      const direction = change.split(' ').at(-1)!;
      const isPoints = change.includes('point');
      const said = (text.match(CHANGE) ?? [])
        .filter(one => one.endsWith(direction) && one.includes('point') === isPoints)
        .join(' ');
      if (!holds(said, change)) {
        wrong.push(
          `${name || 'Why'}: "${change}" beside it, but the sheet says "${text.slice(0, 200)}"`,
        );
      }
    }
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
  }
  expect(wrong, where).toEqual([]);
  expect(compared, `${where}: numbers that were compared`).toBeGreaterThanOrEqual(least);
  test.info().annotations.push({
    type: where,
    description: `${compared} numbers compared`,
  });
}

/** Numbers that explain themselves: what one figure stands for, and the month on the screen. */
const NEEDS_NONE = [
  /^1 (?:figure|mark) = /,
  /^[A-Z][a-z]+ \d{4}$/,
  // What was assumed, in the fixed words of a ready-made scenario. It is no result, so no record stands behind it.
  /^This link shows “[^”]+”\. /,
  // Only names of figures; the "0" and "100" belong to the name of one indicator, no number is shown.
  /^Taken from today, because there is no record of that time: /,
];

/** Numbers and charts with no sign in the box they stand in. A box as large as half the screen is no box any more. */
async function expectNoneWithout(
  page: Page,
  where: string,
  fine: readonly RegExp[] = [],
): Promise<void> {
  const found = await page.evaluate(openers => {
    const screen = window.innerWidth * window.innerHeight;
    const isExplained = (from: Element) => {
      // On a phone a row opens the sheet of its group, and the (i) stands there. That sheet has a test of its own.
      if (from.closest('button[aria-expanded]')) {
        return true;
      }
      // An (i) in the heading of a part speaks for everything in it.
      const PART = 'section, [role=tabpanel], fieldset';
      for (let part = from.closest(PART); part; part = part.parentElement?.closest(PART) ?? null) {
        if (
          [...part.querySelectorAll('h1, h2, h3, legend')].some(one => one.querySelector(openers))
        ) {
          return true;
        }
      }
      for (let box: Element | null = from; box && box.tagName !== 'MAIN'; box = box.parentElement) {
        const { width, height } = box.getBoundingClientRect();
        if (width * height > screen * 0.45) {
          return false;
        }
        if (box.matches(openers) || box.querySelector(openers)) {
          return true;
        }
      }
      return false;
    };
    const shown = (node: Element) =>
      node.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true,
      }) &&
      node.getBoundingClientRect().width > 3 &&
      !node.closest('dialog, nav, header, [inert]');
    const alone: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent ?? '';
      const node = walker.currentNode.parentElement;
      if (node && /\d/.test(text) && shown(node) && !isExplained(node)) {
        const line = node.closest('p, li, dd, h2, h3, label, button') ?? node;
        alone.push((line.textContent ?? '').replace(/\s+/g, ' ').trim());
      }
    }
    for (const chart of document.querySelectorAll('svg')) {
      const { width, height } = chart.getBoundingClientRect();
      if (width > 120 && height > 30 && shown(chart) && !isExplained(chart)) {
        alone.push(
          `a chart, ${chart.getAttribute('aria-label') ?? chart.parentElement?.className ?? ''}`,
        );
      }
    }
    return [...new Set(alone)];
  }, OPENERS);
  const missing = found.filter(text => ![...NEEDS_NONE, ...fine].some(own => own.test(text)));
  expect(missing, `${where}: numbers without an (i)`).toEqual([]);
}

async function open(page: Page, address: string): Promise<void> {
  // A test that asked for more time keeps it.
  test.setTimeout(Math.max(240_000, test.info().timeout));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(address);
}

async function watch(page: Page, address: string): Promise<void> {
  await open(page, address);
  await page.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 90_000 });
  await page
    .getByRole('heading', { name: 'August 2037' })
    .or(page.getByText('August 2037'))
    .first()
    .waitFor();
}

for (const iso3 of ['USA', 'PRT', 'KEN', 'WLD']) {
  test(`the page of ${iso3}: every (i) explains the number beside it`, async ({ page }) => {
    await open(page, `/#/country/${iso3}`);
    await page.getByRole('tab').first().waitFor({ timeout: 30_000 });
    for (const name of await page.getByRole('tab').allInnerTexts()) {
      await page.getByRole('tab', { name, exact: true }).click();
      await expectNoneWithout(page, `${iso3}, ${name}`);
      await check(page, `${iso3}, ${name}`, 3);
    }
  });
}

const STATES = [
  { name: 'a country', address: link('PRT', 'watch') },
  // One of the 59 poorer countries in which babies who die are counted, with a row of its own in Society.
  { name: 'a poorer country', address: link('NGA', 'watch') },
  {
    name: 'a country inside the shock of another one',
    address: link('ESP', 'watch', '&within=PRT'),
  },
  {
    name: 'two futures',
    address: link('PRT', 'watch', `&c=${code('inTime')}`),
  },
  { name: 'an answer', address: link('PRT', 'watch', '&p=benefits') },
  { name: 'other countries', address: link('PRT', 'abroad') },
  { name: 'the whole world', address: link('WLD', 'watch') },
];

for (const { name, address } of STATES) {
  test(`Watch, ${name}: every (i) explains the number beside it`, async ({ page }) => {
    await watch(page, address);
    await expectNoneWithout(page, name);
    await check(page, name, 6);
  });

  test(`Look closer, ${name}: every (i) explains the number beside it`, async ({ page }) => {
    // Four tabs with a sheet at every number, each with its formula: more than a loaded computer opens in 4 minutes.
    test.setTimeout(900_000);
    await watch(page, address);
    const closer = page.getByRole('button', { name: /look closer/i });
    // The map of the other countries has no closer look.
    if ((await closer.count()) === 0) {
      return;
    }
    await closer.first().click();
    for (const tab of ['Business', 'The state', 'Homes and banks', 'Society']) {
      const shown = page.getByRole('tab', { name: tab, exact: true });
      if (await shown.count()) {
        await shown.click();
        await expectNoneWithout(page, `${name}, ${tab}`);
        await check(page, `${name}, ${tab}`, 5);
      }
    }
  });
}

// From 744 to 1279 wide the bottom of Watch has a form of its own.
for (const { width, height } of [
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
]) {
  test(`Watch on a tablet ${width} wide, a country: every (i) explains the number beside it`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await watch(page, link('PRT', 'watch'));
    await expectNoneWithout(page, `tablet ${width}`);
    await check(page, `tablet ${width}`, 6);
  });
}

test('the tables: no number without an (i)', async ({ page }) => {
  await open(page, '/#/tables');
  await page.getByRole('table').first().waitFor({ timeout: 30_000 });
  await expectNoneWithout(page, 'tables');
});

/** Draws a guess with one key and waits for the answer of the model. */
async function guess(page: Page, id: string): Promise<void> {
  await open(page, `/#/questions/${id}`);
  await page.locator('[data-question-chart]').getByRole('slider').last().press('ArrowDown');
  await page.getByRole('button', { name: 'See what happens' }).click({ timeout: 90_000 });
  await page.getByRole('button', { name: 'Guess again' }).waitFor({ timeout: 90_000 });
}

for (const [size, viewport] of [
  ['laptop', { width: 1440, height: 900 }],
  ['phone', { width: 390, height: 844 }],
] as const) {
  test.describe(`on a ${size}`, () => {
    test.use({ viewport });
    for (const { id } of QUESTIONS) {
      test(`the question "${id}": the (i) explains the answer`, async ({ page }) => {
        await guess(page, id);
        await expectNoneWithout(page, id);
        // The only numbers beside a sign here give the scale of a picture ("100 working people"), which a sheet need not repeat.
        await check(page, id, 0);
      });
    }
  });
}

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const { name, address } of STATES) {
    test(`Watch and Look closer, ${name}: every (i) explains the number beside it`, async ({
      page,
    }) => {
      test.setTimeout(900_000);
      await watch(page, address);
      await expectNoneWithout(page, name);
      await check(page, name, 3);
      await page
        .getByRole('button', { name: /look closer/i })
        .first()
        .click();
      for (const tab of ['Business', 'The state', 'Homes and banks', 'Society']) {
        await page.getByRole('tab', { name: tab, exact: true }).click();
        await expectNoneWithout(page, `${name}, ${tab}`);
        await check(page, `${name}, ${tab}`, 3);
      }
    });
  }

  test('the page of a country: every (i) explains the number beside it', async ({ page }) => {
    await open(page, '/#/country/PRT');
    await page.getByRole('tab').first().waitFor({ timeout: 30_000 });
    for (const name of await page.getByRole('tab').allInnerTexts()) {
      await page.getByRole('tab', { name, exact: true }).click();
      await expectNoneWithout(page, name);
      await check(page, name, 3);
    }
  });

  test('a row opens its group with the same number, and every number there is explained', async ({
    page,
  }) => {
    await watch(page, link('PRT', 'watch'));
    const sheet = page.getByRole('region', { name: /: occupations$/ });
    const rows = page.locator('button[aria-expanded]').filter({ hasText: /pay/ });
    await expect(rows).toHaveCount(8);
    for (const row of await rows.all()) {
      const text = (await row.innerText()).replace(/\s+/g, ' ');
      await row.click();
      await expect(sheet).toHaveAccessibleName(new RegExp(text.split(/[ ,]/)[0]!, 'i'));
      await expect(sheet).toContainText(text.match(NUMBER)![0]);
      await check(page, text, 2, sheet);
      await page.keyboard.press('Escape');
      await expect(sheet).toHaveCount(0);
    }
  });
});

test('How it works: every effect and every comparison with a real crisis has its (i)', async ({
  page,
}) => {
  await open(page, '/#/how-it-works');
  await page
    .getByRole('button', { name: /really/ })
    .first()
    .waitFor({ timeout: 60_000 });
  // Every effect lies folded under its topic.
  const topics = page.locator('section', { hasText: 'Every effect' }).last().locator('details');
  for (const topic of await topics.all()) {
    await topic.locator('summary').click();
    await expect(topic.locator('tbody')).toBeVisible();
  }
  const rows = topics.locator('tbody tr');
  expect(await rows.count()).toBeGreaterThan(50);
  for (const row of await rows.all()) {
    await expect(row.locator(OPENERS)).toHaveCount(1);
  }
  await expectNoneWithout(page, 'How it works', [
    // The steps of the explanation are numbered.
    /^\d+[A-Z]/,
    // Each arrow in it says below what stands behind it.
    /The model as a picture/,
    // Counts of what stands right below, and words of the limits, whose effects are in the table.
    /come from research/,
    /^\d+ effects?$/,
    /^And \d+ more/,
    /crash like 2008/,
    /could be 30% or 80%/,
    /^How much really reaches households outside Europe/,
    /crisis of 1998/,
  ]);
  await check(page, 'How it works', 80);
});

test('the first story: every number has its (i), and it explains that number', async ({ page }) => {
  await open(page, '/#/welcome');
  // With reduced motion it stands still, so there is nothing to pause.
  const on = page.getByRole('button', { name: 'One step on' });
  await on.waitFor({ timeout: 60_000 });
  // The first picture only says what one figure stands for. The places come into sight with the second.
  for (const picture of [2, 3, 4]) {
    await on.click();
    await page.waitForTimeout(900);
    await expectNoneWithout(page, `picture ${picture}`);
    await check(page, `picture ${picture}`, 3);
  }
});
