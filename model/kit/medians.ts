/** Only before a country's gaps have been filled. All the countries are declared before any calculation reads one. */
import { donors, median } from '../../scripts/data/lib/fill.mjs';
import type { FactStep } from '../../src/contract';
import { CHECKED } from '../bridge';
import { ESTIMATES } from '../estimates';
import { fillMedian, highestOfSimilar } from '../methods';
import { eurostatNama, oecdNamain10, oecdSupplyUse, figaro, oecdTiva, ourFill } from '../sources';
import { cellsOf } from './cells';
import { declared } from './declared';
import { isEstimate, knownPart, type Results, type Middle } from './estimate';
import { isKnown, type Known, type Part, type Sealed, type Unit } from './number';
import { countries as places } from './taxonomy/countries';
import * as countries from '../countries';
import * as maps from '../places';

const WHERE = new Map(
  Object.entries(CHECKED).flatMap(([section, facts]) =>
    Object.entries(facts).map(([field, id]) => [String(id), { section, field }] as const),
  ),
);
const meta = new Map<string, { region: string; income: string }>(
  places.map(({ iso3, region, income_level }) => [iso3, { region, income: income_level }]),
);
const estimates: Results = ESTIMATES;

interface SurveyCell {
  readonly value: number;
  readonly part: Part;
}
type Survey = Map<string, Map<string, SurveyCell>>;
const cache = new Map<string, Survey>();

/** Reading a completed country here would let an estimate in A create an estimate in B, or even in A again. */
function survey(id: string): Survey {
  const previous = cache.get(id);
  if (previous) {
    return previous;
  }
  const lookup = WHERE.get(id);
  if (!lookup) {
    throw new Error('No country field for ' + id);
  }
  const { section, field } = lookup;
  const table: Survey = new Map();
  for (const country of [...Object.values(countries), ...Object.values(maps)]) {
    const one = declared(country, section, field);
    const known: Sealed[] = [];
    if (isKnown(one)) {
      known.push(one);
    } else if (isEstimate(one)) {
      if (one.known) {
        known.push(one.known);
      }
      const saved = estimates[section]?.[field]?.[country.code];
      if (saved) {
        known.push(...knownPart(saved));
      }
    }
    for (const fact of known) {
      for (const part of fact.parts) {
        if (
          part.from.source === ourFill ||
          part.method === fillMedian ||
          part.method === highestOfSimilar
        ) {
          continue;
        }
        for (const [names, value] of cellsOf(part.value)) {
          const category = names.join('|');
          const row = table.get(category) ?? new Map<string, SurveyCell>();
          if (row.has(country.code)) {
            throw new Error(country.code + ' gives ' + id + ' ' + category + ' twice');
          }
          row.set(country.code, { value, part });
          table.set(category, row);
        }
      }
    }
  }
  cache.set(id, table);
  return table;
}

const ALL_SOURCES = ['wages', 'self_employment', 'capital', 'benefits'];
const allBands = Array.from({ length: 10 }, (_, i) => 'd' + String(i + 1));
const hasIncome = (code: string, table: Survey) =>
  allBands.every(b => ALL_SOURCES.every(s => table.get(b + '|' + s)?.has(code)));
function eligible(id: string, category: string, c: string, cell: SurveyCell, table: Survey) {
  switch (id) {
    case 'sector_value_added':
      // economy_sectors builds the median before the trade and UN tables replace cells.
      // Only a figure from the underlying activity accounts is eligible for an industry.
      return (
        [eurostatNama, oecdNamain10, oecdSupplyUse].includes(cell.part.from.source) &&
        cell.part.quality !== 'estimated' &&
        cell.value > 0
      );
    case 'sector_export_share':
      return category !== 'mining' || cell.part.from.source === oecdTiva;
    case 'consumption_import_share':
      return cell.part.from.source === figaro;
    case 'income_source_by_band':
      return hasIncome(c, table);
    default:
      return true;
  }
}

/** Precision of the source tables. Work with the saved observations, rounding only the answer. */
const precision: Readonly<Record<string, number>> = {
  households_short_of_money: 3,
  wear_without_homes: 3,
  profit_tax_rate: 3,
  job_tenure_years: 3,
  temporary_months: 3,
  debt_maturity: 3,
  company_capital_borrowed: 3,
  owners_ask_for_risk: 3,
  benefit_replacement: 4,
  notice_months: 4,
  severance_months: 4,
  temporary_share: 4,
  disability_coverage: 4,
  early_exit_retire_share: 4,
  early_exit_retire_years: 4,
  early_exit_disabled_share: 4,
  state_investment_share_gdp: 4,
  state_employed_by_isic: 4,
  sector_pay_share: 4,
  sector_self_employed_share: 4,
  early_exit_disabled_years: 5,
  gini: 5,
  wealth_share_by_band: 5,
  saving_rate_by_band: 5,
  equity_price_per_profit: 5,
  income_source_by_band: 5,
  sector_household_share: 5,
  sector_export_share: 5,
  sector_value_added: 5,
};
const rounded = (id: string, v: number) => Number(v.toPrecision(precision[id] ?? 6));

