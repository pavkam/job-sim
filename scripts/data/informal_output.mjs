// What people who fall back on informal work add to output: output per informal worker against formal
// workers, how much of it GDP counts, and what a newcomer in a slump adds rather than takes from those already there. Reads the studies
// and checks the quotes in their text; the effect rows are written to data/effects/informal_output.csv.
// Usage: node scripts/data/informal_output.mjs. RESUME=1 reuses the downloads in data/raw/informal.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/informal/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};
const lps = execFileSync('pdftotext', ['-q', fetchTo('https://www.nber.org/papers/w20205.pdf', 'laporta_shleifer_2014.pdf'), '-']).toString().replace(/\s+/g, ' ');
const blog = readFileSync(fetchTo('https://blogs.worldbank.org/en/developmenttalk/challenges-informality', 'wb_blog_0.html'), 'utf8')
  .replace(/<script[\s\S]*?<\/script>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;|&#\d+;/g, ' ')
  .replace(/\s+/g, ' ');
const L1 = must(lps, 'La Porta and Shleifer', 'across all the surveys, informal firms add only 20 percent the value per employee of formal firms. The ratio of value added by informal firms to that by formal firms ranges from 1 percent in Congo to 70 percent in Cape Verde');
const L2 = must(lps, 'La Porta and Shleifer', 'they do not cover the proverbial sellers of flowers and vegetables, who are also informal but have even lower productivity');
const L3 = must(lps, 'La Porta and Shleifer', 'the informal economy is largely disconnected from the formal economy');
const W1 = must(blog, 'World Bank', 'The average informal firm in emerging market and developing economies is only one-quarter as productive as the average firm operating in the formal sector');
const W2 = must(blog, 'World Bank', 'accounts for about a third of GDP and 70 percent of employment');
// Our own check: a third of output made by 70% of the workers.
const implied = (1 / 3 / (2 / 3)) / (0.7 / 0.3);

const effects = [
  ['informal_output_per_worker', 'informal_work', 'output_per_worker', 'ratio', 0.25, 0.2, 0.7, 'output of an informal worker as a share of that of a formal worker in the same country', 0, 'LMC|LIC|UMC', 'laporta_shleifer_2014|wb_long_shadow_2022', 'La Porta and Shleifer 2014, section on productivity; World Bank, The Long Shadow of Informality (2022), as summarised on its blog', 'medium',
    'World Bank: "' + W1 + '". La Porta and Shleifer, World Bank firm surveys: "' + L1 + '"; the surveys "' + L2 + '". Our check: the informal sector "' + W2 + '" in these countries, which gives ' + implied.toFixed(2) + '. We found no split by country group beyond the spread across countries.'],
  ['informal_output_in_gdp', 'informal_work', 'gdp', 'share', 0.5, 0, 1, 'share of what informal workers make that the national accounts count in GDP', 0, 'LMC|LIC|UMC', 'wb_long_shadow_2022', 'World Bank blog on The Long Shadow of Informality; docs/research/informal_output.md', 'low',
    'Our judgement, awaiting a study: national accounts are meant to count informal work too, and many add estimates for it, but the World Bank gives the informal sector as about a third of GDP in percent of official GDP, so part of it is outside. We found no number by country of how much is counted.'],
  ['informal_entry_added_output', 'informal_employment', 'informal_output', 'share', 0.5, 0.15, 1, 'of the output of an average informal worker, the share a newcomer in a slump adds rather than takes from those already there', 60, 'WLD', 'dix_carneiro_kovak_2019|laporta_shleifer_2014', 'Dix-Carneiro and Kovak (2019), Table 6 panel E col. 1 with Table 5, as in informal_pay_crowding', 'low',
    'Mirrors informal_pay_crowding: with its default -0.5, 1% more informal workers lower informal earnings per worker by 0.5%, so all informal earnings rise 0.5%, and a newcomer adds half a worker. At the study\'s -0.85 (the low, 0.15), most of what newcomers earn they take from those already there. By 2010 that fall had gone while informal work stayed larger, so after about ten years a newcomer adds nearly a whole worker (the high, 1). La Porta and Shleifer: "' + L3 + '", so its customers are mostly its own.'],
];
const SOURCES = [
  ['laporta_shleifer_2014', 'Informality and development. R. La Porta and A. Shleifer, NBER Working Paper 20205 (2014); Journal of Economic Perspectives 28(3)', 'National Bureau of Economic Research', 'https://www.nber.org/papers/w20205', 'quoted for findings; the authors keep all rights'],
  ['wb_long_shadow_2022', "The Long Shadow of Informality: Challenges and Policies. F. Ohnsorge and S. Yu (eds.), as summarised on the World Bank blog Let's Talk Development", 'World Bank', 'https://blogs.worldbank.org/en/developmenttalk/challenges-informality', 'CC BY 3.0 IGO'],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/informal_output.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/sources/informal_output.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
console.log(JSON.stringify({ implied }));
await save();
