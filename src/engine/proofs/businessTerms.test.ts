import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, METRIC_IDS, type Run } from '../../contract';
import { fundHere } from '../model/fundHere';
import { readFacts } from '../model/readFacts';
import type { NewRules } from '../model/simulation';
import { aiStory, apart, openProofs } from './cases';

const root = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(root, 'public/data', path), 'utf8')) as unknown),
);

const closing: NewRules = { closing: 'whole places', ownWork: 'nobody lays them off' };
const credit = { months: 2, share: 0.5, loss: 0.6 };
const contracts: NewRules = {
  ...closing,
  businessTerms: { rent: 'by occupancy', supplierCredit: credit },
};
function sameSeries(run: Run, other: Run) {
  for (const id of METRIC_IDS) {
    expect(run.metrics[id].values, id).toEqual(other.metrics[id].values);
  }
}

describe('supplier credit and rent', () => {
  it('only uses the terms in a run that closes businesses', async () => {
    const story = emptyScenario('USA', 2027, 2028);
    await expect(
      runOf(story, undefined, { businessTerms: { supplierCredit: credit } }),
    ).rejects.toThrow(/whole places/);
    await expect(
      runOf(story, undefined, {
        ...closing,
        businessTerms: { supplierCredit: { ...credit, months: 0 } },
      }),
    ).rejects.toThrow(/payment term/);
    const original = await runOf(story, undefined, closing);
    expect(original.places!.contracts).toBeUndefined();
    const run = await runOf(story, undefined, contracts);
    const lines = Object.values(run.places!.contracts!);
    expect(lines.length).toBeGreaterThan(0);
    for (const line of lines) {
      for (const field of ['paying', 'asking'] as const) {
        expect(line[field].every(v => Math.abs(v - 1) < 1e-10)).toBe(true);
      }
      for (const field of ['leftUnpaid', 'lostOnBills', 'rentSaved'] as const) {
        expect(
          line[field].every(v => Math.abs(v) < 1e-12 * run.metrics.gdp.baseline),
          field,
        ).toBe(true);
      }
    }
  });

  it.each(['USA', 'GBR'])(
    'balances every unpaid bill in %s and changes current rents only as leases renew',
    async where => {
      const run = await runOf(aiStory(where), undefined, contracts);
      const lines = Object.values(run.places!.contracts!);
      let invoices = 0;
      let saving = 0;
      let different = 0;
      for (let m = 1; m <= run.months; m++) {
        const left = lines.reduce((v, row) => v + row.leftUnpaid[m]!, 0);
        const lost = lines.reduce((v, row) => v + row.lostOnBills[m]!, 0);
        expect(apart(left, lost, run.metrics.gdp.baseline)).toBeLessThan(1e-12);
        invoices += lost;
        for (const row of lines) {
          const quote = row.asking[m - 1]!;
          const old = row.paying[m - 1]!;
          const price = row.paying[m]!;
          if (!(price >= Math.min(quote, old) - 1e-12 && price <= Math.max(quote, old) + 1e-12)) {
            throw new Error(
              'Unexpired leases or the last quoted price should set rent in month ' + String(m),
            );
          }
          if (row.asking[m]! < price - 1e-7) {
            different++;
          }
          saving += row.rentSaved[m]!;
        }
      }
      expect(invoices).toBeGreaterThan(0);
      expect(saving).toBeGreaterThan(0);
      expect(different).toBeGreaterThan(0);
    },
  );

  it('does not turn a bill recovered in full into lost sales or bank losses', async () => {
    const story = aiStory('USA');
    const before = await runOf(story, undefined, closing);
    const after = await runOf(story, undefined, {
      ...closing,
      businessTerms: { supplierCredit: { ...credit, loss: 0 } },
    });
    sameSeries(after, before);
    expect(after.places!.lost.banks).toEqual(before.places!.lost.banks);
    expect(
      Object.values(after.places!.contracts!).every(row => row.lostOnBills.every(v => v === 0)),
    ).toBe(true);
  });
});

describe('treasury savings', () => {
  it('does not spend a missing balance and leaves a named gap', async () => {
    const country = await library.country('NOR');
    const { swf_assets_share_gdp: removed, ...facts } = country.facts;
    expect(removed).toBeDefined();
    const inputs = readFacts({ ...country, facts });
    expect(fundHere(inputs, 100, 20, 12)).toBeUndefined();
    expect(inputs.gaps().some(gap => gap.indicator === 'swf_assets_share_gdp')).toBe(true);
  });
  it('only the fraction held abroad comes back through the foreign exchange market', async () => {
    const country = await library.country('NOR');
    const own = readFacts(country);
    const fund = fundHere(own, 100, 20, 24)!;
    for (let m = 1; m <= 24; m++) {
      const paid = fund.settle(m, 4, 0);
      expect(fund.record.budgetFeels[m]! + paid).toBeCloseTo(4, 11);
      expect(fund.releasedAbroad(m)).toBeCloseTo(paid * own.need('swf_abroad_share'), 11);
      expect(fund.record.size[m]).toBeGreaterThanOrEqual(0);
    }
  });
});
