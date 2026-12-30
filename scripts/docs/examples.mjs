/**
 * Writes the examples in docs/model with the engine and the data in use. Each example stands between
 * <!-- example:NAME --> and <!-- /example --> in its page, and everything in between is made here.
 *
 *   node scripts/docs/examples.mjs          writes them into the pages
 *   node scripts/docs/examples.mjs --check  says which pages are old, and fails if any are
 *   node scripts/docs/examples.mjs README.md docs/MODEL.md  only these pages, also with --check
 *   node scripts/docs/examples.mjs --json   prints the numbers they are made from
 *
 * Run after npm run data. Most examples are one story: the United States loses 10% of its office jobs in 2027, spread evenly
 * over the year, with 80% of output kept, followed for five years. The crises are run as the engine compares them, and which
 * effects matter most is measured as in scripts/build-data/compare-episodes.mjs.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, logLevel: 'error', appType: 'custom' });
const load = path => server.ssrLoadModule(path);
const { openLibrary } = await load('/src/engine/data/library.ts');
const { simulate } = await load('/src/engine/model/run.ts');
const { readEffects } = await load('/src/engine/model/effects.ts');
const { prepare } = await load('/src/engine/model/start.ts');
const { beginRange, differencesFrom } = await load('/src/engine/range.ts');
const { STORIES } = await load('/src/curves/stories.ts');
const { toShocks } = await load('/src/curves/shape.ts');
const { TAXONOMY } = await load('/src/engine/taxonomy.ts');
const { emptyScenario, nodeIndex, GROUP_IDS } = await load('/src/contract/index.ts');
const { compareCrisis, CRISES, History } = await load('/src/engine/compare.ts');
const { createHost } = await load('/src/engine/host.ts');
const { verdictsOf } = await load('/src/how/compared.ts');
const { HARD_TO_RANK } = await load('/src/contract/ranking.ts');
const { WORLD } = await load('/src/contract/index.ts');

const ISO3 = 'USA';
const GROUP = 'office';
const SHARE = 0.1;
const YEAR = 2027;
const YEARS = 5;
const KEPT = 0.8;
const END = YEARS * 12;
const STORY = `The United States, ${SHARE * 100}% of office jobs drawn as lost in ${YEAR}, spread evenly over the year, ${KEPT * 100}% of output kept`;

const library = openLibrary(async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')));
const records = await library.effects();
const [episodes, sources] = await Promise.all([library.episodes(), library.sources()]);
const country = await library.country(ISO3);
const effects = readEffects(records, country);
const start = prepare(country, effects, TAXONOMY);
const base = emptyScenario(ISO3, YEAR, YEAR + YEARS - 1);
const lost = Array(YEARS).fill(0);
lost[0] = SHARE;
const scenario = { ...base, outputKept: KEPT, groups: { ...base.groups, [GROUP]: { ...base.groups[GROUP], lost } } };
const run = simulate(country, scenario, records, TAXONOMY);
const range = beginRange(country, scenario, records, rows => simulate(country, scenario, rows, TAXONOMY));
let ranges = range.next();
while (typeof ranges === 'number') {
  ranges = range.next();
}

// Reading the run
const of = id => effects.of(id);
const fact = id => country.facts[id]?.value;
const g = nodeIndex(GROUP);
const people = (id, m) => run.people[nodeIndex(id)][m];
const value = (id, m) => run.metrics[id].values[m];
const baseline = id => run.metrics[id].baseline;
const change = (id, m) => value(id, m) - baseline(id);
const cause = (id, key, m) => run.metrics[id].causes.find(c => c.id === key)?.values[m] ?? 0;

// Writing numbers
const MINUS = '\u2212';
const signed = text => (/^-0(\.0+)?%?$/.test(text) ? text.slice(1) : text.startsWith('-') ? MINUS + text.slice(1) : text);
const plus = (x, text) => (x > 0 ? '+' : '') + signed(text);
const whole = x => signed(Math.round(x).toLocaleString('en-US'));
const sig = (x, digits = 4) => Number(x.toPrecision(digits));
const dollars = x => (x < 0 ? MINUS : '') + '$' + Math.round(Math.abs(sig(x))).toLocaleString('en-US');
const pct = (x, digits = 1) => signed((x * 100).toFixed(digits)) + '%';
const points = (x, digits = 1) => signed((x * 100).toFixed(digits));
const bn = (x, digits = 1) => plus(x, (x / 1e9).toFixed(digits));
/** So that a sentence stays true when a number turns: "2.1% less", "0.3% more". */
const moreOrLess = x => `${pct(Math.abs(x))} ${x < 0 ? 'less' : 'more'}`;
const knockOn = lost =>
  `${whole(Math.abs(lost))} ${lost < 0 ? 'more jobs because their sales rose' : 'fewer jobs because their sales fell'}`;
const thousands = x => whole(Math.round(x / 1000) * 1000);
const table = (head, rows) =>
  [`| ${head.join(' | ')} |`.replace('|  |', '| |'), `| ${head.map(() => '---').join(' | ')} |`, ...rows.map(r => `| ${r.join(' | ')} |`)].join('\n');

