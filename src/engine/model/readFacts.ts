/** Keep missing inputs distinct from reported zeros. A run owns its notes, even when it shares the initial accounts with other runs. */
import { recordedFact } from './named';
import { factOf, type Country, type FactGap, type IndicatorId } from '../../contract';

export function readFacts(country: Country, earlier: readonly FactGap[] = []) {
  const gaps = new Map(earlier.map(gap => [gap.indicator, gap]));
  const optionalFact = (indicator: IndicatorId, ...category: string[]): number | undefined => {
    const value = factOf(country, indicator, ...category)?.value;
    return value === undefined ? undefined : recordedFact(indicator, value, category);
  };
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
  /** A missing observation switches off a rule or sends it to another source.
   * Keep the distinction between an observed zero and no record. */
  const whenKnown = (
    indicator: IndicatorId,
    otherwise: string,
    ...category: string[]
  ): number | undefined => {
    const value = optionalFact(indicator, ...category);
    if (value === undefined) {
      missing(indicator, otherwise);
    }
    return value;
  };
  return {
    need,
    optionalFact,
    whenKnown,
    missing,
    or,
    gaps: (): readonly FactGap[] => [...gaps.values()],
  };
}
export type ReadFacts = ReturnType<typeof readFacts>;

export function needFact(country: Country, indicator: IndicatorId, ...category: string[]): number {
  const fact = factOf(country, indicator, ...category);
  if (!fact) {
    throw new Error(country.iso3 + ' has no ' + [indicator, ...category].join(' '));
  }
  return recordedFact(indicator, fact.value, category);
}
