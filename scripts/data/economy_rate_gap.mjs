// How long the distance between a central bank's rate and the mean of the others stays away from its usual size, from how rates
// moved since 2001 (BIS, end of month). One effect for all moneys: a value for each would be noise, see the note.
// RESUME=1 uses the saved download. It is parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { trade } from './lib/moneys.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/rates';
const ZIP = RAW + '/cbpol_col.zip';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
mkdirSync(RAW, { recursive: true });
if (process.env.RESUME !== '1' || !existsSync(ZIP)) {
  curl(['-s', '-f', '-L', '-m', '200', '--retry', '3', '-A', UA, '-o', ZIP, 'https://data.bis.org/static/bulk/WS_CBPOL_csv_col.zip']);
}
const cells = (line) => [...line.matchAll(/("([^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, ''));
const [head, ...lines] = execFileSync('unzip', ['-p', ZIP], { encoding: 'utf8', maxBuffer: 2e9 }).split('\n');
const columns = cells(head);
const months = columns.map((name, i) => [name, i]).filter(([name]) => /^\d{4}-\d{2}$/.test(name));
// Those that set a rate of their own. Left out: Denmark, Hong Kong, Kuwait, Saudi Arabia and North Macedonia, which hold on to
// another money, Croatia, now in the euro, and Argentina, whose rate and money broke in between.
const ISO = { XM: 'EUR', US: 'USA', CN: 'CHN', GB: 'GBR', JP: 'JPN', IN: 'IND', KR: 'KOR', CH: 'CHE', MX: 'MEX', CA: 'CAN', PL: 'POL', CZ: 'CZE', CO: 'COL', CL: 'CHL', ID: 'IDN', IL: 'ISR', HU: 'HUN', MA: 'MAR', IS: 'ISL', PH: 'PHL', NZ: 'NZL', PE: 'PER', NO: 'NOR', MY: 'MYS', TH: 'THA', TR: 'TUR', SE: 'SWE', RS: 'SRB', RU: 'RUS', RO: 'ROU', ZA: 'ZAF', BR: 'BRA', AU: 'AUS' };
const rates = new Map();
for (const line of lines.filter((l) => l.startsWith('M,'))) {
  const c = cells(line);
  if (ISO[c[2]]) {
    rates.set(ISO[c[2]], new Map(months.filter(([, i]) => c[i] !== '' && c[i] !== undefined && c[i] !== 'NaN').map(([m, i]) => [m, Number(c[i])])));
  }
}
const LEAST = 15 * 12; // months that a money must have
const LONGEST = 84;
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
/** Each money's distance to the mean of the others, less its own mean, in its own standard deviations. */
const distances = (from, to) => {
  const span = months.map(([m]) => m).filter((m) => m >= from && m <= to);
  const whole = [...rates.keys()].filter((c) => trade.has(c) && span.every((m) => rates.get(c).has(m)));
  return [...rates].flatMap(([c, own]) => {
    const has = span.filter((m) => own.has(m));
    if (has.length < LEAST) {
      return [];
    }
    const others = whole.filter((o) => o !== c);
    const all = others.reduce((a, o) => a + trade.get(o), 0);
    const d = has.map((m) => own.get(m) - others.reduce((a, o) => a + trade.get(o) * rates.get(o).get(m), 0) / all);
    const usual = mean(d);
    const spread = Math.sqrt(mean(d.map((x) => (x - usual) ** 2)));
    return [d.map((x) => (x - usual) / spread)];
  });
};
/** How much of a distance is left after so many months, over all moneys together, and the mean number of months of a money. */
const left = (list, after) => {
  let up = 0;
  let down = 0;
  let n = 0;
  for (const d of list) {
    const x = d.slice(0, d.length - after);
    const y = d.slice(after);
    const [mx, my] = [mean(x), mean(y)];
    x.forEach((v, i) => {
      up += (v - mx) * (y[i] - my);
      down += (v - mx) ** 2;
    });
    n += x.length;
  }
  return { phi: up / down, n: n / list.length };
};
const lasts = (list) => {
  const { phi, n } = left(list, 1);
  // Hahn and Kuersteiner 2002, section 3: with a mean of its own for each money, phi comes out too small by about (1 + phi) / T
  const corrected = ((n + 1) * phi + 1) / n;
  const added = 1 + Array.from({ length: LONGEST }, (_, i) => left(list, i + 1).phi).reduce((a, b) => a + b, 0);
  return { moneys: list.length, phi, corrected, even: 1 / (1 - corrected), added, after: [12, 24, 36].map((k) => left(list, k).phi) };
};
const LAST = '2026-08';
const main = lasts(distances('2001-01', LAST));
const others = [['2003-01', LAST], ['2006-01', LAST], ['2001-01', '2019-12']].map(([from, to]) => lasts(distances(from, to)));
const p0 = (x) => Math.round(100 * x) + '%';
const r = Math.round;
const adds = [main, ...others].map((x) => r(x.added));
console.log(JSON.stringify(main), adds, others.map((x) => r(x.even)));
if (r(main.added) !== 19 || r(main.even) !== 64 || Math.min(...adds) !== 15) {
  throw new Error('The months have moved: write the effect and its note anew.');
}
writeFileSync('data/effects/rate_gap.csv', toCsv(['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], [
  { effect_id: 'rate_gap_lasts_months', cause: 'policy_rate_change', outcome: 'rate_gap', form: 'months', default: 20, low: 15, high: 64, unit: 'months for which a change of the distance between a central bank\u2019s rate and the others\u2019 lasts, all of its fading added up', lag_months: 0, applies_to: 'WLD', source_ids: 'bis_cbpol|hahn_kuersteiner_panel',
    locator: 'Our calculation from BIS policy rates, end of month, January 2001 to August 2026, ' + main.moneys + ' moneys with a rate of their own, each less the mean of the others weighted by trade, and less its own mean. Default: what is left of a distance after each month, added up over seven years (' + r(main.added) + '), rounded up, see the note. High: 1 / (1 - phi) with phi ' + main.phi.toFixed(3) + ', corrected to ' + main.corrected.toFixed(3) + ' (Hahn and Kuersteiner 2002, section 3). Low: the shortest in other years, which give ' + Math.min(...adds) + ' to ' + Math.max(...adds), confidence: 'medium',
    note: 'Of a distance ' + p0(main.after[0]) + ' is left after a year, ' + p0(main.after[1]) + ' after two and ' + p0(main.after[2]) + ' after three. The usual shortcut, 1 / (1 - phi), takes it that the same part fades each month. That would leave ' + p0(main.corrected ** 12) + ' after a year and ' + p0(main.corrected ** 36) + ' after three, far more than there was, so it is only the high value. Its authors add that their correction falls short where a series hardly ever comes back. Taking out each money\u2019s own mean makes the default a little too short, so we round it up. One value for all: for a single country the result depends on the year we begin with, so it would be noise. It comes from how rates moved, not from how any money or any crisis went. These are rates as the banks set them. Where a high rate only makes up for high inflation, as in Turkey, it says nothing about the value of the money, so inflation has to be taken off first.' },
]));
writeFileSync('data/sources/rate_gap.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'hahn_kuersteiner_panel', title: 'Hahn and Kuersteiner (2002), Asymptotically Unbiased Inference for a Dynamic Panel Model with Fixed Effects When Both n and T Are Large, Econometrica 70(4)', publisher: 'Econometric Society', url: 'https://www.econ.umd.edu/sites/www.econ.umd.edu/files/pubs/NTpanel.pdf', accessed: '2026-12-30', licence: 'Cited, not copied' },
]));
await save();
