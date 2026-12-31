import { WORLD, type Country } from '../../contract';
import type { PackedEffect } from '../files';
import { COMPANIES_EVIDENCE } from './series/companies';
import { HOMES_EVIDENCE } from './series/homes';
import { HOUSEHOLDS_EVIDENCE } from './series/households';
import { MONEY_EVIDENCE } from './series/money';
import { SOCIETY_EVIDENCE } from './series/society';
import { STATE_EVIDENCE } from './series/state';
import { WORK_EVIDENCE } from './series/work';

/** Income levels as model/effects writes them, by the first words of the World Bank's names. */
const LEVELS: readonly (readonly [code: string, start: string])[] = [
  ['HIC', 'high'],
  ['UMC', 'upper'],
  ['LMC', 'lower'],
  ['LIC', 'low'],
];

/** What studies found on questions that the model answers in another way. The reader sees them, no run changes with them. */
export const EVIDENCE_ONLY: readonly string[] = [
  ...WORK_EVIDENCE,
  ...COMPANIES_EVIDENCE,
  ...HOUSEHOLDS_EVIDENCE,
  ...HOMES_EVIDENCE,
  ...STATE_EVIDENCE,
  ...SOCIETY_EVIDENCE,
  ...MONEY_EVIDENCE,
];

export interface Effects {
  /** The strength of an effect here. Throws when model/effects doesn't have it. */
  of(id: string): number;
  /** The same with its low and high. */
  range(id: string): { readonly low: number; readonly default: number; readonly high: number };
  /** The same for a tenth of the people, d1 to d10. */
  ofBand(id: string, band: string): number;
  /** Undefined when nobody has evidence for it. The link is then left out. */
  maybe(id: string): number | undefined;
  /** After how many months the effect has its full strength, as model/effects says. Throws when it doesn't have the effect. */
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
  /** Undefined only where model/effects has the effect but not for this country. An id that no row has is a mistake. */
  const maybe = (id: string): number | undefined => {
    if (!known.has(id)) {
      throw new Error(`No row of model/effects has the effect ${id}: a wrong id?`);
    }
    return chooseEffect(records, id, country)?.default;
  };
  const need = <T>(value: T | undefined, id: string): T => {
    if (value === undefined) {
      throw new Error(`The model needs the effect ${id}, and model/effects doesn't have it`);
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
