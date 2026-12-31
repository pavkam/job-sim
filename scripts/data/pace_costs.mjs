// What it costs to take up AI by subscription and to build in a robot, and how fast these prices fell. For the rule in docs/research/pace.md.
// Run: node scripts/data/pace_costs.mjs (RESUME=1 reuses the downloads in data/raw/pace_costs)
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const RAW = 'data/raw/pace_costs/';
mkdirSync(RAW, { recursive: true });
const textOf = (file, url) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  const raw = readFileSync(RAW + file);
  return raw.subarray(0, 4).toString() === '%PDF' ? pdfText(RAW + file) : raw.toString('utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&#?[a-z0-9]+;/g, ' ');
};
// id, file, address, title, publisher, licence, words that must stand there
const FINDINGS = 'quoted for findings; the authors keep all rights';
const FIGURES = 'quoted for figures';
const SOURCES = [
  ['seat_price_claude', 'claude', 'https://claude.com/pricing', 'Price page, Team plan', 'Anthropic', FIGURES, ['$20 Per seat / month if billed annually', '$100 Per seat / month if billed annually']],
  ['seat_price_microsoft', 'ms', 'https://www.microsoft.com/en-us/microsoft-365-copilot/pricing', 'Price page, Microsoft 365 Copilot Business', 'Microsoft', FIGURES, ['Originally starting from $21.00 now starting from $18.00']],
  ['seat_price_github', 'ghbiz', 'https://docs.github.com/en/copilot/get-started/plans', 'Plans for GitHub Copilot', 'GitHub', FIGURES, ['Copilot Business $19 USD per granted seat per month']],
  ['seat_price_mistral', 'mistral', 'https://mistral.ai/pricing', 'Price page, Team plan', 'Mistral AI', FIGURES, ['$24.99 /user/mo']],
  ['brynjolfsson_2005_remarks', 'erpnber', 'https://www.nber.org/chapters/c10629.pdf', 'Remarks in Measuring Capital in the New Economy. E. Brynjolfsson and others (2005)', 'National Bureau of Economic Research', FINDINGS, ['computer hardware accounted for just 11 percent of the total initial costs', 'accounted for only 18 percent of the costs']],
  ['brynjolfsson_yang_1999', 'erpitq', 'https://www.ic.unicamp.br/~wainer/cursos/impactos2002/itq99-12-25.pdf', 'The intangible costs and benefits of computer investments. E. Brynjolfsson and S. Yang (1999)', 'MIT Sloan School (copy at Unicamp)', FINDINGS, ['6.5 = $3.2/$20.8', '2.65 = 0.7 + 0.3*6.5']],
  ['fornino_2020', 'fornino', 'https://carloalberto.org/wp-content/uploads/2021/01/JMP_Fornino.pdf', 'Paper on robots and workers with Figure 1, the total cost of a welding robot system, from Sirkin and others (2015). M. Fornino', 'Collegio Carlo Alberto', FINDINGS, ['Total System Cost of a Typical Spot-Welding Robot in the U.S. Automotive Industry', '81 33 55 9 62 8 46 7 39 33 40 45 40 36 43 33 30 28']],
  ['ifr_methods_2026', 'ifrm', 'https://ifr.org/img/worldrobotics/Sources___Methods_WR_2026_-_Industrial_Robots.pdf', 'World Robotics 2026, sources and methods, industrial robots', 'International Federation of Robotics', FIGURES, ['assuming an average service life of 12 years', 'the average service life was closer to 15 years', 'average service life of 5 years for robots in the automotive industry']],
  ['graetz_michaels_2015', 'graetz', 'https://cep.lse.ac.uk/pubs/download/dp1335.pdf', 'Robots at work. G. Graetz and G. Michaels, CEP Discussion Paper 1335 (2015)', 'Centre for Economic Performance, LSE', FINDINGS, ['by 2005 quality-adjusted robot prices were about one fifth of their 1990 level']],
  ['ai_price_fall_2025', 'falling', 'https://arxiv.org/pdf/2511.23455v1', 'Paper on the falling price of using language models, arXiv 2511.23455 (2025)', 'arXiv', FINDINGS, ['whereas models in the lowest bin declined by only 1.7']],
  ['seat_price_2024', 'team24', 'https://openai.com/blog/introducing-chatgpt-team', 'Introducing ChatGPT Team, 10 January 2024', 'OpenAI', FIGURES, ['ChatGPT Team costs $25/month per user when billed annually']],
  ['epoch_price_fall', 'epoch', 'https://epoch.ai/data-insights/llm-inference-price-trends', 'How fast the price of using language models fell', 'Epoch AI', FIGURES, ['we found prices declining between 9x per year and 900x per year']],
];
for (const [id, file, url, , , , words] of SOURCES) {
  const text = textOf(file, url);
  words.forEach((w) => quoteFrom(text, id, w));
}
// For the test only.
const DENSITY = textOf('dens26', 'https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany');
['with 1,066 industrial units per 10,000 employees', 'second place with 873 units', 'third place, at 469 units', 'Japan with 452 units', '8th worldwide with 323 units', 'Canada follows with 242 units and Mexico with 64 units', 'a robot density of 193 units'].forEach((w) => quoteFrom(DENSITY, 'density', w));

