import { expect, test } from 'vitest';
import { COVERAGE, sayCoverage } from './coverage';

test('every published number is counted once', () => {
  const { figures, tables, ours } = COVERAGE!;
  for (const { published, second, open, reread, fits } of [figures, tables]) {
    expect(second + open + reread + fits).toBe(published);
    expect(published).toBeGreaterThan(1000);
  }
  expect(ours).toBeGreaterThan(0);
});

test('the most common way of checking comes first, whatever the counts are', () => {
  const tables = { published: 1000, second: 80, open: 10, reread: 850, fits: 60 };
  const said = (changes: Partial<typeof tables>) =>
    sayCoverage({ ...COVERAGE!, tables: { ...tables, ...changes } })[2]!;
  expect(said({})).toMatch(
    /1,000\. 85% we read twice .* For 8% a second source agrees.* 6% are checked only by .* For 1% a second source differs/,
  );
  expect(said({ reread: 60, fits: 850 })).toMatch(/1,000\. 85% are checked only by/);
  expect(said({ reread: 910, fits: 0 })).not.toMatch(/only by their total/);
});

test('the smallest part is never said to be nothing', () => {
  const { figures } = COVERAGE!;
  const said = sayCoverage({ ...COVERAGE!, figures: { ...figures, open: 1 } }).join(' ');
  expect(said).toMatch(/For less than 1% a second source differs/);
  expect(said).not.toMatch(/\b0%|NaN|undefined/);
});

test('it says who checked, and leaves out what isn’t so', () => {
  const said = (compared: number, roughly: number) =>
    sayCoverage({ ...COVERAGE!, others: { all: 1000, compared, roughly, outlived: 0 } })[0];
  expect(said(100, 300)).toMatch(
    /worked out again 10% of .* For another 30%, .* The other 60% have been checked only by/,
  );
  expect(said(993, 5)).toMatch(
    /worked out again over 99% of .* For less than 1%, somebody else .* Less than 1% have been checked only by/,
  );
  expect(said(993, 7)).toMatch(/over 99% of .* For less than 1%, .* the range is possible\.$/);
  expect(said(995, 0)).toMatch(/included\. Less than 1% have been checked only by the person/);
  expect(said(1000, 0)).toMatch(
    /worked out again 100% of all 1,000 numbers, our own estimates included\.$/,
  );
});