function select(id: string, category: string, iso: string) {
  const table = survey(id);
  const pool = new Map<string, number>();
  for (const [c, cell] of table.get(category) ?? []) {
    if (eligible(id, category, c, cell, table)) {
      const tax = id === 'tax_by_type' ? survey('tax_revenue').get('')?.get(c)?.value : 1;
      if (tax !== undefined && tax > 0) {
        pool.set(c, cell.value / tax);
      }
    }
  }
  const { d, label } = donors(iso, pool, meta);
  const raw = median(d.map(({ v }) => v));
  if (raw === undefined) {
    throw new Error('No donors for ' + iso + ' ' + id + ' ' + category);
  }
  const ordered = d.toSorted((a, b) => a.v - b.v);
  const central = ordered.slice(Math.floor((d.length - 1) / 2), Math.floor(d.length / 2) + 1);
  const location =
    id === 'consumption_import_share'
      ? label + ' with a FIGARO table'
      : id === 'sector_value_added'
        ? label + ', OECD and Eurostat industry accounts'
        : label;
  const names = d
    .map(({ c }) => c)
    .sort()
    .join(', ');
  const at = 'Median of ' + String(d.length) + ' countries (' + location + '). ' + names;
  const numbers = central.map(({ c, v }) => c + ' ' + show(v)).join(' + ');
  return { category, raw, at, middle: central.length === 2 ? '(' + numbers + ') ÷ 2' : numbers };
}
const show = (n: number) => String(Number(n.toPrecision(10)));

function amount(iso: string, id: string): number {
  const said = survey(id).get('')?.get(iso);
  if (said) {
    return said.value;
  }
  const found = rounded(id, select(id, '', iso).raw);
  if (id !== 'tax_revenue') {
    return found;
  }
  const spending = survey('government_spending').get('')?.get(iso)?.value;
  if (spending === undefined) {
    return found;
  }
  const revenue = spending + (survey('government_balance').get('')?.get(iso)?.value ?? 0);
  return revenue > 0 ? Math.min(found, revenue) : found;
}

function production() {
  const totals = new Map<string, number>();
  for (const row of survey('sector_value_added').values()) {
    for (const [c, { value }] of row) {
      totals.set(c, (totals.get(c) ?? 0) + value);
    }
  }
  const target = median([...totals.values()]);
  if (!target) {
    throw new Error('No country production totals');
  }
  return target;
}
const shareOfOne = new Set([
  'income_share_by_band',
  'wealth_share_by_band',
  'consumption_share_by_band',
  'income_source_by_band',
]);

function tableOf(cells: Map<string, number>): unknown {
  if (cells.has('')) {
    if (cells.size !== 1) {
      throw new Error('A scalar cannot have categories');
    }
    return cells.get('');
  }
  const output: Record<string, number | Record<string, number>> = {};
  for (const [category, v] of cells) {
    const [first, second, extra] = category.split('|');
    if (!first || extra) {
      throw new Error('Unknown cell ' + category);
    }
    if (second === undefined) {
      output[first] = v;
    } else {
      const row = output[first] ?? {};
      if (typeof row === 'number') {
        throw new Error('Not a row ' + first);
      }
      row[second] = v;
      output[first] = row;
    }
  }
  return output;
}

export function resolveMedian(iso: string, plan: Middle): Sealed {
  const { indicator: id, categories } = plan;
  const requested = categories.map(category => select(id, category, iso));
  const normalized = shareOfOne.has(id) || id === 'tax_by_type' || id === 'sector_value_added';
  const target =
    id === 'tax_by_type'
      ? amount(iso, 'tax_revenue')
      : id === 'sector_value_added'
        ? production()
        : 1;
  const band = (category: string) => (id === 'income_source_by_band' ? category.split('|')[0] : '');
  const sums = new Map<string | undefined, number>();
  for (const { category, raw } of requested) {
    const row = band(category);
    sums.set(row, (sums.get(row) ?? 0) + raw);
  }
  const answer = new Map<string, number>();
  const locators: Record<string, string> = {};
  const steps: Record<string, readonly FactStep[]> = {};
  for (const { category, raw, at, middle } of requested) {
    const div = normalized ? sums.get(band(category))! : 1;
    if (!(div > 0)) {
      throw new Error(iso + ' ' + id + ' cannot be scaled');
    }
    const value = id === 'tax_revenue' ? amount(iso, id) : rounded(id, (raw / div) * target);
    const key = category.replaceAll('|', '.');
    if (answer.has(category)) {
      throw new Error(iso + ' repeats ' + id + ' ' + category);
    }
    answer.set(category, value);
    locators[key] = at;
    const first: FactStep = {
      number: 1,
      name: id === 'tax_by_type' ? 'Median share of total tax' : 'Middle value',
      kind: 'calculated',
      value: show(raw),
      error: 'not stated',
      numbers: middle,
    };
    const scaled: FactStep = {
      number: 2,
      name: normalized ? 'Scaled to the total' : 'After rounding and limits',
      kind: 'calculated',
      value: show(value),
      error: 'not stated',
      ...(normalized && { numbers: show(raw) + ' ÷ ' + show(div) + ' × ' + show(target) }),
    };
    steps[key] = normalized || value !== raw ? [first, scaled] : [first];
  }
  return plan.make(tableOf(answer), locators, steps);
}

/** The world row is never a donor. */
export function worldMiddle<U extends Unit, V>(plan: Middle<U>): Known<U, V> {
  return resolveMedian('WLD', plan) as Known<U, V>;
}
