// What an AI system for one task costs a company in dollars: to set up, to keep up in a year, and how many years it lasts.
// For the rule in docs/research/pace.md: a company buys the machine when a year with it costs less than the pay it saves.
// Run: node scripts/data/ai_cost.mjs (RESUME=1 reuses the download in data/raw/ai_cost)
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/ai_cost/';
mkdirSync(RAW, { recursive: true });
// The source svanberg_2024 is described in data/sources/automation_cost.csv.
const URL = 'https://digitaleconomy.stanford.edu/wp-content/uploads/2024/02/2024-01-18Beyond_AI_Exposure.pdf';
if (!(process.env.RESUME === '1' && existsSync(RAW + 'svanberg.pdf'))) {
  curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + 'svanberg.pdf', URL]);
}
const text = pdfText(RAW + 'svanberg.pdf');
[
  'yearly maintenance cost of Ceng,m = $242,840',
  'Total Cost: $1,765,000',
  'Total Cost: $242,840',
  'these are the full cost of developing and deploying a production-ready system',
  'the only cost of the system is that of a small engineering team, with an implementation cost of',
  '$122,840',
  '$165,000',
  'L System lifespan 10 years 5 years 2 years',
  'Engineering costs 0.2',
].forEach((words) => quoteFrom(text, 'Svanberg and others', words));

const WHERE = 'Svanberg and others (2024), section 1.3.1, Table 2 and appendix A.3';
const SCOPE = ' It is for systems that see (computer vision), built for one company in the USA. A language model that a company only subscribes to costs far less to start, and the paper does not price it. Not read by the engine yet: it is for the rule that a company buys the machine when that is cheaper than the pay it saves.';
const effects = [
  ['ai_setup_cost', 'automation', 'company_costs', 'level', 1765000, 165000, 3530000, 'US dollars, once, to set up one AI system for one task in one company', 0, 'WLD', 'svanberg_2024', WHERE, 'low',
    'Default: a system ready for daily work, six months of a team of eleven. Low: only a small team, with free data and free computing. High: twice the default, the high case of the paper.' + SCOPE],
  ['ai_upkeep_cost', 'automation', 'company_costs', 'level', 242840, 122840, 485680, 'US dollars a year, to keep one such system going', 0, 'WLD', 'svanberg_2024', WHERE, 'low',
    'Default: the part of a team of five that looks after the system. Low: a small team. High: twice the default, the high case of the paper. Computing comes on top and is small.' + SCOPE],
  ['ai_system_life', 'automation', 'company_costs', 'years', 5, 2, 10, 'years that one such system lasts before it has to be built again', 0, 'WLD', 'svanberg_2024', WHERE, 'low',
    'Assumed by the authors, not measured. They try 2 and 10 years as well.' + SCOPE],
];
writeFileSync('data/effects/ai_cost.csv', [['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], ...effects].map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n');

// From how many people's work on it pays, at 5% a year above prices as in the paper. For docs/research/pace.md.
const yearly = (setup, upkeep) => (setup * 0.05) / (1 - 1.05 ** -5) + upkeep;
const [full, bare] = [yearly(1765000, 242840), yearly(165000, 122840)];
console.log('a year:', Math.round(full), Math.round(bare));
for (const [name, pay] of [['USA', 75275], ['Germany', 55758], ['Romania', 20669], ['China', 9700], ['Brazil', 7300], ['India', 3059]]) {
  console.log(name, (full / pay).toFixed(1), (bare / pay).toFixed(1));
}
await save();
