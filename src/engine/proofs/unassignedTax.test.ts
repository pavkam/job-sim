/**
 * What a run would do if the income tax without a known payer were taken from people or from companies. Suppositions only: the app keeps it
 * in other taxes. docs/research/unallocated_income.md has the same calculation by hand.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { type Headings, worked } from '../../../scripts/data/lib/tax/unassigned.ts';
import { emptyScenario, type Fact, factOf, type FactKey, TAX_IDS } from '../../contract';
import { readEffects } from '../model/effects';
import { simulate } from '../model/run';
import { prepare } from '../model/start';
import { normalTaxation } from '../model/taxation';
import { assign, type Way, WAYS } from '../model/unassignedTax';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const json = (path: string): unknown => JSON.parse(readFileSync(join(ROOT, path), 'utf8'));
const { library } = openProofs(path => Promise.resolve(json(join('public/data', path))));
const { rows } = json('scripts/data/lib/tax/headings.json') as { rows: readonly Headings[] };

async function trial(iso3: string, way: Way) {
  const country = await library.country(iso3);
  const numbers = worked(rows.find(row => row.iso3 === iso3)!)!;
  const amount = factOf(country, 'tax_revenue')!.value * numbers.ofAll;
  const before = Object.fromEntries(
    TAX_IDS.map(id => [id, factOf(country, 'tax_by_type', id)?.value ?? 0]),
  ) as Record<(typeof TAX_IDS)[number], number>;
  const given = { amount, byPeople: numbers.byPeople };
  const assigned = assign(before, given, way);
  const facts: Record<FactKey, Fact> = { ...country.facts };
  for (const id of TAX_IDS) {
    const key: FactKey = `tax_by_type:${id}`;
    const own = facts[key];
    if (own) {
      facts[key] = { ...own, value: assigned.taxes[id] };
    }
  }
  const changed = { ...country, facts };
  const effects = await library.effects();
  const start = prepare(changed, readEffects(effects, changed), TAXONOMY);
  const run = simulate(changed, emptyScenario(iso3, 2027, 2028), effects, TAXONOMY);
  return { amount, before, ...assigned, start, run };
}

describe('income tax without a known payer, tried four ways', () => {
  // Percentage points of GDP: what moves, and what more is lost when profits alone fall by a tenth, before the limit.
  it.each([
    ['ECU', 2.566, 0.236],
    ['ZMB', 2.245, 0.1],
    ['BRA', 2.109, 0.112],
    ['CHL', 0.9331, 0.061],
  ])('gives the numbers of the note for %s', async (iso3, move, loss) => {
    const { amount, before } = await trial(iso3, 'kept');
    const { byPeople } = worked(rows.find(row => row.iso3 === iso3)!)!;
    expect(100 * amount).toBeCloseTo(move, 2);
    const lost = (more: number): number =>
      -normalTaxation({ brings: { ...before, profit: before.profit + more }, onPay: 0 }).onProfits(
        -0.1,
      );
    expect(100 * (lost(amount * (1 - byPeople)) - lost(0))).toBeCloseTo(loss, 3);
    expect(100 * (lost(amount) - lost(0))).toBeCloseTo(move / 10, 3);
  });

  it('reports what other taxes cannot give in Ecuador and Chile, and nothing elsewhere', async () => {
    const left = await Promise.all(
      ['ECU', 'CHL', 'ZMB', 'BRA'].map(async iso3 => 100 * (await trial(iso3, 'companies')).left),
    );
    expect(left[0]).toBeCloseTo(0.00042, 5);
    expect(left[1]).toBeGreaterThan(0.01);
    expect(left[2]).toBeCloseTo(0, 4);
    expect(left[3]).toBeCloseTo(0, 4);
  });

  it.each(['ECU', 'ZMB', 'BRA'])(
    'leaves taxes and the balance of %s at the start as they were',
    async iso3 => {
      const kept = await trial(iso3, 'kept');
      for (const way of WAYS) {
        const { start, run, toCompanies, toPeople } = await trial(iso3, way);
        const at = (id: keyof typeof run.metrics): number => run.metrics[id].baseline;
        const was = (id: keyof typeof run.metrics): number => kept.run.metrics[id].baseline;
        for (const id of ['taxRevenue', 'budgetBalance', 'gdp', 'profits'] as const) {
          expect(at(id) / was(id), `${way} ${id}`).toBeCloseTo(1, 6);
        }
        // What owners keep after tax falls by what companies are taken to pay.
        const gdp = was('gdp');
        const owners = (run.metrics.profits.baseline - at('taxOnProfits')) / gdp;
        const ownersWere = (was('profits') - was('taxOnProfits')) / gdp;
        expect(owners - ownersWere, way).toBeCloseTo(-toCompanies, 5);
        // Pay bears no more than what people are taken to pay, and never more than the engine's limit.
        const more = (start.payTax.total - kept.start.payTax.total) / gdp;
        expect(more, way).toBeGreaterThanOrEqual(-1e-9);
        expect(more, way).toBeLessThanOrEqual(toPeople + 1e-6);
        expect(start.payTax.total, way).toBeLessThanOrEqual(0.95 * start.labourIncome);
      }
    },
  );

  it('asks more of interest only where people are taken to pay', async () => {
    const onInterest = async (way: Way): Promise<number> => {
      const { taxes } = await trial('ECU', way);
      return normalTaxation({ brings: taxes, onPay: 0 }).onInterest(1, 1);
    };
    const kept = await onInterest('kept');
    expect(await onInterest('companies')).toBeCloseTo(kept, 12);
    expect(await onInterest('as the known part')).toBeGreaterThan(kept);
    expect(await onInterest('people')).toBeGreaterThan(await onInterest('as the known part'));
  });
});
