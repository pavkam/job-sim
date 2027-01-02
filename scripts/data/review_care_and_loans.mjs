// Compare the CMS payer file from the service totals down, separately from
// care_funding.mjs, which adds all thirteen public payers. The 2024 figures
// are a check on the column positions before using 2025.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { review } from './lib/review-edition.mjs';
const table = readFileSync(process.env.NHE_CSV ?? 'data/raw/care/NHE2025.csv', 'latin1')
  .split(/\r?\n/)
  .map(line => parseLine(line).map(x => x.trim()));
const fields = [
  'state_pays_with_insurance',
  'employment_by_occupation',
  'home_loan_to_price',
  'home_sale_months',
];
const reader = await review(fields);
const totals = [102, 132, 162, 192, 222, 342, 372];
const privateItems = [
  'Out of pocket',
  'Private Health Insurance',
  'Worksite Health Care',
  'Other Private Revenues',
  "Workers' Compensation",
];
const five = [
  'Medicare',
  'Medicaid (Title XIX)',
  'CHIP (Title XIX and Title XXI)',
  'Department of Defense',
  'Department of Veterans Affairs',
];
for (const year of ['2024', '2025']) {
  const col = table[1].indexOf(year);
  assert(col > 0);
  const value = i => Number(table[i][col].replaceAll(',', ''));
  for (const [category, rows] of [
    ['health', totals.slice(0, 5)],
    ['social_care', totals.slice(5)],
  ]) {
    const total = rows.reduce((s, i) => s + value(i), 0);
    const amount = items =>
      rows.reduce((sum, index) => {
        assert(table[index][0].startsWith('Total '));
        const at = table
          .slice(index, index + 30)
          .flatMap(([name], i) => (items.includes(name) ? [value(index + i)] : []));
        assert.equal(at.length, items.length);
        return sum + at.reduce((a, b) => a + b, 0);
      }, 0);
    const state = total - amount(privateItems);
    const share = state / total;
    const expected = category === 'health' ? [46.71, 46.54] : [70.8, 70.97];
    assert.equal(+(share * 100).toFixed(2), expected[year === '2024' ? 0 : 1]);
    console.log(category, year, total, state, share, amount(five) / total);
    if (year === '2025') {
      if (category === 'social_care') {
        assert.equal(+((100 * amount(five)) / total).toFixed(2), 63);
      }
      const f = reader.known('USA', fields[0], category);
      assert.equal(f.year, year);
      reader.add(
        f,
        share,
        'CMS 2025 service totals less out-of-pocket, private insurance, worksite, private revenues and workers’ compensation. $' +
          state +
          ' million of $' +
          total +
          ' million. The same calculation gives ' +
          expected[0] +
          '% in 2024. The service rows include people of all ages.',
        { rounded: +share.toPrecision(3) },
      );
    }
  }
}
const fin = +reader.known('FIN', fields[1], 'care_personal').value;
const children = 42798 + 18564;
const health = 98342 + 37466 + 15135;
assert.equal(children + health, 212305);
for (const [part, count] of [
  ['child_carers', children],
  ['health_carers', health],
]) {
  const amount = (fin * count) / 212305;
  reader.add(
    reader.known('FIN', fields[1], part),
    amount,
    'Statistics Finland 115r, last week of 2024, ages 18–74. Childcare workers and teaching aides total 61,362. Health care assistants, home care and other personal care total 150,943. Split the recorded 2025 parent by these fractions.',
    { rounded: +amount.toFixed(6), year: '2024' },
  );
}
reader.audit(
  reader.known('SVN', fields[2]),
  0.63,
  'Banka Slovenije, Financial Stability Review October 2026, section 5.2. Primary residences in the second quarter of 2026 were about 63%, secondary residences 54%.',
  { check: 'source_reread' },
);
reader.audit(
  reader.known('GBR', fields[3]),
  (49.1 * 84) / 365.25,
  'Ministry of Justice, England and Wales, all mortgage orders, 2026 Q2. Median 49.1 weeks between claim and repossession. Q3 gives 52.0 weeks or 11.96 months. Excluded the outright-only Q3 figure of 49.0 weeks.',
  { rounded: 11.29 },
);
console.log(
  'Signed',
  reader.checks.length,
  'further readers needed',
  reader.needsReader.map(c => c.iso3 + ' ' + c.indicator),
);
await reader.save();
