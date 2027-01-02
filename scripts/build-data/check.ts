/** The rules of AGENTS.md, Data rules. A problem stops the build. */
import {
  AGE_IDS,
  BAND_IDS,
  INCOME_IDS,
  ASSET_IDS,
  INDICATORS,
  STEP_IDS,
  TAX_IDS,
  TENURE_IDS,
  type Indicator,
} from '../../src/contract/indicators.ts';
import { GROUP_IDS, WORLD } from '../../src/contract/ids.ts';
import type { PublishedRange } from '../../src/contract/provenance.ts';
import { listOf } from '../../src/engine/files.ts';
import type { Data, Row } from './data.ts';

const QUALITIES = ['measured', 'modelled', 'estimated'];
const RESULTS = ['agrees', 'differs_explained', 'differs_open', 'no_second_source'];
const CHECKS = ['second_source', 'total', 'range', 'source_reread', 'recalculated'];
/** Shares that may be below 0 or above 1. */
const FREE_SHARES = [
  'crisis_pay',
  'crisis_profits',
  'government_balance',
  'gdp_growth',
  'trend_growth_real',
  'trend_growth_prices',
  'inflation',
  'inflation_expected',
  'inflation_this_year',
  'inflation_expected_by_year',
  'saving_rate_by_band',
  'public_debt',
  'exports',
  'imports',
];
/** Categories that make up a whole, with the first part of the category they add up within. */
const WHOLES = [
  'employment_by_group',
  'employment_by_occupation',
  'employment_by_sector',
  'group_by_sector',
  'population_by_age',
  'income_share_by_band',
  'wealth_share_by_band',
  'consumption_share_by_band',
  'tax_share_by_band',
  'income_source_by_band',
  'income_source_by_group',
];

/** Tables that the world lends to every place without one of its own. */
const LENT: readonly string[] = ['sector_inputs', 'automation_exposure'];
const NEEDED = INDICATORS.filter(({ id, need }) => need === 'engine' && !LENT.includes(id));
/** A world run sums country results. It has no single benefit system, rental law or state share of mining revenues. */
const NOT_OF_THE_WORLD: readonly string[] = [
  'assistance_replacement',
  'assistance_coverage',
  'actual_rent_share',
  'actual_rent_share_by_income',
  'home_tenure_by_income',
  'tenants_moved_share',
  'rent_running_rule',
  'mining_state_share',
];

/** How much of all cases an interval holds, as publishers give it. */
const COVERS: readonly number[] = [0.9, 0.95, 0.99] satisfies PublishedRange['covers'][];

export const factId = ({ cells }: Row): string =>
  `${cells.iso3 ?? ''}/${cells.indicator ?? ''}/${cells.category ?? ''}`;
/** The ID of a check that covers all categories of an indicator. */
export const wholeId = ({ cells }: Row): string => `${cells.iso3 ?? ''}/${cells.indicator ?? ''}/`;
/** The IDs under which the checks of a fact stand: its own, and that of its whole indicator. */
export const checkIds = (row: Row): readonly string[] =>
  (row.cells.category ?? '') === '' ? [factId(row)] : [factId(row), wholeId(row)];
/** The rows under each ID, in their order. */
export function rowsBy(rows: readonly Row[], idOf: (row: Row) => string): Map<string, Row[]> {
  const lists = new Map<string, Row[]>();
  for (const row of rows) {
    const id = idOf(row);
    const list = lists.get(id) ?? [];
    lists.set(id, list);
    list.push(row);
  }
  return lists;
}
/** To go through one place at a time: a table of the IDs of all records at once would take hundreds of megabytes. */
export const placeOf = ({ cells }: Row): string => cells.iso3 ?? '';
/** An episode has a record for every year, so its ID needs the year too. */
export const episodeId = (row: Row): string => `${factId(row)}/${row.cells.year ?? ''}`;
const BY_ID = new Map<string, Indicator>(INDICATORS.map(indicator => [indicator.id, indicator]));
const indicatorOf = (id: string | undefined): Indicator | undefined => BY_ID.get(id ?? '');

/** Two numbers of ours further apart than this, a part of the larger one, are two numbers, not one that was rounded. */
const ANOTHER = 0.005;
export const isAnother = (a: number, b: number): boolean =>
  Math.abs(a - b) > ANOTHER * Math.max(Math.abs(a), Math.abs(b));
