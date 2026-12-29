import { expect, test, type Page } from '@playwright/test';
import { watchProblems } from './helpers';

/** A frame with less than this part of what the poorer of the two screens shows is nearly blank. */
const NEARLY_BLANK = 0.35;
/** Long enough for the slowest change that tells something, the walk from a country to Shape. */
const WATCHED_MS = 1500;

/** For each picture: the part of its points below the bar that differ clearly from the point beside them. */
const detailIn = (eye: Page, pictures: readonly string[]) =>
  eye.evaluate(async list => {
    const details: number[] = [];
    for (const picture of list) {
      const blob = await (await fetch(`data:image/jpeg;base64,${picture}`)).blob();
      const image = await createImageBitmap(blob);
      const { width, height } = image;
      const pen = new OffscreenCanvas(width, height).getContext('2d')!;
      pen.drawImage(image, 0, 0);
      const { data } = pen.getImageData(0, 0, width, height);
      const top = Math.ceil(height * 0.075);
      let clear = 0;
      for (let y = top; y < height; y += 1) {
        for (let x = 1; x < width; x += 1) {
          const at = (y * width + x) * 4;
          const step = [0, 1, 2].reduce(
            (sum, part) => sum + Math.abs(data[at + part]! - data[at + part - 4]!),
            0,
          );
          clear += Number(step > 30);
        }
      }
      details.push(clear / ((height - top) * (width - 1)));
    }
    return details;
  }, pictures);

/** Records every picture that the browser paints during a change of screen, and says how poor the poorest one is. */
async function poorestDuring(page: Page, eye: Page, act: () => Promise<unknown>): Promise<number> {
  const session = await page.context().newCDPSession(page);
  const pictures: string[] = [];
  session.on('Page.screencastFrame', ({ data, sessionId }) => {
    pictures.push(data);
    void session.send('Page.screencastFrameAck', { sessionId }).catch(() => undefined);
  });
  await session.send('Page.startScreencast', {
    format: 'jpeg',
    quality: 70,
    maxWidth: 480,
    maxHeight: 300,
  });
  await expect.poll(() => pictures.length).toBeGreaterThan(0);
  await page.waitForTimeout(200);
  const before = pictures.length - 1;
  await act();
  await page.waitForTimeout(WATCHED_MS);
  await session.send('Page.stopScreencast');
  await session.detach();
  const details = await detailIn(eye, pictures.slice(before));
  expect(details.length, 'pictures of the change').toBeGreaterThan(2);
  return Math.min(...details) / Math.min(details[0]!, details.at(-1)!);
}

test('no nearly blank picture between two screens, also on the way back', async ({
  page,
  browser,
}, { project }) => {
  test.skip(
    project.name !== 'laptop',
    'The changes are the same at every size of a laptop or larger',
  );
  test.setTimeout(120_000);
  const problems = watchProblems(page);
  await page.addInitScript(() => localStorage.setItem('visited', 'yes'));
  const eye = await (await browser.newContext()).newPage();
  const link = (name: string) => page.getByRole('link', { name, exact: true }).first();
  const button = (name: string) => page.getByRole('button', { name, exact: true }).first();
  const seen: Record<string, number> = {};
  const change = async (name: string, act: () => Promise<unknown>) => {
    seen[name] = await poorestDuring(page, eye, act);
  };

  await page.goto('/#/');
  await page.getByPlaceholder('Find a country').fill('France');
  await change('world to country', () => page.keyboard.press('Enter'));
  await change('country back to the world', () => page.goBack());
  await change('world forward to the country', () => page.goForward());
  await change('country to Shape', () => link('Shape a job shock').click());
  await change('Shape back to country', () => page.goBack());
  await change('country forward to Shape', () => page.goForward());
  await change('Shape to Watch', () => button('Watch what happens').click());
  await expect(page.getByRole('slider', { name: 'Month' })).toBeVisible();
  await change('Watch to other countries', () =>
    link('What it does to other countries').or(button('What it does to other countries')).click(),
  );
  await change('other countries back to Watch', () => page.goBack());
  await change('Watch to Tables', () => link('Tables').click());
  await change('Tables back to Watch', () => page.goBack());
  await change('Watch to Questions', () => link('Questions').click());
  await change('Questions to a question', () =>
    page.locator('main a[href*="questions/"]').first().click(),
  );
  await change('question back to Questions', () => page.goBack());
  await change('Questions to How it works', () => link('How it works').click());
  await change('How it works to the world', () => link('Job Shock').click());

  const blank = Object.entries(seen).filter(([, poorest]) => poorest < NEARLY_BLANK);
  expect(blank).toEqual([]);
  // The tests block the service worker themselves, see playwright.config.ts.
  expect(problems().filter(problem => !problem.includes('Service Worker'))).toEqual([]);
});

test('with reduced motion the country comes with its figures, and the world comes back whole', async ({
  page,
  browser,
}, { project }) => {
  test.skip(project.name !== 'laptop', 'The same at every size of a laptop or larger');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('visited', 'yes'));
  const eye = await (await browser.newContext()).newPage();
  await page.goto('/#/');
  await page.getByPlaceholder('Find a country').fill('France');
  const there = await poorestDuring(page, eye, () => page.keyboard.press('Enter'));
  const back = await poorestDuring(page, eye, () => page.goBack());
  expect(there, 'world to country').toBeGreaterThan(NEARLY_BLANK);
  expect(back, 'country back to the world').toBeGreaterThan(NEARLY_BLANK);
});

test('a slow computer or a slow line leaves no country alone on an empty sea', async ({
  page,
  browser,
}, { project }) => {
  test.skip(project.name !== 'laptop', 'The same at every size of a laptop or larger');
  test.setTimeout(90_000);
  await page.addInitScript(() => localStorage.setItem('visited', 'yes'));
  // The figures of a country come late, and the processor is six times as slow.
  await page.route(/country\/FRA/, async route => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    await route.continue();
  });
  const eye = await (await browser.newContext()).newPage();
  await page.goto('/#/');
  await page.getByPlaceholder('Find a country').fill('France');
  const enter = async () => {
    await page.keyboard.press('Enter');
    await page.getByRole('region', { name: 'Summary' }).waitFor();
  };
  expect(await poorestDuring(page, eye, enter), 'the figures come late').toBeGreaterThan(
    NEARLY_BLANK,
  );
  await page.goBack();
  await page.getByPlaceholder('Find a country').fill('Germany');
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  expect(await poorestDuring(page, eye, enter), 'the processor is slow').toBeGreaterThan(
    NEARLY_BLANK,
  );
});
