import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { explainFacts } from './explain';
import { payComparison } from './payComparison';
import { openProofs } from './proofs/cases';

const { library } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);

test('pay and all labour income have the same denominator in each of 180 economies', async () => {
  const conflicts: string[] = [];
  const reconciled =
    'BHS BIH BLR CIV CYP DNK FIN LKA MNE NCL PYF RUS SAU YEM GUM LUX MUS MDV'.split(' ');
  const countries = await library.all();
  for (const c of countries) {
    const lines = Object.entries(c.facts).filter(([id]) => id.startsWith('sector_value_added:'));
    const total = lines.reduce((n, [, r]) => n + Math.max(0, r.value), 0);
    const comp = lines.reduce(
      (n, [k, r]) =>
        n + Math.max(0, r.value) * c.facts[k.replace('value_added', 'pay_share')]!.value,
      0,
    );
    const income = c.facts.labour_share!.value;
    expect(lines).toHaveLength(28);
    expect(comp / total > income / total).toBe(comp > income);
    const note = payComparison(c, {});
    expect(note !== undefined, c.iso3).toBe(comp > income);
    if (note) {
      conflicts.push(c.iso3);
    }
    if (reconciled.includes(c.iso3)) {
      expect(note, c.iso3).toBeUndefined();
    }
  }
  expect(countries).toHaveLength(180);
  expect(conflicts.sort()).toEqual(
    'CUB GAB HKG IRQ LBY MAC TJK TKM TLS TTO UKR VEN ZMB'.split(' '),
  );
});

test('explanations keep the original note and describe wider groups, borrowed ratios and mismatched years', async () => {
  const sources = await library.sources();
  for (const [iso, phrases] of [
    ['HKG', ['2 ratios are estimates', '20 ratios cover', '2022', '2024', '2025']],
    ['MAC', ['All 28 ratios', '12.14 percentage points']],
    ['UKR', ['2021', '2022', '2024', '18 ratios cover']],
    ['VEN', ['2016', '2024', '2025']],
  ] as const) {
    const c = await library.country(iso);
    const records = await library.records(iso);
    const from = { records, library: sources };
    const note = explainFacts(c, ['labour_share'], from).facts[0]!.note;
    expect(note).toContain(records.labour_share!.note);
    for (const phrase of phrases) {
      expect(note).toContain(phrase);
    }
    const pay = explainFacts(c, ['sector_pay_share:insurance', 'sector_pay_share:banking'], from);
    expect(pay.steps.filter(step => step.text.includes('gross value added for both'))).toHaveLength(
      1,
    );
    const { ['sector_value_added:banking']: bank, ...partial } = c.facts;
    expect(bank).toBeDefined();
    expect(payComparison({ ...c, facts: partial }, records)).toBeUndefined();
  }
});
