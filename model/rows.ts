/**
 * Every record of model/ as the rows that the build checks and writes for the app. A row is what a line of the old tables was: the
 * objects say many things once, and here each number says all of them itself.
 */
import { INDICATORS } from '../src/contract';
import * as countries from './countries';
import { spans, ties, TOPICS } from './effects';
import { CHECKED } from './bridge';
import * as checks from './checks';
import { checksIn, WHOLE, type Check, type Look } from './kit/check';
import type { Country, OnlyOnMap, World } from './kit/country';
import type { Source } from './kit/number';
import * as methods from './methods';
import { factsOf } from './pack';
import { surveySteps } from './kit/surveyFills';
import { PAST } from './past';
import * as places from './places';
import * as sources from './sources';
import { wholeWorld } from './world';
import type { Data, Row } from '../scripts/build-data/data';

/** There are hundreds of thousands, so where each stands is put into words only when someone asks. */
class Said implements Row {
  readonly #where: () => string;
  readonly cells: Row['cells'];
  readonly working?: NonNullable<Row['working']>;

  constructor(where: () => string, cells: Row['cells'], working?: Row['working']) {
    if (working) {
      this.working = working;
    }
    this.#where = where;
    this.cells = cells;
  }

  get at(): string {
    return this.#where();
  }
}
const textOf = (value: number | string | undefined): string =>
  value === undefined ? '' : String(value);
const idsOf = (from: readonly Source[]): string => from.map(({ id }) => id).join('|');
const UNITS = new Map<string, string>(INDICATORS.map(({ id, unit }) => [id, unit]));

const looked = (own: Look, cells: Row['cells']): Row['cells'] => ({
  ...cells,
  check: own.check,
  second_source_id: own.source?.id ?? '',
  second_value: textOf(own.value),
  difference_pct: textOf(own.off),
  result: own.result,
  checked_by: own.by,
  checked_on: own.on,
  note: own.note,
  second_year: textOf(own.year),
  compared_value: textOf(own.compared),
  seen_value: textOf(own.saw),
  seen_year: textOf(own.sawYear),
  own: own.own ? 'yes' : 'no',
});

function placeRows(
  place: Country | OnlyOnMap | World,
): Pick<Data['tables'], 'facts' | 'checks' | 'errors'> {
  const [facts, looks, errors]: Row[][] = [[], [], []];
  const iso3 = place.code;
  const cells = new Map<string, string[]>();
  for (const [key, own] of factsOf(place)) {
    const [indicator = '', category = ''] = key.split(':');
    const said = cells.get(indicator) ?? [];
    said.push(category === '' ? WHOLE : category.replaceAll('|', '.'));
    cells.set(indicator, said);
    const where = () => `model/ ${place.name}, ${key}`;
    facts!.push(
      new Said(
        where,
        {
          ...{ iso3, indicator, category },
          value: String(own.value),
          unit: UNITS.get(indicator) ?? '',
          year: String(own.year),
          source_id: own.source.id,
          locator: own.at,
          quality: own.quality,
          method_id: own.method?.id ?? '',
          note: own.note,
        },
        own.working,
      ),
    );
    if (own.error) {
      const { low, high, covers } = own.error.said as Readonly<Record<string, number>>;
      errors!.push(
        new Said(where, {
          ...{ iso3, indicator, category },
          ...{ low: textOf(low), high: textOf(high), covers: textOf(covers) },
          source_id: own.error.from.source.id,
          locator: own.error.from.at as string,
        }),
      );
    } else if (own.range) {
      const { low, high, why } = own.range;
      errors!.push(
        new Said(where, {
          ...{ iso3, indicator, category },
          ...{ low: textOf(low), high: textOf(high), covers: '', source_id: '', locator: why },
        }),
      );
    }
  }
  const all: Readonly<Record<string, Readonly<Record<string, readonly Check[]>>>> = checks;
  for (const [section, named] of Object.entries(CHECKED)) {
    for (const [fact, indicator] of Object.entries(named)) {
      const own = cells.get(indicator);
      const said = all[section]?.[fact];
      if (own !== undefined && said !== undefined) {
        for (const [cell, found] of checksIn(said, iso3, own)) {
          const category = cell === WHOLE ? '' : cell.replaceAll('.', '|');
          looks!.push(
            ...found.map(
              one =>
                new Said(
                  () => `model/checks/${section}/${fact}.ts, ${place.name}`,
                  looked(one, { iso3, indicator, category }),
                ),
            ),
          );
        }
      }
    }
  }
  return { facts: facts!, checks: looks!, errors: errors! };
}

