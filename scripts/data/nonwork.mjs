// What time without work is worth to people, as a share of the pay before tax they would get, without any benefit (for the choice
// between taking a job, informal work and waiting). Two field experiments measure it; two calibrated models stand beside them.
// (1) Mas and Pallais, Labor Supply and the Value of Non-Work Time: working paper (AEA conference copy, September 2017) and the
//     abstract of the published version (American Economic Review: Insights 1(1), 2019).
// (2) Agness, Baseler, Chassang, Dupas and Snowberg, Valuing the Time of the Self-Employed (NBER WP 29752, 2022).
// (3) Chodorow-Reich and Karabarbounis, The Cyclicality of the Opportunity Cost of Employment (NBER WP 19678), Table 4.
// (4) Hall and Milgrom, The Limited Influence of Unemployment on the Wage Bargain (authors' copy), equation (21).
// Every quote and number is looked up in the text of the paper. Usage: node scripts/data/nonwork.mjs. RESUME=1 reuses data/raw/nonwork.
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const RAW = 'data/raw/nonwork/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};

const mp = pdfText(fetchTo('https://aeaweb.org/conference/2018/preliminary/paper/hFT9YiSN', 'mp_2018.pdf'));
quoteFrom(mp, 'Mas and Pallais', 'the estimates imply a value of non-work time relative to predicted pre-tax earnings of z = 0.58 (s.e.=0.04)');
quoteFrom(mp, 'Mas and Pallais', 'Table 6 shows that the UAS estimate is z = 0.61 (s.e.=0.03)');
const M1 = quoteFrom(mp, 'Mas and Pallais', 'Applying an effective tax rate of 0.2 increases z by');
const M2 = quoteFrom(mp, 'Mas and Pallais', 'To the extent that few of our job-seekers are receiving unemployment insurance (UI) benefits, our estimates also do not include reductions in these benefits');
const aea = readFileSync(fetchTo('https://www.aeaweb.org/articles?id=10.1257/aeri.20180070', 'aea.html'), 'utf8').replace(/<[^>]+>/g, ' ');
const M3 = quoteFrom(aea, 'Mas and Pallais, abstract', '60 percent of after-tax marginal product, and 72 percent when including fixed costs of employment and child-care costs');

const ag = pdfText(fetchTo('https://www.nber.org/papers/w29752.pdf', 'agness.pdf'));
const A1 = quoteFrom(ag, 'Agness and others', 'choices bound the average value of time at 40–100% of the market wage');
quoteFrom(ag, 'Agness and others', 'Our results indicate an average value of time of 60% of the market wage');

const crk = pdfText(fetchTo('https://www.nber.org/papers/w19678.pdf', 'crk.pdf'));
quoteFrom(crk, 'Chodorow-Reich and Karabarbounis', 'ranging between 0.41 and 0.90');
quoteFrom(crk, 'Chodorow-Reich and Karabarbounis, Table 4', 'p 1.39 1.39 1.39 1.39 z 0.47 0.47 0.75 0.96 ξ 0.41 0.41 0.70 0.90 b 0.06 0.06 0.06 0.06');
const hm = pdfText(fetchTo('https://web.stanford.edu/~milgrom/WorkingPapers/hm%20bargaining.pdf', 'hm.pdf'));
quoteFrom(hm, 'Hall and Milgrom', 'We take b= 0.25 as a reasonable estimate between the two bounds');
quoteFrom(hm, 'Hall and Milgrom', '= 0.71. These findings');

const r2 = (x) => x.toFixed(2);
// The models count in the product of a worker after tax; over the product before tax they are 0.41 / 1.39 to 0.90 / 1.39.
const model = [0.41 / 1.39, 0.9 / 1.39];
const effects = [
  ['nonwork_time_value', 'time_without_work', 'personal_income', 'share', 0.6, 0.4, 1, 'share of the pay before tax in a full-time job that the same person could get, without any benefit', 0, 'WLD',
    'mas_pallais_2019|agness_and_others_2022|chodorow_reich_karabarbounis_2016|hall_milgrom_2008',
    'Mas and Pallais: 0.58 (s.e. 0.04) for unemployed applicants, section 1 and Table 3, 0.61 (0.03) in a national survey, Table 6; Agness and others: 60% of the market wage, bounds 40-100%, section 1; Chodorow-Reich and Karabarbounis, Table 4; Hall and Milgrom, equation (21)', 'medium',
    'What rest, care and work at home are worth to a person against a full-time job. Two field experiments with real choices agree: job applicants in the USA 0.58, farming households in western Kenya 0.60. Low and high are the bounds in Kenya: "' + A1 + '". The high end is a bound, not a likely average: at 1 nobody gains from a job at the usual pay. Benefits are not in it and must be added: "' + M2 + '". Pay before tax: "' + M1 + '" 25%, so against pay after tax the same value is a larger share. The published version puts it at "' + M3 + '"; commuting and child care are not in our number. Models that infer it instead of measuring it give ' + r2(model[0]) + ' to ' + r2(model[1]) + ' of what a worker makes before tax (Chodorow-Reich and Karabarbounis, without benefits) and ' + r2(0.71 - 0.25) + ' (Hall and Milgrom, 0.71 less 0.25 for benefits). Two countries only: phone and data entry jobs, mostly women, in one, casual farm work in the other. No crisis and no country\'s informal work was used to choose it.'],
];
const SOURCES = [
  ['mas_pallais_2019', 'Labor Supply and the Value of Non-Work Time: Experimental Estimates from the Field. A. Mas and A. Pallais, American Economic Review: Insights 1(1), 111-126 (2019); numbers from the working paper of September 2017', 'American Economic Association', 'https://doi.org/10.1257/aeri.20180070'],
  ['agness_and_others_2022', 'Valuing the Time of the Self-Employed. D. Agness, T. Baseler, S. Chassang, P. Dupas and E. Snowberg, Working Paper 29752 (2022)', 'National Bureau of Economic Research', 'https://www.nber.org/papers/w29752'],
  ['chodorow_reich_karabarbounis_2016', 'The Cyclicality of the Opportunity Cost of Employment. G. Chodorow-Reich and L. Karabarbounis, Working Paper 19678; Journal of Political Economy 124(6) (2016)', 'National Bureau of Economic Research', 'https://www.nber.org/papers/w19678'],
  ['hall_milgrom_2008', "The Limited Influence of Unemployment on the Wage Bargain. R. Hall and P. Milgrom, American Economic Review 98(4), 1653-1674 (2008); read in the authors' copy", 'American Economic Association', 'https://web.stanford.edu/~milgrom/WorkingPapers/hm%20bargaining.pdf'],
];
const csv = (head, rows) => head + '\n' + rows.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/nonwork.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/sources/nonwork.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map((s) => [...s, READ, 'quoted for findings; the authors keep all rights'])));
console.log(JSON.stringify({ model }));
await save();
