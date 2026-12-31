/**
 * Evidence under the two laws of the scenario builder (src/scenario/draw.ts) that were only our judgement:
 * how fast AI gets better, in the builder's own unit, and the part of the time saved that costs jobs.
 * The speed is fitted to the Anthropic Economic Index: the share of jobs with at least a quarter of their tasks seen in use.
 * Writes data/effects/labour_builder.csv. Run: node scripts/data/labour_builder.mjs  (RESUME=1 reuses data/raw/aei_exposure/)
 */
import { mkdir } from 'node:fs/promises';
import { fetchOpen } from './lib/download.mjs';
import { existsSync, readFile, save, writeFile } from './lib/tables.mjs';

const RAW = 'data/raw/aei_exposure';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const HF = 'https://huggingface.co/datasets/Anthropic/EconomicIndex/resolve/main/release_2025_02_10/';

async function download(name) {
  const path = RAW + '/' + name;
  if (!(process.env.RESUME && existsSync(path))) {
    const res = await fetchOpen(HF + name, { headers: { 'User-Agent': UA } });
    if (!res.ok) {
      throw new Error(name + ': ' + res.status);
    }
    await writeFile(path, await res.text());
  }
  return readFile(path, 'utf8');
}
/** A small CSV reader with quoted fields. */
function rows(text) {
  const out = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') {
        i++;
      }
      row.push(field);
      out.push(row);
      row = [];
      field = '';
    } else {
      field += c;
    }
  }
  if (field || row.length) {
    row.push(field);
    out.push(row);
  }
  return out;
}
const r2 = (v) => Math.round(v * 100) / 100;
const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';

await mkdir(RAW, { recursive: true });
// The first Economic Index (data of December 2024 and January 2025): which O*NET tasks were seen at all
const seen = new Set(rows(await download('onet_task_mappings.csv')).slice(1).map((r) => r[0].trim().toLowerCase()));
const byJob = new Map();
for (const r of rows(await download('onet_task_statements.csv')).slice(1)) {
  if (r[0]) {
    const job = byJob.get(r[0]) ?? { tasks: 0, seen: 0 };
    job.tasks++;
    job.seen += seen.has(r[3].trim().toLowerCase()) ? 1 : 0;
    byJob.set(r[0], job);
  }
}
const coverage = [...byJob.values()].map((j) => j.seen / j.tasks);
// The builder's law: what is reached of a job is 1 - (1 - today)^ability
const above = (ability, level) => coverage.filter((c) => 1 - (1 - c) ** ability >= level).length / coverage.length;
const quarter = above(1, 0.25);
const most = above(1, 0.75);
console.log('First index: ' + Math.round(quarter * 1000) / 10 + '% of ' + coverage.length + ' jobs with a quarter of their tasks seen (published 36%), ' + Math.round(most * 1000) / 10 + '% with three quarters (published 4%)');
if (Math.abs(quarter - 0.36) > 0.01 || Math.abs(most - 0.04) > 0.01) {
  throw new Error('The coverage of the first index is not reproduced');
}
// Published later: 49% in the January 2026 report (data of November 2025), barely changed in March 2026 (data of February 2026)
let ability = 1;
while (above(ability, 0.25) < 0.49) {
  ability += 0.001;
}
const toNov = 10.5;
const toFeb = 13.1;
const useRate = ability ** (12 / toFeb) - 1;
const useRateNov = ability ** (12 / toNov) - 1;
// METR 50% time horizon, doubling time since 2024 under Time Horizon 1.1: 89 days. Over the same months the horizon doubled this often:
const doublings = (toNov * 30.44) / 89;
const perDoublingUse = ability ** (1 / doublings) - 1;
// GDPval wins or ties against experts: GPT-4o 13.7% (May 2024), Claude Opus 4.1 47.6% (August 2025), 15 months apart
const gdpAbility = Math.log(1 - 0.476) / Math.log(1 - 0.137);
const gdpRate = gdpAbility ** (12 / 15) - 1;
const perDoublingGdp = gdpAbility ** (1 / ((15 * 30.44) / 89)) - 1;
// The slower pace of 2019 to 2025: a doubling every 7 months
const slowRate = (1 + perDoublingUse) ** (12 / 7) - 1;
console.log('Ability ' + r2(ability) + ' by February 2026: ' + r2(useRate) + ' a year (' + r2(useRateNov) + ' to November 2025); GDPval ' + r2(gdpRate) + '; per doubling of the horizon ' + r2(perDoublingUse) + ' (use) to ' + r2(perDoublingGdp) + ' (GDPval); at the 2019-2025 pace ' + r2(slowRate));

