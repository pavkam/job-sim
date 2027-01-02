import { execFileSync } from 'node:child_process';
import { parseLine } from '../data/lib/csv.mjs';
import { localFile } from '../data/lib/releases.mjs';

const names = {
  cs: 'Investment_CapitalStock',
  oea: 'Employment_Indicators_Agriculture',
  rlis: 'Rural_Livelihoods_Indicators',
};

// Check the whole set before extracting any tables, even when resuming an old run.
// https://bulks-faostat.fao.org/production/
export function farmTables() {
  const files = Object.fromEntries(Object.keys(names).map(k => [k, localFile(k)]));
  function read(id, keep) {
    const path = names[id] + '_E_All_Data_(Normalized).csv';
    const raw = execFileSync('unzip', ['-p', files[id], path], {
      maxBuffer: 80e6,
      encoding: 'utf8',
    });
    const [head, ...lines] = raw
      .replace(/^\uFEFF/, '')
      .trim()
      .split(/\r?\n/);
    const fields = parseLine(head);
    return lines
      .filter(line => keep.test(line))
      .map(line => Object.fromEntries(parseLine(line).map((v, i) => [fields[i], v])));
  }
  const capital = read('cs', /Net Capital Stocks/);
  const work = read('oea', /ILO modelled estimates|value added per worker/i);
  const surveys = read(
    'rlis',
    /Value of crop used for own consumption|Employees in agriculture, share/,
  ).filter(r => r.Qualifier === 'National' && r.Element === 'Value');
  return { capital, work, surveys };
}

function number(row, unit, flags) {
  if (
    row.Unit !== unit ||
    !flags.includes(row.Flag) ||
    !row.Flag ||
    !row.Value?.trim() ||
    !Number.isFinite(Number(row.Value)) ||
    Number(row.Value) < 0
  ) {
    throw new Error('Invalid FAO quantity, unit or flag for ' + (row.Survey ?? row.Area));
  }
  return Number(row.Value);
}
export function capitalAmount(stock, workers) {
  if (
    stock.Item !== 'Net Capital Stocks (Agriculture, Forestry and Fishing)' ||
    stock.Element !== 'Value US$' ||
    workers.Indicator !== 'Employment in agriculture - ILO modelled estimates' ||
    workers.Sex !== 'Total' ||
    !/^\d{4}$/.test(stock.Year) ||
    stock.Year !== workers.Year ||
    !stock['Area Code (M49)'] ||
    stock['Area Code (M49)'] !== workers['Area Code (M49)']
  ) {
    throw new Error('FAO capital and workers require the same area, year and basis');
  }
  const amount = number(stock, 'million USD', ['A', 'E', 'F', 'I', 'X']);
  const people = number(workers, '1000 No', ['B', 'E', 'X', 'U']);
  if (!people) {
    throw new Error('No workers in the farm denominator');
  }
  return {
    year: stock.Year,
    value: (amount * 1000) / people,
    stockFlag: stock.Flag,
    workerFlag: workers.Flag,
  };
}
export function surveyAmount(r) {
  const id = r['Indicator Code'];
  if (
    r.Qualifier !== 'National' ||
    r.Element !== 'Value' ||
    !r.Survey ||
    !(
      (id === '24254' &&
        r.Source === 'Household level' &&
        r.Indicator ===
          'Value of crop used for own consumption, share of total value of crop production (%)') ||
      (id === '24205' &&
        r.Source === 'Individual level' &&
        r.Indicator === 'Employees in agriculture, share of total employment in agriculture (%)')
    )
  ) {
    throw new Error('Wrong population or measure for the farm survey');
  }
  const value = number(r, '%', ['E']) / 100;
  if (value > 1) {
    throw new Error('Farm survey share exceeds 100%');
  }
  return { survey: r.Survey, value, flag: r.Flag };
}

export function countryCodes(html) {
  const codes = { 412: 'XKX' };
  for (const [, line] of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
    const cells = [...line.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m =>
      m[1].replace(/<[^>]*>/g, '').trim(),
    );
    if (/^[A-Z]{3}$/.test(cells[11] ?? '')) {
      codes[Number(cells[9])] = cells[11];
    }
  }
  if (Object.keys(codes).length < 240) {
    throw new Error('The list of country codes is too short');
  }
  return codes;
}
