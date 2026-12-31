// Income tax and social contributions on pay as steps, read in the laws of countries that the OECD's tables don't have.
// Run: node scripts/data/tax_laws.mjs (RESUME=1 reuses the downloads in data/raw/tax_laws)
// To add a country: an entry in LAWS. tax and the contributions are functions of a year's pay before contributions, written as the law writes
// them; breaks are the pays where their slope changes. The steps are the slopes between the breaks.
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/tax_laws/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '600', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};
const textOf = (path) => {
  const raw = readFileSync(path);
  return raw.subarray(0, 4).toString('latin1') === '%PDF' ? pdfText(path) : raw.toString('utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#?[a-z0-9]+;/g, ' ');
};
const round = (x, n = 4) => Number(x.toFixed(n));
/** Local money for a dollar, average of the year. */
const perDollar = (iso, year) => {
  const row = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/' + iso + '/indicator/PA.NUS.FCRF?format=json&date=' + year, iso + '_rate.json'), 'utf8'))[1][0];
  if (row.date !== String(year) || !(row.value > 0)) {
    throw new Error('No exchange rate for ' + iso);
  }
  return row.value;
};
/** Eurostat's average worker, single and without children, at some shares of average pay. */
const eurostat = (geo, year) => {
  const json = JSON.parse(readFileSync(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/earn_nt_net?geo=' + geo + '&currency=NAC&time=' + year + '&format=JSON', geo + '_worker.json'), 'utf8'));
  const place = (id, code) => json.dimension[id].category.index[code];
  return (what, share) => {
    const at = json.id.reduce((sum, id, i) => sum * json.size[i] + (id === 'estruct' ? place(id, what) : id === 'ecase' ? place(id, 'P1_NCH_AW' + share) : 0), 0);
    const v = json.value[at];
    if (!Number.isFinite(v)) {
      throw new Error('Eurostat has no ' + what + ' at ' + share);
    }
    return v;
  };
};

// ---- Romania, 2025
const rou = eurostat('RO', 2025);
const ROU_MINIMUM = 4050;
const rouFree = (month) => (month <= ROU_MINIMUM ? 0.2 : month > ROU_MINIMUM + 2000 ? 0 : 0.2 * (1 - (month - ROU_MINIMUM) / 2000)) * ROU_MINIMUM;

const LAWS = {
  ROU: {
    year: 2025, pay: rou('GRS', 100), payPlace: 'earn_nt_net, P1_NCH_AW100, GRS, NAC, RO, 2025', paySource: 'eurostat_average_worker', payNote: 'Average worker of Eurostat, a full-time employee in the private economy, as in the table of the OECD',
    tax: (x) => 0.1 * Math.max(0, 0.65 * x - 12 * rouFree(x / 12)),
    worker: (x) => 0.35 * x,
    company: (x) => 0.0225 * x,
    breaks: [0, (12 * 0.2 * ROU_MINIMUM) / 0.65, 12 * ROU_MINIMUM, 12 * (ROU_MINIMUM + 2000)],
    texts: [
      ['tax_law_rou', 'Fiscal Code, Law 227 of 2015 with its changes', 'FAOLEX', 'https://faolex.fao.org/docs/pdf/rom232720.pdf', ['a) 25% datorată de către persoanele fizice care au calitatea de angajați', 'Cota de contribuție de asigurări sociale de sănătate este de 10%', 'Cota contribuției asiguratorii pentru muncă este de 2,25%', 'prin aplicarea cotei de 10% asupra'], 'art. 78, 138, 156 and 220^3'],
      ['tax_law_rou_free', 'Ordinance 16 of 2022, the table of what stays free of tax', 'National Agency for Fiscal Administration of Romania', 'https://static.anaf.ro/static/10/Anaf/legislatie/OG_16_2022.pdf', ['care au un venit lunar brut de până la 2.000 de lei peste nivelul salariului de bază minim brut', 'salariul | 20,00% | 25,00% | 30,00%'], 'art. 77'],
      ['tax_law_rou_minimum', 'Emergency ordinance 156 of 2024 with the minimum wage of 2025', 'National Agency for Fiscal Administration of Romania', 'https://static.anaf.ro/static/10/Anaf/legislatie/OUG_156_2024.pdf', ['la nivelul de 4.050 lei lunar'], 'preamble'],
    ],
    notes: {
      income_tax: 'By law 10% of what is left after contributions of 35%, so 6.5% of pay. 20% of the minimum wage stays free of tax up to that wage and shrinks to nothing within the next 2,000 lei a month. There one more leu is taxed higher, which is why the rate goes up and down again. The 300 lei free of tax at exactly the minimum wage are left out',
      worker_contribution: 'Pensions 25% and health 10%, without a ceiling',
      company_contribution: 'Labour insurance. Hard and dangerous work costs 4 or 8 points more, which is left out',
    },
    second: { id: 'eurostat_average_worker', shares: [50, 67, 80, 100, 125, 167], tax: (s) => rou('TAX', s), worker: (s) => rou('SOC', s), company: (s) => rou('TOTAL', s) - rou('GRS', s), words: 'Eurostat earn_nt_net, single without children' },
  },
};

const facts = [];
const checks = [];
const sources = [];
const NAMES = [['income_tax', 'tax'], ['worker_contribution', 'worker'], ['company_contribution', 'company']];
for (const [iso, law] of Object.entries(LAWS)) {
  for (const [id, title, publisher, url, words] of law.texts) {
    const text = textOf(fetchTo(url, id));
    words.forEach((w) => quoteFrom(text, iso, w));
    sources.push([id, title, publisher, url, READ, 'quoted for figures']);
  }
  const locator = law.texts.map(([id, , , , , place]) => id + ', ' + place).join('; ') + '; over average pay ' + round(law.pay, 0);
  for (const [name, part] of NAMES) {
    const steps = [];
    law.breaks.forEach((from, i) => {
      const to = law.breaks[i + 1] ?? from + law.pay;
      const rate = round((law[part](to) - law[part](from)) / (to - from), 5);
      if (rate !== steps.at(-1)?.rate) {
        steps.push({ from: from / law.pay, rate });
      }
    });
    const due = (x) => steps.reduce((sum, s, i) => sum + s.rate * Math.max(0, Math.min(x, steps[i + 1]?.from ?? Infinity) - s.from), 0);
    for (let x = 0.25; x <= 4; x += 0.05) {
      if (Math.abs(due(x) - law[part](x * law.pay) / law.pay) > 0.0005 * x) {
        throw new Error(iso + ' ' + name + ': the steps do not give the law at ' + x.toFixed(2));
      }
    }
    steps.forEach((s, i) => {
      for (const [end, value, unit] of [['_from', s.from, 'ratio'], ['_rate', s.rate, 'share']]) {
        facts.push([iso, name + end, 's' + (i + 1), round(value), unit, law.year, law.texts[0][0], locator, name === 'income_tax' ? 'estimated' : 'measured', name === 'income_tax' ? 'm_tax_laws' : 'm_contribution_steps', law.notes[name]]);
      }
    });
    const gaps = law.second?.shares.map((share) => [share, law.second[part](share) / law.pay, due(share / 100)]) ?? [];
    for (const [share, theirs, ours] of gaps) {
      if (Math.abs(theirs - ours) > 0.002 * (share / 100)) {
        throw new Error(iso + ' ' + name + ' at ' + share + '%: ours ' + ours + ', second source ' + theirs);
      }
    }
    const last = gaps.at(-1);
    for (const end of ['_from', '_rate']) {
      checks.push(last
        ? [iso, name + end, '', 'second_source', law.second.id, round((100 * last[1]) / last[0]), round((100 * (last[1] - last[2])) / last[2], 1), 'agrees', WHO, READ, 'Share of pay at ' + last[0] + '% of average pay, from our steps and in ' + law.second.words + '. The same at ' + gaps.slice(0, -1).map(([s]) => s).join(', ') + '%, to within 0.2% of pay', law.year, round((100 * last[2]) / last[0])]
        : [iso, name + end, '', 'source_reread', '', '', '', 'no_second_source', WHO, READ, 'Read in the law. The steps give the tax by the law from a quarter of average pay to four times as much', '', '']);
    }
    console.log(iso, name, steps.map((s) => round(s.from) + ':' + s.rate).join(' '), '| at 50, 100, 200%:', [0.5, 1, 2].map((x) => ((100 * due(x)) / x).toFixed(1)).join(' '));
  }
  const rate = perDollar(iso, law.year);
  facts.push([iso, 'tax_average_pay', '', round(law.pay / rate, 0), 'usd_per_year', law.year, law.paySource, law.payPlace + ', ' + round(law.pay, 0) + ' / PA.NUS.FCRF ' + round(rate), 'estimated', 'm_tax_average_pay', law.payNote]);
  checks.push([iso, 'tax_average_pay', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Average pay of all employees is another number (average_pay)', '', '']);
}
sources.push(['eurostat_average_worker', 'Annual net earnings', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/earn_nt_net/default/table', READ, 'CC BY 4.0']);

const methods = [
  ['m_tax_laws', 'The steps of income tax, read in the law', 'The law says from which income on which share is taxed, and what stays free of tax. We work out the tax at every pay by these rules, for a person without a partner or children who earns only pay, and write down from which pay on one more unit of money is taxed at which rate.\n\nThe steps count pay before contributions\nMost laws tax only what is left after social contributions. We turn that around: where 35% goes to contributions and the tax is 10% of the rest, a step has 6.5%. So the steps can be laid over pay as it stands in the contract. They are multiples of average pay.\n\nA rate that falls again\nSome laws take the free amount away while pay rises. In that stretch one more unit of money is taxed higher than above it. That is the law, not a mistake.\n\nThe script stops where the steps give another tax than the law, anywhere from a quarter of average pay to four times as much.', 'rate of a step = (tax(b) - tax(a)) / (b - a), a and b the pays where the rule changes; from = a / average pay', 'income_tax_from|income_tax_rate|tax_average_pay'],
];
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_tax_laws.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/economy_tax_laws.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
writeFileSync('data/sources/tax_laws.csv', csv([['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], ...sources]));
writeFileSync('data/methods/tax_laws.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ...methods]));
console.log(facts.length + ' records');
await save();