const effects = [
  [
    'ai_ability_growth', 'ai_ability', 'technology_use', 'growth', r2(useRate), r2(slowRate), r2(gdpRate), 'yearly rise of the ability in the builder, where what is reached of a job is 1 - (1 - today)^ability', 0, 'WLD',
    'anthropic_economic_index_2025|anthropic_aei_jan2026|anthropic_aei_mar2026|metr_time_horizons|metr_time_horizon_11|gdpval_2025',
    'Our calculation (scripts/data/labour_builder.mjs). Anthropic Economic Index, first report: ' + Math.round(quarter * 100) + '% of ' + coverage.length + ' jobs with at least a quarter of their tasks seen, reproduced from release_2025_02_10; January 2026 report: 49%; March 2026 report: barely changed. METR Time Horizon 1.1: doubling every 89 days since 2024, 7 months 2019-2025 (TH1, arXiv 2503.14499 abstract). GDPval (arXiv 2510.04374, section 3.1; TechCrunch interview): 13.7% GPT-4o, 47.6% Claude Opus 4.1.',
    'low',
    'Default: the ability that takes the first index to 49% of jobs, ' + r2(ability) + ' in ' + toFeb + ' months. Low: the rise per doubling of the METR horizon in the same months (' + r2(perDoublingUse) + '), at the slower pace of 2019-2025, a doubling every 7 months. High: GDPval, expert-level deliverables on chosen digital tasks. None of them measures the share of all work: the index counts tasks seen in use, so it also counts more people using it and grows with each new sample; GDPval covers 44 digital occupations; METR measures the length of software tasks. Each says how fast it was in 2024-2026, not that it goes on.',
  ],
  [
    'jobs_per_time_saved', 'ai_use', 'job_loss', 'share', 0.5, 0, 0.85, 'part of the time saved that costs jobs while machines do little of a job', 0, 'WLD',
    'bessen_2019|humlum_vestergaard_2025|koch_manuylov_smolka_2021|acemoglu_lelarge_restrepo_2020|acemoglu_restrepo_2020|dauth_2021|feigenbaum_gross_2024|census_ces_wp_26_25',
    'Bessen 2019 (working paper p. 28): price elasticity of demand cotton 2.13 (1810) to 0.02 (1995), steel 3.49 (1860) to 0.16 (1982), autos 6.77 (1910) to 0.15 (2007); Humlum and Vestergaard 2025 (BFI WP 2025-56, PDF p. 2 and 4): time savings 2.8% of work hours, effects on earnings and hours above 1% ruled out; Koch, Manuylov and Smolka 2021 (abstract): adopters +20-25% output, net job creation 10%; Acemoglu, Lelarge and Restrepo 2020 (PDF p. 2): 20 points more robot adoption, 3.2% less industry employment; Census CES-WP-26-25 abstract.',
    'low',
    'In Bessen\'s model the jobs of an industry change with its productivity by the elasticity of demand less 1, so the part of the time saved that costs jobs is 1 less the elasticity: below 0 while demand was elastic (jobs grew), 0.84 to 0.98 once it was satiated. High 0.85: mature industries. Low 0: firms that adopt AI or robots so far keep or add jobs, and chatbots saving 2.8% of hours moved neither hours nor pay by 1%, which allows at most about 0.35 in the short run. Competitors of adopting firms lose jobs, so an industry loses more than a firm. Default 0.5 lies between. The form fits in direction: demand satiates as use grows, so the part that costs jobs rises (Bessen), and occupations that were nearly all automated, like telephone operators, disappeared (Feigenbaum and Gross). No study measures the curve between. The jobs that others found elsewhere are the new work of the builder, not this part.',
  ],
  [
    'new_work_per_job_lost', 'job_loss', 'job_creation', 'share', 0.5, 0, 1, 'new jobs made by new tasks for each job that machines take', 0, 'WLD',
    'acemoglu_restrepo_2019|dauth_2021|feigenbaum_gross_2024|acemoglu_restrepo_2020|acemoglu_lelarge_restrepo_2020|autor_new_frontiers_2024',
    'Acemoglu and Restrepo 2019 (JEP 33(2); working paper PDF p. 15): 1947-1987 displacement 0.48% and reinstatement 0.47% of labour demand a year; 1987-2017 displacement 0.7% and reinstatement 0.35%. Dauth and others 2021 abstract: losses in manufacturing fully offset by new jobs in services. Feigenbaum and Gross 2024 abstract: later cohorts of young women no less employed. Autor and others 2024 (QJE 139(3), PDF p. 2): the majority of current employment is in job specialties new since 1940.',
    'low',
    'Default 0.5: the new tasks of 1987-2017 made up half of what automation took (0.35 of 0.7). High 1: 1947-1987 (0.47 of 0.48), German robots and the telephone operators, where new jobs replaced the lost ones. Low 0: US local labour markets and French industries exposed to robots lost jobs on net. Autor and others find that new work answers technologies that complement work, not automating ones, so it need not grow with the jobs that machines take.',
  ],
  [
    'new_work_years_later', 'job_loss', 'job_creation', 'years', 2, 0, 10, 'years from the lost jobs to the new work', 0, 'WLD',
    'lachowska_2020|dauth_2021|acemoglu_restrepo_2019|autor_new_frontiers_2024',
    'Lachowska, Mas and Woodbury 2020 (AER 110(10); working paper PDF p. 21-23): earnings and hours of displaced workers drop, then partly recover after two years. Dauth and others 2021 abstract: new jobs in services in the same period. Acemoglu and Restrepo 2019: reinstatement measured in the same years as displacement. Autor and others 2024 (PDF p. 34): new work linked to augmenting innovations with a lag of one decade.',
    'low',
    'Default 2: when displaced workers have mostly found work again. Low 0: in the national accounts and in Germany new tasks came in the same years. High 10: new occupations follow the innovations that create them by about a decade. None measures the wait for new work after one wave of automation as such.',
  ],
  [
    'new_work_pay', 'job_loss', 'pay_after_job_loss', 'share', 0.8, 0.65, 0.93, 'pay in the new work against the old', 0, 'HIC',
    'lachowska_2020|davis_vonwachter_2011|frenette_2007|california_2003|bessen_auto_reaction_2025|feigenbaum_gross_2024',
    'Lachowska, Mas and Woodbury 2020 (working paper PDF p. 21 and 23): earnings about 16% lower in the long run, hourly wages about 7% lower for good. California report 2002 abstract: 17-25% lower 3-5 years after. Frenette, Morissette and Zhang 2007 abstract: 18-35% for high-seniority men. Davis and von Wachter 2011 abstract: 1.4 years of earnings lost over 20 years, 2.8 in recessions. Bessen and others 2025 abstract: automation cost incumbents 9% of one year of earnings over five years. Feigenbaum and Gross 2024 abstract: displaced operators a decade later in lower-paying work.',
    'medium',
    'Default 0.8: one less the lasting pay loss of displaced workers in rich countries (lasting_pay_loss, 0.2). Low 0.65: the largest losses, of long-serving men. High 0.93: the hourly wage alone, when the hours come back. About twice the loss when unemployment is high (lasting_pay_loss_high_unemployment). This is the pay of people who lost their jobs. New occupations themselves paid more than average after 1980 when professional and less when in services (Autor and others), so the pay of the new work as such has no single number.',
  ],
];
const head = 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note';
await writeFile('data/effects/labour_builder.csv', head + '\n' + effects.map((e) => e.map((v, i) => ([7, 11, 13].includes(i) ? q(v) : v)).join(',')).join('\n') + '\n');
await save();
