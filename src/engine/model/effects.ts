import { WORLD, type Country } from '../../contract';
import type { PackedEffect } from '../files';
import { TAXONOMY } from '../taxonomy';

/** Income levels as data/effects writes them, by the first words of the World Bank's names. */
const LEVELS: readonly (readonly [code: string, start: string])[] = [
  ['HIC', 'high'],
  ['UMC', 'upper'],
  ['LMC', 'lower'],
  ['LIC', 'low'],
];

/** What studies found on questions that the model answers in another way. The reader sees them, no run changes with them. */
export const EVIDENCE_ONLY: readonly string[] = [
  // How much each kind of business lost in real slumps. The run cuts by income tenth instead; these are what it can be held against.
  ...TAXONOMY.sectors.flatMap(({ id }) => [
    `spending_elasticity_${id}_rich`,
    `spending_elasticity_${id}_poorer`,
  ]),
  // How households of different means split their spending. Homes don't become fewer in a slump, so a fall in income makes them
  // cheaper instead (rent_new_contract_income), as fast as the leases of the country let it. These are held against that.
  'spending_cut_rent_lower',
  'spending_cut_rent_upper',
  'rent_average_follows_new',
  // A check on cost_price_pass_through, not a force of its own (data/effects/costs_technology.csv).
  'cost_disease_relative_price',
  // How banks answer a gap by rule of thumb (the Fed's balanced approach). The bank here works the rate out from rate_on_gdp; this
  // is what its answer is held against.
  'rate_rule_output_gap',
  // Debt payments that the Fisher effect already holds for households, and company debt, which no run weighs yet.
  'household_debt_payment_rate',
  'company_debt_payment_rate',
  'alcohol_deaths_after_job_loss',
  'consumption_drop_benefits',
  'fertility_after_job_loss',
  'fiscal_multiplier',
  'job_multiplier',
  'lasting_pay_loss_high_unemployment',
  'mental_illness_unemployment',
  'mortgage_default_unemployment_recourse',
  'overdose_unemployment',
  'suicide_unemployment',
  'suicide_unemployment_population',
  // How many put off large purchases when they worry. The run counts it in money, by precautionary_saving_rise.
  'large_purchases_per_worry',
  // What worry foretells, and what people save by the unemployment they expect. The run counts saving by how much unemployment rose.
  'expected_unemployment_per_worry',
  'precautionary_saving',
  // Our old rule for jobs that follow sales, replaced by jobs_per_output_*. It leaves data/effects/model.csv.
  'jobs_per_sales',
  // How much investment fell with GDP: our judgement, then measured in Europe as a cut for good and a waiting part. The run builds
  // up capital instead, and these are what its investment is held against.
  'investment_response',
  'investment_response_long',
  'investment_response_wait',
  // How builders lost businesses and the state in real slumps. Businesses build by the model's investment, and the state keeps its
  // budget, so its cuts wait for a rule that cuts it.
  'construction_cut_business',
  'construction_cut_state',
  'construction_cut_state_late',
  // Not read by any implementation yet: loans to companies, except those on offices, are left out (docs/model/homes.md).
  'company_default_output',
  // Not read by any implementation yet (docs/MONEY.md, 2.2).
  'cost_pass_through',
  'shortage_inflation',
  // How many who lost formal jobs work informally some years later, in Brazil. The run lets people choose what leaves them more
  // (src/engine/model/choice.ts), and this is what it is held against.
  'informal_absorption_share',
  // How much newcomers to informal work add, for a slump in Brazil. The run has its customers pay for it: what those who were there
  // before lose and what companies add less come to all that newcomers earn, so this would count it a second time.
  'informal_entry_added_output',
  // The rule of the team for who retires after a layoff, replaced by early_exit_retire_share. It leaves data/effects/model.csv.
  'early_retirement',
  // Shares by age at the layoff. The model reads them through early_exit_*, weighted by the age of each country's workers.
  ...['y15_44', 'y45_54', 'y55_59', 'y60_64', 'y65'].flatMap(band => [
    `early_retirement_${band}`,
    `disabled_after_job_loss_${band}`,
  ]),
  // The six answers in src/contract/policies.ts. Each leaves this list with the rule that reads it.
  'public_jobs_after',
  'public_jobs_cost_per_place',
  'cash_transfer_employment',
  'hiring_credit_anyway',
  'hiring_credit_after',
];