/** So many percent may lie between a number and the one that somebody worked out again. */
const SAME_AGAIN = 2;
/** The units in which a source gives a number that is ours in ones: as it is, in percent, thousands, millions, billions. */
const UNITS = [1, 100, 1e3, 1e6, 1e9];

/**
 * A check holds only for the value it was made with. Our number when somebody looked, where it is another one now, else undefined.
 * Where nobody wrote it down, a number worked out or read again tells it: "0% apart" beside a number that lies far off was said of
 * another one. Who read it again may have noted it in the unit of the source, so it counts in the unit that brings it nearest to ours.
 */
export function outlivedAt({ cells }: Row, value: number, year?: string): number | undefined {
  if (cells.result === 'no_second_source') {
    return undefined;
  }
  if ((cells.seen_value ?? '') !== '') {
    const seen = Number(cells.seen_value);
    // The same rounded number in another year still needs another comparison.
    return (cells.seen_year && cells.seen_year !== year) || isAnother(seen, value)
      ? seen
      : undefined;
  }
  const { second_value: again = '', difference_pct: said = '' } = cells;
  const isReread = cells.check === 'source_reread';
  const isAgain = (isReread || cells.check === 'recalculated') && cells.result === 'agrees';
  if (
    !isAgain ||
    again === '' ||
    said === '' ||
    (cells.compared_value ?? '') !== '' ||
    value === 0
  ) {
    return undefined;
  }
  const far = (unit: number): number => Math.abs(Math.log(Math.abs(Number(again) / unit / value)));
  const unit = isReread ? UNITS.reduce((best, one) => (far(one) < far(best) ? one : best)) : 1;
  const then = Number(again) / unit;
  const apart = Math.abs(then / value - 1) * 100;
  return apart > SAME_AGAIN && Math.abs(apart - Math.abs(Number(said))) > 1 ? then : undefined;
}

