/** Keep missing inputs distinct from reported zeros. A run owns its notes, even when it shares the initial accounts with other runs. */
import { factOf, type Country, type FactGap, type IndicatorId } from '../../contract';

export function readFacts(country: Country, earlier: readonly FactGap[] = []) {
  const gaps = new Map(earlier.map(gap => [gap.indicator, gap]));
  const optionalFact = (indicator: IndicatorId, ...category: string[]): number | undefined =>
    factOf(country, indicator, ...category)?.value;
  const need = (indicator: IndicatorId, ...category: string[]): number =>
    needFact(country, indicator, ...category);
  const missing = (indicator: IndicatorId, instead: number | string): void => {
    if (!gaps.has(indicator)) {
      gaps.set(indicator, { indicator, instead });
    }
  };
  const or = (instead: number, indicator: IndicatorId, ...category: string[]): number => {
    const value = optionalFact(indicator, ...category);
    if (value !== undefined) {
      return value;
    }
    missing(indicator, instead);
    return instead;
  };
  return { need, optionalFact, missing, or, gaps: (): readonly FactGap[] => [...gaps.values()] };
}
export type ReadFacts = ReturnType<typeof readFacts>;

export function needFact(country: Country, indicator: IndicatorId, ...category: string[]): number {
  const fact = factOf(country, indicator, ...category);
  if (!fact) {
    throw new Error(country.iso3 + ' has no ' + [indicator, ...category].join(' '));
  }
  return fact.value;
}
