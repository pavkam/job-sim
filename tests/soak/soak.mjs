// A long session in headless Chromium: play, switch countries, shape and watch, drag, for N minutes, sampling memory, page size and frame rate.
// Usage: node tests/soak/soak.mjs [minutes=30] [url=http://localhost:5198]  Writes one JSON line per sample to .tmp/soak.log
import { appendFileSync, mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
const minutes = Number(process.argv[2] ?? 30);
const base = process.argv[3] ?? 'http://localhost:5198';
mkdirSync('.tmp', { recursive: true });
const log = line => appendFileSync('.tmp/soak.log', JSON.stringify(line) + '\n');
const COUNTRIES = [
  'USA',
  'DEU',
  'BRA',
  'IND',
  'NGA',
  'JPN',
  'GBR',
  'ZAF',
  'IDN',
  'MEX',
  'FRA',
  'CHN',
];
const browser = await chromium.launch({ args: ['--enable-precise-memory-info'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.addInitScript(() => localStorage.setItem('visited', 'yes'));
const errors = [];
page.on('console', m => {
  if (m.type() === 'error' || m.type() === 'warning') {
    errors.push(m.text().slice(0, 200));
  }
});
page.on('pageerror', e => errors.push('pageerror ' + String(e).slice(0, 200)));
const cdp = await context.newCDPSession(page);
await cdp.send('Performance.enable');
const started = Date.now();
const sample = async what => {
  const metrics = Object.fromEntries(
    (await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]),
  );
  const fps = await page.evaluate(
    () =>
      new Promise(resolve => {
        let frames = 0;
        const t0 = performance.now();
        const tick = () => {
          frames++;
          if (performance.now() - t0 < 2000) {
            globalThis.requestAnimationFrame(tick);
          } else {
            resolve(frames / ((performance.now() - t0) / 1000));
          }
        };
        globalThis.requestAnimationFrame(tick);
      }),
  );
  log({
    minute: +((Date.now() - started) / 60000).toFixed(2),
    what,
    heapMB: +(metrics.JSHeapUsedSize / 1e6).toFixed(1),
    domNodes: metrics.Nodes,
    listeners: metrics.JSEventListeners,
    documents: metrics.Documents,
    fps: +fps.toFixed(1),
    errors: errors.length,
  });
};
let round = 0;
while (Date.now() - started < minutes * 60000) {
  const iso = COUNTRIES[round % COUNTRIES.length];
  round++;
  try {
    await page.goto(base + '/#/country/' + iso + '/shape');
    await page
      .getByRole('slider', { name: /Jobs lost, Farming and fishing: last year/ })
      .waitFor({ timeout: 60000 });
    const handle = page.getByRole('slider', { name: /Jobs lost, Farming and fishing: last year/ });
    const box = await handle.boundingBox();
    if (box) {
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x - 60, y, { steps: 10 });
      await page.mouse.move(x + 20, y, { steps: 10 });
      await page.mouse.up();
    }
    await page
      .getByRole('button', { name: round % 2 ? 'Sudden' : 'Undo' })
      .click()
      .catch(() => undefined);
    await sample('shape ' + iso);
    await page.getByRole('link', { name: 'Watch' }).click();
    await page.getByRole('slider', { name: 'Month' }).waitFor({ timeout: 90000 });
    await page
      .getByRole('radio', { name: 'Fast' })
      .click()
      .catch(() => undefined);
    await page.waitForTimeout(12000);
    await sample('watch ' + iso);
    const month = page.getByRole('slider', { name: 'Month' });
    await month.fill(String((round * 37) % 229));
    await page
      .getByRole('button', { name: /^Where this comes from: GDP/ })
      .first()
      .click()
      .catch(() => undefined);
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(8000);
  } catch (e) {
    log({
      minute: +((Date.now() - started) / 60000).toFixed(2),
      what: 'round failed ' + iso,
      error: String(e).slice(0, 300),
    });
  }
}
await sample('end');
log({ done: true, rounds: round, distinctErrors: [...new Set(errors)].slice(0, 10) });
await browser.close();