function pastRows(): Pick<Data['tables'], 'episodes' | 'episode_checks'> {
  const [episodes, looks]: Row[][] = [[], []];
  for (const [indicator, { numbers, checks: said }] of Object.entries(PAST)) {
    const where = () => `model/past, ${indicator}`;
    const cells = new Map<string, string[]>();
    for (const one of numbers) {
      const { country: iso3, category } = one;
      const year = String(one.year);
      const own = cells.get(iso3) ?? [];
      own.push(category === '' ? year : `${year}.${category.replaceAll('|', '.')}`);
      cells.set(iso3, own);
      episodes!.push(
        new Said(where, {
          ...{ iso3, indicator, category, year },
          value: String(one.value),
          unit: one.unit ?? UNITS.get(indicator) ?? '',
          source_id: one.source.id,
          locator: one.at,
          quality: one.quality,
          method_id: one.method?.id ?? '',
          note: one.note,
        }),
      );
    }
    for (const [iso3, own] of cells) {
      for (const [cell, found] of checksIn(said, iso3, own)) {
        const [year = '', ...names] = cell.split('.');
        looks!.push(
          ...found.map(
            one =>
              new Said(where, looked(one, { iso3, indicator, category: names.join('|'), year })),
          ),
        );
      }
    }
  }
  return { episodes: episodes!, episode_checks: looks! };
}

/** All records by table. The lists of places, groups and kinds of work stand in data/taxonomy. */
export function tablesOfModel(): Data['tables'] & { readonly spans: readonly Row[] } {
  const all = [...Object.values(countries), ...Object.values(places), wholeWorld].map(placeRows);
  const at = (where: string) => (cells: Row['cells']) => new Said(() => where, cells);
  const facts = all.flatMap(own => own.facts);
  const surveyed = surveySteps(facts.map(row => row.cells));
  return {
    facts: facts.map(row => {
      const steps = surveyed.get(row.cells);
      return steps ? new Said(() => row.at, row.cells, steps) : row;
    }),
    checks: all.flatMap(own => own.checks),
    errors: all.flatMap(own => own.errors),
    ...pastRows(),
    sources: Object.values(sources)
      .map(({ id, title, publisher, url, read, licence }) => ({
        ...{ source_id: id, title, publisher, url, accessed: read, licence },
      }))
      .map(at('model/sources.ts')),
    methods: Object.values(methods)
      .map(({ id, title, explanation, formula, inputs }) => ({
        ...{ method_id: id, title, explanation, formula, inputs: inputs.join('|') },
      }))
      .map(at('model/methods.ts')),
    formulas: Object.values(methods)
      .flatMap(({ id, maths }) =>
        maths === undefined
          ? []
          : [
              {
                method_id: id,
                formula_tex: maths.tex,
                where: maths.where.join('|'),
                numbers_tex: maths.numbers?.tex ?? '',
                values: maths.numbers?.from.join('|') ?? '',
              },
            ],
      )
      .map(at('model/methods.ts')),
    effects: Object.entries(TOPICS).flatMap(([topic, own]) =>
      own
        .map(one => ({
          effect_id: one.id,
          ...{ cause: one.cause, outcome: one.outcome, form: one.form, unit: one.unit },
          ...{ default: String(one.default), low: String(one.low), high: String(one.high) },
          lag_months: String(one.lagMonths),
          applies_to: one.appliesTo,
          source_ids: idsOf(one.sources),
          ...{ locator: one.locator, confidence: one.confidence, note: one.note },
          cohort: one.cohort ?? '',
        }))
        .map(at(`effects/${topic}.ts`)),
    ),
    spans: spans
      .map(one => ({
        ...{ effect_id: one.effect, input: one.input, unit: one.unit },
        ...{ low: textOf(one.low), high: textOf(one.high) },
        ...{ source_ids: idsOf(one.sources), locator: one.at, note: one.note },
      }))
      .map(at('model/effects/spans.ts')),
    ties: ties
      .flatMap(one =>
        one.members.map(([effect, appliesTo, direction]) => ({
          ...{ tie_id: one.tie, effect_id: effect, applies_to: appliesTo },
          direction: String(direction),
          ...{ rho: String(one.loading), rho_low: String(one.low), rho_high: String(one.high) },
          ...{ basis: one.basis, reason: one.reason, source_ids: idsOf(one.sources) },
        })),
      )
      .map(at('model/effects/ties.ts')),
  };
}
