/** Small and large companies from the facts of every country. Rule and equations: docs/model/closing.md, SH1 to SH8. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { factKey, factOf, type Country } from '../../contract';
import { closingLacks, closingOf, splitHere } from '../model/closingOf';
import {
  debtRatio,
  OWES_ON_BUILDINGS,
  SIZE_ENDS,
  ratiosPaid,
  sizesHere,
  type SizeEnds,
  type SizesHere,
} from '../model/companySizes';
import { bySize } from '../model/debtsBySize';
import { readEffects } from '../model/effects';
import { owedHere, type OwedHere } from '../model/leftUnpaidHere';
import { CLOSING_ASSUMED } from '../model/openDoors';
import { NoSuchPlaces, openPlacesOf, type PlaceKind } from '../model/openPlaces';
import { prepare } from '../model/start';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const SEED = 20261231;
const ENDS: readonly SizeEnds[] = SIZE_ENDS.bonds.flatMap(bonds =>
  SIZE_ENDS.landlords.flatMap(landlords =>
    SIZE_ENDS.closing.flatMap(closing =>
      SIZE_ENDS.forMoney.map(forMoney => ({ bonds, landlords, closing, forMoney })),
    ),
  ),
);
const LOANS: SizeEnds = { ...ENDS[0]!, bonds: 'as the loans' };

interface Read {
  readonly country: Country;
  readonly kinds: readonly (PlaceKind | undefined)[];
  readonly owed: OwedHere;
}
let all: Read[] = [];
const sizesOf = ({ country, kinds, owed }: Read, ends: SizeEnds): SizesHere =>
  sizesHere(country, TAXONOMY, kinds, owed.kinds, ends);
const withFact = (
  read: Read,
  id: 'small_company_loans' | 'bank_loans_companies',
  value?: number,
) => {
  const { [factKey(id)]: own, ...others } = read.country.facts;
  const facts = value === undefined ? others : { ...others, [factKey(id)]: { ...own!, value } };
  return { ...read, country: { ...read.country, facts } };
};
const the = (iso3: string): Read => all.find(({ country }) => country.iso3 === iso3)!;
/** Every country and end that has two sizes. */
const withSizes = (): { read: Read; ends: SizeEnds; sizes: SizesHere; seen: string }[] =>
  all.flatMap(read =>
    ENDS.map(ends => ({
      read,
      ends,
      sizes: sizesOf(read, ends),
      seen: `${read.country.iso3}, ${Object.values(ends).join(', ')}`,
    })).filter(({ sizes }) => sizes.ratio !== undefined),
  );

beforeAll(async () => {
  const effects = await library.effects();
  const countries = await Promise.all((await places()).map(where => library.country(where)));
  all = countries
    .filter(({ cannotRun }) => !cannotRun)
    .map(country => {
      const start = prepare(country, readEffects(effects, country), TAXONOMY);
      const assumed = { ...CLOSING_ASSUMED, buildMonths: 24 };
      // As in a run: a kind whose accounts the closing rule refuses has no places.
      const kinds = closingOf(country, start, TAXONOMY, assumed).map(kind => {
        try {
          return kind && openPlacesOf(kind) && kind;
        } catch (error) {
          if (error instanceof NoSuchPlaces) {
            return undefined;
          }
          throw error;
        }
      });
      const split = splitHere(country, start, TAXONOMY);
      const sales = split.map(
        ({ ofSales }, s) => start.sectors.sales[s]! * (1 - ofSales) * start.gdp,
      );
      const complete = Object.keys(closingLacks(country, TAXONOMY)).length === 0;
      const { smallestStaff } = assumed;
      return {
        country,
        kinds,
        owed: owedHere(country, kinds, sales, { gdp: start.gdp, smallestStaff, complete }),
      };
    });
}, 120_000);

