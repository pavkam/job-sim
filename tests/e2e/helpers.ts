import { readFileSync } from 'node:fs';
import { expect, type Page } from '@playwright/test';

/** Every place that can be simulated, from the list that the app loads. */
export function countryCodes(): string[] {
  const places = JSON.parse(readFileSync('public/data/countries.json', 'utf8')) as {
    readonly iso3: string;
    readonly facts: object;
  }[];
  // As in src/engine/data/library.ts: without people who work there is nothing to simulate.
  return places.filter(({ facts }) => 'workforce' in facts).map(({ iso3 }) => iso3);
}

/** Collects everything that must stay empty on a healthy page. */
export function watchProblems(page: Page): () => string[] {
  const problems: string[] = [];
  const own = { hostname: 'localhost' };
  page.on('console', message => {
    if (message.type() === 'error' || message.type() === 'warning') {
      // Playwright itself blocks service workers in these tests (playwright.config.ts) and says so in the console; that is not the app.
      if (message.text() === 'Service Worker registration blocked by Playwright') {
        return;
      }
      problems.push(`console ${message.type()}: ${message.text().slice(0, 200)}`);
    }
  });
  page.on('pageerror', error => problems.push(`page error: ${String(error).slice(0, 300)}`));
  page.on('requestfailed', request => problems.push(`request failed: ${request.url()}`));
  page.on('response', response => {
    if (response.status() >= 400) {
      problems.push(`HTTP ${response.status()}: ${response.url()}`);
    }
  });
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.hostname !== own.hostname && !['data:', 'blob:'].includes(url.protocol)) {
      problems.push(`call to another site: ${request.url()}`);
    }
  });
  return () => problems;
}

/** Text that shows a number or a label went wrong. */
export async function expectNoBrokenText(page: Page): Promise<void> {
  const text = await page.locator('body').innerText();
  const broken = text.match(/NaN|undefined|Infinity|\[object|\bnull\b/g);
  expect(broken, 'broken text on the page').toBeNull();
}

export async function expectNoSideScroll(page: Page): Promise<void> {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'page is wider than the window').toBeLessThanOrEqual(1);
}

/** A number as the screen prints it, with how far the rounding can be off. */
export interface Shown {
  value: number;
  tolerance: number;
}

const UNIT: Record<string, number> = { k: 1e3, m: 1e6, million: 1e6, billion: 1e9, trillion: 1e12 };

/** "2.13m" is 2,130,000 give or take 5,000. "15,300" is three figures, so give or take 50. */
export function parseShown(text: string): Shown {
  const match = /^[+\u2212-]?\$?([\d,]+(?:\.\d+)?)\s*(k|m|million|billion|trillion)?\b/i.exec(
    text.trim(),
  );
  if (!match) {
    throw new Error('not a number: ' + text);
  }
  const digits = match[1]!.replace(/,/g, '');
  const unit = UNIT[(match[2] ?? '').toLowerCase()] ?? 1;
  const decimals = digits.includes('.') ? digits.length - digits.indexOf('.') - 1 : 0;
  const value = Number(digits) * unit;
  if (unit === 1 && decimals > 0) {
    return { value, tolerance: 0.5 * 10 ** -decimals };
  }
  if (unit === 1) {
    const whole = digits.split('.')[0]!.length;
    return { value, tolerance: whole > 3 ? 0.5 * 10 ** (whole - 3) : 0.5 };
  }
  return { value, tolerance: 0.5 * 10 ** -decimals * unit };
}