export function findProblems(data: Data): string[] {
  const problems = [...data.problems];
  const { facts, episodes, sources, methods, checks, effects } = data.tables;
  const episodeChecks = data.tables.episode_checks;
  const say = (row: Row, text: string): void => {
    problems.push(`${row.at}: ${text}`);
  };
  const isNumber = (text: string | undefined): boolean =>
    text !== undefined && text.trim() !== '' && Number.isFinite(Number(text));
  const isDay = (text: string | undefined): boolean => /^\d{4}-\d{2}-\d{2}$/.test(text ?? '');

  const groups = [...(data.codes.group ?? [])];
  if (groups.join() !== GROUP_IDS.join()) {
    problems.push(`model/kit/taxonomy/groups.ts: expected the groups ${GROUP_IDS.join(', ')}`);
  }

  const sourceIds = unique(sources, 'source_id', say);
  const methodIds = unique(methods, 'method_id', say);
  // The later of two rows would win unseen: a merge once brought all formulas of the day before back that way.
  unique(data.tables.formulas, 'method_id', say);
  for (const row of sources) {
    for (const column of ['title', 'publisher', 'url', 'licence']) {
      if ((row.cells[column] ?? '') === '') {
        say(row, `source without ${column}`);
      }
    }
    if (!isDay(row.cells.accessed)) {
      say(row, 'accessed must be a day such as 2026-12-28');
    }
  }
  for (const row of methods) {
    if ((row.cells.explanation ?? '') === '') {
      say(row, 'method without explanation');
    }
  }

  const codes: Record<string, ReadonlySet<string>> = {
    ...data.codes,
    age: new Set(AGE_IDS),
    step: new Set(STEP_IDS),
    tenure: new Set(TENURE_IDS),
    tax: new Set(TAX_IDS),
    band: new Set(BAND_IDS),
    income: new Set(INCOME_IDS),
    asset: new Set(ASSET_IDS),
  };
  const checkFact = (
    row: Row,
    extra: readonly string[] = [],
    otherUnits: Readonly<Record<string, string>> = {},
  ): void => {
    const { iso3 = '', indicator: id = '', category = '', unit, year, quality = '' } = row.cells;
    const { source_id: source = '', method_id: method = '', locator = '' } = row.cells;
    const indicator = indicatorOf(id);
    if (!/^[A-Z]{3}$/.test(iso3)) {
      say(row, `"${iso3}" is no ISO alpha-3 code`);
    }
    if (indicator === undefined) {
      if (!extra.includes(id)) {
        say(row, `unknown indicator ${id}`);
      }
    } else {
      if (unit !== indicator.unit && (unit === undefined || unit !== otherUnits[id])) {
        say(row, `${id} must be in ${indicator.unit}, not ${unit ?? 'nothing'}`);
      }
      const kinds = indicator.by === '' ? [] : indicator.by.split('|');
      const parts = category === '' ? [] : category.split('|');
      const wrong = parts.find((part, k) => {
        const kind = kinds[k];
        const known = kind === undefined ? undefined : codes[kind];
        return kind === undefined || (known !== undefined && !known.has(part));
      });
      if (parts.length !== kinds.length || wrong !== undefined) {
        say(
          row,
          `category "${category}" of ${id} must be ${indicator.by === '' ? 'empty' : indicator.by}`,
        );
      }
      const value = Number(row.cells.value);
      const bounded = indicator.unit === 'share' && !FREE_SHARES.includes(id);
      if (bounded && (value < 0 || value > 1)) {
        say(row, `${id} is a share from 0 to 1, not ${value}`);
      }
    }
    if (!isNumber(row.cells.value)) {
      say(row, 'value is not a number');
    }
    if (!/^(19|20)\d\d$/.test(year ?? '')) {
      say(row, 'year must have four digits');
    }
    if (!sourceIds.has(source)) {
      say(row, `no source "${source}" in model/sources.ts`);
    }
    if (locator === '') {
      say(row, 'no locator: where in the source is it?');
    }
    if (!QUALITIES.includes(quality)) {
      say(row, `quality must be one of ${QUALITIES.join(', ')}`);
    }
    if (quality === 'estimated' && method === '') {
      say(row, 'an estimate needs a method_id');
    }
    if (method !== '' && !methodIds.has(method)) {
      say(row, `no method "${method}" in model/methods.ts`);
    }
  };
  facts.forEach(row => checkFact(row));
  // Episodes are only compared with their own first year, so pay may stay in the country's own money.
  const ownMoney = { average_pay: 'lcu_per_year_nominal' };
  episodes.forEach(row => checkFact(row, ['house_prices'], ownMoney));

  /** Every fact, and every indicator of a country as a whole: a check with an empty category covers all categories. */
  const checkable = new Set<string>();
  const factIds = new Set<string>();
  for (const row of facts) {
    const id = factId(row);
    if (factIds.has(id)) {
      say(row, `${id} is there twice`);
    }
    factIds.add(id);
    checkable.add(id);
    checkable.add(wholeId(row));
  }
  problems.push(...wholesThatDontAddUp(facts, data), ...gapsOf(facts));

  const episodeIds = new Set<string>();
  for (const row of episodes) {
    if (episodeIds.has(episodeId(row))) {
      say(row, `${episodeId(row)} is there twice`);
    }
    episodeIds.add(episodeId(row));
  }

  const checkCheck = (row: Row): void => {
    const { check = '', result = '', second_source_id: second = '' } = row.cells;
    if (!CHECKS.includes(check) || !RESULTS.includes(result)) {
      say(row, `unknown check "${check}" or result "${result}"`);
    }
    if (second !== '' && !sourceIds.has(second)) {
      say(row, `no source "${second}" in model/sources.ts`);
    }
    if ((row.cells.checked_by ?? '') === '' || !isDay(row.cells.checked_on)) {
      say(row, 'who checked it, and on which day?');
    }
    const { second_year: year = '', compared_value: compared = '' } = row.cells;
    const { seen_value: seen = '' } = row.cells;
    if (seen !== '' && !isNumber(seen)) {
      say(row, 'seen_value must be a number');
    }
    if (row.cells.seen_year && (seen === '' || !/^\d{4}$/.test(row.cells.seen_year))) {
      say(row, 'seen_year needs a four-digit year and the corresponding seen_value');
    }
    if (year !== '' && !/^(?:19|20)\d{2}$/.test(year)) {
      say(row, `second_year must be a year, not "${year}"`);
    }
    if (compared !== '' && !(isNumber(compared) && isNumber(row.cells.second_value))) {
      say(row, 'compared_value must be a number beside a second_value');
    }
  };
  const episodeValues = new Map(episodes.map(row => [episodeId(row), Number(row.cells.value)]));
  for (const row of episodeChecks) {
    if (!episodeIds.has(episodeId(row))) {
      say(row, `checks ${episodeId(row)}, which isn't in model/past`);
    }
    // How it works puts second values in the place of ours, so a yearly growth beside a size would make nonsense.
    const times = Number(row.cells.second_value) / (episodeValues.get(episodeId(row)) ?? 1);
    if (
      isNumber(row.cells.second_value) &&
      row.cells.result === 'agrees' &&
      !(times > 0.5 && times < 2)
    ) {
      say(
        row,
        `says it agrees, but ${row.cells.second_value} can't be the same thing as our number`,
      );
    }
    checkCheck(row);
  }
  for (const row of checks) {
    // A sum of neighbouring codes, such as the ISIC sections B-F, counts as a check of the whole indicator.
    const range = /^[A-Z0-9]+-[A-Z0-9]+$/.test(row.cells.category ?? '');
    if (!checkable.has(range ? wholeId(row) : factId(row))) {
      say(row, `checks ${factId(row)}, which isn't in model/`);
    }
    checkCheck(row);
  }

  const numbers = new Map(facts.map(row => [factId(row), row.cells]));
  const withError = new Set<string>();
  for (const row of data.tables.errors) {
    if (withError.has(factId(row))) {
      say(row, `the error of ${factId(row)} is there twice`);
    }
    withError.add(factId(row));
    const { low, high, covers = '', source_id: from = '', locator = '' } = row.cells;
    const number = numbers.get(factId(row));
    const value = Number(number?.value);
    if (number === undefined) {
      say(row, `an error of ${factId(row)}, which isn't in model/`);
    } else if (
      !(isNumber(low) && isNumber(high)) ||
      !(Number(low) < Number(high) && Number(low) <= value && value <= Number(high))
    ) {
      say(row, `low and high must stand around the number, which is ${value}`);
    }
    if (number?.quality === 'estimated') {
      // Ours may never look like a publisher's.
      if (covers !== '' || from !== '') {
        say(row, 'a range of ours beside an estimate has no covers and no source');
      }
      if (locator === '') {
        say(row, 'a range of ours needs a locator that says where its two ends come from');
      }
      continue;
    }
    if (covers === '' || !COVERS.includes(Number(covers))) {
      say(row, `covers must be one of ${COVERS.join(', ')}`);
    }
    if (!sourceIds.has(from) || locator === '') {
      say(row, 'an error needs its source and its place there');
    }
  }

  const effectIds = new Set<string>();
  for (const row of effects) {
    const { effect_id: id = '', applies_to: where = '', confidence = '' } = row.cells;
    // model/effects/cohorts.ts has one row for each cohort, in a column of its own. Elsewhere it is empty.
    const key = `${id}/${where}/${row.cells.cohort ?? ''}`;
    if (id === '' || effectIds.has(key)) {
      say(row, `effect ${key} is nameless or there twice`);
    }
    effectIds.add(key);
    const [low, middle, high] = [row.cells.low, row.cells.default, row.cells.high].map(Number);
    if (![row.cells.low, row.cells.default, row.cells.high].every(isNumber)) {
      say(row, 'default, low and high must be numbers');
    } else if ((middle! - low!) * (high! - middle!) < 0) {
      // Low is the weakest and high the strongest effect, so for a negative effect the numbers fall.
      say(row, 'default must lie between low and high');
    }
    const from = listOf(row.cells.source_ids);
    if (from.length === 0 || from.some(source => !sourceIds.has(source))) {
      say(row, 'needs source_ids that are in model/sources.ts');
    }
    if ((row.cells.locator ?? '') === '') {
      say(row, 'no locator: which page or abstract?');
    }
    if (!['high', 'medium', 'low'].includes(confidence)) {
      say(row, 'confidence must be high, medium or low');
    }
  }
  return problems;
}

