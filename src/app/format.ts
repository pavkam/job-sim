import type { Unit } from '../contract';

/** Every number on screen goes through here, so that the same number looks the same everywhere. */

const LOCALE = 'en-US';

const WORDS = [
  { from: 1e12, word: 'trillion', short: 'tn' },
  { from: 1e9, word: 'billion', short: 'bn' },
  { from: 1e6, word: 'million', short: 'm' },
] as const;

/** Three significant digits at most, without trailing zeros: 1.42, 14.2, 142. */
function short(value: number, steady: boolean): string {
  return value.toLocaleString(LOCALE, {
    maximumSignificantDigits: 3,
    minimumSignificantDigits: steady ? 3 : 1,
  });
}

function scaled(value: number, style: Style, { steady = false }: Options): string {
  const size = Math.abs(value);
  // 999,900 reads as 1 million, not as 1,000 thousand.
  const unit = WORDS.find(({ from }) => size >= from * 0.9995);
  if (unit) {
    const gap = style === 'word' ? ' ' : '';
    return `${short(value / unit.from, steady)}${gap}${unit[style]}`;
  }
  if (size >= 1000) {
    return Number(value.toPrecision(3)).toLocaleString(LOCALE, { maximumFractionDigits: 0 });
  }
  return size >= 10 || Number.isInteger(value)
    ? value.toLocaleString(LOCALE, { maximumFractionDigits: 0 })
    : short(value, steady);
}

function signed(value: number, text: (size: number) => string): string {
  // Minus nought is nought.
  return value < 0 ? `−${text(-value)}` : text(value === 0 ? 0 : value);
}

export type Style = 'word' | 'short';

export interface Options {
  /** Keeps trailing zeros, so that a number that changes while a run plays doesn't jump in width. */
  readonly steady?: boolean;
}

/** 168 million, or 168m in tight places. */
export function formatPeople(people: number, style: Style = 'word', options: Options = {}): string {
  return signed(people, size => scaled(size, style, options));
}

/** $29.2 trillion, or $29.2tn in tight places. */
export function formatMoney(dollars: number, style: Style = 'word', options: Options = {}): string {
  return signed(dollars, size => `$${scaled(size, style, options)}`);
}

/** A share from 0 to 1 as a percentage. One decimal below 10%, none above, unless asked for. */
export function formatPercent(
  share: number,
  decimals?: number,
  { steady = false }: Options = {},
): string {
  const percent = share * 100;
  const digits = decimals ?? (Math.abs(percent) < 9.95 ? 1 : 0);
  return signed(
    percent,
    size =>
      `${size.toLocaleString(LOCALE, { maximumFractionDigits: digits, minimumFractionDigits: steady ? digits : 0 })}%`,
  );
}

/** Every digit: 1,234,567. For counters that must be exact. */
export function formatCount(value: number): string {
  return signed(value, size => size.toLocaleString(LOCALE, { maximumFractionDigits: 0 }));
}

/** Any number with its unit, in words that need no legend. */
export function formatValue(value: number, unit: Unit): string {
  switch (unit) {
    case 'people':
      return formatPeople(value);
    case 'usd':
    case 'usd_per_year':
      return formatMoney(value);
    case 'share':
      return formatPercent(value);
    case 'share_of_gdp':
      return `${formatPercent(value)} of GDP`;
    case 'ratio':
      return `${plainNumber(value)} times`;
    case 'months':
    case 'years':
      return `${plainNumber(value)} ${Math.abs(value) === 1 ? unit.slice(0, -1) : unit}`;
    case 'calendar_year':
      return String(value);
    case 'per_100k':
      return `${plainNumber(value)} in 100,000`;
    case 'per_million':
      return `${plainNumber(value)} per million`;
    case 'per_year':
      return `${plainNumber(value)} a year`;
    case 'index':
      return plainNumber(value);
    case 'count':
      return formatPeople(value);
  }
}

function decimalsOf(size: number): number {
  if (size < 1) {
    return 3;
  }
  return size < 100 ? 1 : 0;
}

function plainNumber(value: number): string {
  return signed(value, size =>
    size.toLocaleString(LOCALE, { maximumFractionDigits: decimalsOf(size) }),
  );
}

/** A change with its sign: +1.2% or −3 million. Pass one of the functions above. */
export function formatChange(value: number, format: (value: number) => string): string {
  return value > 0 ? `+${format(value)}` : format(value);
}
