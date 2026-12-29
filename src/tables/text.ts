import type { Unit } from '../contract';

const LOCALE = 'en-US';

const WORDS = [
  [1e12, 'trillion'],
  [1e9, 'billion'],
  [1e6, 'million'],
] as const;

const digits = (value: number, decimals: number) =>
  value.toLocaleString(LOCALE, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

function large(value: number): string {
  // 999,960 reads as 1.0 million, not as 1,000,000 beside other millions.
  const [size, word] = WORDS.find(([from]) => value >= from * 0.9995) ?? [];
  if (size) {
    return `${digits(value / size, value / size < 99.95 ? 1 : 0)} ${word}`;
  }
  // More than three digits look exact and aren't.
  return digits(Number(value.toPrecision(3)), 0);
}

/** "spend 50% more than they earn", because nobody understands a saving of −50%. */
export const savedWords = (share: number) =>
  share < -0.005
    ? `spend ${digits(-share * 100, 0)}% more than they earn`
    : tableNumber(share, 'share');

/** Numbers below each other are easier to compare when each has one decimal and its unit. */
export function tableNumber(value: number, unit: Unit): string {
  const sign = value < 0 ? '−' : '';
  const size = Math.abs(value);
  switch (unit) {
    case 'share':
    case 'share_of_gdp':
      return size > 0 && size < 0.0005 ? 'under 0.1%' : `${sign}${digits(size * 100, 1)}%`;
    case 'usd':
    case 'usd_per_year':
      return `${sign}$${large(size)}`;
    case 'ratio':
      return `${sign}${digits(size, 1)} times`;
    default:
      return `${sign}${large(size)}`;
  }
}

const WITH_THE =
  /^(United |Netherlands|Philippines|Bahamas|Gambia|Maldives|Comoros|Republic|Democratic|Russian Fed|whole world)|( Islands| Republic)$/;

/** "the" where a country has one: What people in the United States do. */
export const articleOf = (name: string) => (WITH_THE.test(name) ? 'the ' : '');