/** A measured number the engine reads is old after 10 years; after 15 it needs a note that says why it stays. */
export const OLD_YEARS = 10;
export const TOO_OLD_YEARS = 15;

/** Measured engine facts older than OLD_YEARS, and those older than TOO_OLD_YEARS without a note, which stop the build. */
export function oldIn({ tables }: Data, thisYear: number): Record<'old' | 'problems', string[]> {
  const old: string[] = [];
  const problems: string[] = [];
  for (const row of tables.facts) {
    const { indicator, quality, year, note } = row.cells;
    const age = thisYear - Number((year ?? '').slice(0, 4));
    if (quality !== 'measured' || indicatorOf(indicator)?.need !== 'engine' || !(age > OLD_YEARS)) {
      continue;
    }
    old.push(`${factId(row)} ${year ?? ''}`);
    if (age > TOO_OLD_YEARS && (note ?? '').trim() === '') {
      problems.push(
        `${row.at}: ${factId(row)} is from ${year ?? ''}, ${age} years old; find a newer one or say in a note why it stays`,
      );
    }
  }
  return { old, problems };
}

/** Records that nobody checked, of the countries today and of the real crises. */
export function uncheckedIn({ tables }: Data): Record<'facts' | 'episodes', string[]> {
  const checked = new Set(tables.checks.map(factId));
  const checkedEpisodes = new Set(tables.episode_checks.map(episodeId));
  const say = (row: Row, id: string): string => `${row.at}: ${id} has no check`;
  return {
    facts: tables.facts
      .filter(row => !checked.has(factId(row)) && !checked.has(wholeId(row)))
      .map(row => say(row, factId(row))),
    episodes: tables.episodes
      .filter(row => !checkedEpisodes.has(episodeId(row)))
      .map(row => say(row, episodeId(row))),
  };
}

