// How many months of work go into a business before its first sale, and how much of that work AI leaves.
// Nobody measures either, so both are estimates of ours from what comes near: docs/research/first_sale.md.
// Run: node scripts/data/first_sale.mjs
import { keep } from '../world/records.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-31';
const WORK = 'own_business_start_work';
const METHOD = 'm_start_work';
const FINDINGS = 'quoted for findings; the authors keep all rights';
const NO_TERMS = 'quoted for single findings; no terms found';
const source = (source_id, publisher, title, url, licence = FINDINGS) => ({ source_id, title, publisher, url, accessed: READ, licence });
const sources = [
  source('kfw_starts_2013', 'KfW, Germany', 'KfW-Gründungsmonitor 2013 (in German): how long founders prepare, and how many hours they work', 'https://www.kfw.de/PDF/Download-Center/Konzernthemen/Research/PDF-Dokumente-Gr%C3%BCndungsmonitor/Gr%C3%BCndungsmonitor-2013.pdf', NO_TERMS),
  source('copilot_trial_2023', 'Peng; Kalliamvakou; Cihon; Demirer', 'The Impact of AI on Developer Productivity: Evidence from GitHub Copilot', 'https://www.microsoft.com/en-us/research/publication/the-impact-of-ai-on-developer-productivity-evidence-from-github-copilot/'),
  source('google_trial_2024', 'Google engineers, on arXiv', 'How much does AI impact development speed? An enterprise-based randomized controlled trial', 'https://arxiv.org/abs/2410.12944'),
  source('copilot_companies_2025', 'Cui; Demirer; Jaffe; Musolff; Peng; Salz', 'The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers', 'https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf'),
  source('metr_trial_2025', 'METR', 'Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity', 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/'),
  source('metr_trial_2026', 'METR', 'We are Changing our Developer Productivity Experiment Design', 'https://metr.org/blog/2026-02-24-uplift-update/'),
  source('patent_trial_2026', 'National Bureau of Economic Research', 'Trial of an AI assistant for drafting patents with 133 lawyers, Working Paper 35720', 'https://www.nber.org/papers/w35720'),
];

/** Time for the same work with AI, where 1 is without: the trials with a control group on the page. */
const TRIALS = [1 - 0.558, 1 - 0.21, 1 / 1.2608, 1.19, 1 - 0.18, 1 - 0.04, 100 / 110].sort((a, b) => a - b);
const middle = TRIALS[(TRIALS.length - 1) / 2];
if (Math.abs(middle - 0.8) > 0.03 || Math.abs(TRIALS[0] - 0.45) > 0.01) {
  throw new Error('The trials no longer give 0.8 and 0.45: ' + TRIALS.map((t) => t.toFixed(2)).join(', '));
}

const row = { iso3: 'WLD', indicator: WORK, category: '' };
await keep({
  by: WHO,
  mine: (r) => r.indicator === WORK,
  facts: [{ ...row, value: '2.5', unit: 'months', year: '2012', source_id: 'kfw_starts_2013', locator: 'Page 8 of the file: founders prepare hard for just under two and a half months on average', quality: 'estimated', method_id: METHOD, note: 'Asked in Germany, of people who did start. The same for every country and every kind of business, because nobody publishes it by either' }],
  errors: [{ ...row, low: '1', high: '9', covers: '', source_id: '', locator: 'Low: most founders in Germany (56%) prepare hard for a month at most. High: from the first idea to the start of a full-time business it takes nine months there on average' }],
  checks: [{ ...row, check: 'range', second_source_id: '', second_value: '', second_year: '', compared_value: '', difference_pct: '', result: 'no_second_source', checked_by: WHO, checked_on: READ, note: 'Japan asks from the first preparations to the opening: 7.0 months for cheap starts, 8.3 for others. That is time on the calendar and not work, and it lies within our range' }],
  sources,
  methods: [
    {
      method_id: METHOD,
      title: 'Months of work before the first sale',
      explanation:
        'Nobody measures how much work goes into a business before it sells something. The nearest is a survey in Germany. It asked people who had just started how long they had prepared hard for it, and we take their average.\n\nWhat to keep in mind\nThe survey is of 2012 and of one country. It ends at the start of the business, and the first sale can come before or after. People who gave up weren’t asked. So the range is wide: from one month to nine.',
      formula: 'months of work = months of hard preparation in Germany',
      inputs: '',
    },
  ],
  formulas: [{ method_id: METHOD, formula_tex: 'T = P', where: 'T: months of work before the first sale [own_business_start_work] | P: months of hard preparation, average of founders in Germany', numbers_tex: '', values: '' }],
});
await keep({
  topic: 'starting',
  effects: [
    {
      effect_id: 'ai_start_work_left', cause: 'ai', outcome: 'work_before_first_sale', form: 'ratio', default: 0.8, low: 0.45, high: 1, lag_months: 0, applies_to: 'WLD', cohort: '',
      unit: 'part of the work before the first sale of a new business that is left with AI',
      source_ids: sources.slice(1).map((s) => s.source_id).join(';'),
      locator: 'Time for the same task with AI, in trials with a control group: ' + TRIALS.map((t) => t.toFixed(2)).join(', '),
      confidence: 'low',
      note: 'Our judgment. Default: near the middle of seven results from six trials. Low: the trial with the largest gain. High: nothing saved; one trial even took longer. They timed single tasks of programmers and patent lawyers, not the whole way to a first sale, and nobody who can’t program. We use it as if all the work were such tasks, so the true saving is probably smaller. One trial counted tasks a week, which we turned into time.',
    },
  ],
});
