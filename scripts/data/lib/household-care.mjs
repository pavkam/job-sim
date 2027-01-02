// Compare the spending and employment denominators separately, by release.
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { createInterface } from 'node:readline';
import { readFileSync } from 'node:fs';
import { readXlsx } from './office.mjs';
import { table } from './households/sole_tables.mjs';
import { localFile } from './releases.mjs';
import { parseLine } from './csv.mjs';
const COUNTRIES = {
  BEL: ['BE', 'Belgium'],
  DEU: ['DE', 'Germany'],
  DNK: ['DK', 'Denmark'],
  FIN: ['FI', 'Finland'],
  FRA: ['FR', 'France'],
  HUN: ['HU', 'Hungary'],
  ISL: ['IS', 'Iceland'],
  ITA: ['IT', 'Italy'],
  LTU: ['LT', 'Lithuania'],
  LVA: ['LV', 'Latvia'],
  NLD: ['NL', 'Netherlands'],
  SVK: ['SK', 'Slovak Republic'],
  SWE: ['SE', 'Sweden'],
};

const root = 'data/raw/child_care/';
const care = 'child_care_paid_by_state';
const sectors = ['623', '624', '6244'];
const round = x => Number(x.toPrecision(3));

async function sole(year) {
  const child = spawn('unzip', ['-p', root + 'nes' + String(year).slice(-2) + '.zip'], {
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  const done = once(child, 'close');
  let headers;
  const sectorsById = {};
  for await (const line of createInterface({ input: child.stdout })) {
    if (!headers) {
      headers = line.split('|');
      continue;
    }
    if (!line.startsWith('01|')) {
      continue;
    }
    const tokens = line.split('|');
    const value = name => tokens[headers.indexOf(name)];
    const id = value(year >= 2022 ? 'NAICS2022' : 'NAICS2017');
    if (!sectors.includes(id) || value('LFO') !== '001' || value('RCPSZES') !== '001') {
      continue;
    }
    assert.equal(value('GEO_LABEL'), 'United States');
    assert.equal(value('YEAR'), String(year));
    assert(!sectorsById[id] && +value('NESTAB') > 0 && +value('NRCPTOT') > 0);
    sectorsById[id] = { n: +value('NESTAB'), receipts: +value('NRCPTOT') / 1000 };
  }
  assert.equal((await done)[0], 0);
  assert.equal(Object.keys(sectorsById).length, 3);
  return sectorsById;
}
function employees() {
  const [header, ...lines] = execFileSync('unzip', ['-p', root + 'cbp23us.zip'], {
    maxBuffer: 2e7,
    encoding: 'utf8',
  })
    .trim()
    .split(/\r?\n/);
  const names = parseLine(header);
  const bySector = {};
  for (const s of lines) {
    const row = parseLine(s);
    const industry = row[names.indexOf('naics')].replaceAll('/', '');
    if (sectors.includes(industry) && row[names.indexOf('lfo')] === '-') {
      assert(!bySector[industry]);
      bySector[industry] = +row[names.indexOf('emp')];
    }
  }
  return bySector;
}
export function part(x) {
  const total = x['623'] + x['624'];
  assert(x['6244'] > 0 && x['6244'] <= x['624'] && x['623'] > 0);
  return x['6244'] / total;
}
async function sales(year) {
  const service = readXlsx(root + 'sas_Table2.xlsx', 'xl/worksheets/sheet2.xml');
  const amounts = await sole(year);
  const index = service.find(row => row[0] === 'NAICS').indexOf(year + ' Estimate');
  assert(index > 0);
  const sold = {};
  for (const row of service) {
    const [id, , measure, scope] = row;
    if (!sectors.includes(id) || measure !== 'Revenue' || scope !== 'All Establishments') {
      continue;
    }
    const v = row[index];
    assert(!sold[id] && +v.replaceAll(',', '') > 0);
    sold[id] = +v.replaceAll(',', '') + amounts[id].receipts;
  }
  return sold;
}

export async function careReview(r) {
  const countries = readXlsx(root + 'pf31.xlsx');
  const paid = employees(),
    own = await sole(2023);
  const employed = Object.fromEntries(sectors.map(s => [s, paid[s] + own[s].n]));
  const revenue = await sales(2022);
  for (const iso of ['USA', 'WLD']) {
    const proxy = iso === 'WLD' ? ' US proxy.' : '';
    const match = (name, p, why, year) => {
      const f = r.known(iso, 'child_care_part_' + name);
      assert.equal(f.year, String(year));
      r.add(f, round(p), why + proxy);
    };
    match(
      'alone',
      own['6244'].n / employed['6244'],
      '2023. One worker per nonemployer divided by these workers plus March payroll workers, NAICS 6244.',
      2023,
    );
    match(
      'of_care_jobs',
      part(employed),
      '2023. March employees plus nonemployer establishments for 6244 over 623 and 624 combined. The child care sector is counted once.',
      2023,
    );
    match(
      'of_care_sales',
      part(revenue),
      '2022. SAS revenue plus nonemployer receipts converted from thousands to millions, 6244 over 623 and 624.',
      2022,
    );
  }
  const bills = table(root + 'nama_10_co3_p3_2021.json');
  const gdp = table(root + 'nama_10_gdp_2021.json');
  const weights = table(root + 'prc_hicp_inw_2021.json');
  const budget = name => {
    const row = countries.find(c => c.includes(name));
    const [early, children, school] = row.slice(row.indexOf(name) + 1).map(Number);
    assert(children > 0 && Math.abs(early - school - children) < 0.001, name);
    return children / 100;
  };
  for (const [iso, [geo, name]] of Object.entries(COUNTRIES)) {
    const domestic = code => bills({ geo, time: '2021', coicop: code, unit: 'CP_MEUR' }).value;
    const pay = budget(name) * gdp({ geo, time: '2021', unit: 'CP_MEUR', na_item: 'B1GQ' }).value;
    const fees =
      ((domestic('TOTAL') - domestic('CP042')) *
        weights({ geo, time: '2021', coicop: 'CP12401' }).value) /
      1000;
    assert(fees > 0);
    r.add(
      r.known(iso, care),
      round(pay / (pay + fees)),
      '2021. OECD PF3.1 care without preschool over this amount plus the household CP12401 basket. Removed imputed rent before applying the per mille weight.',
    );
  }
  const line = readFileSync(localFile('nipaChecks'), 'utf8')
    .split(/\r?\n/)
    .find(s => s.startsWith('A191RC,2021,'));
  const spending = budget('United States') * Number(parseLine(line)[2].replaceAll(',', ''));
  const sales21 = await sales(2021);
  r.add(
    r.known('USA', care),
    round(spending / sales21['6244']),
    '2021. PF3.1 excluding preschool times BEA A191RC, divided by SAS plus nonemployer sales for NAICS 6244 in the same year, million dollars.',
  );
}