describe('small and large companies in a country', () => {
  // Accounting: what small companies owe in all kinds together is what the country says that they owe, landlords counted in.
  it('SH1 the debts of small companies add up to their part in the country, and those of both sizes to all', () => {
    const cases = withSizes();
    expect(cases.length).toBeGreaterThan(0);
    for (const { read, ends, sizes, seen } of cases) {
      const of = (id: 'small_company_loans' | 'bank_loans_companies' | 'company_debt'): number =>
        factOf(read.country, id)!.value;
      const byBanks = of('bank_loans_companies') / of('company_debt');
      const asked = of('small_company_loans') * (ends.bonds === 'as the loans' ? 1 : byBanks);
      let [small, large, sum] = [0, 0, 0];
      TAXONOMY.sectors.forEach(({ id }, s) => {
        const [own, kind, owed] = [sizes.kinds[s], read.kinds[s], read.owed.kinds[s]];
        if (own) {
          const both = bySize(kind!, owed!, own);
          small += own.smallSells > 0 ? both[0]!.owed.debts : 0;
          large += own.smallSells < 1 ? both.at(-1)!.owed.debts : 0;
          sum += owed!.debts;
        } else if (owed && OWES_ON_BUILDINGS.includes(id)) {
          const part = ends.landlords === 'as all others' ? asked : 0;
          small += part * owed.debts;
          large += (1 - part) * owed.debts;
          sum += owed.debts;
        }
      });
      expect((small + large) / sum, seen).toBeCloseTo(1, 12);
      if (!sizes.cut) {
        expect(small / sum, seen).toBeCloseTo(asked, 9);
      } else if (ends.bonds === 'as the loans' && ends.landlords === 'as all others') {
        // Cut from above, small ones owe less than was asked.
        expect(small / sum, seen).toBeLessThan(asked);
      }
    }
  });

  // Identity: where size makes no difference to debts, there is none.
  it('SH2 where small companies owe the part that they sell, both owe as much for a dollar in every kind', () => {
    const usa = the('USA');
    let [small, sum] = [0, 0];
    sizesOf(usa, LOANS).kinds.forEach((own, s) => {
      if (own) {
        small += usa.owed.kinds[s]!.debts * own.smallSells;
        sum += usa.owed.kinds[s]!.debts;
      }
    });
    const even = sizesOf(withFact(usa, 'small_company_loans', small / sum), LOANS);
    expect(even.ratio).toBeCloseTo(1, 9);
    for (const own of even.kinds) {
      expect(own?.smallOwes ?? 0).toBeCloseTo(own?.smallSells ?? 0, 9);
    }
  });

  // Accounting, for drawn kinds: the ratio that is found is the one that they were made with.
  it('SH3 the ratio gives back the one that the debts were made with', () => {
    const draw = random(SEED);
    for (let k = 0; k < 200; k++) {
      const ratio = Math.exp(8 * (draw() - 0.5));
      const kinds = Array.from({ length: 12 }, () => ({
        debts: draw(),
        smallSells: 0.05 + 0.9 * draw(),
      }));
      const all = kinds.reduce((sum, { debts }) => sum + debts, 0);
      const small = kinds.reduce((sum, { debts, smallSells }) => {
        const [ofSmall, ofLarge] = [ratio * smallSells, 1 - smallSells];
        return sum + (debts * ofSmall) / (ofSmall + ofLarge);
      }, 0);
      expect(debtRatio(kinds, small / all) / ratio, `seed ${SEED}, case ${k}`).toBeCloseTo(1, 9);
    }
    // Where only small companies sell they owe everything, so no ratio is small enough for half of it.
    expect(debtRatio([{ debts: 1, smallSells: 1 }], 0.5)).toBe(0);
    expect(debtRatio([{ debts: 1, smallSells: 0.5 }], 0)).toBe(0);
    expect(debtRatio([{ debts: 1, smallSells: 0.5 }], 1)).toBe(Infinity);
  });

  // Theory: a normal year is one that goes on. Who owes more interest than is left can't go on, and no lender gives that much.
  it('SH4 no size owes more interest than it has left, and an end where it would is cut', () => {
    for (const { read, sizes, seen } of withSizes()) {
      sizes.kinds.forEach((own, s) => {
        const [kind, owed] = [read.kinds[s], read.owed.kinds[s]];
        if (!own || !kind || !owed) {
          return;
        }
        const { followsSales, endsWithDoor, rent, debts } = kind.costs;
        const left = 1 - followsSales - endsWithDoor - rent;
        for (const one of bySize(kind, owed, own)) {
          expect(one.kind.costs.debts, `${seen}, ${TAXONOMY.sectors[s]!.id}`).toBeLessThanOrEqual(
            Math.max(left, debts) * (1 + 1e-9),
          );
        }
      });
    }
    // Small German companies owe most loans of banks. If they owed as much of the bonds, those that make cars couldn't pay.
    const [most, least] = [LOANS, ENDS[0]!].map(ends => sizesOf(the('DEU'), ends));
    expect([most!.cut, least!.cut]).toEqual([true, false]);
    expect(most!.ratio).toBeGreaterThan(least!.ratio!);
  });

  // Theory: a hair more debt changes what can be paid by a hair, so no country jumps from two sizes to another answer at the limit.
  it('SH5 at the limit a hair more debt changes the ratio by a hair', () => {
    const deu = the('DEU');
    const limit = sizesOf(deu, LOANS).ratio!;
    const at = (loans: number): SizesHere =>
      sizesOf(withFact(deu, 'small_company_loans', loans), LOANS);
    let [inside, outside] = [0.4, factOf(deu.country, 'small_company_loans')!.value];
    expect([at(inside).cut, at(outside).cut]).toEqual([false, true]);
    for (let turn = 0; turn < 40; turn++) {
      const middle = (inside + outside) / 2;
      [inside, outside] = at(middle).cut ? [inside, middle] : [middle, outside];
    }
    expect(at(inside - 1e-6).ratio! / limit).toBeCloseTo(1, 4);
    expect(at(outside + 1e-6).ratio! / limit).toBeCloseTo(1, 9);
    // As much as is left and no more, for one kind: at both limits one size pays exactly that in interest.
    const kind = deu.kinds.find(one => one !== undefined)!;
    const { followsSales, endsWithDoor, rent } = kind.costs;
    const left = 1 - followsSales - endsWithDoor - rent;
    const costs = { ...kind.costs, debts: left / 1.5 };
    const [low, high] = ratiosPaid(0.5, { costs });
    const owes = (ratio: number): number => (0.5 * ratio) / (0.5 * ratio + 0.5) / 0.5;
    expect([2 - owes(low), owes(high)].map(times => (times * costs.debts) / left)).toEqual([
      expect.closeTo(1, 12),
      expect.closeTo(1, 12),
    ]);
  });

  // Nothing is filled in.
  it('SH6 every country has two sizes, or names what is missing or can not be', () => {
    for (const read of all) {
      const known = read.kinds.some((kind, s) => kind && read.owed.kinds[s]);
      for (const ends of ENDS) {
        const { kinds, ratio, lacks, kindsLack, cannotPay } = sizesOf(read, ends);
        const why = [...lacks, ...cannotPay, ...Object.keys(kindsLack)];
        const seen = `${read.country.iso3}, ${Object.values(ends).join(', ')}`;
        expect(
          kinds.some(own => own !== undefined),
          seen,
        ).toBe(ratio !== undefined);
        expect(ratio !== undefined || why.length > 0 || !known, seen).toBe(true);
        TAXONOMY.sectors.forEach(({ id }, s) => {
          if (OWES_ON_BUILDINGS.includes(id) || kindsLack[id]) {
            expect(kinds[s], `${seen}, ${id}`).toBeUndefined();
          }
        });
      }
    }
    expect(sizesOf(the('IND'), LOANS).lacks).toEqual(['small_company_loans']);
    const estonia = the('EST');
    expect(estonia.owed.lenders).toBe(true);
    const unsplit = sizesOf(estonia, { ...LOANS, landlords: 'as all others' });
    expect(unsplit.lacks).toEqual([]);
    expect(unsplit.ratio).toBeUndefined();
    expect(unsplit.cannotPay).toContain('legal_account');
    // Without interest by industry there is no allocation of the country's debts.
    const missing = {
      ...estonia.owed,
      lenders: false,
      kinds: estonia.owed.kinds.map(kind => kind && { ...kind, debts: 0 }),
    };
    expect(sizesOf({ ...estonia, owed: missing }, LOANS).lacks).toEqual(['company_cost_interest']);
  });

  it('SH6 a sector with only one size can rule out every national debt split', () => {
    const usa = the('USA');
    const ends = { ...LOANS, landlords: 'as all others' as const };
    for (const share of [0, 1]) {
      const facts = { ...usa.country.facts };
      for (const { id } of TAXONOMY.sectors) {
        const key = factKey('sales_of_large_companies', id);
        const row = facts[key] ?? factOf(usa.country, 'staff_in_large_companies', id);
        if (row) {
          facts[key] = { ...row, value: share };
        }
      }
      const result = sizesOf({ ...usa, country: { ...usa.country, facts } }, ends);
      expect(result.ratio).toBeUndefined();
      expect(result.cannotPay.length).toBeGreaterThan(0);
      expect(result.kinds.every(kind => kind === undefined)).toBe(true);
    }
  });

  it('SH7 without a fact nothing is split, and banks that lent more than all debts count only where they are read', () => {
    const usa = the('USA');
    expect(sizesOf(withFact(usa, 'small_company_loans'), LOANS)).toMatchObject({
      lacks: ['small_company_loans'],
    });
    const more = withFact(
      usa,
      'bank_loans_companies',
      1.1 * factOf(usa.country, 'company_debt')!.value,
    );
    expect(sizesOf(more, ENDS[0]!)).toMatchObject({ lacks: ['bank_loans_companies'] });
    expect(sizesOf(more, LOANS).ratio).toBe(sizesOf(usa, LOANS).ratio);
  });

  // The rule for places takes both sizes wherever it takes the kind as one.
  it('SH8 the closing rule refuses no size in any country, at any end', () => {
    for (const { read, sizes, seen } of withSizes()) {
      sizes.kinds.forEach((own, s) => {
        if (own) {
          for (const { kind } of bySize(read.kinds[s]!, read.owed.kinds[s]!, own)) {
            expect(() => openPlacesOf(kind), `${seen}, ${TAXONOMY.sectors[s]!.id}`).not.toThrow();
          }
        }
      });
    }
  }, 300_000);
});
