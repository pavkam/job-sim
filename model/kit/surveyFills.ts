/** The same surveys that went into each of the three sets. National estimates made later are not donor surveys. */
import type { FactStep } from '../../src/contract';
import { median } from '../../scripts/data/lib/fill.mjs';
import {
  groupBySector,
  groupBySectorCluster,
  spendingRatioByBand,
  spendingRatioFill,
  spendingShareByBand,
  spendingShareFill,
} from '../methods';
import { blsApiCe, eurostatHbs } from '../sources';
import { countries } from './taxonomy/countries';

type Cells = Readonly<Record<string, string>>;
const places = new Map<string, (typeof countries)[number]>(countries.map(p => [p.iso3, p]));
const SAME = 3;
const KIND = {
  group_by_sector: { fill: groupBySectorCluster.id, survey: groupBySector.id },
  spending_share_by_band: { fill: spendingShareFill.id, survey: spendingShareByBand.id },
  spending_ratio_by_band: { fill: spendingRatioFill.id, survey: spendingRatioByBand.id },
};
type Kind = keyof typeof KIND;
const isKind = (name: string): name is Kind => Object.hasOwn(KIND, name);

function pick(kind: Kind, country: string, available: readonly string[]) {
  const home = places.get(country);
  if (!home) {
    throw new Error('No place for ' + country);
  }
  const all = available.filter(c => c !== country && c !== 'WLD');
  const same = all.filter(c => places.get(c)?.income_level === home.income_level);
  if (kind === 'group_by_sector') {
    const near = same.filter(c => places.get(c)?.region === home.region);
    if (near.length >= SAME) {
      return near;
    }
    return same.length >= SAME ? same : all;
  }
  if (country === 'WLD' || !home.income_level) {
    return all;
  }
  if (
    (kind === 'spending_share_by_band' && same.length >= SAME) ||
    home.income_level === 'High income'
  ) {
    return same;
  }
  return all.filter(c => places.get(c)?.income_level === 'Upper-middle income');
}

const inSurvey = (kind: Kind, row: Cells) =>
  row.method_id === KIND[kind].survey &&
  (kind === 'group_by_sector' ||
    row.source_id === eurostatHbs.id ||
    (kind === 'spending_share_by_band' && row.source_id === blsApiCe.id));

interface Repeated {
  readonly row: Cells;
  readonly countries: readonly string[];
  readonly value: number;
  readonly raw: number;
  readonly total: number;
  readonly low: number;
  readonly high: number;
}

/** The rounding of a survey can move a median, and scaling ten medians can move each of them again. */
function halfStep(kind: Kind, v: number) {
  switch (kind) {
    case 'spending_ratio_by_band':
      return v === 0 ? 0 : 10 ** (Math.floor(Math.log10(v)) - 3) / 2;
    case 'spending_share_by_band':
      return 0.0005;
    case 'group_by_sector':
      return 0.0000005;
  }
}

function* calculate(kind: Kind, table: readonly Cells[]): Generator<Repeated> {
  const observed = new Map<string, Map<string, number>>();
  const filled = new Map<string, Cells[]>();
  for (const row of table) {
    const iso = row.iso3!;
    if (inSurvey(kind, row)) {
      const values = observed.get(iso) ?? new Map<string, number>();
      values.set(row.category!, Number(row.value));
      observed.set(iso, values);
    } else if (row.method_id === KIND[kind].fill) {
      const values = filled.get(iso) ?? [];
      values.push(row);
      filled.set(iso, values);
    }
  }
  for (const [iso, rows] of filled) {
    const chosen = pick(kind, iso, [...observed.keys()]);
    const middle = rows.map(row => {
      const values = chosen.map(c => {
        const v = observed.get(c)?.get(row.category!);
        if (v === undefined && kind !== 'group_by_sector') {
          throw new Error(c + ' lacks ' + row.category!);
        }
        return v ?? 0;
      });
      const raw = median(values);
      if (raw === undefined) {
        throw new Error(iso + ' has no donors for ' + row.category!);
      }
      const low = median(values.map(v => Math.max(0, v - halfStep(kind, v))))!;
      const high = median(values.map(v => v + halfStep(kind, v)))!;
      return { row, raw, low, high };
    });
    const ratio = kind === 'spending_ratio_by_band';
    const total = ratio ? 1 : middle.reduce((s, v) => s + v.raw, 0);
    const least = middle.reduce((s, v) => s + v.low, 0);
    const most = middle.reduce((s, v) => s + v.high, 0);
    if (total <= 0) {
      throw new Error(iso + ' has no total for ' + kind);
    }
    for (const { row, raw, low, high } of middle) {
      const end = halfStep(kind, Number(row.value));
      yield {
        row,
        countries: chosen,
        raw,
        total,
        value: raw / total,
        low: (ratio ? low : low / (most - high + low)) - end,
        high: (ratio ? high : high / (least - low + high)) + end,
      };
    }
  }
}

/** An industry at a time for the workforce. A tenth of households at a time for the two surveys of spending. */
export function* surveyFills(facts: readonly Cells[]): Generator<Repeated> {
  const tables = new Map<Kind, Map<string, Cells[]>>();
  for (const row of facts) {
    const kind = row.indicator ?? '';
    if (!isKind(kind)) {
      continue;
    }
    const key = row.category!.split('|')[0]!;
    const bands = tables.get(kind) ?? new Map<string, Cells[]>();
    const band = bands.get(key) ?? [];
    band.push(row);
    bands.set(key, band);
    tables.set(kind, bands);
  }
  for (const [kind, bands] of tables) {
    for (const band of bands.values()) {
      yield* calculate(kind, band);
    }
  }
}

/** Compare the arithmetic possible from rounded survey inputs with the original figure at the top of the record. */
export function surveySteps(facts: readonly Cells[]) {
  const steps = new WeakMap<Cells, readonly FactStep[]>();
  const show = (v: number) => String(Number(v.toPrecision(8)));
  for (const { row, countries: codes, value, raw, total } of surveyFills(facts)) {
    const scale = row.indicator !== 'spending_ratio_by_band';
    steps.set(row, [
      {
        number: 1,
        kind: 'calculated',
        name: 'Recalculated from rounded survey inputs',
        value: show(value),
        error: 'not stated',
        countries: codes,
        formula: scale ? 'Median ÷ sum of medians' : 'Median of the survey ratios',
        ...(scale && { numbers: show(raw) + ' ÷ ' + show(total) }),
      },
    ]);
  }
  return steps;
}
