// Consumer prices by purpose (COICOP 1999 divisions and a few groups), yearly.
// Greece, Spain and Ireland from Eurostat HICP (prc_hicp_aind), 2007-2016;
// the United States from the OECD consumer price indices (DF_PRICES_ALL), 2006-2013,
// which carry the BLS CPI by COICOP division. Writes data/build/prices_by_purpose.csv.
// Downloads are parsed as data only. RESUME=1 reuses the files in data/raw/prices.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const RAW = 'data/raw/prices';
const OUT = 'data/build/prices_by_purpose.csv';
const UA = 'Mozilla/5.0 (data research)';
const TODAY = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
mkdirSync('data/build', { recursive: true });

const fetchTo = (name, url, accept) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME && existsSync(path)) {return readFileSync(path, 'utf8');}
  const args = ['-sS', '-L', '--max-time', '300', '-A', UA, '-o', path];
  if (accept) {args.push('-H', 'Accept: ' + accept);}
  execFileSync('curl', [...args, url]);
  return readFileSync(path, 'utf8');
};

const CODES = ['CP00', 'CP01', 'CP02', 'CP03', 'CP04', 'CP05', 'CP06', 'CP07', 'CP071', 'CP08', 'CP09', 'CP10', 'CP11', 'CP111', 'CP112', 'CP12'];
const ISO = { EL: 'GRC', ES: 'ESP', IE: 'IRL' };
const rows = [];
const q = v => (/[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));

// Eurostat: JSON-stat, values indexed by the product of the dimension positions.
const eu = JSON.parse(
  fetchTo(
    'eurostat_prc_hicp_aind.json',
    'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hicp_aind?unit=INX_A_AVG&unit=RCH_A_AVG&geo=EL&geo=ES&geo=IE&sinceTimePeriod=2007&untilTimePeriod=2016&' +
      CODES.map(c => 'coicop=' + c).join('&'),
  ),
);
const pos = (dim, key) => eu.dimension[dim].category.index[key];
const at = (unit, code, geo, year) => {
  const p = [0, pos('unit', unit), pos('coicop', code), pos('geo', geo), pos('time', String(year))];
  if (p.some(x => x === undefined)) {return undefined;}
  let k = 0;
  for (let i = 0; i < p.length; i++) {k = k * eu.size[i] + p[i];}
  return eu.value[k];
};
for (const geo of Object.keys(ISO))
  {for (const code of CODES)
    {for (let y = 2007; y <= 2016; y++) {
      const label = eu.dimension.coicop.category.label[code];
      const ix = at('INX_A_AVG', code, geo, y);
      const ch = at('RCH_A_AVG', code, geo, y);
      if (typeof ix === 'number') {rows.push([ISO[geo], 'consumer_price_index', code, ix, 'index, 2015 = 100', y, 'eurostat_hicp_aind', 'Eurostat prc_hicp_aind, unit INX_A_AVG, coicop ' + code + ' (' + label + '), geo ' + geo, 'measured', '', 'Harmonised index of consumer prices, yearly average']);}
      if (typeof ch === 'number') {rows.push([ISO[geo], 'consumer_price_change', code, ch, 'percent a year', y, 'eurostat_hicp_aind', 'Eurostat prc_hicp_aind, unit RCH_A_AVG, coicop ' + code + ' (' + label + '), geo ' + geo, 'measured', '', 'Change of the yearly average on the year before']);}
    }}}

// OECD: SDMX CSV with labels. Split on commas outside quotes.
const split = line => {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; } else {inQ = !inQ;}
    } else if (c === ',' && !inQ) { out.push(cur); cur = ''; } else {cur += c;}
  }
  out.push(cur);
  return out;
};
const csv = fetchTo(
  'oecd_prices_usa.csv',
  'https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,DSD_PRICES@DF_PRICES_ALL,/USA.A......?startPeriod=2006&endPeriod=2013',
  'application/vnd.sdmx.data+csv; charset=utf-8; labels=both',
).trim().split('\n');
const head = split(csv[0]);
const col = name => head.findIndex(h => h.startsWith(name));
const [cM, cU, cE, cA, cT, cY, cV, cB] = ['METHODOLOGY', 'UNIT_MEASURE', 'EXPENDITURE', 'ADJUSTMENT', 'TRANSFORMATION', 'TIME_PERIOD', 'OBS_VALUE', 'BASE_PER'].map(col);
for (const line of csv.slice(1)) {
  const r = split(line);
  // Two US series: the national CPI (N), by purpose only from 2010 or 2011 in this table,
  // and the index built the Eurostat HICP way (HICP), by purpose from 2006. Kept apart.
  if (!r[cA].startsWith('N:')) {continue;}
  const hicp = r[cM].startsWith('HICP:');
  const sfx = hicp ? '_harmonised' : '';
  const code = r[cE].split(':')[0];
  const label = r[cE].split(': ').slice(1).join(': ');
  const unit = r[cU].split(':')[0];
  if (unit === 'IX') {rows.push(['USA', 'consumer_price_index' + sfx, code === '_T' ? 'CP00' : code, +r[cV], 'index, ' + r[cB] + ' = 100', +r[cY], 'oecd_prices_all', 'OECD DF_PRICES_ALL, USA, annual, ' + r[cM] + ', CPI, IX, ' + r[cE] + ', not adjusted', 'measured', '', 'BLS consumer price index for all urban consumers, grouped by COICOP by the OECD: ' + label]);}
  if (unit === 'PA' && r[cT].startsWith('GY')) {rows.push(['USA', 'consumer_price_change' + sfx, code === '_T' ? 'CP00' : code, +r[cV], 'percent a year', +r[cY], 'oecd_prices_all', 'OECD DF_PRICES_ALL, USA, annual, ' + r[cM] + ', CPI, PA, GY, ' + r[cE] + ', not adjusted', 'measured', '', 'Change on the year before: ' + label]);}
}

const header = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
writeFileSync(OUT, [header, ...rows.map(r => r.map(q).join(','))].join('\n') + '\n');
console.log(rows.length + ' rows to ' + OUT + ', read ' + TODAY);
