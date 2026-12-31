/**
 * How many years of their income people here want to own, by where a dollar comes from, read from the facts of the country (ownBook.ts holds
 * the rule). For each tenth of the people it is what they own after debts over their income after taxes. A dollar of pay goes to the
 * tenths as pay does today, one from the state as those do. That people own at the start what they want to own is an assumption
 * of ours. Nothing is filled in here. Design: docs/model/lasting-shortage.md, "The rule, before any code".
 */
import { BAND_IDS, factOf, type Country, type IndicatorId } from '../../contract';

/** Who gets a dollar of profit: who says in surveys that they live on it, or who owns things, since most profit is never paid out. */
export type ProfitGoes = 'as surveys say' | 'to who owns';

/** Years of income after taxes, by where a dollar comes from. */
export interface WantsToOwn {
  readonly pay: number;
  readonly fromState: number;
  readonly profit: number;
}

const TENTHS = BAND_IDS.filter(id => id !== 'top1');
/**
 * Where their income comes from. Where nobody tells own work from wages, or pensions from other money of the state, both stand in the first,
 * which has to be known.
 */
const SOURCES = {
  pay: ['wages', 'self_employment'],
  fromState: ['benefits', 'pensions'],
  profit: ['capital'],
} as const;
const TOTALS = ['household_wealth', 'mortgage_debt', 'consumer_debt'] as const;

/** What this country lacks for it. Empty where the rule can be turned on. */
export function wantsLack(country: Country): IndicatorId[] {
  const byTenth = (id: IndicatorId, ...more: string[]): boolean =>
    TENTHS.every(band => factOf(country, id, [band, ...more].join('|')) !== undefined);
  return [
    ...TOTALS.filter(id => factOf(country, id) === undefined),
    ...(['wealth_share_by_band', 'income_share_by_band'] as const).filter(id => !byTenth(id)),
    ...(Object.values(SOURCES).every(([first]) => byTenth('income_source_by_band', first))
      ? []
      : (['income_source_by_band'] as const)),
  ];
}

/** `income`: what people here have after taxes, as a share of GDP. Undefined where a fact is missing. */
export function wantsToOwn(
  country: Country,
  income: number,
  profitGoes: ProfitGoes,
): WantsToOwn | undefined {
  if (wantsLack(country).length > 0) {
    return undefined;
  }
  const value = (id: IndicatorId, category?: string): number =>
    (category === undefined ? factOf(country, id) : factOf(country, id, category))!.value;
  const partOf = (id: IndicatorId): number[] => {
    const parts = TENTHS.map(band => Math.max(0, value(id, band)));
    const all = parts.reduce((sum, part) => sum + part, 0);
    return parts.map(part => part / all);
  };
  const owned = value('household_wealth') - value('mortgage_debt') - value('consumer_debt');
  const [wealth, earned] = [partOf('wealth_share_by_band'), partOf('income_share_by_band')];
  const years = wealth.map((part, b) => (part * owned) / (earned[b]! * income));
  /** The years of a dollar that goes to the tenths in these parts. */
  const ofDollar = (goes: readonly number[]): number =>
    goes.reduce((sum, part, b) => sum + part * years[b]!, 0) /
    goes.reduce((sum, part) => sum + part, 0);
  const from = (sources: readonly string[]): number[] =>
    TENTHS.map((band, b) =>
      sources.reduce(
        (sum, source) =>
          sum +
          earned[b]! * (factOf(country, 'income_source_by_band', `${band}|${source}`)?.value ?? 0),
        0,
      ),
    );
  return {
    pay: ofDollar(from(SOURCES.pay)),
    fromState: ofDollar(from(SOURCES.fromState)),
    profit: ofDollar(profitGoes === 'as surveys say' ? from(SOURCES.profit) : wealth),
  };
}
