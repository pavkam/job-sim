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
import { partPaid } from '../benefitsNow';
import { beginOpenDoors } from '../openDoors';
import { beginCareInRun } from '../careBought';
import { childCareLacks, childCareOf } from '../childCareOf';
import { PASSED_WITHIN } from '../money';
import { beginOwnIncome } from '../ownIncome';
import { employedOf, splitOwnWork } from '../ownWork';
import { readRules } from '../rules';
import { higherBy } from '../taxation';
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
  const forThemselves = probe?.newRules?.ownWork
    ? taxonomy.sectors.map(({ id }, s) =>
        GROUP_IDS.some((_, g) => sectors.jobs[s * GROUP_IDS.length + g]! > 0)
          ? fact('sector_self_employed_share', id)
          : 0,
      )
    : undefined;
  /** What who works alone earns at the start, by kind of business and by group. Nothing where nobody does. */
  const ownWork = forThemselves?.some(part => part > 0)
    ? splitOwnWork(sectors, gdp0, forThemselves)
    : undefined;
  const employed = forThemselves && employedOf(sectors.jobs, forThemselves, jobs0, ownWork);
  if (probe?.newRules?.ownEarns && !probe.newRules.ownWork) {
    throw new Error(
      'Who can be laid off has no earnings of their own: turn on `ownWork` with `ownEarns`',
    );
  }
  /** Under the new rules only: their earnings follow their customers and the price that they get. */
  const ownIncome =
    probe?.newRules?.ownEarns &&
    ownWork &&
    beginOwnIncome({
      sectors,
      ids: taxonomy.sectors.map(({ id }) => id),
      gdp: gdp0,
      split: ownWork,
      buyers: probe.newRules.ownEarns,
      passOn: effects.of('cost_price_pass_through'),
      within: PASSED_WITHIN,
    });
  const ownPay =
    ownWork &&
    GROUP_IDS.map((_, g) =>
      ownWork.reduce((sum, { ofPay }, s) => {
        const at = s * GROUP_IDS.length + g;
        return sum + sectors.jobs[at]! * sectors.pay[at]! * ofPay;
      }, 0),
    );
  if (probe?.newRules?.closing && !employed) {
    throw new Error(
      'Only businesses with employees close by this rule: turn on `ownWork` with `closing`',
    );
  }
  /** Under the new rules only, and where every fact is known: child care by who is at work. */
  const careHere = probe?.newRules?.childCare && childCareOf(country);
  const childCare =
    careHere && probe.newRules?.childCare
      ? beginCareInRun({
          care: careHere,
          staysHome: probe.newRules.childCare,
          sector: taxonomy.sectors.findIndex(({ id }) => id === 'social_care'),
          start,
          months,
        })
      : undefined;
  /** Under the new rules only: the places of each kind of business, open and shut. */
  const doors =
    probe?.newRules?.closing && employed
      ? beginOpenDoors({
          country,
          start,
          taxonomy,
          months,
          employed,
          childCare,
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
  const childCareMissing = probe?.newRules?.childCare ? childCareLacks(country) : undefined;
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
    benefitsPart: partPaid(probe?.benefitsLower),
    payTaxHigher: higherBy(probe?.taxesHigher?.pay),
    profitTaxHigher: higherBy(probe?.taxesHigher?.profits),
    spentOfLasting,
    ownersSpending,
    loansHere,
    ownersHere,
    ofLasting: spentOfLasting?.workers,
    employed,
    ownPay,
    ownIncome,
    doors,
    hiring,
    childCare,
    childCareMissing,
    alone,
  };
}
export type Setting = ReturnType<typeof settingOf>;
