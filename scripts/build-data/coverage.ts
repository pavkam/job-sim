/** How well every number was checked, for "How it works". The same ranks as in tests/evidence/coverage.mjs. */
import { INDICATORS } from '../../src/contract/indicators.ts';
import { checkIds, factId, outlivedAt, placeOf, rowsBy } from './check.ts';
import type { Data, Row } from './data.ts';
import { isOwnCheck } from './entered.ts';

/** Numbers that someone else published, by the best check that each has. */
export interface Checked {
  readonly published: number;
  /** A second source agrees, or we could explain the difference. */
  readonly second: number;
  /** A second source differs, and we don't know why. */
  readonly open: number;
  /** Read a second time in the same source. */
  readonly reread: number;
  /** Nothing better than a total or a range that it has to fit. */
  readonly fits: number;
}

/** All numbers, our estimates too, by what somebody did who had not entered them. */
export interface Others {
  readonly all: number;
  /** Compared with a second source, read again or worked out again. */
  readonly compared: number;
  /** Only its total or its range. */
  readonly roughly: number;
  /** Not checked again since the number was changed. Among those that nobody else has checked. */
  readonly outlived: number;
}

export interface Coverage {
  readonly others: Others;
  /** What a country has once, such as its GDP. */
  readonly figures: Checked;
  /** What is broken down, such as trade by partner. */
  readonly tables: Checked;
  /** Our own estimates. */
  readonly ours: number;
}

const COMPARING = new Set(['second_source', 'source_reread', 'recalculated']);
const BROKEN_DOWN = new Set<string>(INDICATORS.filter(({ by }) => by !== '').map(({ id }) => id));

export function coverageOf(data: Data): Coverage {
  const checksOf = rowsBy(data.tables.checks, placeOf);
  const none = { published: 0, second: 0, open: 0, reread: 0, fits: 0 };
  const [figures, tables] = [{ ...none }, { ...none }];
  let ours = 0;
  let [compared, roughly, outlived] = [0, 0, 0];
  for (const [iso3, facts] of rowsBy(data.tables.facts, placeOf)) {
    const checks = rowsBy(checksOf.get(iso3) ?? [], factId);
    for (const row of facts) {
      const all = checkIds(row).flatMap(id => checks.get(id) ?? []);
      const own = all.filter(
        check => outlivedAt(check, Number(row.cells.value), row.cells.year) === undefined,
      );
      const byOthers = (check: Row): boolean =>
        check.cells.result !== 'no_second_source' && !isOwnCheck(row, check);
      const done = own.filter(byOthers);
      if (done.some(({ cells }) => COMPARING.has(cells.check ?? ''))) {
        compared += 1;
      } else if (done.length > 0) {
        roughly += 1;
      } else if (all.some(byOthers)) {
        outlived += 1;
      }
      if (row.cells.quality === 'estimated') {
        ours += 1;
        continue;
      }
      const counts = BROKEN_DOWN.has(row.cells.indicator ?? '') ? tables : figures;
      counts.published += 1;
      counts[rankOf(own)] += 1;
    }
  }
  return {
    figures,
    tables,
    ours,
    others: { all: data.tables.facts.length, compared, roughly, outlived },
  };
}

function rankOf(rows: readonly Row[]): 'second' | 'open' | 'reread' | 'fits' {
  const checks = rows.map(({ cells }) => cells);
  const second = checks
    .filter(({ check }) => check === 'second_source')
    .map(({ result }) => result);
  // Also where another source agrees: a difference is never hidden.
  if (second.includes('differs_open')) {
    return 'open';
  }
  if (second.some(result => result === 'agrees' || result === 'differs_explained')) {
    return 'second';
  }
  return checks.some(({ check, result }) => check === 'source_reread' && result === 'agrees')
    ? 'reread'
    : 'fits';
}
