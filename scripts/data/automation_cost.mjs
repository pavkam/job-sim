// Two figures for the price block (asked by the money architect and the lead, 2026-12-30).
// (1) automation_cost_share_robots / _ai: what the robots or AI that take over work cost a company in a year, as a share of the pay
//     of the work they take over. (2) nairu_follow_speed: the share of the gap between unemployment and its normal level that the
//     normal level closes in a year after a long rise (hysteresis). Quotes are checked in the sources' own text.
// Usage: node scripts/data/automation_cost.mjs (RESUME=1 reuses data/raw/automation).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { quote } from './lib/csv.mjs';

const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/automation/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    execFileSync('curl', ['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const flat = (s) => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const pdf = (url, file) => execFileSync('pdftotext', ['-q', fetchTo(url, file), '-']).toString().replace(/\s+/g, ' ');
const html = (url, file) => flat(readFileSync(fetchTo(url, file), 'utf8'));
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};

const fo = html('https://fortune.com/2026/10/16/when-will-physical-ai-robots-pay-off/', 'fortune_2026.html');
const F1 = must(fo, 'Fortune', 'Consider a $90,000 industrial robot amortized over five years. At 2,000 working hours per year, the hardware contributes about $9 to each operating hour. Add maintenance and other expenses, and the total might approach $12.');
const F2 = must(fo, 'Fortune', 'a robot costs $2 an hour, according to a Roland Berger study earlier this year; $10 to $12 , according to JPMorgan or more than $35, according to reports on early industrial deployments');
const bls = JSON.parse(readFileSync(fetchTo('https://api.bls.gov/publicAPI/v1/timeseries/data/CMU2013000000000D', 'bls_ecec_mfg.json'), 'utf8'));
const latest = bls.Results.series[0].data[0];
const pay = Number(latest.value);
const share = (perHour) => Number((perHour / pay).toFixed(2));
const sv = pdf('https://digitaleconomy.stanford.edu/wp-content/uploads/2024/02/2024-01-18Beyond_AI_Exposure.pdf', 'svanberg.pdf');
const S1 = must(sv, 'Svanberg', 'only 23% of worker wages being paid for vision tasks would be attractive to automate');
const li = pdf('https://arxiv.org/pdf/2603.29121v1', 'arx.pdf');
const L1 = must(li, 'Li and others', 'At the firm level, total automation accounts for 10.8% of labor compensation: 8.4% through partial automation and 2.4% through full automation');
const b99 = pdf('https://www.brookings.edu/wp-content/uploads/1999/06/1999b_bpea_ball.pdf', 'ball99.pdf');
const B1 = must(b99, 'Ball 1999', 'The ratio captures the fraction of the rise in unemployment that feeds into the NAIRU; I call it the “degree of hysteresis.”');
const B2 = must(b99, 'Ball 1999', 'In some countries, such as the United States, the rise in unemployment was transitory; in others, including many European countries, the NAIRU rose and unemployment has remained high ever since.');
const B3 = must(b99, 'Ball 1999', 'the OECD NAIRU for Finland rose from 7.0 percent in 1990 to 12.8 percent in 1995');
const bm = pdf('https://www.nber.org/papers/w17044.pdf', 'bm.pdf');
const M1 = must(bm, 'Ball and Mazumder', 'long-term unemployment (the fraction of the labor force unemployed for more than 26 weeks) puts less downward pressure on inflation than short-term unemployment');
const bcs = pdf('https://www.nber.org/papers/w21726.pdf', 'bcs.pdf');
const C1 = must(bcs, 'Blanchard, Cerutti and Summers', 'We find that a high proportion of them have been followed by lower output or even lower growth');
// Ball (1999), Table 5, col. 5-4: degree of hysteresis = 0.69 - 0.10 x maximum easing; over about five years. A degree d over five
// years is a yearly speed of 1 - (1 - d)^(1/5).
const speed = (d) => Number((1 - (1 - d) ** (1 / 5)).toFixed(2));

const effects = [
  ['automation_cost_share_robots', 'automation', 'company_costs', 'share', share(12), share(5), share(35), 'of the yearly pay of the work a robot takes over, what the robot costs in a year (price over its life, upkeep, energy)', 0, 'WLD', 'fortune_robot_cost_2026|bls_ecec_mfg', 'Fortune, 16 October 2026 (Chaddha and Minevich), quoting Roland Berger and JPMorgan; BLS ECEC CMU2013000000000D, ' + latest.year + ' ' + latest.period + ': $' + pay + ' an hour', 'low',
    'Default: about $12 an hour against $' + pay + ' an hour of US manufacturing pay with all costs. "' + F1 + '" Low: two shifts halve the hardware share, about $5 an hour. High: early deployments, $35. "' + F2 + '" Integration and programming come on top and are left out. Robots work where wages are lower too: in a poorer country the same robot costs a larger share of local pay.'],
  ['automation_cost_share_ai', 'automation', 'company_costs', 'share', 0.5, 0.1, 0.9, 'of the yearly pay of the work AI takes over, what the AI costs in a year (building, running, upkeep, oversight)', 0, 'WLD', 'svanberg_2024|li_2026_partial_automation', 'Svanberg and others (2024), abstract; Li and others (2026), section on deployment scale', 'low',
    'Our estimate: no study I opened publishes the cost as a share of the pay it replaces. A firm automates a task only when the AI costs less than the pay, so the share lies between 0 and 1: near 1 for tasks just worth automating, lower for tasks shared at large scale. Default halfway, 0.5. How much exposed work is cheap enough at all is a separate question: "' + S1 + '" (computer vision, firm scale); "' + L1 + '". Shared platforms raise both shares and lower the cost.'],
  ['nairu_follow_speed', 'long_unemployment', 'normal_unemployment', 'share', speed(0.4), 0, speed(0.75), 'of the gap between unemployment and its normal level, the share the normal level closes in a year while unemployment stays high', 12, 'HIC', 'ball_1999|ball_mazumder_2011|bcs_2015', 'Ball (1999), Brookings Papers 2:1999, Table 5 (19 OECD countries, early 1980s); Ball and Mazumder (2011); Blanchard, Cerutti and Summers (2015), abstract', 'low',
    'Ball: "' + B1 + '" In his Table 5 the degree is 0.69 minus 0.10 per point of the largest policy easing over about five years, and lower with short unemployment benefits. "' + B2 + '" Finland: "' + B3 + '". Default 0.4 over five years, ' + speed(0.4) + ' a year. Low 0, the US in the 1980s. High 0.75 over five years, ' + speed(0.75) + ' a year, as in Finland and much of Europe. Higher where benefits last long and policy eases little. Ball and Mazumder: "' + M1 + '". Blanchard and others, 122 recessions: "' + C1 + '". Rich countries; elsewhere no study.'],
];
const SOURCES = [
  ['fortune_robot_cost_2026', 'Does a robot cost $2 or $35 an hour? N. Chaddha and M. Minevich, Fortune, 16 October 2026 (commentary)', 'Fortune', 'https://fortune.com/2026/10/16/when-will-physical-ai-robots-pay-off/', 'quoted for findings; the publisher keeps all rights'],
  ['bls_ecec_mfg', 'Employer costs for employee compensation: total compensation per hour worked, private industry, manufacturing', 'U.S. Bureau of Labor Statistics', 'https://data.bls.gov/timeseries/CMU2013000000000D', 'public domain (U.S. government work)'],
  ['svanberg_2024', 'Beyond AI exposure: which tasks are cost-effective to automate with computer vision? M. Svanberg, W. Li, M. Fleming, B. Goehring and N. Thompson, working paper (2024)', 'MIT FutureTech (Stanford Digital Economy Lab copy)', 'https://digitaleconomy.stanford.edu/wp-content/uploads/2024/02/2024-01-18Beyond_AI_Exposure.pdf', 'quoted for findings; the authors keep all rights'],
  ['li_2026_partial_automation', 'Economics of human and AI collaboration: when is partial automation more attractive than full automation? W. Li and others, arXiv 2603.29121 (2026)', 'arXiv', 'https://arxiv.org/abs/2603.29121', 'quoted for findings; the authors keep all rights'],
  ['ball_1999', 'Aggregate demand and long-run unemployment. L. Ball, Brookings Papers on Economic Activity 2:1999', 'Brookings Institution', 'https://www.brookings.edu/wp-content/uploads/1999/06/1999b_bpea_ball.pdf', 'quoted for findings; the publisher keeps all rights'],
  ['ball_mazumder_2011', 'Inflation dynamics and the Great Recession. L. Ball and S. Mazumder, NBER Working Paper 17044 (2011)', 'National Bureau of Economic Research', 'https://www.nber.org/papers/w17044', 'quoted for findings; the authors keep all rights'],
  // bcs_2015 is described in data/sources/slump_scar.csv.
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/automation_cost.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/sources/automation_cost.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
console.log(JSON.stringify(effects.map((e) => [e[0], e[4], e[5], e[6]])));
