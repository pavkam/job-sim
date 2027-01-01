import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import {
  emptyScenario,
  factKey,
  METRIC_IDS,
  type Country,
  type IndicatorId,
  type Run,
} from '../../contract';
import { explainRun } from '../explain';
import { beginRun } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { NEW_RULES, openProofs, aiStory, PAY_ENDS } from './cases';

const { library, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const scenario = emptyScenario('USA', 2027, 2027);

function without(country: Country, id: IndicatorId, ...categories: string[]) {
  const facts = { ...country.facts };
  const key = factKey(id, ...categories);
  expect(facts[key], key).toBeDefined();
  delete facts[key];
  return { ...country, facts };
}

it('each missing input either stops the calculation by name or names what replaced it', async () => {
  const usa = await library.country('USA');
  for (const id of [
    'workforce',
    'gdp',
    'public_debt',
    'average_pay',
    'business_capital_to_gdp',
  ] as const) {
    await expect(runOf(scenario, without(usa, id))).rejects.toThrow('USA has no ' + id);
  }
  await expect(runOf(scenario, without(usa, 'capital_per_value_added', 'agri'))).rejects.toThrow(
    'USA has no capital_per_value_added agri',
  );
  for (const [id, ...category] of [
    ['policy_rate'],
    ['policy_rate_abroad'],
    ['benefit_right_after_job_loss'],
    ['employment_by_occupation', 'farm_market'],
    ['tax_average_pay'],
    ['household_loans_moving_rate'],
    ['home_loans_set_anew'],
    ['short_of_money_owe_home_loans'],
    ['short_of_money_owe_other_loans'],
    ['group_by_sector', 'agri', 'farming'],
    ['exports_billed_in', 'USD'],
    ['investment_income_received_share_gdp', 'all'],
    ['investment_income_paid_share_gdp', 'all'],
    ['depreciation_rate'],
    ['dwellings_stock'],
    ['dwellings_wear'],
    ['profit_received_abroad'],
    ['remittances_in_share_gdp'],
    ['remittances_out_share_gdp'],
    ['debt_maturity'],
    ['inflation_expected'],
    ['consumption_import_share'],
    ['machine_import_share'],
    ['sector_inputs', 'agri', 'agri'],
    ['public_debt_held_by', 'banks'],
    ['trend_growth_real'],
    ['foreign_assets_share_gdp', 'all'],
    ['population_by_age', '65_plus'],
  ] as const) {
    const run = await runOf(scenario, without(usa, id, ...category), NEW_RULES[0]);
    expect(
      run.factGaps?.map(gap => gap.indicator),
      id,
    ).toContain(id);
  }
});

it('a reported zero and a missing number give the same lower bound but only the missing number is marked', async () => {
  const usa = await library.country('USA');
  const absent = without(usa, 'depreciation_rate');
  const zero = {
    ...usa,
    facts: { ...usa.facts, depreciation_rate: { ...usa.facts.depreciation_rate!, value: 0 } },
  };
  const [unreported, reported] = await Promise.all(
    [absent, zero].map(country => runOf(scenario, country, NEW_RULES[0])),
  );
  expect(unreported!.factGaps?.filter(gap => gap.indicator === 'depreciation_rate')).toEqual([
    { indicator: 'depreciation_rate', instead: 0 },
  ]);
  expect(reported!.factGaps?.some(gap => gap.indicator === 'depreciation_rate')).toBe(false);
  expect(reported!.metrics).toEqual(unreported!.metrics);
});

it('a cached start keeps its missing data without leaking the assumptions of a different scenario', async () => {
  const usa = without(
    without(await library.country('USA'), 'depreciation_rate'),
    'remittances_in_share_gdp',
  );
  const effects = await library.effects();
  const live = beginRun(usa, scenario, effects, TAXONOMY);
  const next = await runOf(scenario, usa, NEW_RULES[0]);
  for (let m = 1; m <= next.months; m++) {
    live.step(m);
  }
  const gaps = live.finish().factGaps!.map(gap => gap.indicator);
  expect(gaps).toContain('depreciation_rate');
  expect(gaps).not.toContain('remittances_in_share_gdp');
  expect(next.factGaps?.map(gap => gap.indicator)).toContain('remittances_in_share_gdp');
});

it('an incomplete bracket cannot silently remove the rest of the tax schedule', async () => {
  const country = await library.country('USA');
  for (const id of [
    'income_tax_from',
    'income_tax_rate',
    'worker_contribution_rate',
    'company_contribution_from',
  ] as const) {
    await expect(runOf(scenario, without(country, id, 's1'))).rejects.toThrow(id);
  }
  await expect(runOf(scenario, without(country, 'income_tax_rate', 's2'))).rejects.toThrow(
    'income_tax_rate',
  );
});

it('uses and describes effective rates when a whole contribution schedule is absent', async () => {
  const full = await library.country('USA');
  const facts = Object.fromEntries(
    Object.entries(full.facts).filter(([key]) => !key.startsWith('company_contribution_')),
  );
  const country = { ...full, facts };
  const effects = await library.effects();
  const sources = { records: await library.records('USA'), library: await library.sources() };
  for (const where of [country, full]) {
    const run = await runOf(scenario, where);
    const why = explainRun(
      where,
      run,
      {
        kind: 'simulated',
        scenario,
        month: 12,
        figure: { of: 'metric', id: 'taxOnPay' },
      },
      effects,
      sources,
    );
    expect(run.factGaps?.some(gap => gap.indicator === 'company_contribution_from') ?? false).toBe(
      where === country,
    );
    expect(why.facts.some(row => row.indicator === 'income_tax_from')).toBe(where === full);
    expect(why.limits.includes('steps of the law')).toBe(where === full);
    expect(why.effects.some(row => row.id === 'tax_elasticity')).toBe(where === country);
  }
});

it('a missing pay share cannot keep the search for viable companies running indefinitely', async () => {
  const br = without(await library.country('BRA'), 'sector_pay_share', 'agri');
  const run = await runOf({ ...aiStory('BRA'), to: 2027 }, br, {
    ...NEW_RULES[0],
    skillLoss: 'as fewer offers',
    trust: 'stated aim',
    state: 'late',
    hiring: 'where customers wait',
    closing: 'whole places',
    letting: 'by the law',
    payOfWork: PAY_ENDS[0]!,
    housing: { value: 'rents and rates', building: 'stock and value' },
    homeReference: 'by law',
  });
  expect(run.factGaps?.some(gap => gap.indicator === 'sector_pay_share')).toBe(true);
  expect(run.metrics.gdp.values.every(Number.isFinite)).toBe(true);
}, 30000);

it('removing a record for each indicator read by a live run leaves no unexplained change', async () => {
  const country = await library.country('USA');
  const story = { ...aiStory('USA'), to: 2027 };
  const touched = new Map<string, string>();
  const facts = new Proxy(country.facts, {
    get(target, key: string) {
      const value = target[key];
      const id = key.split(':')[0]!;
      if (value !== undefined && !touched.has(id)) {
        touched.set(id, key);
      }
      return value;
    },
  });
  const reference = await runOf(story, { ...country, facts });
  expect(touched.size).toBeGreaterThan(100);
  const differs = (a: Float64Array, b: Float64Array) => a.some((n, i) => n !== b[i]);
  for (const [id, key] of touched) {
    const missing = { ...country.facts };
    delete missing[key];
    let actual: Run;
    try {
      actual = await runOf(story, { ...country, facts: missing });
    } catch (error) {
      expect(String(error), key).toContain(id);
      continue;
    }
    if (
      actual.factGaps?.some(gap => gap.indicator === id) ||
      actual.money?.missing?.some(fact => fact === id)
    ) {
      continue;
    }
    const moved = METRIC_IDS.filter(metric =>
      differs(actual.metrics[metric].values, reference.metrics[metric].values),
    );
    expect(moved, key).toEqual([]);
    expect(actual.money?.priceLevel.values, key).toEqual(reference.money?.priceLevel.values);
  }
}, 60000);
