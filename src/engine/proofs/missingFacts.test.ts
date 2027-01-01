import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { emptyScenario, factKey, type Country, type IndicatorId } from '../../contract';
import { beginRun } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { NEW_RULES, openProofs } from './cases';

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
