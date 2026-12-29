/**
 * Measures the engine for docs/MODEL.md: against real crises, and how much each of our own rules matters.
 * Run after npm run data: node scripts/build-data/compare-episodes.mjs
 */
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  logLevel: 'error',
  appType: 'custom',
});
const { openLibrary } = await server.ssrLoadModule('/src/engine/data/library.ts');
const { simulate } = await server.ssrLoadModule('/src/engine/model/run.ts');
const { TAXONOMY } = await server.ssrLoadModule('/src/engine/taxonomy.ts');
const { compareCrisis, countryIn, CRISES, followJobs, History, longShare } =
  await server.ssrLoadModule('/src/engine/compare.ts');
const { emptyScenario, GROUP_IDS, nodeIndex } =
  await server.ssrLoadModule('/src/contract/index.ts');

const read = async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8'));
const library = openLibrary(read);
const [effects, episodes, file] = await Promise.all([
  library.effects(),
  library.episodes(),
  library.sources(),
]);
const percent = value => (value === undefined ? 'no record' : `${round(100 * value)}`);

/** Every year until long after the worst one, for the sentences in docs/MODEL.md. */
async function yearly({ iso3, from }, last) {
  const history = new History(iso3, episodes, file);
  const { country } = countryIn(await library.country(iso3), from, history);
  const run = followJobs(country, { iso3, from, to: last }, history, effects, 0);
  const longBefore = history.get('long_term_unemployed_share', from);
  console.log(`\n${iso3}, start ${from}`);
  console.table(
    Array.from({ length: last - from }, (_, k) => from + 1 + k).map(year => {
      const month = (year - from) * 12;
      const grown = id => history.get(id, year) / history.get(id, from) - 1;
      return {
        year,
        'jobs, real': percent(grown('employment')),
        'unemployed, real': percent(history.get('unemployment_rate', year)),
        'unemployed, model': percent(run.metrics.unemploymentRate.values[month]),
        'workforce, real': percent(grown('workforce')),
        'a year or longer, real': percent(history.get('long_term_unemployed_share', year)),
        'a year or longer, model': percent(longShare(run, month, longBefore)),
        'gave up, model': percent(run.people[nodeIndex('leftWorkforce')][month] / run.total),
      };
    }),
  );
}

/** The tables of docs/MODEL.md, the same figures as "How it works" in the app. */
function tables(all) {
  const head = all.map(({ name, from, to }) => `${name} ${from} to ${to}`);
  console.log(`\n| Real / model / model with output kept | ${head.join(' | ')} |`);
  console.log(`| --- |${' --- |'.repeat(all.length)}`);
  console.log(`| Jobs, given to the model | ${all.map(({ jobs }) => percent(jobs)).join(' | ')} |`);
  for (const { id, name, kind } of all[0].figures) {
    const cells = all.map(({ figures }) => {
      const one = figures.find(figure => figure.id === id);
      const values = [one.real, one.model, one.modelOutputKept].map(percent).join(' / ');
      return one.fitted ? `${values}, fitted` : values;
    });
    console.log(`| ${name}${kind === 'change' ? ', change' : ''} | ${cells.join(' | ')} |`);
  }
}

/** GDP after five years when 10% of all jobs go in two years, with each of our rules at its low and its high. */
async function rank(iso3) {
  const country = await library.country(iso3);
  const years = Array.from({ length: 5 }, (_, k) => k);
  const shock = {
    lost: years.map(k => (k < 2 ? 0.05 : 0)),
    created: years.map(() => 0),
    pay: years.map(() => 1),
  };
  const scenario = {
    ...emptyScenario(iso3, 2027, 2031),
    outputKept: 1,
    groups: Object.fromEntries(GROUP_IDS.map(id => [id, shock])),
  };
  const at = (id, end) => {
    const changed = effects.map(one => (one.id === id ? { ...one, default: one[end] } : one));
    const { metrics } = simulate(country, scenario, changed, TAXONOMY);
    return {
      gdp: 100 * (metrics.gdp.values[60] / metrics.gdp.baseline - 1),
      unrest: 100 * metrics.unrestChance.values[60],
    };
  };
  const usual = at('', 'default');
  console.log(`\n${iso3}: GDP ${round(usual.gdp)}%, unrest ${round(usual.unrest)}%`);
  const ids = [...new Set(effects.map(({ id }) => id))];
  const rows = ids.map(id => ({ id, low: at(id, 'low'), high: at(id, 'high') }));
  for (const what of ['gdp', 'unrest']) {
    console.log(what);
    console.table(
      rows
        .map(({ id, low, high }) => ({
          id,
          ours: effects.find(one => one.id === id).sources.includes('team_model'),
          low: round(low[what]),
          high: round(high[what]),
        }))
        .sort((a, b) => Math.abs(b.high - b.low) - Math.abs(a.high - a.low))
        .slice(0, what === 'gdp' ? 12 : 4),
    );
  }
}

function round(value) {
  return Number(value.toFixed(1));
}

const crises = await Promise.all(
  CRISES.map(async crisis =>
    compareCrisis(await library.country(crisis.iso3), crisis, episodes, effects, file),
  ),
);
tables(crises);
for (const [k, last] of [2015, 2015, 2013].entries()) {
  await yearly(CRISES[k], last);
}
await rank('USA');
await server.close();
