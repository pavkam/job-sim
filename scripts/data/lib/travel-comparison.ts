/** Six significant digits, as written by tourism.mjs. The original observation may
 * have fallen anywhere in the rounding interval. Test the conservative endpoints. */
export function impliedGdp(amount: number, stored: number) {
  if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(stored) || stored <= 0) {
    throw new Error('Need positive values on both sides');
  }
  const half = 0.5 * 10 ** (Math.floor(Math.log10(stored)) - 5);
  return { low: amount / (stored + half), high: amount / (stored - half) };
}
export function canShareGdp(a: ReturnType<typeof impliedGdp>, b: ReturnType<typeof impliedGdp>) {
  return Math.max(a.low, b.low) <= Math.min(a.high, b.high);
}
export function reconstructedTravel(services: number | undefined, pct: number | undefined) {
  if (services === undefined || pct === undefined) {
    return undefined;
  }
  if (
    !Number.isFinite(services) ||
    !Number.isFinite(pct) ||
    services <= 0 ||
    pct < 0 ||
    pct > 100
  ) {
    throw new Error('Unexpected services or travel share');
  }
  return (services * pct) / 100;
}
/** Read just the 2023 credit. The table prints dollar millions to one decimal.
 * A printed 0.0 does not imply the underlying unrounded amount is exactly zero. */
export function libyanCredit(text: string) {
  const source = text.replace(/\s+/gu, ' ').replace(/[\u200e\u200f]/gu, '');
  const unit = /In millions of US dollars/i.exec(source);
  if (!unit) {
    throw new Error('Missing US dollar unit');
  }
  const page = source.slice(unit.index, unit.index + 6000);
  const start = /2023\s+Items/i.exec(page);
  if (!start) {
    throw new Error('Missing 2023 column');
  }
  const entries = page
    .slice(start.index)
    .match(/b\s*-\s*Travel.{0,60}?-\s*Credit\s+([0-9,]+\.\d)\s+.{0,40}?-\s*Debit\b/gi);
  if (entries?.length !== 1) {
    throw new Error('Missing or ambiguous travel credit');
  }
  const credit = /Credit\s+([0-9,]+\.\d)/i.exec(entries[0])!;
  return Number(credit[1]!.replaceAll(',', '')) * 1e6;
}

/** Read one annual observation from MMA series 4143. Dates, including later estimates, are explicit. */
export function maldivesDebit(html: string, year: number) {
  const text = html.replaceAll('&quot;', '"').replace(/\s+/gu, ' ');
  if (
    !text.includes('<td>4143</td>') ||
    !text.includes('<td>Annual</td>') ||
    !text.includes('Values in Millions (M) of US dollar') ||
    !text.includes('>Travel, debit</h1>')
  ) {
    throw new Error('Expected annual travel debit in US dollars, MMA 4143');
  }
  const pair = /"dates":(\[[^\]]+\]),"values":(\[[^\]]+\])/.exec(text);
  if (!pair) {
    throw new Error('Missing annual observations');
  }
  const dates = JSON.parse(pair[1]!) as unknown[];
  const values = JSON.parse(pair[2]!) as unknown[];
  const key = year + '-12-31';
  if (dates.length !== values.length || dates.filter(d => d === key).length !== 1) {
    throw new Error('Missing or ambiguous year');
  }
  const amount = values[dates.indexOf(key)];
  if (
    typeof amount !== 'string' ||
    !/^\d+(?:\.\d+)?$/.test(amount) ||
    !Number.isFinite(Number(amount))
  ) {
    throw new Error('Missing debit');
  }
  const display = (Number(amount) / 1e6).toFixed(2);
  if (!text.includes('> ' + display + ' </td>')) {
    throw new Error('Unmatched displayed millions');
  }
  return Number(amount);
}