const fall = (from, to, years) => 1 - (to / from) ** (1 / years);
const SEATS = [19, 20, 21, 24.99];
const seat = 12 * ((SEATS[1] + SEATS[2]) / 2);
const rollout = (100 - 11 - 18) / 18;
const round = (x, n) => Number(x.toFixed(n));
const LATER = ' Not read by the engine yet: it is for the rule that a company buys the machine when that is cheaper than the pay it saves.';
const effects = [
  ['ai_seat_price', 'level', seat, 12 * 19, 12 * 100, 'US dollars a year for one person, for AI by subscription', 'seat_price_claude|seat_price_microsoft|seat_price_github|seat_price_mistral', 'Price pages, plans for companies, 30 December 2026', 'medium',
    'Default: the middle of four list prices for a standard seat, $19, $20, $21 and $24.99 a month (Microsoft before its discount of the day). Low: the cheapest. High: a seat for heavy use, $100 a month. Paid by the year where offered. OpenAI and Google showed prices in euros only and are left out. Heavy use costs more on top. What a seat takes over of a person’s work is not in it.' + LATER],
  ['software_rollout_multiple', 'ratio', round(rollout, 2), 2.65, 6.5, 'dollars for learning and for changing the work, for each dollar of new software', 'brynjolfsson_2005_remarks|brynjolfsson_yang_1999', 'Brynjolfsson and others (2005), remarks; Brynjolfsson and Yang (1999), section on software', 'low',
    'Default: 91 projects of large company software since 1997: 11% machines, 18% software, the rest, 71%, for new ways of working, setting up and training. 71 / 18 = 3.94. Low 2.65 and high 6.5: Brynjolfsson and Yang, from a survey of 51 large companies in 1998, partly counted twice, as they say. All of it is for large systems that run a company, not for an AI assistant. No study with such a split for AI was found.' + LATER],
  ['robot_system_cost', 'level', 133000, 104000, 182000, 'US dollars, once, for one welding robot ready for work', 'fornino_2020', 'Fornino, Figure 1, from Sirkin and others (2015), Boston Consulting Group', 'low',
    'Default 2014: robot $33,000, safety and sensors $45,000, programming and installing $46,000, managing the project $9,000. High: the same in 2005. Low: what the authors of 2015 expected for 2025, not a measurement. Car making in the USA. Read from the bars of a chart. So a complete system cost four times the robot in 2014, 3.3 times in 2005.' + LATER],
  ['robot_life', 'years', 12, 5, 15, 'years that an industrial robot works', 'ifr_methods_2026', 'IFR, sources and methods 2026, operational stock', 'medium',
    'Default: what the federation assumes. High: what its study of 2000 found. Low: tax tables of Germany and the USA. The federation says itself that this needs more research.' + LATER],
  ['robot_price_fall', 'share', round(fall(182, 133, 9), 3), round(fall(133, 104, 11), 3), round(fall(1, 0.2, 15), 3), 'of the price, less each year, for a robot system', 'fornino_2020|graetz_michaels_2015', 'Calculated from Fornino, Figure 1, and Graetz and Michaels (2015)', 'low',
    'Default: a complete system from $182,000 in 2005 to $133,000 in 2014. Low: expected in 2015 for the years to 2025. High: the robot alone, for equal quality, to one fifth between 1990 and 2005. Prices of the day, not less inflation, except the high case, which the authors do not say.' + LATER],
  ['ai_use_price_fall', 'ratio', 5, 1.7, 31, 'times cheaper each year, for AI that does equally well in a test', 'ai_price_fall_2025|epoch_price_fall|seat_price_2024', 'arXiv 2511.23455, abstract and the section on trends; Epoch AI; OpenAI', 'low',
    'Default: the lower end of 5 to 10 times. Low and high: the weakest and the strongest models. Epoch AI finds 9 to 900 times. It is the price of use, paid by the amount of text, for a test. A seat did not get cheaper like that: ChatGPT Team began at $25 a month in January 2024, and seats of today cost $19 to $25. Do not carry it on for many years.' + LATER],
];
const line = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/effects/pace_costs.csv', line([['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'],
  ...effects.map(([id, form, mid, low, high, unit, ids, where, sure, note]) => [id, 'automation', 'company_costs', form, mid, low, high, unit, 0, 'WLD', ids, where, sure, note])]));
