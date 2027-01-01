/**
 * What each kind of business pays at the start: what its own accounts say, adding up to all income from work and to what each group
 * earns. Equations: docs/model/equations.md, F0.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, GROUP_IDS, type IndicatorId } from '../../contract';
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
      const basic = TAXONOMY.sectors.map(({ id }) =>
        Math.max(0, factOf(country, 'sector_value_added', id)!.value),
      );
      const accounts = TAXONOMY.sectors.map(({ id }, s) => {
        const people = jobs.some((_, g) => sectors.jobs[s * GROUPS + g]! > 0);
        const wages = people ? factOf(country, 'sector_pay_share', id)!.value * basic[s]! : 0;
        expect(sectors.paid[s], iso3 + ' ' + id).toBeCloseTo(wages, 12);
        return wages;
      });
      // Where the accounts hold more pay than all income from work, all kinds pay less in the same proportion.
      const part = Math.min(1, labourIncome / gdp / accounts.reduce((a, b) => a + b, 0));
      accounts.forEach((own, s) => {
        const { id } = TAXONOMY.sectors[s]!;
        expect(paid[s]! / gdp, `${iso3} ${id}`).toBeGreaterThan(own * part - 1e-4);
        expect(paid[s]! / gdp, `${iso3} ${id}`).toBeLessThan(Math.max(own, basic[s]!) + 1e-4);
      });
    }
  }, 60_000);

  // Theory: who works alone could earn as much elsewhere, and so could the money in the tools. Where a kind can't pay both, both get the
  // same part of what they ask (F0).
  it('F0 give own work and machines the same part where they can’t be paid in full', async () => {
    const effects = await library.effects();
    let shared = 0;
    let contradict = 0;
    for (const iso3 of await places()) {
      const country = await library.country(iso3);
      const { sectors, gdp, income, labourIncome } = prepare(
        country,
        readEffects(effects, country),
        TAXONOMY,
      );
      // The accounts of some countries already hold more pay of employees than all income from work, and leave nothing to share.
      if (labourIncome / gdp <= sectors.paid.reduce((a, b) => a + b, 0)) {
        contradict += 1;
        continue;
      }
      const of = (id: IndicatorId, kind?: string) =>
        (kind === undefined ? factOf(country, id) : factOf(country, id, kind))?.value;
      const borrowed = of('company_capital_borrowed')!;
      const asked =
        of('safe_return')! +
        (1 - borrowed) * of('owners_ask_for_risk')! +
        borrowed * of('lenders_ask_for_risk')!;
      const capital = TAXONOMY.sectors.map(
        ({ id }, s) => sectors.valueAdded[s]! * (of('capital_per_value_added', id) ?? 0),
      );
      const scale = of('business_capital_to_gdp')! / capital.reduce((a, b) => a + b, 0);
      const kinds = TAXONOMY.sectors.map(({ id }, s) => {
        const people = (each: (at: number, g: number) => number) =>
          GROUP_IDS.reduce((sum, _id, g) => sum + each(s * GROUPS + g, g), 0) / gdp;
        return {
          id,
          own: people(at => sectors.jobs[at]! * sectors.pay[at]!) - sectors.paid[s]!,
          alike:
            (of('sector_self_employed_share', id) ?? 0) *
            people((at, g) => sectors.jobs[at]! * income[g]!),
          left: Math.max(0, of('sector_value_added', id)!) - sectors.paid[s]!,
          cost: capital[s]! * scale * ((of('depreciation_rate') ?? 0) + asked),
        };
      });
      const alone = kinds.filter(({ alike, left }) => alike > 1e-5 && left > 1e-5);
      const times = Math.max(...alone.map(({ own, alike }) => own / alike));
      alone.forEach(({ id, own, alike, left, cost }) => {
        const both = times * alike + cost;
        shared += both > left ? 1 : 0;
        const fair = both > left ? (left * times * alike) / both : times * alike;
        expect(Math.abs(own - fair), `${iso3} ${id}`).toBeLessThan(2e-4);
      });
    }
    expect(shared).toBeGreaterThan(100);
    expect(contradict).toBeLessThan(30);
  }, 60_000);
});
