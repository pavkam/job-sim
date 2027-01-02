// Gather source comparisons from an archived edition. Only write checks on keys whose entry and present value were verified.
import assert from 'node:assert/strict';
import { model, ownIn, keepEach } from '../../world/records.mjs';
import { checkIds, factId, outlivedAt, rowsBy } from '../../build-data/check.ts';
import { isOwnCheck } from '../../build-data/entered.ts';

export const key = ({ iso3, indicator, category }) => [iso3, indicator, category ?? ''].join('/');
export const total = values => values.reduce((sum, value) => sum + value, 0);
export const average = values => total(values) / values.length;
export function middle(values) {
  assert(
    values.length > 0 && values.every(Number.isFinite),
    'A median needs a nonempty set of finite observations',
  );
  const ordered = values.toSorted((a, b) => a - b);
  const mid = Math.floor(values.length / 2);
  return (ordered[mid] + ordered[values.length - 1 - mid]) / 2;
}
export function lookup(rows) {
  const byKey = new Map(rows.map(r => [key(r), r]));
  assert.equal(rows.length, byKey.size);
  return (iso3, indicator, category = '') => byKey.get(key({ iso3, indicator, category }));
}
export function reviewOf({ rows }, reviewer, date, indicators) {
  const wanted = new Set(indicators);
  const relevant = r => wanted.has(r.cells.indicator);
  const facts = rows.facts.filter(relevant).map(r => r.cells);
  const indexed = rowsBy(rows.checks.filter(relevant), factId);
  const samePerson = ownIn(rows, 'checks', k => wanted.has(k));
  const known = lookup(facts);
  const history = f => checkIds({ cells: f }).flatMap(k => indexed.get(k) ?? []);
  // Exclude one's own reviews to reproduce the scope even after this edition is saved.
  const state = f => {
    const other = history(f).filter(
      c =>
        c.cells.checked_by !== reviewer &&
        c.cells.result !== 'no_second_source' &&
        !isOwnCheck({ cells: f }, c),
    );
    if (other.some(c => outlivedAt(c, Number(f.value), f.year) === undefined)) {
      return 'current';
    }
    return other.length ? 'expired' : 'open';
  };
  const checks = [];
  const needsReader = [];
  const eligible = fact =>
    !samePerson({ ...fact, checked_by: reviewer }) &&
    !history(fact).some(r => r.cells.checked_by === reviewer && r.cells.own === 'yes');
  const corrected = new Map();
  const done = new Set();
  const sources = [];
  const add = (fact, second, note, options = {}) => {
    const {
      year = fact.year,
      source = fact.source_id,
      result,
      check = 'recalculated',
      rounded = second,
    } = options;
    const { iso3, indicator, category } = fact;
    const value = options.replacement?.value ?? fact.value;
    const id = key(fact);
    assert.equal(known(iso3, indicator, category), fact, id);
    assert(!done.has(id), 'Duplicate review ' + id);
    assert(Number.isFinite(second) && note.trim() && source, 'Missing evidence ' + id);
    const difference = Number(value) === 0 ? '' : 100 * (second / Number(value) - 1);
    const agrees = Math.abs(rounded - Number(value)) < 1e-12;
    assert(agrees || result, id + ' gives ' + second + ' against ' + value);
    const c = {
      iso3,
      indicator,
      category,
      check,
      checked_by: reviewer,
      checked_on: date,
      result: result ?? 'agrees',
      second_source_id: source,
      second_year: year,
      seen_value: value,
      seen_year: fact.year,
      second_value: second,
      difference_pct: difference,
      note,
    };
    if (options.replacement) {
      assert(
        options.replacement.note && options.replacement.locator && Number.isFinite(value),
        'Missing replacement details ' + id,
      );
      corrected.set(id, { ...fact, ...options.replacement });
    } else if (!eligible(fact)) {
      if (!options.auditOnlyIfOwn) {
        throw new Error('Ineligible reviewer on ' + id);
      }
      done.add(id);
      needsReader.push(c);
      return;
    }
    done.add(id);
    checks.push(c);
  };
  const compare = () => {
    for (const c of checks) {
      const found = history(c).find(
        r =>
          r.cells.checked_by === reviewer &&
          r.cells.checked_on === date &&
          r.cells.check === c.check &&
          r.cells.category === c.category &&
          r.cells.second_source_id === c.second_source_id,
      );
      const expected = corrected.get(key(c));
      assert(found && found.cells.own === (expected ? 'yes' : 'no'), key(c));
      if (expected) {
        const present = known(c.iso3, c.indicator, c.category);
        for (const field of ['value', 'note', 'locator']) {
          assert.equal(present[field], String(expected[field]), key(c) + ' ' + field);
        }
      }
      for (const [name, value] of Object.entries(c)) {
        assert.equal(found.cells[name] ?? '', String(value), key(c) + ' ' + name);
      }
      assert.equal(outlivedAt(found, Number(c.seen_value), c.seen_year), undefined, key(c));
    }
  };
  return {
    facts,
    known,
    history,
    state,
    checks,
    needsReader,
    eligible,
    add,
    audit: (fact, second, note, options = {}) =>
      add(fact, second, note, { ...options, auditOnlyIfOwn: true }),
    sources,
    compare,
    save: async () => {
      if (process.argv.includes('--apply')) {
        const changed = r => corrected.has(key(r));
        const parts = [
          { by: reviewer, mine: () => false, checks: checks.filter(c => !changed(c)), sources },
        ];
        if (corrected.size) {
          parts.push({
            by: reviewer,
            mine: changed,
            facts: [...corrected.values()],
            checks: checks.filter(changed),
          });
        }
        await keepEach(parts);
      }
      if (process.argv.includes('--verify')) {
        compare();
      }
    },
  };
}
export async function review(indicators, reviewer = 'lead', date = '2027-01-02') {
  return reviewOf(await model(), reviewer, date, indicators);
}
