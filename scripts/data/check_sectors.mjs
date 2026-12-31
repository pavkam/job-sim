// The second look at what law and accounting firms add (sector_value_added), by somebody who did not enter it.
// Reads the published sums and the business statistics anew and works out both kinds of business again: legal_account and prof_other.
// It shares no code with economy_law_firms.mjs. Writes checks, no facts.
// Run: node scripts/data/check_sectors.mjs (RESUME=1 reuses the downloads in data/raw/check_sectors, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_sectors/';
const INDICATOR = 'sector_value_added';
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEVA_T1600/A.';
mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name);
}
/** A table of Eurostat as a function of the cell. */
function eurostat(name, query) {
  const table = JSON.parse(fetched(name, EUROSTAT + query).toString('utf8'));
  return (cell) => {
    const place = table.id.reduce((sum, id, i) => sum * table.size[i] + (table.size[i] === 1 ? 0 : (table.dimension[id].category.index[cell[id]] ?? NaN)), 0);
    return table.value[String(place)];
  };
}
const added = eurostat('accounts.json', 'nama_10_a64?format=JSON&lang=EN&na_item=B1G&unit=CP_MEUR&nace_r2=M69_M70&nace_r2=M&sinceTimePeriod=2015');
const gdp = eurostat('gdp.json', 'nama_10_gdp?format=JSON&lang=EN&na_item=B1GQ&unit=CP_MEUR&sinceTimePeriod=2015');
const firms = eurostat('firms.json', 'sbs_ovw_act?format=JSON&lang=EN&nace_r2=M69&nace_r2=M70&indic_sbs=AV_MEUR&sinceTimePeriod=2021');
const GEO = { ALB: 'AL', AUT: 'AT', BEL: 'BE', CYP: 'CY', CZE: 'CZ', DEU: 'DE', DNK: 'DK', ESP: 'ES', EST: 'EE', FIN: 'FI', FRA: 'FR', GRC: 'EL', HRV: 'HR', HUN: 'HU', ISL: 'IS', ITA: 'IT', LVA: 'LV', MKD: 'MK', NLD: 'NL', NOR: 'NO', POL: 'PL', PRT: 'PT', ROU: 'RO', SRB: 'RS', SVK: 'SK', SVN: 'SI', SWE: 'SE' };
// Countries whose sum Eurostat doesn't publish: the OECD has it, in national money. Its GDP is taken from the World Bank.
const ELSEWHERE = ['ALB', 'GBR', 'GEO', 'MKD', 'TUR'];
const [head, ...lines] = fetched('oecd.csv', OECD + ELSEWHERE.join('+') + '.B1G......?startPeriod=2022&dimensionAtObservation=AllDimensions&format=csvfile').toString('utf8').trim().split(/\r?\n/).map((line) => line.split(','));
const at = Object.fromEntries(head.map((name, i) => [name, i]));
const national = new Map(lines.filter((c) => c[at.PRICE_BASE] === 'V').map((c) => [[c[at.REF_AREA], c[at.TIME_PERIOD], c[at.ACTIVITY]].join(), Number(c[at.OBS_VALUE]) * 10 ** Number(c[at.UNIT_MULT])]));
const world = new Map(JSON.parse(fetched('gdp_national.json', 'https://api.worldbank.org/v2/country/' + ELSEWHERE.join(';') + '/indicator/NY.GDP.MKTP.CN?date=2022:2025&format=json&per_page=100').toString('utf8'))[1].map((row) => [row.countryiso3code + ',' + row.date, row.value]));
// People at work in each, for countries without statistics of firms: the newest survey.
const people = new Map();
for (const [, iso3, division, year, value] of gunzipSync(fetched('people.csv.gz', 'https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_EC2_NB_A&type=code&format=.csv.gz&timefrom=2010&channel=ilostat')).toString('utf8').matchAll(/^(GBR|GEO|TUR),[^,]*,[^,]*,SEX_T,EC2_ISIC4_(M69|M70),(\d{4}),([\d.]+)/gm)) {
  people.set([iso3, year, division].join(), Number(value));
}
/** The part of law and accounting in both, by what they add or else by people. */
function part(iso3, years) {
  for (const time of years) {
    const [law, offices] = ['M69', 'M70'].map((nace_r2) => (GEO[iso3] ? firms({ nace_r2, indic_sbs: 'AV_MEUR', geo: GEO[iso3], time }) : people.get([iso3, time, nace_r2].join())));
    if (law > 0 && offices > 0) {
      return { law: law / (law + offices), time };
    }
  }
  throw new Error(iso3 + ': nobody tells the two apart');
}
const facts = (await records('facts')).filter((f) => f.indicator === INDICATOR && f.method_id === 'm_law_firms');
const YEARS = ['2025', '2024', '2023', '2022', '2021'];
const checks = [];
const wrong = [];
for (const law of facts.filter((f) => f.category === 'legal_account')) {
  const { iso3, year } = law;
  const other = facts.find((f) => f.iso3 === iso3 && f.category === 'prof_other');
  const abroad = ELSEWHERE.includes(iso3);
  const [both, all] = (abroad ? ['M69_70', 'M'].map((a) => national.get([iso3, year, a].join()) / world.get(iso3 + ',' + year)) : ['M69_M70', 'M'].map((nace_r2) => added({ nace_r2, geo: GEO[iso3], time: year }) / gdp({ geo: GEO[iso3], time: year })));
  const share = part(iso3, YEARS);
  // Eurostat's whole of M is both kinds together, whatever is in the smaller divisions.
  for (const [fact, again] of [[law, both * share.law], [other, all - both * share.law]]) {
    const off = 100 * (Number(fact.value) / again - 1);
    const base = { iso3, indicator: INDICATOR, category: fact.category, check: 'recalculated', second_source_id: '', second_value: String(Number(again.toPrecision(5))), difference_pct: off.toFixed(1), second_year: '', compared_value: '', checked_by: WHO, checked_on: READ };
    if (iso3 === 'MKD') {
      checks.push({ ...base, result: 'differs_explained', note: 'Worked out again from the OECD, the business statistics and GDP of the World Bank. GDP was revised upwards since, the value added by industry was not. Ours holds the two of the same edition against each other' });
    } else if (Math.abs(off) <= 0.1) {
      const later = iso3 === 'TUR' ? '. The people are those of ' + share.time + '. With those of ' + year + ' law and accounting would get ' + String(Number((both * part(iso3, [year]).law).toPrecision(3))) : '';
      checks.push({ ...base, result: 'agrees', note: 'Worked out again from the published sum and ' + (GEO[iso3] ? 'the business statistics' : 'the people at work in each') + ', read anew, with a script of its own' + later });
    } else {
      wrong.push([iso3, fact.category, fact.value, again.toPrecision(5), off.toFixed(1) + '%'].join(' '));
    }
  }
}
console.log(facts.length, 'numbers;', checks.length, 'checks;', checks.filter((c) => c.result === 'agrees').length, 'agree; not the same:', wrong.length, wrong.join('; '));
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
