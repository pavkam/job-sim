import { existsSync, readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import type { Row } from '../build-data/data';
import { load } from './load.mjs';
import {
  changedIn,
  changesOf,
  listed,
  otherNumbers,
  outdated,
  ownIn,
  placeOf,
  rowsAfter,
  rowsTaken,
  type Rows,
  type Tools,
} from './records.mjs';

type Cells = Row['cells'];
const BRAZIL = 'model/countries/brazil.ts';
const read = (path: string) => (existsSync(path) ? readFileSync(path, 'utf8') : undefined);
const mine = (row: Cells) => row.indicator === 'unemployment_rate';

describe('what a script of research puts into model/', () => {
  let rows: Rows;
  let tools: Tools;
  let rates: Cells[];
  beforeAll(async () => {
    const model = await load();
    tools = model.tools;
    rows = await model.rowsOfModel();
    await model.close();
    rates = rows.facts!.map(({ cells }) => cells).filter(mine);
  });
  const kept = (facts: readonly Cells[], now = read) =>
    changesOf(rows, rowsAfter(rows, { by: 'someone', mine, facts }), tools, now);
  const changed = () =>
    rates.map(cells => (cells.iso3 === 'BRA' ? { ...cells, value: '0.0611' } : cells));

  it('changes no file when nothing is new', async () => {
    expect([...(await kept(rates)).keys()]).toEqual([]);
  });

  it('changes the number and its checks for one number, and says who looked at the old one', async () => {
    const changes = await kept(changed());
    expect([...changes.keys()].sort()).toEqual(['model/checks/work/unemployed.ts', BRAZIL]);
    expect(changes.get(BRAZIL)).toContain('unemployed: by.work.unemployed.of(0.0611, ');
    const after = rowsAfter(rows, { by: 'someone', mine, facts: changed() });
    expect(outdated(rows, after)[0]).toContain('looked at the old number');
    expect(outdated(rows, rows)).toEqual([]);
    const current = changed().find(c => c.iso3 === 'BRA')!;
    const sample = after.checks!.find(
      ({ cells }) => mine(cells) && cells.iso3 === 'BRA' && cells.seen_value,
    )!;
    const fresh = {
      ...sample,
      cells: {
        ...sample.cells,
        checked_by: 'just updated',
        seen_value: current.value!,
        seen_year: current.year!,
      },
    };
    expect(outdated(rows, { ...after, checks: [...after.checks!, fresh] })).toEqual(
      outdated(rows, after),
    );
    const prior = { ...fresh, cells: { ...fresh.cells, seen_year: '1900' } };
    expect(outdated(rows, { ...after, checks: [prior] })).toEqual([
      'BRA/unemployment_rate/: just updated looked at the old number',
    ]);
  });

  it('tells which numbers a script would change, without writing: not one that is only rounded, and not one that is only new', () => {
    expect(otherNumbers(rows, { mine, facts: rates })).toEqual([]);
    const [other] = otherNumbers(rows, { mine, facts: changed() });
    expect(other).toMatchObject({ id: 'BRA/unemployment_rate/', is: 0.0611 });
    const rounded = rates.map(cells => ({ ...cells, value: String(Number(cells.value) * 1.001) }));
    expect(otherNumbers(rows, { mine, facts: rounded })).toEqual([]);
    expect(otherNumbers(rows, { mine, facts: rates.slice(1) })).toHaveLength(1);
    const isOther = (row: Cells) => row.iso3 !== rates[0]!.iso3 && mine(row);
    expect(otherNumbers(rows, { mine: isOther, facts: rates })).toEqual([]);
  });

  it('keeps the old value at a check whose number changes, until somebody looks again', () => {
    const at = (row: Cells) => row.iso3 === 'BRA' && mine(row);
    const looks = (all: Rows) => all.checks!.map(({ cells }) => cells).filter(at);
    const old = rates.find(at)!.value;
    const after = rowsAfter(rows, { by: 'someone', mine, facts: changed() });
    const held = looks(after).filter(({ result }) => result !== 'no_second_source');
    expect(held.length).toBeGreaterThan(0);
    expect(held.every(({ seen_value: seen }) => seen === old)).toBe(true);
    const others = (all: Rows) => all.checks!.filter(({ cells }) => !at(cells)).length;
    expect(others(after)).toBe(others(rows));
    const [first] = held;
    const look = { ...first!, checked_by: 'someone', seen_value: '' };
    const looked = rowsAfter(after, { by: 'someone', mine, checks: [look] });
    expect(looks(looked).find(one => one.checked_by === 'someone')!.seen_value).toBe('');
  });

  it('keeps the original observation year across imports even if the new value rounds to the same number', () => {
    const at = (row: Cells) => row.iso3 === 'BRA' && mine(row);
    const old = rates.find(at)!;
    const move = (year: string) => rates.map(row => (at(row) ? { ...row, year } : row));
    const one = rowsAfter(rows, { by: 'someone', mine, facts: move('2001') });
    const two = rowsAfter(one, { by: 'someone', mine, facts: move('2002') });
    const held = two
      .checks!.map(r => r.cells)
      .filter(c => at(c) && c.result !== 'no_second_source');
    expect(held.length).toBeGreaterThan(0);
    expect(held.every(c => c.seen_year === old.year && c.seen_value === old.value)).toBe(true);
  });

  it('puts a new source behind the one that comes before it by name, so that two people rarely change one line', () => {
    const names = (all: Rows) => all.sources!.map(({ cells }) => cells.source_id!);
    const old = names(rows);
    const cells = {
      title: 'T',
      publisher: 'P',
      url: 'https://a.b',
      accessed: '2026-12-31',
      licence: 'L',
    };
    const now = names(rowsAfter(rows, { sources: [{ ...cells, source_id: 'imf_new' }] }));
    expect(now.filter(id => id !== 'imf_new')).toEqual(old);
    const before = old
      .filter(id => id < 'imf_new')
      .sort()
      .at(-1);
    expect(now[now.indexOf('imf_new') - 1]).toBe(before);
    expect(placeOf('a', ['b', 'c'])).toBe(0);
    expect(placeOf('d', ['b', 'c'])).toBe(2);
    expect(placeOf('c', ['d', 'b', 'a'])).toBe(2);
  });

  it('leaves alone what a person wrote beside it', async () => {
    const own = 'Who lives there, as I see it';
    const changes = await kept(changed(), path =>
      read(path)?.replace('Who lives there', () => own),
    );
    expect(changes.get(BRAZIL)).toContain(own);
    expect(changes.get(BRAZIL)).toContain('of(0.0611, ');
  });

  it('takes a row whose empty cells were left out, and refuses a cell that no table has', async () => {
    const at = { iso3: 'BRA', indicator: 'unemployment_rate', category: '' };
    const look = { ...at, check: 'total', result: 'agrees', checked_by: 'someone' };
    const own = (check: Cells) =>
      rowsAfter(rows, { by: 'someone', mine, checks: [{ ...look, ...check }] });
    const files = await changesOf(rows, own({ checked_on: '2026-12-31' }), tools, read);
    expect(files.size).toBe(1);
    expect([...files.values()].join()).not.toContain('undefined');
    expect(() => own({ second_source: 'ilo' })).toThrow(
      'checks have no cell called second_source,',
    );
  });

  it('stops where a person changed the same number', async () => {
    const byHand = (path: string) =>
      read(path)?.replace(/(by\.work\.unemployed\.of\()[\d.]+/, '$1' + '0.09');
    await expect(kept(changed(), byHand)).rejects.toThrow('Nothing was written');
  });

  it('keeps a range of ours beside its estimate, and takes it away with it', async () => {
    const ofMethod = (row: Cells) =>
      row.indicator === 'child_care_paid_by_state' && row.method_id === 'm_child_care_europe';
    const facts = rows.facts!.map(({ cells }) => cells).filter(ofMethod);
    const germany = facts.find(({ iso3 }) => iso3 === 'DEU')!;
    const range = {
      ...{ iso3: 'DEU', indicator: germany.indicator!, category: '' },
      ...{ low: '0.5', high: '0.9', locator: 'With and without the money for preschool' },
    };
    const own = { by: 'someone', mine: ofMethod };
    const after = rowsAfter(rows, { ...own, facts, errors: [range] });
    const files = await changesOf(rows, after, tools, read);
    expect([...files.values()].join()).toContain(
      ".between({ low: 0.5, high: 0.9 }, 'With and without the money for preschool')",
    );
    const isOurs = ({ cells }: Row) => cells.covers === '' && ofMethod({ ...germany, ...cells });
    expect(after.errors!.filter(isOurs)).toHaveLength(1);
    // The numbers given again without a word about the range leave it alone.
    expect(rowsAfter(after, { ...own, facts }).errors!.filter(isOurs)).toHaveLength(1);
    const without = facts.filter(({ iso3 }) => iso3 !== 'DEU');
    expect(rowsAfter(after, { ...own, facts: without }).errors!.filter(isOurs)).toEqual([]);
    const published = facts.map(cells =>
      cells === germany ? { ...cells, quality: 'measured' } : cells,
    );
    expect(rowsAfter(after, { ...own, facts: published }).errors!.filter(isOurs)).toEqual([]);
  });

  it('takes a number away with its checks', async () => {
    const changes = await kept(rates.filter(({ iso3 }) => iso3 !== 'BRA'));
    expect([...changes.keys()].sort()).toEqual(['model/checks/work/unemployed.ts', BRAZIL]);
  });

  it('replaces only your own checks of the same kind against the same source', () => {
    const old = rows
      .checks!.map(({ cells }) => cells)
      .filter(({ iso3, indicator }) => iso3 === 'BRA' && indicator === 'unemployment_rate');
    const [first] = old;
    const by = first!.checked_by;
    const after = rowsAfter(rows, { by, mine, checks: [{ ...first!, note: 'Looked at anew' }] });
    const now = after
      .checks!.map(({ cells }) => cells)
      .filter(({ iso3, indicator }) => iso3 === 'BRA' && indicator === 'unemployment_rate');
    expect(old.length).toBeGreaterThan(1);
    expect(now.length).toBe(old.length);
    expect(now.filter(({ note }) => note === 'Looked at anew')).toHaveLength(1);
  });

  it('leaves out what is of a place that nobody listed, and says how much', () => {
    const { kept: own, out } = listed(
      { by: 'x', facts: [{ iso3: 'BRA' }, { iso3: 'EMU' }], sources: [{ source_id: 'a' }] },
      new Set(['BRA']),
    );
    expect(own).toEqual({ by: 'x', facts: [{ iso3: 'BRA' }], sources: [{ source_id: 'a' }] });
    expect([...out]).toEqual([['EMU', 1]]);
  });

  it('never puts an estimate over a published number, nor touches the rows of others', () => {
    const [gdp] = rows
      .facts!.map(({ cells }) => cells)
      .filter(({ iso3, indicator }) => iso3 === 'BRA' && indicator === 'gdp');
    const guess = { ...gdp!, quality: 'estimated', method_id: 'm_mine' };
    expect(() =>
      rowsAfter(rows, { by: 'x', mine: row => row.method_id === 'm_mine', facts: [guess] }),
    ).toThrow('an estimate never takes its place');
    expect(() => rowsAfter(rows, { by: 'x', mine, facts: [gdp!] })).toThrow('are yours');
  });

  it('knows whose look a check was, and forgets it when the number changes', () => {
    const [other] = rows.checks!.filter(
      ({ cells }) => mine(cells) && cells.own === 'no' && cells.category === '',
    );
    const { iso3, checked_by: by } = other!.cells;
    const lookAgain = (facts: readonly Cells[]) =>
      rowsAfter(rows, { by: by!, mine, facts, checks: [other!.cells] })
        .checks!.filter(
          ({ cells }) => mine(cells) && cells.iso3 === iso3 && cells.checked_by === by,
        )
        .map(({ cells }) => cells.own);
    expect(lookAgain(rates)).toContain('no');
    const own = rates.map(cells => (cells.iso3 === iso3 ? { ...cells, value: '0.0123' } : cells));
    expect(lookAgain(own)).toContain('yes');
  });

  it('counts no look of whoever entered the number as that of somebody else', () => {
    // Red? Then node scripts/world/own.mjs --write marks them. Who entered what: scripts/data/lib/entered.mjs.
    for (const name of ['checks', 'episode_checks'] as const) {
      const isOwn = ownIn(rows, name);
      const wrong = rows[name]!.map(({ cells }) => cells).filter(
        cells => cells.own !== 'yes' && isOwn(cells),
      );
      expect(wrong.slice(0, 5)).toEqual([]);
    }
  });

  it('takes a look by whoever entered the number as their own, also from a script that only checks', () => {
    const [pay] = rows
      .facts!.map(({ cells }) => cells)
      .filter(({ indicator, iso3 }) => indicator === 'notice_months' && iso3 === 'DEU');
    const lookOf = (by: string) => {
      const { iso3, indicator, category } = pay!;
      const look = {
        ...{ iso3, indicator, category, check: 'source_reread', result: 'agrees' },
        ...{ checked_by: by, checked_on: '2026-12-31' },
      };
      const after = rowsAfter(rows, { by, mine: () => false, checks: [look] });
      return after.checks!.at(-1)!.cells.own;
    };
    expect(lookOf('researcher-2')).toBe('yes');
    expect(lookOf('researcher-3')).toBe('no');
  });

  it('keeps a look at a whole table for the numbers that it saw, and says which of them is another one now', () => {
    const shares = ({ indicator, iso3 }: Cells) =>
      indicator === 'consumption_share_by_band' && iso3 === 'BRA';
    const facts = rows.facts!.map(({ cells }) => cells).filter(shares);
    const whole = {
      ...{ at: 'x', iso3: 'BRA', indicator: 'consumption_share_by_band', category: '' },
      ...{
        check: 'total',
        result: 'agrees',
        checked_by: 'eve',
        checked_on: '2026-12-31',
        own: 'no',
      },
    };
    const before = { ...rows, checks: [{ at: 'x', cells: whole }] };
    const looksAfter = (own: readonly Cells[]) =>
      rowsAfter(before, { by: 'someone', mine: shares, facts: own }).checks!.map(({ cells }) => [
        cells.category,
        cells.seen_value ?? '',
      ]);
    expect(looksAfter(facts)).toEqual([['', '']]);
    const [first, ...others] = facts;
    const changed = [{ ...first!, value: String(Number(first!.value) * 2) }, ...others];
    expect(looksAfter(changed)).toEqual(
      facts.map(({ category }) => [category, category === first!.category ? first!.value : '']),
    );
  });

  it('leaves the check of a whole table alone when only a part of its numbers is yours', () => {
    const whole = rows.checks!.find(
      ({ cells }) => cells.category === '' && cells.indicator === 'consumption_share_by_band',
    )!.cells;
    const parts = rows
      .facts!.map(({ cells }) => cells)
      .filter(({ iso3, indicator }) => iso3 === whole.iso3 && indicator === whole.indicator);
    const [first] = parts;
    const own = { ...whole, category: first!.category! };
    const isFirst = (row: Cells) =>
      row.iso3 === whole.iso3 &&
      row.indicator === whole.indicator &&
      row.category === first!.category;
    const after = rowsAfter(rows, {
      by: whole.checked_by!,
      mine: isFirst,
      facts: [first!],
      checks: [own],
    });
    expect(parts.length).toBeGreaterThan(1);
    expect(after.checks!.map(({ cells }) => cells)).toContain(whole);
    expect(after.checks!.length).toBe(rows.checks!.length + 1);
  });

  it('puts effects under their topic and leaves the same effect of another alone', () => {
    const ofTopic = ({ effects }: Rows, topic: string) =>
      effects!.filter(({ at }) => at.startsWith(`effects/${topic}`));
    const [first, second] = ofTopic(rows, 'aiCost').map(({ cells }) => cells);
    const model = ofTopic(rows, 'model');
    const twin: Cells = { ...model[0]!.cells, note: 'The same effect from a study' };
    const after = rowsAfter(rows, { topic: 'ai_cost', effects: [first!, twin] });
    expect(ofTopic(after, 'model')).toEqual(model);
    const now = after.effects!.filter(({ at }) => /^effects\/ai_?cost/i.test(at));
    expect(now.map(({ cells }) => cells.effect_id)).toEqual([first!.effect_id, twin.effect_id]);
    expect(second!.effect_id).not.toBe(twin.effect_id);
    expect(() => rowsAfter(rows, { effects: [twin] })).toThrow('which topic');
  });

  describe('takes over tables that somebody still has', () => {
    const at = 'facts/labour';
    const own = () => rates.map(cells => ({ at, cells }));
    const ofBrazil = ({ facts }: Rows) =>
      facts!
        .filter(({ cells }) => mine(cells) && cells.iso3 === 'BRA')
        .map(({ cells }) => cells.value);
    const take = (from: Rows, came: ReturnType<typeof own>) =>
      rowsTaken(from, { facts: changedIn(own(), came) }, () => true);

    it('takes only what they changed, and nothing where nothing changed', () => {
      expect(changedIn(own(), own())).toEqual({ gone: [], came: [] });
      const spelled = own().map(row => ({
        at,
        cells: { ...row.cells, value: `${row.cells.value!}0` },
      }));
      const decimals = spelled.filter(({ cells }) => cells.value.includes('.'));
      expect(changedIn(own(), decimals).came).toEqual([]);
      const after = take(
        rows,
        changed().map(cells => ({ at, cells })),
      );
      expect(ofBrazil(after)).toEqual(['0.0611']);
      expect(after.facts).toHaveLength(rows.facts!.length);
    });

    it('stops where somebody else changed the same number since', () => {
      const since = {
        ...rows,
        facts: rows.facts!.map(row =>
          mine(row.cells) && row.cells.iso3 === 'BRA'
            ? { at: row.at, cells: { ...row.cells, value: '0.07' } }
            : row,
        ),
      };
      const theirs = changed().map(cells => ({ at, cells }));
      expect(() => take(since, theirs)).toThrow('Somebody else has changed these since');
      expect(ofBrazil(take(since, own()))).toEqual(['0.07']);
    });

    it('takes a number away with its checks, and knows who entered a number that stays', () => {
      const without = own().filter(({ cells }) => cells.iso3 !== 'BRA');
      const after = take(rows, without);
      const checksOf = ({ checks }: Rows) =>
        checks!.filter(({ cells }) => mine(cells) && cells.iso3 === 'BRA');
      expect(checksOf(rows).length).toBeGreaterThan(0);
      expect([ofBrazil(after), checksOf(after)]).toEqual([[], []]);

      const first = checksOf(rows).find(({ cells }) => cells.own === 'yes')!;
      const looks = ['somebody-new', first.cells.checked_by!].map(by => ({
        at: 'checks/labour',
        cells: { ...first.cells, checked_by: by, note: 'Looked at anew' },
      }));
      const seen = rowsTaken(rows, { checks: { gone: [], came: looks } }, () => true);
      const anew = checksOf(seen).filter(({ cells }) => cells.note === 'Looked at anew');
      expect(anew.map(({ cells }) => cells.own)).toEqual(['no', 'yes']);
    });
  });
});
