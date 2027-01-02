/**
 * What a change in home prices does to the tax on homes. An ordinary run moves everything that property brings in, offices and land too, and
 * households spend no less or more for it. The optional rules move only what homes pay, and their owners spend a part of what they save.
 * See docs/model/home-tax.md.
 */
import { billOn, type DatedHome } from './homeAssessment';

/** A local assessment stands for a part of the tax on homes only. `covers` says for which part, and `evidence` where that is known from. */
export interface DatedHomeTax {
  readonly home: DatedHome;
  readonly covers: number;
  readonly evidence: string;
  /** The price on a day before the run, against the start, such as { '2025-11-01': 0.98 }. Without it a valuation from then is unknown. */
  readonly pricesBefore?: Readonly<Record<string, number>>;
  /** Comparable land levels on the two valuation dates. The simulation's
   * home-price change includes buildings and cannot supply land values. */
  readonly landPrices?: Readonly<Record<string, number>>;
}
export type HomeTaxRule = 'fixed assessment' | 'current value' | DatedHomeTax;

export interface HomeTaxTold {
  readonly basis: 'fixed assessment' | 'current value' | 'dated assessment';
  /** Whether the tax on homes is known. A reported zero is an answer. A missing record is none, and then nothing moves. */
  readonly coverage: 'known' | 'zero' | 'missing';
  /** Dollars a year at the start: all that property brings in, and the part that this rule moves. */
  readonly property: number;
  readonly base: number;
}

/** The part of property receipts that can come from homes, and whether anybody reported it. */
export function homeReceipts(property: number, homes: number | undefined) {
  if (homes === undefined) {
    return { base: 0, coverage: 'missing' as const };
  }
  const base = Math.min(property, homes);
  return { base, coverage: base > 0 ? ('known' as const) : ('zero' as const) };
}

const basisOf = (rule: HomeTaxRule): HomeTaxTold['basis'] =>
  typeof rule === 'string' ? rule : 'dated assessment';

/** `dayOf` gives the first day of a month of the run, and month 0 is the one before it begins. */
export function beginHomeTax(
  rule: HomeTaxRule,
  property: number,
  homes: number | undefined,
  dayOf: (month: number) => string,
) {
  const { base, coverage } = homeReceipts(property, homes);
  const told: HomeTaxTold = { basis: basisOf(rule), coverage, property, base };
  if (rule === 'fixed assessment') {
    return { told, change: (): number => 0 };
  }
  if (rule === 'current value') {
    return { told, change: (price: number): number => base * price };
  }
  const { home, covers, evidence, pricesBefore = {} } = rule;
  if (!(covers >= 0 && covers <= 1) || evidence.trim() === '') {
    throw new Error('A dated home tax needs the share of receipts it covers and the evidence');
  }
  const seen: number[] = [0];
  const first = dayOf(0);
  const priceOn = (day: string, of: 'home' | 'land'): number | undefined => {
    if (of === 'land') {
      return rule.landPrices?.[day];
    }
    if (day < first) {
      return pricesBefore[day];
    }
    const at = seen.findLastIndex((_, month) => dayOf(month) <= day);
    return 1 + seen[at]!;
  };
  const ask = (day: string): number => {
    const bill = billOn(home, day, priceOn);
    if (bill.unknown) {
      throw new Error(`A dated home tax lacks ${bill.unknown.join(', ')} on ${day}`);
    }
    if (bill.planned.length > 0) {
      throw new Error(
        `Say whether to count what is only planned by ${day}: ${bill.planned.join(', ')}`,
      );
    }
    return bill.amount;
  };
  const before = ask(first);
  if (!(before > 0)) {
    throw new Error('A dated home tax needs a bill at the start');
  }
  return {
    told,
    /** Months come in order. The state and households ask in the same month, with the same price. */
    change(price: number, month: number): number {
      seen[month] = price;
      return base * covers * (ask(dayOf(month)) / before - 1);
    },
  };
}

/**
 * What each place collects of a country's tax on homes, for rules that differ by place. Without a share for each of them there is no answer, and
 * the same share for all is an average of rules and no evidence.
 */
export function sharesOfPlaces(
  places: readonly string[],
  shares: Readonly<Record<string, number>>,
  evidence: string,
): readonly (readonly [string, number])[] {
  const missing = places.filter(id => shares[id] === undefined);
  if (missing.length > 0 || evidence.trim() === '') {
    throw new Error(`No share or no evidence for ${missing.join(', ') || 'the places'}`);
  }
  const known = places.map(id => [id, shares[id]!] as const);
  const sum = known.reduce((before, [, part]) => before + part, 0);
  if (!known.every(([, part]) => part >= 0) || !(Math.abs(sum - 1) < 1e-3)) {
    throw new Error('The shares of the places have to add up to the whole');
  }
  if (known.length > 1 && known.every(([, part]) => part === known[0]![1])) {
    throw new Error('An equal share for each place is no evidence');
  }
  return known;
}
