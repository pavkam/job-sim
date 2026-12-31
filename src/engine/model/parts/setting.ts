/** What all parts of a run read and none of them changes: the country at its start, the rules, and the series that they write to. */
import {
  BAND_IDS,
  factOf,
  GROUP_IDS,
  yearCount,
  type Country,
  type IndicatorId,
  type Scenario,
  type Taxonomy,
} from '../../../contract';
import { valuesAtStart } from '../atStart';
import { Book } from '../book';
import type { CountryDefinition } from '../define';
import type { Effects } from '../effects';
import { sumOf } from '../numbers';
import { beginOpenDoors } from '../openDoors';
import { employedOf } from '../ownWork';
import { readRules } from '../rules';
import type { Abroad, Probe } from '../simulation';
import type { Start } from '../start';
import { beginOwnersSpending } from '../ownersSpending';
import { ofLastingDollar } from './ends';
import { hiringHere, hiringLacks } from '../hiringHere';
import { beginLoansHere } from '../loansHere';
import { beginOwnersHere } from '../ownersHere';

export interface Given {
  readonly country: Country;
  readonly scenario: Scenario;
  readonly taxonomy: Taxonomy;
  readonly definition: CountryDefinition;
  readonly effects: Effects;
  readonly start: Start;
  readonly abroad: Abroad | undefined;
  readonly probe: Probe | undefined;
}

export function settingOf(given: Given) {
  const { country, scenario, taxonomy, definition, effects, start, probe } = given;
  const fact = (indicator: IndicatorId, ...category: readonly string[]): number => {
    const found = factOf(country, indicator, ...category);
    if (found === undefined) {
      throw new Error(`${country.iso3} has no ${[indicator, ...category].join(' ')}`);
    }
    return found.value;
  };
  const months = yearCount(scenario) * 12;
  const { total, income, gdp: gdp0, sectors } = start;
  const jobs0 = Float64Array.from(start.jobs);
  const working0 = sumOf(jobs0);

  const e = readRules(effects);
  const unemployed0 = start.onBenefits + start.noIncome;

  const atStart = valuesAtStart(
    country,
    start,
    e,
    effects,
    fact,
    definition.money.currency.rate ?? 0,
  );
  const { taxes } = start;
  const book = new Book(atStart.base, months);
  const groupPay = GROUP_IDS.map((_, g) =>
    new Float64Array(months + 1).fill(income[g]! * start.payPart),
  );
  const groupMarketPay = groupPay.map(pay => Float64Array.from(pay));
  /** How much prices, and pay with them, usually rise a year. */
  const usualRise =
    factOf(country, 'inflation_expected')?.value ??
    factOf(country, 'inflation_target')?.value ??
    factOf(country, 'inflation')?.value ??
    0;
  /** Part of what is bought that is made at home. */
  const kept = start.gdp / (start.gdp + Math.max(0, start.imports));
  const missing = probe?.missing;
  /** Under the new rules only: who has an employer who could lay them off. */
  const employed =
    probe?.newRules?.ownWork &&
    employedOf(
      sectors.jobs,
      taxonomy.sectors.map(({ id }, s) =>
        GROUP_IDS.some((_, g) => sectors.jobs[s * GROUP_IDS.length + g]! > 0)
          ? fact('sector_self_employed_share', id)
          : 0,
      ),
      jobs0,
    );
  if (probe?.newRules?.closing && !employed) {
    throw new Error(
      'Only businesses with employees close by this rule: turn on `ownWork` with `closing`',
    );
  }
  /** Under the new rules only: the places of each kind of business, open and shut. */
  const doors =
    probe?.newRules?.closing && employed
      ? beginOpenDoors({
          country,
          start,
          taxonomy,
          months,
          employed,
          expectMonths: e.salesExpectedMonths,
          buildMonths: e.capitalGapMonths,
        })
      : undefined;
  if (probe?.newRules?.hiring && doors) {
    throw new Error('Hiring where customers wait does not know yet who comes with a new place');
  }
  /** Under the new rules only: in which kinds of business one more person pays. */
  const hiring = probe?.newRules?.hiring
    ? hiringHere(country, start, taxonomy.occupations, effects)
    : undefined;
  if (probe?.newRules?.hiring && !hiring) {
    throw new Error(
      `${country.iso3} lacks what hiring goes by: ${hiringLacks(country).join(', ') || 'pay by occupation'}`,
    );
  }
  const stateCut = (month: number): number => (probe?.stateCut ?? 0) - (missing?.state[month] ?? 0);
  const lasting = probe?.newRules?.lasting;
  /** Of a dollar that lasts, what people spend. Under the new rules only. */
  const spentOfLasting = lasting && ofLastingDollar(lasting, atStart.partSpent());
  /** One for spending and for the gap between rich and poor, so that both read one amount. */
  const ownersSpending =
    spentOfLasting &&
    beginOwnersSpending({
      learnMonths: fact('slump_months'),
      ofLasting: spentOfLasting.owners,
      abroad: atStart.ownedAbroad,
    });
  /** Under the new rules only: the loans that people and companies already have. */
  const loansHere = probe?.newRules?.interest
    ? beginLoansHere({
        country,
        from: scenario.from,
        months,
        gdp0,
        usualRise,
        spentByShort: probe.newRules.shortSpend ? 1 : effects.ofBand('mpc_by_band', BAND_IDS[0]),
      })
    : undefined;
  /** Under the new rules only: people who aren't short of money. */
  const bonds = probe?.newRules?.owners;
  const ownersHere = bonds
    ? beginOwnersHere({
        country,
        months,
        consumption0: start.consumption,
        moves: effects.of('spending_put_off'),
        bonds,
      })
    : undefined;
  const alone = probe?.alone ?? (probe?.stateCut !== undefined || missing !== undefined);

  return {
    ...given,
    ...atStart,
    fact,
    months,
    total,
    income,
    gdp0,
    sectors,
    jobs0,
    working0,
    e,
    unemployed0,
    taxes,
    book,
    groupPay,
    groupMarketPay,
    usualRise,
    kept,
    missing,
    stateCut,
    spentOfLasting,
    ownersSpending,
    loansHere,
    ownersHere,
    ofLasting: spentOfLasting?.workers,
    employed,
    doors,
    hiring,
    alone,
  };
}
export type Setting = ReturnType<typeof settingOf>;