function unique(
  rows: readonly Row[],
  column: string,
  say: (row: Row, text: string) => void,
): Set<string> {
  const seen = new Map<string, string>();
  for (const row of rows) {
    const id = row.cells[column] ?? '';
    // Two researchers may cite the same thing, on different days.
    const content = JSON.stringify({ ...row.cells, accessed: '' });
    if (id === '') {
      say(row, `${column} is empty`);
    } else if ((seen.get(id) ?? content) !== content) {
      say(row, `${column} "${id}" is there twice and says different things`);
    }
    seen.set(id, content);
  }
  return new Set(seen.keys());
}

/** Places that can be simulated: those where somebody counted the people at work. */
export const placesThatRun = (facts: readonly Row[]): Set<string> =>
  new Set(
    facts
      .filter(({ cells }) => cells.indicator === 'workforce')
      .map(({ cells }) => cells.iso3 ?? ''),
  );

/** Nothing stands in for a missing number, so a simulation has to have all of them. */
function gapsOf(facts: readonly Row[]): string[] {
  const have = new Set(facts.map(({ cells }) => `${cells.iso3 ?? ''}/${cells.indicator ?? ''}`));
  return [...placesThatRun(facts)].flatMap(iso3 =>
    NEEDED.filter(
      ({ id }) => !have.has(`${iso3}/${id}`) && !(iso3 === WORLD && NOT_OF_THE_WORLD.includes(id)),
    ).map(({ id }) => `facts, ${iso3} can be simulated, but has no ${id}`),
  );
}

function wholesThatDontAddUp(facts: readonly Row[], data: Data): string[] {
  const details = new Set(
    data.occupations
      .filter(({ cells }) => (cells.parent ?? '') !== '')
      .map(({ cells }) => cells.id),
  );
  const sums = new Map<string, number>();
  for (const { cells } of facts) {
    const parts = (cells.category ?? '').split('|');
    const inside = parts.length > 1 ? ` of ${parts[0] ?? ''}` : '';
    if (WHOLES.includes(cells.indicator ?? '') && parts[0] !== 'top1' && !details.has(parts[0])) {
      const key = `${cells.iso3 ?? ''}: ${cells.indicator ?? ''}${inside}`;
      sums.set(key, (sums.get(key) ?? 0) + Number(cells.value));
    }
  }
  return [...sums]
    .filter(([, sum]) => Math.abs(sum - 1) > 0.005)
    .map(([key, sum]) => `facts, ${key} adds up to ${sum.toFixed(4)}, not 1`);
}
