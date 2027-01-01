/**
 * Numbers that are worked out before a run, made again from the records of a country with their sources, so that the (i) can show the
 * formula, every step and the error as the number itself knows them.
 */
import type { FactKey, FactRecord, SourceRecord, Traced, Unit } from '../contract';
import { sourceGap } from '../contract/sourceGap';
import { povertyLineAsPay } from '../../model/figures/povertyLine';
import {
  estimated,
  measured,
  modelled,
  source,
  type Known,
  type Single,
  type Unit as KitUnit,
} from '../../model/kit/number';
import { formulaOf, stepsOf, type Saying } from '../../model/kit/trace';

/** Reads one record as a number with its source. */
type Read = <U extends KitUnit>(key: FactKey, unit: U) => Known<U>;

/** A country lacks a record, so nothing can be shown. */
class Missing extends Error {}

function reading(recordOf: (key: FactKey) => FactRecord | undefined, used: FactRecord[]): Read {
  return (key, unit) => {
    const record = recordOf(key);
    if (record?.source === undefined) {
      throw new Missing(key);
    }
    used.push(record);
    const at = ({ accessed: read, ...own }: SourceRecord, place: string) =>
      source({ ...own, read }).at(place, record.year);
    const from = at(record.source, record.locator);
    const is = { unit, value: record.value };
    if (record.quality === 'estimated') {
      const method = record.method ?? {
        id: '',
        title: 'Our estimate',
        explanation: record.note,
        formula: '',
        inputs: [],
      };
      return estimated(is, method, from);
    }
    const known = (record.quality === 'measured' ? measured : modelled)(is, from);
    const { error } = record;
    if (error === undefined) {
      return known;
    }
    const { low, high, covers } = error;
    return known.within({ low, high, covers }, at(error.source ?? record.source, error.locator));
  };
}

const UNITS: Readonly<Partial<Record<KitUnit, Unit>>> = {
  people: 'people',
  'dollars a year': 'usd_per_year',
  'dollars a year each': 'usd_per_year',
  share: 'share',
  'of GDP': 'share_of_gdp',
  ratio: 'ratio',
};
interface Amount {
  readonly value: number;
  readonly unit: Unit;
}
const amount = ({ value, unit }: Single): Amount => {
  const own = UNITS[unit];
  if (own === undefined) {
    throw new Error(`The app has no way to say ${unit}`);
  }
  return { value, unit: own };
};

/** The names that stand as ⟨name⟩ in a formula. */
const namesIn = (text: string): string[] => [...text.matchAll(/⟨(.+?)⟩/g)].map(([, name]) => name!);

function tracedFrom(result: Single): Traced {
  const { atLeast, adds, notStated } = result.error();
  const named = new Map<string, Amount>();
  const twice = new Set<string>();
  const keep = (name: string, one: Single): void => {
    const known = named.get(name);
    if (known !== undefined && known.value !== one.value) {
      twice.add(name);
    }
    named.set(name, amount(one));
  };
  // The app writes the numbers, so a formula only says where each one goes.
  const saying: Saying = (one, name) => {
    keep(name, one);
    return `⟨${name}⟩`;
  };
  const steps = stepsOf(result, saying).flatMap(({ name, of, formula, numbers }) => {
    if (formula === undefined || numbers === undefined) {
      return [];
    }
    keep(name, of);
    return [{ name, formula, numbers }];
  });
  const whole = formulaOf(result, saying);
  // A record also has a name of its own, which no formula uses.
  const used = new Set([
    ...steps.flatMap(({ name, numbers }) => [name, ...namesIn(numbers)]),
    ...namesIn(whole.text),
  ]);
  const double = [...used].find(name => twice.has(name));
  if (double !== undefined) {
    throw new Error(`Two numbers of one formula are called "${double}"`);
  }
  return {
    steps,
    whole,
    amounts: Object.fromEntries([...named].filter(([name]) => used.has(name))),
    error: atLeast,
    inputs: adds.length + notStated.length,
    withoutError: notStated.length,
  };
}

/** What the law takes of one pay: our own number, and the records that it was worked out from. */
export interface LawAtPay {
  readonly part: FactRecord;
  readonly behind: readonly FactRecord[];
}

/** Closer than this it is the same number: the kinds of tax are published with six digits. */
const SAME = 1e-4;

/**
 * The poverty line as pay before tax, with the records it was made of. Undefined where one is missing, or where the run has another
 * number: it holds taxes and pensioners within limits, and an answer may change the taxes.
 */
export function tracePovertyLine(
  inRun: number,
  recordOf: (key: FactKey) => FactRecord | undefined,
  law?: LawAtPay,
  startYear?: number,
): { readonly traced: Traced; readonly records: readonly FactRecord[] } | undefined {
  const records: FactRecord[] = [];
  const lookup = (key: FactKey) => (key === law?.part.key ? law.part : recordOf(key));
  const read = reading(lookup, records);
  // beginEarnings uses the whole population when either pension input is absent.
  // Leave the deduction out of the formula too. No source reports zero.
  const pensionsKnown =
    lookup('population_by_age:65_plus') !== undefined && lookup('pension_coverage') !== undefined;
  try {
    const calculate = (read: Read) =>
      povertyLineAsPay(
        {
          everyone: read('population', 'people'),
          ...(pensionsKnown && {
            pensions: {
              old: read('population_by_age:65_plus', 'share'),
              oldWithPension: read('pension_coverage', 'share'),
            },
          }),
          line: read('poverty_line', 'dollars a year each'),
          gdp: read('gdp', 'dollars a year'),
          pay: read('labour_share', 'of GDP'),
          taxes: law
            ? { partOfThisPay: read(law.part.key, 'share') }
            : {
                incomeTax: read('tax_by_type:income', 'of GDP'),
                contributions: read('tax_by_type:social', 'of GDP'),
              },
          averagePay: read('average_pay', 'dollars a year each'),
        },
        startYear?.toString(),
      );
    const result = calculate(read);
    if (!(Math.abs(result.value / inRun - 1) < SAME)) {
      return undefined;
    }
    const alternatives = records.flatMap(record => {
      const gap = sourceGap(record);
      if (
        !gap ||
        gap.other < 0 ||
        (gap.other === 0 &&
          ['average_pay', 'gdp', 'labour_share', 'population'].includes(record.key))
      ) {
        return [];
      }
      const changed = reading(
        key => (key === record.key ? { ...record, value: gap.other } : lookup(key)),
        [],
      );
      // A comparison that leaves nothing to live on after tax cannot be used as the denominator.
      if (
        !law &&
        ['labour_share', 'tax_by_type:income', 'tax_by_type:social'].includes(record.key)
      ) {
        const value = (key: string) => (key === record.key ? gap.other : lookup(key)!.value);
        if (value('labour_share') <= value('tax_by_type:income') + value('tax_by_type:social')) {
          return [];
        }
      }
      const result = calculate(changed).value;
      return Number.isFinite(result) && result >= 0
        ? [
            {
              label: record.label,
              publisher: gap.source.publisher,
              value: gap.other,
              unit: record.unit,
              result,
            },
          ]
        : [];
    });
    return {
      traced: { ...tracedFrom(result), ...(alternatives.length > 0 && { alternatives }) },
      records: [...records, ...(law?.behind ?? [])],
    };
  } catch (error) {
    if (error instanceof Missing) {
      return undefined;
    }
    throw error;
  }
}
