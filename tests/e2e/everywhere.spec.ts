/** The whole app in the engines of Firefox and Safari: with a mouse, by keyboard alone, and without the internet. */
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import { extname, join } from 'node:path';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { expectNoBrokenText, expectNoSideScroll, watchProblems } from './helpers';

const AXE = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');

interface Violation {
  readonly id: string;
  readonly impact: string;
  readonly nodes: readonly { readonly target: readonly string[] }[];
}

/** Nothing moves or changes its colour any more. */
async function expectCalm(page: Page): Promise<void> {
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document
            .getAnimations()
            .filter(
              ({ playState, effect }) =>
                playState === 'running' && effect?.getComputedTiming().iterations !== Infinity,
            ).length,
      ),
    )
    .toBe(0);
}

/** The panel of a country slides in. Nobody hits a link that moves away under the pointer, and Playwright can't either. */
async function clickOnceStill(link: Locator): Promise<void> {
  let last = '';
  await expect
    .poll(
      async () => {
        const before = last;
        last = JSON.stringify(await link.boundingBox());
        return last === before;
      },
      { intervals: [250] },
    )
    .toBe(true);
  await link.click();
}

/** What keeps someone with a screen reader or weak eyes from using the screen. */
async function expectAccessible(page: Page, screen: string): Promise<void> {
  await expectCalm(page);
  await page.evaluate(AXE);
  const found = await page.evaluate(async () => {
    const { axe } = window as unknown as {
      axe: { run: (root: Document) => Promise<{ violations: readonly Violation[] }> };
    };
    return (await axe.run(document)).violations
      .filter(({ impact }) => impact === 'serious' || impact === 'critical')
      .map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(' ')).join(', ')}`);
  });
  expect(found, screen).toEqual([]);
}

const MONTH = { name: 'Month' };

async function watched(page: Page): Promise<void> {
  await expect(page.getByRole('slider', MONTH)).toBeVisible({ timeout: 30_000 });
}

test('the whole path, screen by screen', async ({ page }) => {
  test.setTimeout(180_000);
  const problems = watchProblems(page);
  const look = async (screen: string) => {
    await expectAccessible(page, screen);
    await expectNoBrokenText(page);
    await expectNoSideScroll(page);
  };

  await page.goto('/#/');
  const search = page.getByPlaceholder('Find a country');
  await search.fill('Keny');
  await look('World');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Kenya', exact: true })).toBeVisible();
  await look('Country');

  await clickOnceStill(page.getByRole('link', { name: 'What if AI works here?' }));
  await expect(page.getByRole('button', { name: 'Watch what happens' })).toBeVisible();
  await look('Scenario');
  await page.getByRole('link', { name: 'Set every curve yourself' }).click();
  await page.getByRole('button', { name: 'Sudden' }).click();
  await look('Shape');
  await page.getByRole('button', { name: 'Watch what happens' }).click();
  await watched(page);
  await page.getByRole('slider', MONTH).focus();
  await page.keyboard.press('End');
  await look('Watch');

  await page
    .getByRole('button', { name: /^Where this comes from: GDP/ })
    .first()
    .click();
  await expect(page.getByRole('tab', { selected: true })).toBeFocused();
  await page.getByRole('tab', { name: 'Why it moved' }).click();
  await expect(page.getByText('than without the shock, in').first()).toBeVisible();
  await look('Why it moved');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Look closer' }).click();
  await look('Look closer');

  await page.goto('/#/questions');
  await page.getByRole('link', { name: /pay in shops/ }).click();
  const guess = page.getByRole('slider').first();
  await guess.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByText('the wage curve')).toBeVisible({ timeout: 30_000 });
  await look('Question');

  await page.goto('/#/tables');
  await expect(page.getByRole('table').first()).toBeVisible();
  await look('Tables');
  await page.goto('/#/how-it-works');
  await expect(page.getByRole('heading', { name: 'What it can’t say' })).toBeVisible();
  await look('How it works');
  // Also: no call to any other site.
  expect(problems()).toEqual([]);
});

/** What has the focus: its name, and whether one sees that it has it. */
const focused = (page: Page) =>
  page.evaluate(() => {
    const element = document.activeElement;
    if (!element || element === document.body) {
      return { name: '', isSeen: true };
    }
    const label = (element as HTMLInputElement).labels?.[0]?.innerText;
    const name = element.getAttribute('aria-label') ?? label ?? (element as HTMLElement).innerText;
    // Some marks stand on what surrounds the focus, such as the handle beside a hidden input.
    const isSeen = [element, element.nextElementSibling, element.parentElement].some(one => {
      if (!one) {
        return false;
      }
      const { outlineStyle, outlineWidth } = getComputedStyle(one);
      return outlineStyle !== 'none' && parseFloat(outlineWidth) > 0;
    });
    // The mark of a slider stands on its handle, whose styles a page can't read. So look for the rule.
    const isMarkedHandle = () =>
      [...document.styleSheets]
        .flatMap(({ cssRules }) => [...cssRules])
        .some(rule => {
          const [own, part] =
            rule instanceof CSSStyleRule ? rule.selectorText.split(/::(?=-(?:webkit|moz)-)/) : [];
          return (
            part !== undefined && own?.includes(':focus-visible') === true && element.matches(own)
          );
        });
    return {
      name: name.replace(/\s+/g, ' ').trim(),
      isSeen: isSeen || (element.matches('input[type=range]') && isMarkedHandle()),
    };
  });

test('by keyboard alone, and one always sees where one is', async ({ page, browserName }) => {
  test.setTimeout(180_000);
  // Safari on a Mac goes to links and buttons only with the option key, unless its user says otherwise.
  const TAB = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  const unseen: string[] = [];
  const goTo = async (wanted: RegExp, key = TAB) => {
    for (let steps = 0; steps < 120; steps++) {
      await page.keyboard.press(key);
      const { name, isSeen } = await focused(page);
      if (!isSeen) {
        unseen.push(name);
      }
      if (wanted.test(name)) {
        return;
      }
    }
    throw new Error(`The Tab key never reaches ${String(wanted)}`);
  };

  await page.goto('/#/');
  await expect(page.getByPlaceholder('Find a country')).toBeVisible();
  await goTo(/Find a country|Country/);
  await page.keyboard.type('Keny');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Kenya', exact: true })).toBeVisible();
  await goTo(/^What if AI works here/);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('link', { name: 'Set every curve yourself' })).toBeVisible();
  await goTo(/^Set every curve yourself/);
  await page.keyboard.press('Enter');
  // The button to Watch stands on both screens. The title takes the focus once the new one stands.
  await expect(page.getByRole('button', { name: 'Sudden' }).first()).toBeVisible();
  await expect(page.locator('main h1')).toBeFocused();
  await goTo(/^Sudden/);
  await page.keyboard.press('Enter');
  await goTo(/^Watch what happens/);
  await page.keyboard.press('Enter');
  await watched(page);
  await goTo(/^Month/);
  await page.keyboard.press('End');
  await goTo(/^Where this comes from: GDP/);
  await page.keyboard.press('Enter');
  // The focus goes into the panel, and with Escape back to where it was.
  await expect(page.getByRole('dialog').locator(':focus')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect.poll(async () => (await focused(page)).name).toMatch(/^Where this comes from: GDP/);
  await goTo(/^Look closer/);
  await page.keyboard.press('Enter');
  await expect(page.getByText('The state', { exact: true }).first()).toBeVisible();
  await goTo(/./);
  for (const screen of ['Questions', 'Tables', 'How it works']) {
    await page.goto('/#/');
    await expect(page.getByPlaceholder('Find a country')).toBeVisible();
    // The bar comes before what has the focus. Firefox skips it on its second round through a page with an empty text field,
    // when nothing of the browser itself lies between the end and the start.
    await goTo(/^Menu/, TAB.replace('Tab', 'Shift+Tab'));
    await page.keyboard.press('Enter');
    await goTo(new RegExp(`^${screen}`));
    await page.keyboard.press('Enter');
    // A screen reader reads the title of the new screen, and Tab goes on from there.
    await expect(page.locator('main h1')).toBeFocused();
    await goTo(/./);
  }

  await page.goto('/#/questions');
  // The title takes the focus once the screen stands. A key before that would only look lost.
  await expect(page.locator('main h1')).toBeFocused();
  await goTo(/pay in shops/);
  await page.keyboard.press('Enter');
  await expect(page.locator('main h1')).toBeFocused();
  // The guess is a line that the arrows move.
  await goTo(/^End of/);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByText('the wage curve')).toBeVisible({ timeout: 30_000 });
  expect(unseen).toEqual([]);
});

const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
};
const FOLDER = '/some/folder/';

/** The built app in some folder of a server that can go away. */
async function serve(): Promise<Server> {
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');
    const file = pathname.slice(FOLDER.length) || 'index.html';
    void readFile(join('dist', file)).then(
      body => {
        response.writeHead(200, {
          'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
        });
        response.end(body);
      },
      () => response.writeHead(404).end(),
    );
  });
  await new Promise<void>(ready => server.listen(0, 'localhost', ready));
  return server;
}

test.describe('without the internet', () => {
  test.use({ serviceWorkers: 'allow' });

  test('it opens again, also a country that nobody has opened before', async ({ page }) => {
    test.setTimeout(240_000);
    const foreign: string[] = [];
    page.on('request', request => {
      const { hostname, protocol } = new URL(request.url());
      if (hostname !== 'localhost' && protocol.startsWith('http')) {
        foreign.push(request.url());
      }
    });
    const server = await serve();
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;
    await page.goto(`http://localhost:${port}${FOLDER}`);
    await expect(page.getByPlaceholder('Find a country')).toBeVisible();
    // Every country comes in the background. It is done when nothing more is added.
    let kept = 0;
    await expect
      .poll(
        async () => {
          const before = kept;
          kept = await page.evaluate(async () => {
            const names = await caches.keys();
            const all = await Promise.all(
              names.map(async name => (await (await caches.open(name)).keys()).length),
            );
            return all.reduce((sum, count) => sum + count, 0);
          });
          return kept > 900 && kept === before;
        },
        { timeout: 150_000, intervals: [1500] },
      )
      .toBe(true);
    server.closeAllConnections();
    await new Promise(gone => server.close(gone));

    await page.reload();
    await page.getByPlaceholder('Find a country').fill('Keny');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: 'Kenya', exact: true })).toBeVisible();
    await clickOnceStill(page.getByRole('link', { name: 'What if AI works here?' }));
    await page.getByRole('link', { name: 'Set every curve yourself' }).click();
    await page.getByRole('button', { name: 'Sudden' }).click();
    await page.getByRole('button', { name: 'Watch what happens' }).click();
    await watched(page);
    await page
      .getByRole('button', { name: /^Where this comes from: GDP/ })
      .first()
      .click();
    await page.getByRole('tab', { name: 'Where it comes from' }).click();
    await expect(page.getByText('Records used')).toBeVisible();
    expect(foreign, 'calls to other sites').toEqual([]);
  });
});
