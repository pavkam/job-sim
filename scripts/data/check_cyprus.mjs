// Independent calculation. Reuse the two permitted public downloads made by
// tax_cyprus.mjs, never its reader, rounded steps or salary functions.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { review } from './lib/review-edition.mjs';
const read = file => JSON.parse(readFileSync('data/raw/tax_laws/' + file, 'utf8'));
const pay = read('CY_worker.json');
const [, fx] = read('CYP_rate.json');
assert.deepEqual(pay.id, ['freq', 'currency', 'estruct', 'ecase', 'geo', 'time']);
assert.deepEqual(pay.size, [1, 1, 6, 13, 1, 1]);
for (const [id, code] of Object.entries({ geo: 'CY', time: '2025', freq: 'A', currency: 'NAC' })) {
  assert.equal(pay.dimension[id].category.index[code], 0);
}
const { estruct, ecase } = pay.dimension;
const figure = (label, level) =>
  pay.value[13 * estruct.category.index[label] + ecase.category.index['P1_NCH_AW' + level]];
const reference = figure('GRS', 100);
assert(
  fx.length === 1 &&
    fx[0].countryiso3code === 'CYP' &&
    fx[0].date === '2025' &&
    fx[0].indicator.id === 'PA.NUS.FCRF',
);
const insuranceLimit = 5551 * 12;
const healthLimit = 180000;
const taxable = gross =>
  gross - 0.088 * Math.min(insuranceLimit, gross) - 0.0265 * Math.min(healthLimit, gross);
const above = (net, limit) => Math.max(0, net - limit);
for (const level of [50, 67, 80, 100, 125, 167]) {
  const gross = figure('GRS', level);
  const net = taxable(gross);
  const expected =
    0.2 * above(net, 19500) + 0.05 * (above(net, 28000) + above(net, 36300) + above(net, 60000));
  const employer =
    gross * 0.02 + Math.min(insuranceLimit, gross) * 0.105 + Math.min(healthLimit, gross) * 0.029;
  for (const [label, amount] of [
    ['NET', net - expected],
    ['TAX', expected],
    ['SOC', gross - net],
    ['TOTAL', gross + employer],
    ['FAM', 0],
  ]) {
    assert(Math.abs(figure(label, level) - amount) < 0.011, 'Eurostat ' + label + ' at ' + level);
  }
}
const contributions = [0, insuranceLimit, healthLimit];
// At €60,000 of taxable income insurance is already capped, health still accrues.
const levels = [
  0,
  19500 / 0.8855,
  28000 / 0.8855,
  36300 / 0.8855,
  insuranceLimit,
  (60000 + insuranceLimit * 0.088) / 0.9735,
  healthLimit,
];
assert(Math.abs(taxable(levels[5]) - 60000) < 1e-8);
const steps = {
  income_tax_from: levels,
  income_tax_rate: [
    0,
    0.2 * 0.8855,
    0.25 * 0.8855,
    0.3 * 0.8855,
    0.3 * 0.9735,
    0.35 * 0.9735,
    0.35,
  ],
  worker_contribution_from: contributions,
  worker_contribution_rate: [0.088 + 0.0265, 0.0265, 0],
  company_contribution_from: contributions,
  company_contribution_rate: [0.105 + 0.029 + 0.02, 0.029 + 0.02, 0.02],
};
const audit = await review(['tax_average_pay', ...Object.keys(steps)]);
audit.add(
  audit.known('CYP', 'tax_average_pay'),
  Math.round(reference / fx[0].value),
  'The 2025 gross pay of the modelled single worker without children at 100% in earn_nt_net divided by the World Bank annual rate for Cyprus.',
);
for (const [indicator, values] of Object.entries(steps)) {
  values.forEach((value, i) => {
    const unit = indicator.endsWith('_from') ? value / reference : value;
    const row = audit.known('CYP', indicator, 's' + (i + 1));
    assert.equal(row.year, '2025');
    audit.add(
      row,
      Number(unit.toFixed(6)),
      'Checked from the 2025 rule with separate insurance and health ceilings. The first six Eurostat pay points match independently. They do not reach the insurance ceiling or the top bracket.',
    );
  });
}
assert.equal(audit.checks.length, 27);
console.log('Recalculated 27 Cyprus entries and matched six Eurostat pay examples');
await audit.save();
