/**
 * What a place of each kind of business costs, read from the facts of every country that has them. The rule itself is proved in
 * openPlaces.test.ts, see docs/model/closing.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factKey, factOf, type Country } from '../../contract';
import { closingLacks, closingOf, type ClosingAssumed } from '../model/closingOf';
import { readEffects } from '../model/effects';
import { beginOpenPlaces } from '../model/openPlaces';
import { OWN_CAPITAL } from '../model/ownWork';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const ASSUMED: ClosingAssumed = {
  smallestStaff: 0.4,
  newLuck: 0.2,
  lasts: 0.62,
  buildMonths: 24,
};
const GROUPS = 8;

async function startOf(country: Country) {
  return prepare(country, readEffects(await library.effects(), country), TAXONOMY);
}
/** The same country with other facts. */
const withFacts = (country: Country, change: Readonly<Record<string, number>>): Country => ({
  ...country,
  facts: {
    ...country.facts,
    ...Object.fromEntries(
      Object.entries(change).map(([key, value]) => [
        key,
        { ...country.facts[factKey('employers_closing', 'retail')]!, value },
      ]),
    ),
  },
});

describe('what a place costs in a country', () => {
  // A budget: the places pay their employees what the accounts say, and who works alone earns the rest of all income from work.
  // What they sell depends on the machines and buildings that they have, so it holds at both ends of that.
  it.each(OWN_CAPITAL)(
    'CF1 the staff of all places is paid what the accounts say, on what the places sell: %s',
    async ownCapital => {
      const usa = await library.country('USA');
      const { sectors, gdp } = await startOf(usa);
      let looked = 0;
      closingOf(usa, { sectors, gdp }, TAXONOMY, { ...ASSUMED, ownCapital }).forEach((kind, s) => {
        if (!kind) {
          return;
        }
        const all = Array.from(
          { length: GROUPS },
          (_, g) => sectors.jobs[s * GROUPS + g]! * sectors.pay[s * GROUPS + g]!,
        ).reduce((sum, one) => sum + one, 0);
        const alone = Math.max(0, all / gdp - sectors.paid[s]!);
        // With as many machines for each dollar of pay as places have they sell as much for it too. With none, just what they earn.
        const theirs =
          ownCapital === 'alike' ? alone / (all / gdp) : alone / sectors.valueAdded[s]!;
        const sold = sectors.sales[s]! * (1 - theirs);
        const staff = (kind.costs.endsWithDoor / ASSUMED.smallestStaff) * sold;
        expect(staff + alone, TAXONOMY.sectors[s]!.id).toBeCloseTo(all / gdp, 9);
        looked++;
      });
      expect(looked).toBeGreaterThan(20);
    },
  );

  // Whoever has the facts can use the rule. Only accounts that leave places nothing are refused: work takes all that the kind adds.
  it('CF2 no kind in any country with the facts is refused, but where work takes all it adds', async () => {
    const wrong: string[] = [];
    let accepted = 0;
    for (const where of await places()) {
      const country = await library.country(where);
      closingOf(country, await startOf(country), TAXONOMY, ASSUMED).forEach((kind, s) => {
        if (!kind) {
          return;
        }
        const { followsSales, endsWithDoor, rent } = kind.costs;
        try {
          expect(beginOpenPlaces(kind).spread).toBeGreaterThan(0);
          accepted++;
        } catch {
          if (followsSales + endsWithDoor + rent < 0.999) {
            wrong.push(`${where} ${TAXONOMY.sectors[s]!.id}`);
          }
        }
      });
    }
    expect(wrong).toEqual([]);
    expect(accepted).toBeGreaterThan(20);
  });

  it('CF3 names what a country lacks, also a kind with nobody in it, and uses the rule for none of them', async () => {
    const usa = await library.country('USA');
    expect(closingLacks(usa, TAXONOMY).retail).toBeUndefined();
    const empty = withFacts(usa, { [factKey('employment_by_sector', 'retail')]: 0 });
    expect(closingLacks(empty, TAXONOMY).retail).toEqual(['employment_by_sector']);
    const without: Country = { ...usa, facts: { ...usa.facts } };
    delete (without.facts as Record<string, unknown>)[factKey('cash_months', 'retail')];
    expect(closingLacks(without, TAXONOMY).retail).toEqual(['cash_months']);
    const retail = TAXONOMY.sectors.findIndex(({ id }) => id === 'retail');
    for (const country of [empty, without]) {
      expect(closingOf(country, await startOf(country), TAXONOMY, ASSUMED)[retail]).toBeUndefined();
    }
    // The state and the banks follow other rules, so they lack nothing here.
    expect(closingLacks(usa, TAXONOMY).public_admin).toBeUndefined();
    expect(factOf(usa, 'employers_closing', 'public_admin')).toBeUndefined();
  });
});
