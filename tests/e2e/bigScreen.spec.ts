import { expect, test } from '@playwright/test';
import { watchProblems } from './helpers';

test.use({ viewport: { width: 1920, height: 1080 } });

/** With large text the page is enlarged as a whole, while the pointer keeps the pixels of the window. */
test('on a big screen with large text the page is larger, fills the window and stays under the pointer', async ({
  page,
}) => {
  const problems = watchProblems(page);
  await page.goto('/#/country/DEU/shape');
  const last = page.getByRole('slider', { name: /Jobs lost, Farming and fishing: last year/ });
  await expect(last).toBeVisible();
  await page.getByRole('switch', { name: 'Large text' }).click();
  const first = page.getByRole('slider', { name: /Jobs lost, Farming and fishing: first year/ });
  const middleOf = async (handle: typeof last) => {
    // Its dot: the box also holds the name of the year, which stands beside it.
    const box = await handle.locator('circle').first().boundingBox();
    return { x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 };
  };

  const watch = page.getByRole('button', { name: 'Watch what happens' });
  const scale = await watch.evaluate(
    element => element.getBoundingClientRect().height / (element as HTMLElement).offsetHeight,
  );
  expect(scale, 'drawn larger than its style says').toBeGreaterThan(1.3);

  // A handle stands under the pointer that pulls it, also far from the corner of the window.
  const [from, start] = [await middleOf(last), await middleOf(first)];
  const goal = from.x - (from.x - start.x) / 2;
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(goal, from.y, { steps: 8 });
  await page.mouse.up();
  await expect.poll(async () => Math.abs((await middleOf(last)).x - goal)).toBeLessThan(16);

  const [bottom, right] = await watch.evaluate(element => {
    const box = element.getBoundingClientRect();
    return [window.innerHeight - box.bottom, window.innerWidth - box.right];
  });
  for (const room of [bottom, right]) {
    expect(room).toBeGreaterThan(0);
    expect(room).toBeLessThan(80);
  }
  expect(problems()).toEqual([]);
});
