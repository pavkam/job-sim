/** What a worker is owed at a closure: docs/model/closure-claims.md. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Country } from '../../contract';
import { claimsAtClosure, lawAtClosure, type LawAtClosure } from '../model/closureClaims';
import { lawMonthsOf } from '../model/leftUnpaidHere';
import { openProofs } from './cases';

const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(`public/data/${path}`, 'utf8')) as unknown),
);
const LAW: LawAtClosure = { notice: 3, severance: 2, tenure: { years: 6, from: 'given' } };
const without = (country: Country, start: string): Country => ({
  ...country,
  facts: Object.fromEntries(
    Object.entries(country.facts).filter(([key]) => !key.startsWith(start)),
  ),
});

describe('what a worker is owed when a place closes', () => {
  it('owes a notice once, however much of it was worked', () => {
    for (const served of [0, 1, 2, 3]) {
      const { lines } = claimsAtClosure(LAW, {
        proceeding: 'closes',
        workDone: 0,
        noticeServed: served,
      });
      const due = (kind: string) => lines.find(line => line.kind === kind)!.due!;
      expect(due('wages through the notice') + due('pay instead of notice')).toBe(3);
      expect(due('severance')).toBe(2);
    }
    expect(() => claimsAtClosure(LAW, { proceeding: 'closes', noticeServed: 4 })).toThrow(
      'work done',
    );
  });

  it('asks for nothing that was paid, and lets one claim pay for no other', () => {
    const at = { proceeding: 'closes', workDone: 1, noticeServed: 2 } as const;
    const all = {
      'wages for work done': 1,
      'wages through the notice': 2,
      'pay instead of notice': 1,
      severance: 2,
    };
    expect(claimsAtClosure(LAW, { ...at, paid: all }).open).toBe(0);
    expect(claimsAtClosure(LAW, { ...at, paid: { 'wages through the notice': 2 } }).open).toBe(4);
    expect(claimsAtClosure(LAW, { ...at, paid: { severance: 5 } }).open).toBe(4);
  });

  it('keeps a law that gives nothing apart from a law that nobody knows', () => {
    const none = claimsAtClosure(
      { ...LAW, severance: 0 },
      { proceeding: 'closes', workDone: 0, noticeServed: 0 },
    );
    expect([none.open, none.unknown]).toEqual([3, []]);
    const unknown = claimsAtClosure(
      { ...LAW, severance: undefined },
      { proceeding: 'closes', noticeServed: 0 },
    );
    expect([unknown.open, unknown.unknown]).toEqual([3, ['wages for work done', 'severance']]);
  });

  it('owes neither notice nor severance where a new owner runs the place on, but still the wages', () => {
    const sold = claimsAtClosure(LAW, {
      proceeding: 'a new owner runs it on',
      workDone: 1,
      noticeServed: 0,
    });
    expect([sold.proceeding, sold.open, sold.unknown]).toEqual(['a new owner runs it on', 1, []]);
  });

  // Identity: split in two, the months of the law are those that the runs already use.
  it('reads in every country the months that the runs add up', async () => {
    let read = 0;
    for (const iso3 of await places()) {
      const country = await library.country(iso3);
      const { notice, severance, tenure } = lawAtClosure(country);
      const sum = lawMonthsOf(country);
      if (sum !== undefined && notice !== undefined && severance !== undefined) {
        expect(notice + severance, iso3).toBeCloseTo(sum, 9);
        expect(tenure?.from ?? 'the average here').toBe('the average here');
        read++;
      }
    }
    expect(read).toBeGreaterThan(100);
  });

  it('says 0 for the United States, and nothing where the fact is missing', async () => {
    const here = await library.country('USA');
    expect(lawAtClosure(here)).toMatchObject({ notice: 0, severance: 0 });
    expect(lawAtClosure(without(here, 'severance_months'))).toMatchObject({
      notice: 0,
      severance: undefined,
    });
    expect(lawAtClosure(await library.country('DEU'), 10).tenure).toEqual({
      years: 10,
      from: 'given',
    });
  });
});