export interface Effects {
  /** The strength of an effect here. Throws when data/effects doesn't have it. */
  of(id: string): number;
  /** The same with its low and high. */
  range(id: string): { readonly low: number; readonly default: number; readonly high: number };
  /** The same for a tenth of the people, d1 to d10. */
  ofBand(id: string, band: string): number;
  /** Undefined when nobody has evidence for it. The link is then left out. */
  maybe(id: string): number | undefined;
  /** After how many months the effect has its full strength, as data/effects says. Throws when it doesn't have the effect. */
  lag(id: string): number;
}

/** Whether a row was found in, or is meant for, places like this one. */
function isMeantFor(record: PackedEffect, country: Country): boolean {
  const places = record.appliesTo.split(/[|;]/);
  const level = country.incomeLevel.toLowerCase();
  const code = LEVELS.find(([, start]) => level.startsWith(start))?.[0] ?? '';
  return (
    /^d\d+$/.test(record.appliesTo) ||
    [country.iso3, code, WORLD].some(place => places.includes(place)) ||
    (places.includes('EU') && country.region.startsWith('Europe'))
  );
}

/** The range, with the end that is nearest to no effect moved there. */
function reachNone({ form, low, high }: PackedEffect): Pick<PackedEffect, 'low' | 'high'> {
  const none = /ratio|multiplier/.test(form) ? 1 : 0;
  // An equivalence is the size of one thing that does as much as another. Zero would be the strongest effect of all.
  if (form === 'equivalence' || (none - low) * (none - high) <= 0) {
    return { low, high };
  }
  return Math.abs(none - low) < Math.abs(none - high) ? { low: none, high } : { low, high: none };
}

/**
 * The effect as the (i) shows it. Evidence from elsewhere is marked. Where people are poorer than in the study, the range also
 * reaches down to no effect at all, because nobody has shown that it holds there.
 */
export function markBorrowed(record: PackedEffect, country: Country): PackedEffect {
  // The world is no place that evidence could be borrowed for. In its runs each country has its own.
  if (country.iso3 === WORLD || isMeantFor(record, country)) {
    return record;
  }
  const poorer = !country.incomeLevel.toLowerCase().startsWith('high');
  return {
    ...record,
    borrowed: true,
    ...(poorer && reachNone(record)),
    note: `Evidence from other countries, because we found none for places like ${country.name}. ${record.note}`,
  };
}

/** Picks for a country the row that fits it best: its own, its income level, everywhere, or else the only evidence there is. */
export function chooseEffect(
  records: readonly PackedEffect[],
  id: string,
  country: Country,
  band?: string,
): PackedEffect | undefined {
  const level = country.incomeLevel.toLowerCase();
  const code = LEVELS.find(([, start]) => level.startsWith(start))?.[0] ?? '';
  const usable = records.filter(record => record.id === id && record.form !== 'note');
  const fits = (place: string): PackedEffect | undefined =>
    usable.find(record => record.appliesTo.split(/[|;]/).includes(place));
  if (band !== undefined) {
    return fits(band);
  }
  return fits(country.iso3) ?? fits(code) ?? fits('WLD') ?? usable[0];
}

/** All rows the model reads for this effect in a country: one, or one for each tenth of the people. */
export function effectRows(
  records: readonly PackedEffect[],
  id: string,
  country: Country,
): readonly PackedEffect[] {
  const bands = records.filter(record => record.id === id && /^d\d+$/.test(record.appliesTo));
  const one = chooseEffect(records, id, country);
  return bands.length > 0 ? bands : one === undefined ? [] : [one];
}

export function readEffects(records: readonly PackedEffect[], country: Country): Effects {
  const known = new Set(records.map(({ id }) => id));
  /** Undefined only where data/effects has the effect but not for this country. An id that no row has is a mistake. */
  const maybe = (id: string): number | undefined => {
    if (!known.has(id)) {
      throw new Error(`No row of data/effects has the effect ${id}: a wrong id?`);
    }
    return chooseEffect(records, id, country)?.default;
  };
  const need = <T>(value: T | undefined, id: string): T => {
    if (value === undefined) {
      throw new Error(`The model needs the effect ${id}, and data/effects doesn't have it`);
    }
    return value;
  };
  return {
    maybe,
    of: id => need(maybe(id), id),
    range: id => need(chooseEffect(records, id, country), id),
    ofBand: (id, band) => need(chooseEffect(records, id, country, band)?.default, `${id} ${band}`),
    lag: id => need(chooseEffect(records, id, country), id).lagMonths,
  };
}