/** GDP after ten years in every country when the given place loses 3% of all jobs a year, nobody else does, and output is kept. */
const host = createHost(async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')));
async function hitAbroad(where) {
  const years = Array.from({ length: 10 }, () => 0);
  const shock = { lost: years.map(() => 0.03), created: [...years], pay: years.map(() => 1) };
  const empty = emptyScenario(where, 2027, 2036);
  const scenario = { ...empty, outputKept: 1, groups: Object.fromEntries(GROUP_IDS.map(id => [id, shock])) };
  const world = await host.world(scenario);
  const months = 120;
  const names = Object.fromEntries((await host.countries()).map(c => [c.iso3, c.name]));
  return world.countries
    .map((iso3, c) => {
      const at = m => world.series.gdp[c * (months + 1) + m];
      return { iso3, name: names[iso3] ?? iso3, lost: 1 - at(months) / at(0) };
    })
    .sort((a, b) => b.lost - a.lost);
}

/** The answers in the opening story, each against the same story without it, at the end, with the band of their difference. */
const ANSWERS = { benefits: 'benefits', training: 'training', shortTime: 'shorter hours', publicJobs: 'state jobs', profitTax: 'tax on profits', cheaperHiring: 'cheaper hiring' };
async function answersIn(iso3) {
  const { draft } = STORIES[0];
  const place = await library.country(iso3);
  const without = { ...emptyScenario(iso3, draft.from, draft.to), groups: toShocks(draft), outputKept: 0.8, benefits: 1 };
  const last = (draft.to - draft.from + 1) * 12;
  const begin = differencesFrom(place, without, records, (one, rows) => simulate(place, one, rows, TAXONOMY));
  const plain = simulate(place, without, records, TAXONOMY);
  return Object.keys(ANSWERS).map(policy => {
    const withIt = { ...without, policy };
    const work = begin(withIt);
    let done = work.next();
    while (typeof done === 'number') {
      done = work.next();
    }
    const run = simulate(place, withIt, records, TAXONOMY);
    const gap = id => run.metrics[id].values[last] - plain.metrics[id].values[last];
    const band = id => [done.metrics[id].low[last], done.metrics[id].high[last]];
    const gdp0 = plain.metrics.gdp.values[last];
    return {
      policy,
      out: [gap('unemploymentRate'), ...band('unemploymentRate')].map(x => 100 * x),
      debt: [gap('publicDebt'), ...band('publicDebt')].map(x => 100 * x),
      gdp: [gap('gdp'), ...band('gdp')].map(x => (100 * x) / gdp0),
    };
  });
}

/** The walk through Ghana in docs/README.md. */
let ghanaDone;
async function prepareGhana() {
  const place = await library.country('GHA');
  const empty = emptyScenario('GHA', YEAR, YEAR + YEARS - 1);
  const lostHere = Array(YEARS).fill(0);
  lostHere[0] = SHARE;
  const story = { ...empty, outputKept: KEPT, groups: { ...empty.groups, services: { ...empty.groups.services, lost: lostHere } } };
  const rules = readEffects(records, place);
  ghanaDone = { run: simulate(place, story, records, TAXONOMY), fact: id => place.facts[id]?.value, of: id => rules.of(id) };
}
const ghanaRun = () => ghanaDone;

/** The real crises, as the engine compares them. Run once. */
let compared;
const crises = () =>
  (compared ??= Promise.all(CRISES.map(async crisis => compareCrisis(await library.country(crisis.iso3), crisis, episodes, records, sources))));

/** GDP and unrest after five years when 10% of all jobs go in two years, with each effect at its low and its high. */
let ranked;
function ranking() {
  if (ranked) {
    return ranked;
  }
  const years = Array.from({ length: 5 }, (_, k) => k);
  const shock = { lost: years.map(k => (k < 2 ? 0.05 : 0)), created: years.map(() => 0), pay: years.map(() => 1) };
  const all = { ...emptyScenario(ISO3, 2027, 2031), outputKept: 1, groups: Object.fromEntries(GROUP_IDS.map(id => [id, shock])) };
  const at = (id, end) => {
    const changed = records.map(one => (one.id === id ? { ...one, default: one[end] } : one));
    const { metrics } = simulate(country, all, changed, TAXONOMY);
    return { gdp: 100 * (metrics.gdp.values[60] / metrics.gdp.baseline - 1), unrest: 100 * metrics.unrestChance.values[60] };
  };
  const ids = [...new Set(records.map(({ id }) => id))];
  ranked = { usual: at('', 'default'), rows: ids.map(id => ({ id, low: at(id, 'low'), high: at(id, 'high') })) };
  return ranked;
}

const examples = {
  month() {
    const first = value('jobsLostShock', 1);
    const knockOn = m => whole(value('jobsLostKnockOn', m));
    const none = value('jobsLostKnockOn', 1) === 0;
    return `${STORY}. In the first month ${whole(first)} office jobs end: ${SHARE * 100}% of ${whole(start.jobs[g])}, divided by 12.${
      none ? ' Nobody yet loses a job because of lower sales, because sales only fall at the end of the first month.' : ''
    } By month 6 companies have cut ${knockOn(6)} more jobs because customers spend less, by month 12 ${knockOn(12)}, and by month 24 ${knockOn(24)}. That slow build-up is the lag at work.`;
  },

  work() {
    const at = [0, 1, 12, 24, END];
    const rows = at.map(m => [
      m,
      whole(people(GROUP, m)),
      whole(people('benefits', m)),
      whole(people('noIncome', m)),
      whole(people('leftWorkforce', m)),
      pct(value('unemploymentRate', m), 2),
    ]);
    const drawn = value('jobsLostShock', 12);
    const fewer = people(GROUP, 0) - people(GROUP, 12);
    const rise = value('unemploymentRate', 12) - value('unemploymentRate', 0);
    const alone = drawn / start.total;
    const support = of('support_counts_from') > fact('assistance_replacement');
    return [
      `${STORY}. Numbers from the engine:`,
      '',
      table(['Month', 'Office jobs', 'Benefits', 'No income', 'Stopped looking', 'Unemployment'], rows),
      '',
      `- In month 1, ${whole(value('jobsLostShock', 1))} office jobs end. ${pct(of('early_retirement'), 0)} retire at once. Of the rest, ${pct(fact('benefit_right_after_job_loss') ?? fact('benefit_coverage'), 0)} have a right to benefits.${
        support
          ? ` Basic support replaces only ${pct(fact('assistance_replacement'), 0)} of pay there, less than the ${pct(of('support_counts_from'), 0)} from which it counts, so the others have no income.`
          : ' The others get basic support.'
      }`,
      `- By month 12 all ${whole(drawn)} drawn jobs are gone${
        fewer < drawn
          ? `, but office work has only ${whole(fewer)} fewer jobs: some of those laid off found office work again.`
          : `, and office work has ${whole(fewer)} fewer jobs, because more office jobs went when sales fell.`
      }`,
      `- Unemployment rises by ${points(rise)} points in the first year${
        rise < alone ? `, less than the ${points(alone)} points of the workforce that the drawn losses alone would make, because people find work, trade places and stop looking` : ''
      }. After five years it is ${pct(value('unemploymentRate', END), 2)}. In this story no new jobs are drawn, so the only jobs that open are those that lower pay opens and those that customers bring back.`,
      `- After two years ${thousands(run.longOut[24])} people have been out of work for a year or longer because of the shock.`,
    ].join('\n');
  },

  pay() {
    const curve = of('wage_curve');
    const months = of('pay_adjust_months');
    const target = 2 ** curve;
    const closed = 1 - (1 - 1 / months) ** 12;
    const officePay = m => run.groups[GROUP].pay[m];
    const crowding = m => cause('averagePay', 'crowding', m);
    const rows = [0, 12, 24, END].map(m => [
      m,
      dollars(officePay(m)),
      dollars(value('averagePay', m)),
      m === 0 ? '0' : dollars(crowding(m)),
    ]);
    const fall = m => 1 - officePay(m) / officePay(0);
    const mix = cause('averagePay', 'mix', END);
    return [
      `Done by hand: if the unemployment rate among people who look for office work doubles, pay in office work heads for $2^{${curve}} = ${target.toFixed(3)}$, ${pct(1 - target)} lower. With $T_P$ = ${months}, after a year it has closed $1 - (${months - 1}/${months})^{12} = ${pct(closed, 0).replace('%', '\\%')}$ of that gap, so it is ${pct((1 - target) * closed)} lower.`,
      '',
      `From the engine: ${STORY}.`,
      '',
      table(['Month', 'Office pay a year', 'Average pay a year', 'Of that, crowding'], rows),
      '',
      `Office pay falls by ${pct(fall(12))} in the first year and ${pct(fall(24))} by the second. Average pay falls by ${pct(1 - value('averagePay', END) / value('averagePay', 0))} in five years: crowding lowers it by ${dollars(-crowding(END)).replace(MINUS, '')}${
        mix > 0 ? `, while the mix of jobs left raises it by ${dollars(mix)}, because the office jobs that went paid less than the average` : `, and the mix of jobs left changes it by ${dollars(mix)}`
      }.`,
    ].join('\n');
  },

  spending() {
    const spend = start.spending[g];
    const net = start.income[g] * (1 - start.taxOnPay);
    const d0 = of('consumption_drop_no_income');
    const k = of('consumption_drop_per_replacement');
    const r = fact('benefit_replacement');
    const withBenefits = d0 - k * r;
    const lasting = Math.max(spend * d0, Math.min(spend, net * start.mpc[g]));
    const part = (key, m) => cause('consumption', key, m);
    const NAMED = ['jobless', 'pay', 'worry', 'owners', 'rate'];
    const rest = m => ['ownersAbroad', 'profitsAbroad', 'homes', 'rents', 'shortage', 'unrest', 'prices', 'debts', 'interest', 'theft', 'policy'].reduce((sum, key) => sum + part(key, m), 0);
    for (const m of [12, 24, END]) {
      const parts = NAMED.reduce((sum, key) => sum + part(key, m), rest(m));
      if (Math.abs(parts - change('consumption', m)) > 1e8) {
        throw new Error(`spending: the causes of month ${m} add to ${bn(parts)}, the change is ${bn(change('consumption', m))}`);
      }
    }
    const rows = [12, 24, END].map(m => [
      m,
      bn(part('jobless', m)),
      bn(part('pay', m)),
      bn(part('worry', m)),
      bn(part('owners', m)),
      bn(part('rate', m)),
      bn(rest(m)),
      bn(change('consumption', m)),
    ]);
    const NAMES = { jobless: 'spending of those out of work', pay: 'lower pay', worry: 'worry' };
    const bigger = m => NAMES[Object.keys(NAMES).toSorted((a, b) => part(a, m) - part(b, m))[0]];
    return [
      `${STORY}. An office worker spends ${dollars(spend)} a year at the start and earns ${dollars(net)} after tax.`,
      '',
      `- Laid off without benefits, they spend ${pct(d0, 0)} less: ${dollars(spend * d0)} a year.`,
      `- With benefits that replace ${pct(r, 0)} of pay, the drop is $${d0} - ${k} \\times ${r} = ${withBenefits.toFixed(3)}$: ${dollars(spend * withBenefits)} a year.`,
      `- After benefits (${fact('benefit_months')} months) and savings (${fact('savings_months')} months) run out, it is ${dollars(net)} × ${start.mpc[g]} = ${dollars(lasting)} a year, ${pct(lasting / spend, 0)} of what they spent.`,
      '',
      'Household spending of the whole country, from the engine, in billions of dollars a year:',
      '',
      table(['Month', 'Out of work', 'Lower pay', 'Worry of those in work', 'Owners', 'Central bank', 'Rest', 'All, change'], rows),
      '',
      `${bigger(12) === bigger(END) ? `In month 12 and in month ${END} ${bigger(END)} weighs most` : `In month 12 ${bigger(12)} weighs most, in month ${END} ${bigger(END)}`}. Crowding lowers the pay of everyone who still works, and the owners' part grows as profits reach them. In all, households spend ${moreOrLess(change('consumption', END) / baseline('consumption'))} after five years, and companies have ${knockOn(value('jobsLostKnockOn', END))}.`,
    ].join('\n');
  },

  ranges() {
    const row = (label, id, show) => {
      const { low, high } = ranges.metrics[id];
      return [label, show(value(id, END)), `${show(low[END])} to ${show(high[END])}`];
    };
    const rel = id => x => pct(x / baseline(id) - 1, 2);
    const drivers = (id, show, n) =>
      ranges.metrics[id].drivers
        .slice(0, 3)
        .map(({ effect, atLow, atHigh }, i) =>
          i < n ? `\`${effect}\` (${show(atLow[END])} at its low end, ${show(atHigh[END])} at its high end)` : `\`${effect}\``,
        )
        .join(', ');
    const gdpMain = value('gdp', END) / baseline('gdp') - 1;
    const gdpLow = ranges.metrics.gdp.low[END] / baseline('gdp') - 1;
    const gdpHigh = ranges.metrics.gdp.high[END] / baseline('gdp') - 1;
    const lopsided = gdpMain - gdpLow > 1.5 * (gdpHigh - gdpMain);
    const unrest = [run.unrestRange.low[END], run.unrestRange.high[END]];
    return [
      `${STORY}, after five years. From the engine, with ${ranges.effects.length} effects that moved a line when varied:`,
      '',
      table(['', 'Main run', 'Band'], [
        row('GDP, change', 'gdp', rel('gdp')),
        row('Household spending, change', 'consumption', rel('consumption')),
        row('Unemployment rate', 'unemploymentRate', x => pct(x, 2)),
        ['Chance of unrest within a year', pct(value('unrestChance', END)), `${pct(unrest[0])} to ${pct(unrest[1])}, its three rules at their ends`],
      ]),
      '',
      ...(lopsided
        ? [`- **The band is lopsided.** GDP can fall ${(gdpLow / gdpMain).toFixed(1)} times as much as in the main run, but hardly less. Strong effects feed each other: more pay lost means less spending, fewer sales, more jobs lost. Weak ones only take a little away.`]
        : []),
      `- **Drivers of GDP**: ${drivers('gdp', rel('gdp'), 2)}. Of unemployment: ${drivers('unemploymentRate', x => pct(x, 2), 1)}.`,
      `- **Unrest is the least sure result.** Its chance spans a factor of ${Math.round(unrest[1] / unrest[0])}. Never show it without its range.`,
    ].join('\n');
  },

  companies() {
    const at = [12, END];
    const r = (label, f) => [label, ...at.map(f)];
    const rise = value('badLoans', END) - baseline('badLoans');
    const threshold = of('credit_threshold') / 100;
    return [
      `${STORY}, from the engine, in billions of dollars a year:`,
      '',
      table(['', 'Month 12', `Month ${END}`], [
        r('What can be made', m => bn(change('capacity', m))),
        r('GDP', m => `${bn(change('gdp', m))} (${pct(change('gdp', m) / baseline('gdp'), 2)})`),
        r('of that: households buy less', m => bn(cause('gdp', 'consumption', m))),
        r('investment', m => bn(cause('gdp', 'investment', m))),
        r('less imported', m => bn(cause('gdp', 'imports', m))),
        r('Profits', m => bn(change('profits', m))),
        r('of that: pay saved', m => bn(cause('profits', 'pay', m))),
        r('sales lost', m => bn(cause('profits', 'sales', m))),
        r('lost to theft', m => bn(cause('profits', 'theft', m))),
      ]),
      '',
      `With ${KEPT * 100}% kept, ${
        change('capacity', END) > change('gdp', END) ? 'companies can still make more than customers want, so GDP falls only by what they don\'t buy' : 'companies can\'t make all that customers want'
      }. Profits ${change('profits', END) > 0 ? 'rise, because companies save more in pay than they lose in sales' : 'fall'}. Bad loans rise by ${points(rise)} points, ${
        rise < threshold ? `below the threshold of ${of('credit_threshold')} point${of('credit_threshold') === 1 ? '' : 's'}, so banks don't lend less` : `above the threshold of ${of('credit_threshold')} points, so banks lend less`
      }.`,
    ].join('\n');
  },

  state() {
    const at = [12, END];
    const r = (label, f) => [label, ...at.map(f)];
    const tax = key => m => bn(cause('taxRevenue', key, m));
    const payTax = -cause('taxRevenue', 'pay', END);
    const benefits = change('welfareCost', END);
    return [
      `${STORY}, in billions of dollars a year:`,
      '',
      table(['', 'Month 12', `Month ${END}`], [
        r('Tax on pay', tax('pay')),
        r('Tax on profits', tax('profits')),
        r('Tax on property', tax('property')),
        r('Tax on rents', tax('rents')),
        r('Tax on spending', tax('spending')),
        r('Tax on the interest it pays', tax('interest')),
        r('Benefits and support', m => bn(change('welfareCost', m))),
        r('Health care', m => bn(change('healthCost', m))),
        r('Police and prisons', m => bn(change('policingCost', m))),
        r('Interest', m => bn(change('interestCost', m))),
        r('of that: to lenders here', m => bn(change('interestHere', m))),
        r('of that: to lenders abroad', m => bn(change('interestAbroad', m))),
        r('Balance, change', m => bn(change('budgetBalance', m), 0)),
        r('Debt, points of GDP', m => plus(change('publicDebt', m), points(change('publicDebt', m), 2))),
      ]),
      '',
      `${payTax > benefits ? 'Lower pay costs the state more than the benefits it pays.' : 'Benefits cost the state more than it loses in tax on pay.'} Profits change by ${bn(change('profits', END), 0)} billion, and the tax on them by ${bn(cause('taxRevenue', 'profits', END))} billion.`,
    ].join('\n');
  },

  homes() {
    const at = [0, 12, END];
    const r = (label, f) => [label, ...at.map(f)];
    const homes = cause('mortgageDefaults', 'homes', END);
    const jobless = cause('mortgageDefaults', 'jobless', END);
    return [
      `${STORY}:`,
      '',
      table(['', 'Start', 'Month 12', `Month ${END}`], [
        r('House prices', m => (100 * value('housePrices', m)).toFixed(1).replace('100.0', '100')),
        r('Home loans in default', m => pct(value('mortgageDefaults', m), 2)),
        r('Bad loans', m => pct(value('badLoans', m), 2)),
        r('Empty office space', m => pct(value('officeVacancy', m))),
      ]),
      '',
      homes > jobless
        ? `Most of the rise in defaults comes from borrowers with work whose homes lost value, because in the United States the model lets them all walk away (\`price_fall_alone\` = ${of('price_fall_alone')}).`
        : 'Most of the rise in defaults comes from people without work.',
    ].join('\n');
  },

  society() {
    const gini = key => points(cause('gini', key, END), 2);
    return `${STORY}, after five years: the Gini rises from ${points(baseline('gini'), 2)} to ${points(value('gini', END), 2)}, by ${points(change('gini', END), 2)} points: ${gini('jobless')} because people lost their jobs, ${gini('pay')} because pay fell and ${gini('owners')} because owners get more. Resentment rises from ${baseline('resentment').toFixed(3)} to ${value('resentment', END).toFixed(3)}. The chance of unrest within a year rises from ${pct(baseline('unrestChance'))} to ${pct(value('unrestChance', END))}, from ${pct(run.unrestRange.low[END])} to ${pct(run.unrestRange.high[END])} with its three rules at their ends. Police and prisons cost $${(change('policingCost', END) / 1e9).toFixed(1)}bn a year more.`;
  },

  async 'crises-jobs'() {
    const rows = (await crises()).map(c => {
      const u = c.figures.find(f => f.id === 'unemployment');
      const miss = u.model - u.real;
      return [`${c.name} ${c.from} to ${c.to}`, pct(c.jobs), pct(u.real), pct(u.model), `${points(miss)} points${u.fitted ? ', fitted' : ''}`];
    });
    return table(['Crisis', 'Jobs', 'Unemployment, real', 'Unemployment, model', 'Miss'], rows);
  },

  async 'crises-long'() {
    const rows = (await crises()).flatMap(c => {
      const f = c.figures.find(one => one.id === 'longUnemployment');
      if (f === undefined) {
        return [];
      }
      const before = new History(c.iso3, episodes, sources).find('long_term_unemployed_share', c.from)?.value;
      return [[`${c.name} ${c.to}`, before === undefined ? 'no record' : pct(before), pct(f.real), pct(f.model)]];
    });
    return table(['Crisis', 'Before', 'Then, real', 'Then, model'], rows);
  },

  async 'crises-money'() {
    const all = await crises();
    const shown = x => (x === undefined || x === null ? 'no record' : signed((100 * x).toFixed(1)));
    const rows = all[0].figures
      .filter(({ id }) => id !== 'unemployment' && id !== 'longUnemployment')
      .map(({ id, name, kind }) => [
        `${name}${kind === 'change' ? ', change' : ''}`,
        ...all.map(({ figures }) => {
          const one = figures.find(f => f.id === id);
          const values = [one.real, one.model, one.modelOutputKept].map(shown).join(' / ');
          return one.fitted ? `${values}, fitted` : values;
        }),
      ]);
    return table(['Real / model / model with output kept', ...all.map(c => `${c.name} ${c.from} to ${c.to}`)], rows);
  },

  effects() {
    const { usual, rows } = ranking();
    const ours = id => records.find(one => one.id === id).sources.includes('team_model');
    const byGdp = [...rows].sort((a, b) => Math.abs(b.high.gdp - b.low.gdp) - Math.abs(a.high.gdp - a.low.gdp)).slice(0, 9);
    const byUnrest = [...rows].sort((a, b) => Math.abs(b.high.unrest - b.low.unrest) - Math.abs(a.high.unrest - a.low.unrest)).slice(0, 3);
    const lost = x => pct(-x / 100);
    return [
      `Which effects matter most, ours or not, found by moving each from its low to its high for the United States, which loses 10% of its jobs in two years with output kept. GDP after five years is ${lost(usual.gdp)} lower with all defaults. Read the order, not the sizes:`,
      '',
      table(['Effect', 'Ours', 'GDP lost at its low and high'], byGdp.map(({ id, low, high }) => [`\`${id}\``, ours(id) ? 'yes' : 'no', `${lost(low.gdp)} to ${lost(high.gdp)}`])),
      '',
      `The chance of unrest is the least certain result. Each rule alone moves it, in the same run: ${byUnrest
        .map(({ id, low, high }) => `\`${id}\` from ${pct(low.unrest / 100)} to ${pct(high.unrest / 100)}`)
        .join(', ')}. Never show it without its range.`,
    ].join('\n');
  },

  async world() {
    const [us, de, all] = [await hitAbroad('USA'), await hitAbroad('DEU'), await hitAbroad(WORLD)];
    const lost = row => pct(row.lost);
    const others = (list, home) => list.filter(row => row.iso3 !== home && !HARD_TO_RANK.includes(row.iso3));
    const usHome = us.find(row => row.iso3 === 'USA');
    const usNext = others(us, 'USA').slice(0, 4);
    const usDe = us.find(row => row.iso3 === 'DEU');
    const [deFirst, deSecond] = others(de, 'DEU');
    const top = others(all, '').slice(0, 3);
    return `- **What it looks like.** If all groups in the United States lose 3% of their jobs a year for ten years and nobody else does, GDP after ten years is ${lost(usHome)} lower there, ${usNext.map(row => `${lost(row)} in ${row.name}`).join(', ')}, and ${lost(usDe)} in Germany. If only Germany does, ${deFirst.name} is hit most (${lost(deFirst)}), then ${deSecond.name} (${lost(deSecond)}). No new jobs, pay unchanged, output kept in full, 2027 to 2036. We haven't compared these sizes with a study yet. If every country loses as many, the hardest hit are ${top.map(row => `${row.name} (${lost(row)})`).join(', ')}, leaving out the countries whose figures can't be ranked (\`HARD_TO_RANK\` in \`src/contract/ranking.ts\`). Our own rule for investment shapes this order, so don't read it as a finding.`;
  },

  async answers() {
    const one = ([main, low, high]) => `${plus(main, main.toFixed(1))} [${signed(low.toFixed(1))}, ${signed(high.toFixed(1))}]`.replace(/[+−]0\.0 \[/, '0.0 [');
    const rows = [];
    for (const [iso3, name] of [['USA', 'United States'], ['DEU', 'Germany']]) {
      (await answersIn(iso3)).forEach(({ policy, out, debt, gdp }, k) =>
        rows.push([k === 0 ? `${name}: ${ANSWERS[policy]}` : ANSWERS[policy], one(out), one(debt), one(gdp)]),
      );
    }
    return [
      `What comes out in the opening story, at the end of ${STORIES[0].draft.to}, as the difference from the run without the answer. In brackets the range in which 9 of 10 runs lie, where both runs get the same strong and weak effects (\`Simulator.rangeOfDifference\`):`,
      '',
      table(['', 'Out of work, points of the workforce', 'State debt, points of GDP', 'GDP, %'], rows),
    ].join('\n');
  },

  ghana() {
    const gh = ghanaRun();
    const m = 12;
    const at = (id, k = m) => gh.run.people[nodeIndex(id)][k];
    const v = id => gh.run.metrics[id].values[m];
    const d = id => v(id) - gh.run.metrics[id].baseline;
    const c = (id, key) => gh.run.metrics[id].causes.find(one => one.id === key)?.values[m] ?? 0;
    const right = gh.fact('benefit_right_after_job_loss') ?? gh.fact('benefit_coverage');
    const usd = x => (x < 0 ? MINUS : '+') + '$' + (Math.abs(x) / 1e6).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' million';
    const support = gh.fact('assistance_replacement');
    return [
      `Ghana, where ${pct(gh.fact('informal_share'), 0)} of work is informal. ${SHARE * 100}% of the jobs in shops, food and hotels end in ${YEAR}, spread over the year, ${KEPT * 100}% of output kept. After one year, from the engine:`,
      '',
      `1. **Jobs end.** ${whole(gh.run.metrics.jobsLostShock.values[m])} jobs are drawn as lost, and companies cut ${whole(gh.run.metrics.jobsLostKnockOn.values[m])} more because they sell less. [Losing and finding work](model/work.md#jobs-that-end)`,
      `2. **Little to live on.** ${right === 0 ? 'Nobody who loses a job has' : `${pct(right, 0)} of those who lose a job have`} a right to unemployment benefits, and basic support replaces ${pct(support, 0)} of pay, ${support < gh.of('support_counts_from') ? 'too little to count as income' : 'which counts as income'}. People without work and without benefits: ${whole(at('noIncome', 0))} at the start, ${whole(at('noIncome'))} now. [Benefits, support or nothing](model/work.md#benefits-support-or-nothing)`,
      `3. **Informal work.** Many fall back on informal work, at lower pay: ${whole(gh.run.informal[m])} people after a year. So unemployment rises only from ${pct(gh.run.metrics.unemploymentRate.values[0])} to ${pct(v('unemploymentRate'))}. [Leaving](model/work.md#leaving)`,
      `4. **Pay falls.** All pay together changes by ${usd(d('labourIncome'))} a year: ${usd(c('labourIncome', 'jobs'))} because there are fewer jobs, ${usd(c('labourIncome', 'pay'))} because pay is lower, in informal work and where people crowd in. [Pay](model/pay.md)`,
      `5. **Spending falls.** Household spending changes by ${usd(d('consumption'))} a year. [Spending and the loop to jobs](model/spending.md)`,
      `6. **The state collects less.** Its income changes by ${usd(d('taxRevenue'))} a year: ${usd(c('taxRevenue', 'pay'))} in tax on pay, ${usd(c('taxRevenue', 'spending'))} in tax on spending and ${usd(c('taxRevenue', 'profits'))} in tax on profits, which rise when companies pay less. [The state](model/state.md#taxes)`,
    ].join('\n');
  },

  health() {
    const at = [12, END];
    const r = (label, id) => [label, ...at.map(m => whole(people(id, m)))];
    return [
      `${STORY}, from the engine:`,
      '',
      table(['', 'Month 12', `Month ${END}`], [
        r('Too ill to work', 'ill'),
        r('Away for crime', 'crime'),
        r('Died earlier than they would have, in all', 'diedEarly'),
      ]),
    ].join('\n');
  },
};

/** The crises again with these effects switched off. Each set runs once. */
const switchedOff = new Map();
const crisesWithout = (...ids) => {
  const key = ids.join();
  if (!switchedOff.has(key)) {
    const off = records.map(one => (ids.includes(one.id) ? { ...one, default: 0 } : one));
    switchedOff.set(
      key,
      Promise.all(CRISES.map(async crisis => compareCrisis(await library.country(crisis.iso3), crisis, episodes, off, sources))),
    );
  }
  return switchedOff.get(key);
};
/** Without the extra saving of people in work. */
const crisesWithoutWorry = () => crisesWithout('precautionary_saving_rise', 'precautionary_saving_rise_later');

/** What rescuing banks does to the debt of the two countries that had to in the model, in points of GDP. */
const rescued = async () => {
  const [withIt, without] = await Promise.all([crises(), crisesWithout('bank_rescue_cost_per_bad_loans')]);
  return ['Greece', 'Spain'].map(name => {
    const k = withIt.findIndex(c => c.name === name);
    const debt = one => one.figures.find(f => f.id === 'publicDebt');
    const [own, other] = [100 * debt(withIt[k]).model, 100 * debt(without[k]).model];
    return { name, own: own.toFixed(1), other: other.toFixed(1), adds: (own - other).toFixed(1), real: (100 * debt(withIt[k]).real).toFixed(1) };
  });
};


/** A run of a country with the given records: every group loses `lost` of its jobs in the first year, or a story is followed. */
const runOf = async (iso3, { lost, kept, story, rows = records, from = YEAR, years = YEARS }) => {
  const place = await library.country(iso3);
  if (story) {
    const { draft } = STORIES.find(s => s.id === story);
    const one = { ...emptyScenario(iso3, draft.from, draft.to), groups: toShocks(draft), outputKept: kept, benefits: 1 };
    return simulate(place, one, rows, TAXONOMY);
  }
  const shares = Array.from({ length: years }, (_, k) => (k === 0 ? lost : 0));
  const shock = { lost: shares, created: shares.map(() => 0), pay: shares.map(() => 1) };
  const one = { ...emptyScenario(iso3, from, from + years - 1), outputKept: kept, groups: Object.fromEntries(GROUP_IDS.map(id => [id, shock])) };
  return simulate(place, one, rows, TAXONOMY);
};
const lastOf = (r, id) => r.metrics[id].values.at(-1);
const fallOf = (r, id, m) => 1 - (m === undefined ? lastOf(r, id) : r.metrics[id].values[m]) / r.metrics[id].baseline;
const riseOf = (r, id) => lastOf(r, id) / r.metrics[id].baseline - 1;
const NAMES = { USA: 'the United States', DEU: 'Germany', JPN: 'Japan', GRC: 'Greece', ESP: 'Spain', BRA: 'Brazil', SWE: 'Sweden', NGA: 'Nigeria' };
const andList = items => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
const p1 = x => `${(100 * x).toFixed(1)}%`;
const p2 = x => `${(100 * x).toFixed(2)}%`;

/** GDP lost for each point of unemployment after five years, a one-off loss of 10% of all jobs, in six countries. */
const OKUN = ['USA', 'DEU', 'JPN', 'GRC', 'ESP', 'BRA'];
let okunDone;
const okun = () =>
  (okunDone ??= (async () => {
    const at = {};
    for (const kept of [0, 0.5, 0.8]) {
      at[kept] = {};
      for (const iso3 of OKUN) {
        const r = await runOf(iso3, { lost: 0.1, kept });
        const points = 100 * (lastOf(r, 'unemploymentRate') - r.metrics.unemploymentRate.baseline);
        at[kept][iso3] = (100 * fallOf(r, 'gdp')) / points / 100;
      }
    }
    return at;
  })());
const span = values => `${p2(Math.min(...values))} to ${p2(Math.max(...values))}`;

/**
 * Numbers that stand inside a sentence or a table cell, between <!-- n:NAME --> and <!-- /n -->. Each returns the text that
 * goes there, so the prose keeps in step with the engine as the examples do.
 */
const numbers = {
  /** Counted as How it works counts them. */
  async 'crises-fit'() {
    const verdicts = verdictsOf(await crises());
    const fit = verdicts.filter(one => one.fits);
    const set = fit.filter(one => one.fitted).length;
    return `${fit.length} of ${verdicts.length} numbers fit, and ${set === 0 ? 'none' : set} of those ${set === 1 ? 'was' : 'were'} used to set the model`;
  },
  async 'rescue-debt'() {
    const [one, two] = await rescued();
    const say = ({ name, own, other, real }) => `by ${own} points instead of ${other} in ${name} (${real} really)`;
    return `${say(one)} and ${say(two)}`;
  },

  async 'rescue-adds'() {
    const [one, two] = await rescued();
    return `${one.adds} and ${two.adds} points`;
  },


  async 'okun'() {
    const at = await okun();
    const studies = [0.0061, 0.0102];
    const low = OKUN.filter(iso3 => at[0.8][iso3] < studies[0]).map(iso3 => NAMES[iso3]);
    return [
      `GDP falls for each point of unemployment after five years by ${span(Object.values(at[0]))} in ${andList(OKUN.map(c => NAMES[c]))} if nothing of the output is kept, by ${span(Object.values(at[0.5]))} if half is kept, and by ${span(Object.values(at[0.8]))} at our preset of 80%.`,
      `Studies find ${p2(studies[0])} to ${p2(studies[1])}.`,
      low.length > 0 ? `At our preset the model is below that in ${andList(low)}.` : 'At our preset every country lies within it or above.',
    ].join(' ');
  },

  async 'kept-usa'() {
    const runs = {};
    for (const kept of [1, 0.8, 0.5, 0]) {
      runs[kept] = await runOf('USA', { lost: 0.1, kept });
    }
    const end = kept => p1(fallOf(runs[kept], 'gdp'));
    const first = kept => p1(fallOf(runs[kept], 'gdp', 12));
    return `In the United States, with 10% of jobs lost in ${YEAR}, GDP ends ${end(0.8)} lower if 80% is kept (${end(1)} with all of it), ${end(0.5)} at half and ${end(0)} if nothing is kept. In the first year: ${first(0.8)} lower at 80% kept, ${first(0.5)} at half, ${first(0)} at nothing.`;
  },

  async 'kept-deu'() {
    const end = {};
    for (const kept of [1, 0.8, 0.5, 0]) {
      end[kept] = p1(fallOf(await runOf('DEU', { lost: 0.1, kept }), 'gdp'));
    }
    return `${end[1]} lower with everything kept, ${end[0.8]} at 80%, ${end[0.5]} with half, ${end[0]} with nothing`;
  },

  async 'kept-above'() {
    const out = [];
    for (const iso3 of ['USA', 'DEU']) {
      const [at80, at200] = [await runOf(iso3, { story: 'desk', kept: 0.8 }), await runOf(iso3, { story: 'desk', kept: 2 })];
      out.push(`${p1(fallOf(at80, 'gdp'))} lower in ${NAMES[iso3]} at 80% and ${p1(fallOf(at200, 'gdp'))} at 200%`);
    }
    return `With "Software takes the desk work" it ends ${andList(out)}`;
  },

  async 'informal-looking'() {
    const end = {};
    for (const share of [0, 0.5, 1]) {
      const rows = records.map(one => (one.id === 'informal_still_looking' ? { ...one, default: share } : one));
      end[share] = p1(fallOf(await runOf('NGA', { story: 'desk', kept: KEPT, rows }), 'gdp'));
    }
    return `In the story "Software takes the desk work" the GDP of Nigeria ends ${end[0]} lower if they don't, ${end[0.5]} if half of them do, which is our default, and ${end[1]} if all do`;
  },

  async 'informal-brazil'() {
    // Brazil's tariff cuts of 1990 to 1995, about as the study has them: a part of the jobs gone in the first year, then nothing more.
    const r = await runOf('BRA', { lost: 0.05, kept: KEPT, years: 16 });
    const part = m => r.informal[m] / (r.informal[m] + r.metrics.employed.baseline - r.metrics.employed.values[m]);
    return `In the engine, of those in Brazil who lose their place in a cut of 5% of the jobs, ${pct(part(60), 0)} live from informal work after five years and ${pct(part(180), 0)} after fifteen`;
  },

  async 'pay-in-time'() {
    const out = [];
    for (const iso3 of ['USA', 'SWE']) {
      const rise = riseOf(await runOf(iso3, { story: 'inTime', kept: KEPT }), 'averagePay');
      out.push(`${p1(Math.abs(rise))} ${rise >= 0 ? 'higher' : 'lower'} in ${NAMES[iso3]}`);
    }
    return `Average pay still ends ${andList(out)} in the story "New jobs come in time"`;
  },
  async 'worry-crises'() {
    const [withIt, without] = await Promise.all([crises(), crisesWithoutWorry()]);
    const fall = (c, figures) => -100 * figures.find(f => f.id === 'consumption').model;
    const shown = x => x.toFixed(1);
    const parts = withIt.map((c, k) => {
      const one = c.figures.find(f => f.id === 'consumption');
      const real = -100 * one.real;
      const model = fall(c, c.figures);
      const calm = fall(c, without[k].figures);
      return { name: c.name, real, model, calm, closer: Math.abs(model - real) < Math.abs(calm - real) };
    }).filter(p => Number.isFinite(p.real));
    const the = name => (/^(United|Netherlands|Philippines)/.test(name) ? `the ${name}` : name);
    const and = items => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
    const say = (p, first) =>
      first
        ? `${shown(p.model)} points in ${the(p.name)} (${shown(p.calm)} without this saving, ${shown(p.real)} really)`
        : `${shown(p.model)} in ${the(p.name)} (${shown(p.calm)} without, ${shown(p.real)} really)`;
    const nearer = parts.filter(p => Math.abs(p.model - p.real) < Math.abs(p.calm - p.real) - 0.05);
    const away = parts.filter(p => Math.abs(p.model - p.real) > Math.abs(p.calm - p.real) + 0.05);
    const same = parts.filter(p => !nearer.includes(p) && !away.includes(p));
    const sentences = [];
    if (nearer.length > 0) {
      sentences.push(`household spending now falls by ${and(nearer.map((p, k) => say(p, k === 0)))}, all closer.`);
    }
    if (away.length > 0) {
      sentences.push(`${and(away.map((p, k) => `${k === 0 ? 'In' : 'in'} ${the(p.name)} ${k === 0 ? 'it falls ' : ''}by ${shown(p.model)} (${shown(p.calm)} without, ${shown(p.real)} really)`))}, further away.`);
    }
    if (same.length > 0) {
      sentences.push(`In ${and(same.map(p => the(p.name)))} it makes no difference.`);
    }
    return sentences.join(' ');
  },
};

const args = process.argv.slice(2);
if (args.includes('--json')) {
  const months = [0, 1, 6, 12, 24, END];
  const ids = Object.keys(run.metrics);
  console.log(JSON.stringify(Object.fromEntries(ids.map(id => [id, months.map(m => value(id, m))])), null, 1));
} else {
  const check = args.includes('--check');
  await prepareGhana();
  const pages = ['month', 'work', 'pay', 'spending', 'ranges', 'companies', 'state', 'homes', 'society', 'health', 'crises', 'effects', 'world', 'answers']
    .map(page => `docs/model/${page}.md`)
    .concat('docs/README.md', 'docs/MODEL.md', 'docs/LATER.md', 'README.md');
  const asked = args.filter(arg => !arg.startsWith('--'));
  const unknown = asked.filter(path => !pages.includes(path));
  if (unknown.length > 0) {
    throw new Error(`No page with examples: ${unknown.join(', ')}`);
  }
  const inline = /(<!-- n:([\w-]+) -->)[\s\S]*?(<!-- \/n -->)/g;
  const old = [];
  for (const path of asked.length > 0 ? asked : pages) {
    const text = await readFile(path, 'utf8');
    const marker = /(<!-- example:([\w-]+) -->\n)[\s\S]*?(\n<!-- \/example -->)/g;
    const parts = [];
    for (const [, , name] of text.matchAll(marker)) {
      if (!examples[name]) {
        throw new Error(`${path}: no example called ${name}`);
      }
      parts.push(await examples[name]());
    }
    let k = 0;
    let made = text.replace(marker, (all, open, name, close) => open + parts[k++] + close);
    const said = [];
    for (const [, , name] of made.matchAll(inline)) {
      if (!numbers[name]) {
        throw new Error(`${path}: no number called ${name}`);
      }
      said.push(await numbers[name]());
    }
    let n = 0;
    made = made.replace(inline, (all, open, name, close) => open + said[n++] + close);
    if (made === text && !text.includes('<!-- example:') && !text.includes('<!-- n:')) {
      throw new Error(`${path} has no example between markers`);
    }
    if (made !== text) {
      old.push(path);
      if (!check) {
        await writeFile(path, made);
      }
    }
  }
  console.log(old.length === 0 ? 'Every example is up to date.' : `${check ? 'Old' : 'Written'}: ${old.join(', ')}`);
  process.exitCode = check && old.length > 0 ? 1 : 0;
}
await server.close();