writeFileSync('data/sources/pace_costs.csv', line([['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], ...SOURCES.map(([id, , url, title, publisher, licence]) => [id, title, publisher, url, READ, licence])]));

// The two tests, for docs/research/pace.md. Nothing is chosen here to fit.
const pay = new Map();
const factory = new Map();
for (const f of readdirSync('data/facts').filter((x) => x.endsWith('.csv'))) {
  for (const r of readTable('data/facts/' + f)) {
    if (r.indicator === 'average_pay' && r.category === '') {
      pay.set(r.iso3, Number(r.value));
    }
    if (r.indicator === 'pay_by_group' && r.category === 'factory') {
      factory.set(r.iso3, Number(r.value));
    }
  }
}
const spread = (r, years) => r / (1 - (1 + r) ** -years);
const seatYear = (price) => price * (1 + rollout * spread(0.05, 5));
console.log('seat a year with learning:', Math.round(seatYear(seat)), Math.round(seatYear(1200)));
for (const c of ['USA', 'DEU', 'ROU', 'CHN', 'BRA', 'PHL', 'IND', 'NGA']) {
  console.log(c, 'share of work a seat must save:', (100 * seatYear(seat) / pay.get(c)).toFixed(1), (100 * seatYear(1200) / pay.get(c)).toFixed(1));
}
const does = new Map();
const office = new Map();
for (const f of readdirSync('data/facts').filter((x) => x.endsWith('.csv'))) {
  for (const r of readTable('data/facts/' + f)) {
    if (r.indicator === 'pay_by_group' && r.category === 'office') {
      office.set(r.iso3, Number(r.value));
    }
    if (r.indicator === 'automation_exposure' && r.category === 'clerks_other') {
      does.set('clerks', Number(r.value));
    }
  }
}
const places = [...pay.keys()].filter((c) => c !== 'WLD' && office.has(c));
for (const price of [seat, 1200]) {
  const need = new Map(places.map((c) => [c, seatYear(price) / (pay.get(c) * office.get(c))]));
  const upTo = (x) => [...need.values()].filter((v) => v <= x).length;
  console.log('office work, seat of', price, 'in', places.length, 'countries. A tenth, a fifth, what AI can do for clerks', does.get('clerks'), ':', upTo(0.1), upTo(0.2), upTo(does.get('clerks')), ['IND', 'PHL', 'CHN', 'NGA', 'ETH'].map((c) => c + ' ' + need.get(c).toFixed(2)).join(' '));
}
const robotYear = 133000 * spread(0.05, 12) + 6000;
console.log('robot a year:', Math.round(robotYear));
const ranks = (list) => list.map((x) => list.filter((y) => y < x).length + (list.filter((y) => y === x).length + 1) / 2);
const together = (a, b) => {
  const [p, q] = [ranks(a), ranks(b)];
  const mean = (l) => l.reduce((s, x) => s + x, 0) / l.length;
  const [m, n] = [mean(p), mean(q)];
  const sum = (g) => p.reduce((s, _, i) => s + g(p[i] - m, q[i] - n), 0);
  return sum((x, y) => x * y) / Math.sqrt(sum((x) => x * x) * sum((_, y) => y * y));
};
const robots = { KOR: 1066, SGP: 873, DEU: 469, JPN: 452, USA: 323, CAN: 242, CHN: 193, MEX: 64 };
const worker = (c) => pay.get(c) * factory.get(c);
for (const c of Object.keys(robots)) {
  console.log(c, robots[c], Math.round(worker(c)), [1, 2, 3].map((n) => ((n * worker(c)) / robotYear).toFixed(2)).join(' / '));
}
console.log('robots against pay, order:', together(Object.values(robots), Object.keys(robots).map(worker)).toFixed(2));
const use = JSON.parse((textOf('euai', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/isoc_eb_ai?format=JSON&lang=EN&indic_is=E_AI_TANY&unit=PC_ENT&lastTimePeriod=1'), readFileSync(RAW + 'euai', 'utf8')));
const sizes = Object.keys(use.dimension.size_emp.category.index);
const geos = Object.keys(use.dimension.geo.category.index);
const at = (g, k) => use.value[String(sizes.indexOf(k) * geos.length + geos.indexOf(g))];
const ISO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR', BA: 'BIH', AL: 'ALB', RS: 'SRB', TR: 'TUR' };
const all = Object.keys(ISO).filter((g) => at(g, 'GE250') !== undefined && at(g, '10-49') !== undefined && pay.has(ISO[g]));
console.log(all.length, 'countries. EU small, middle, large:', at('EU27_2020', '10-49'), at('EU27_2020', '50-249'), at('EU27_2020', 'GE250'));
console.log('large above small in', all.filter((g) => at(g, 'GE250') > at(g, '10-49')).length);
for (const k of ['10-49', '50-249', 'GE250']) {
  console.log('AI use against pay, order,', k, together(all.map((g) => at(g, k)), all.map((g) => pay.get(ISO[g]))).toFixed(2));
}

// Robots by industry and by size, share of companies with industrial robots, 2022. What the rule expects, written down before looking:
// more in larger companies, since setting up is paid once, and within one industry more where pay is higher.
const cube = (file, table, query) => {
  textOf(file, 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + table + '?format=JSON&lang=EN&indic_is=E_RBTI&unit=PC_ENT&time=2022' + query);
  const d = JSON.parse(readFileSync(RAW + file, 'utf8'));
  const keys = d.id.map((k) => Object.keys(d.dimension[k].category.index));
  return (want) => {
    const at = d.id.reduce((sum, k, i) => {
      const n = keys[i].length === 1 ? 0 : keys[i].indexOf(want[k]);
      return n < 0 ? NaN : sum * d.size[i] + n;
    }, 0);
    return Number.isNaN(at) ? undefined : d.value[String(at)];
  };
};
const bySize = cube('robots_size', 'isoc_eb_p3d', '');
const byIndustry = cube('robots_industry', 'isoc_eb_p3dn2', '');
const show = (x) => (x === undefined ? '-' : x);
console.log('EU robots by size:', ['10-49', '50-249', 'GE250'].map((k) => show(bySize({ geo: 'EU27_2020', size_emp: k }))).join(' '));
const both = Object.keys(ISO).filter((g) => bySize({ geo: g, size_emp: 'GE250' }) !== undefined && bySize({ geo: g, size_emp: '10-49' }) !== undefined);
console.log('large above small in', both.filter((g) => bySize({ geo: g, size_emp: 'GE250' }) > bySize({ geo: g, size_emp: '10-49' })).length, 'of', both.length);
for (const n of ['C', 'C10-C12', 'C13-C15', 'C16-C18', 'C19-C23', 'C24_C25', 'C26', 'C27_C28', 'C29_C30', 'C31-C33', 'F', 'G', 'H', 'I', 'J']) {
  const have = Object.keys(ISO).filter((g) => byIndustry({ geo: g, nace_r2: n }) !== undefined && worker(ISO[g]) > 0);
  const [share, wage] = [have.map((g) => byIndustry({ geo: g, nace_r2: n })), have.map((g) => worker(ISO[g]))];
  console.log(n, 'EU', show(byIndustry({ geo: 'EU27_2020', nace_r2: n })), have.length > 7 ? 'against pay ' + together(share, wage).toFixed(2) + ' over ' + have.length : 'too few');
}
await save();
