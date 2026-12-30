/**
 * What each kind of business pays at the start: what its own accounts say, adding up to all income from work and to what each group
 * earns. Equations: docs/model/equations.md, F0.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, GROUP_IDS } from '../../contract';
import { readEffects } from '../model/effects';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

const GROUPS = GROUP_IDS.length;

describe('companies', () => {
  // Accounting: all income from work is paid by some kind of business, and no kind pays its employees less than its accounts say (F0).
  it('F0 pay at the start what their own accounts say, in every country', async () => {
    const effects = await library.effects();
    for (const iso3 of await places()) {
      const country = await library.country(iso3);
      const { sectors, jobs, income, labourIncome, gdp } = prepare(
        country,
        readEffects(effects, country),
        TAXONOMY,
      );
      const paid = TAXONOMY.sectors.map((_, s) =>
        jobs.reduce(
          (sum, _people, g) => sum + sectors.jobs[s * GROUPS + g]! * sectors.pay[s * GROUPS + g]!,
          0,
        ),
      );
      expect(paid.reduce((a, b) => a + b, 0) / labourIncome, iso3).toBeCloseTo(1, 9);
      jobs.forEach((people, g) => {
        const all = TAXONOMY.sectors.reduce(
          (sum, _, s) => sum + sectors.jobs[s * GROUPS + g]! * sectors.pay[s * GROUPS + g]!,
          0,
        );
        expect(
          Math.abs(all - people * income[g]!) / labourIncome,
          `${iso3} group ${g}`,
        ).toBeLessThan(1e-9);
      });
      const accounts = TAXONOMY.sectors.map(({ id }, s) =>
        paid[s]! > 0 ? factOf(country, 'sector_pay_share', id)!.value * sectors.valueAdded[s]! : 0,
      );
      // Where the accounts hold more pay than all income from work, all kinds pay less in the same proportion.
      const part = Math.min(1, labourIncome / gdp / accounts.reduce((a, b) => a + b, 0));
      accounts.forEach((own, s) => {
        const { id } = TAXONOMY.sectors[s]!;
        expect(paid[s]! / gdp, `${iso3} ${id}`).toBeGreaterThan(own * part - 1e-4);
        expect(paid[s]! / gdp, `${iso3} ${id}`).toBeLessThan(
          Math.max(own, sectors.valueAdded[s]!) + 1e-4,
        );
      });
    }
  }, 60_000);
});
