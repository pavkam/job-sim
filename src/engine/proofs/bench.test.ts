/**
 * The test bench: the engine against what really happened and against studies, held apart from every number that sets the model
 * (theory first, 2026-12-30). It prints, it never passes or fails by fit. Run it with npm run bench. Each run adds its rows to
 * docs/model/bench/history.csv under the commit it ran on, and writes docs/model/bench/latest.md.
 */
import { execSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario } from '../../contract';
import type { CrisisComparison, MetricId } from '../../contract';
import { realBySeconds } from '../../how/compared';
import { compareCrisis, CRISES, followJobs, lostByKind } from '../compare';
import { beginRun, simulate } from '../model/run';
import type { Probe } from '../model/simulation';
import type { PackedEffect, PackedKind } from '../files';
import { comparePrices, PRICE_SLUMPS } from '../priceCrises';
import { DRAWS, worldDrawsOf } from '../range';
import { TAXONOMY } from '../taxonomy';
import { tiesFrom } from '../ties';
import { brazilLoans } from './brazilLoans';
import { companyLoansThen } from './companyLoansThen';
import { openProofs } from './cases';
import {
  against,
  AS_JOBS,
  directionsOf,
  heldOf,
  missOf,
  NOTHING,
  scoredOf,
  sentenceOf,
  type Scored,
} from './score';

const ROOT = join(import.meta.dirname, '../../..');
const OUT = join(ROOT, 'docs/model/bench');
const { library, crisisRuns } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** One number of the bench: what the engine says beside what was measured, or beside a range of studies. */
interface Row {
  readonly bench: string;
  readonly case: string;
  readonly figure: string;
  readonly engine: number;
  readonly real?: number;
  readonly low?: number;
  readonly high?: number;
  /** One of our own numbers was chosen with this in view: then it proves little. */
  readonly fitted?: boolean;
}

const LASTING = ['USA', 'DEU', 'ESP', 'IND', 'BRA', 'GRC', 'DNK'] as const;
/** Per 1% of GDP cut for good, GDP in % after 2, 5 and 10 years: Jorda and Taylor (FRBSF WP 2013-25, Tables 9-10) the least,
 * Fatas and Summers (2017, Tables 6-8) the most, theory 0 after 10 years. docs/research/lasting_demand.md. */
const STUDIES: Record<number, readonly [number, number]> = {
  2: [-1.8, -0.4],
  5: [-2.1, -0.6],
  10: [-3.7, 0],
};

async function crises(): Promise<Row[]> {
  const [effects, episodes, file] = await Promise.all([
    library.effects(),
    library.episodes(),
    library.sources(),
  ]);
  const rows: Row[] = [];
  for (const crisis of CRISES) {
    const result = compareCrisis(
      await library.country(crisis.iso3),
      crisis,
      episodes,
      effects,
      file,
    );
    for (const figure of result.figures) {
      const at = `${crisis.iso3} ${crisis.from}-${crisis.to}`;
      const base = { bench: 'crises', case: at, real: figure.real, fitted: figure.fitted };
      rows.push({ ...base, figure: `${figure.id} (${figure.kind})`, engine: figure.model });
      rows.push({
        ...base,
        figure: `${figure.id} (${figure.kind}, output kept)`,
        engine: figure.modelOutputKept,
      });
    }
  }
  return rows;
}

/** Compare bank losses above the usual with the matching series where one exists. */
async function companyLoans(): Promise<Row[]> {
  const kinds = JSON.parse(
    readFileSync(join(ROOT, 'public/data/crisis-kinds.json'), 'utf8'),
  ) as PackedKind[];
  const rows: Row[] = [];
  for (const iso3 of ['USA', 'ESP'] as const) {
    const { years, acrossLenders } = await companyLoansThen(library, kinds, iso3);
    for (const { year, bankPoints, above2007 } of years) {
      rows.push({
        bench: 'company loans',
        case: iso3 + ' ' + year,
        figure: 'extra losses at banks, points of loans',
        engine: bankPoints,
        ...(above2007 !== undefined && { real: above2007 }),
      });
    }
    if (acrossLenders !== undefined) {
      rows.push({
        bench: 'company loans',
        case: 'ESP 2010 Q3 to 2012 Q4',
        figure: 'extra losses of all lenders, points of opening GDP',
        engine: acrossLenders,
      });
    }
  }
  return rows;
}

/** The same crises in both forms: by the demand that went missing, and by the lost jobs. Average of the last year against the last one before. */
async function bothForms(): Promise<Row[]> {
  const kinds = JSON.parse(
    readFileSync(join(ROOT, 'public/data/crisis-kinds.json'), 'utf8'),
  ) as PackedKind[];
  const effects = await library.effects();
  const rows: Row[] = [];
  for (const { crisis, history, country, run } of await crisisRuns(kinds)) {
    const { iso3, from, to } = crisis;
    const lost = followJobs(country, crisis, history, effects, 0);
    const byKind = lostByKind(country, crisis, history, effects, kinds);
    for (const [form, { metrics, months }] of [
      ['missing demand', run],
      ['lost jobs', lost],
      ...(byKind
        ? [
            [
              'lost jobs by kind of business',
              followJobs(country, crisis, history, effects, 0, byKind),
            ] as const,
          ]
        : []),
    ] as const) {
      const last = (id: MetricId): number => {
        const { values, baseline } = metrics[id];
        const year = values.slice(months - 11, months + 1);
        return year.reduce((sum, value) => sum + value, 0) / year.length / baseline - 1;
      };
      const grown = (id: 'gdp' | 'employment'): number =>
        history.get(id, to) / history.get(id, from) - 1;
      const figures: readonly [string, number, number][] = [
        ['gdp', last('gdp'), grown('gdp')],
        ['jobs', last('employed'), grown('employment')],
        ['pay', last('labourIncome'), history.get('crisis_pay', to)],
        ['profits', last('profits'), history.get('crisis_profits', to)],
      ];
      for (const [figure, engine, real] of figures) {
        rows.push({
          bench: `crises by ${form}`,
          case: `${iso3} ${from}-${to}`,
          figure: `${figure} (change, average of the year)`,
          engine,
          real,
          ...(form !== 'missing demand' && figure === 'jobs' ? { fitted: true } : {}),
        });
      }
    }
  }
  return rows;
}

/** The crises again by the rules of docs/model/bench/score.md, as lines of the page. */
async function score(): Promise<string[]> {
  const [effects, episodes, file, ties] = await Promise.all([
    library.effects(),
    library.episodes(),
    library.sources(),
    library.ties(),
  ]);
  const countries = await Promise.all(CRISES.map(({ iso3 }) => library.country(iso3)));
  const compared = (of: (k: number) => readonly PackedEffect[]): CrisisComparison[] =>
    CRISES.map((crisis, k) => compareCrisis(countries[k]!, crisis, episodes, of(k), file));
  const rowsOf = (all: readonly CrisisComparison[]): Scored[] =>
    scoredOf(all, (figure, crisis) => realBySeconds(figure, crisis).map(({ value }) => value));
  const all = rowsOf(compared(() => effects));
  const draw = worldDrawsOf(countries, effects, DRAWS, tiesFrom(ties));
  // Ten minutes and more, so only when asked: BENCH_DRAWS=1, while nobody waits for the computer.
  const draws = Array.from({ length: process.env.BENCH_DRAWS === '1' ? DRAWS : 0 }, (_, d) =>
    rowsOf(compared(k => draw(d, countries[k]!))),
  );
  const drawn = (row: Scored): number[] => draws.map(rows => rows[all.indexOf(row)]!.model);
  const heldBy = (rows: readonly Scored[]) =>
    draws.length > 0 && rows.length > 0 ? heldOf(rows, drawn) : undefined;
  const model = (row: Scored): number => row.model;
  const percent = (share: number): string => `${(100 * share).toFixed(0)}%`;
  const free = all.filter(({ fitted }) => !fitted);
  const line = (name: string, rows: readonly Scored[]): string => {
    const { right, of } = directionsOf(rows, model);
    const held = heldBy(rows);
    const range = held
      ? `${held.held} of ${held.of} | ${held.width.toFixed(2)} | ${held.score.toFixed(1)}`
      : 'not run | | ';
    return `| ${name} | ${rows.length} | ${right} of ${of} | ${percent(missOf(rows, model))} | ${percent(missOf(rows, AS_JOBS))} | ${percent(missOf(rows, ({ kept }) => kept))} | ${range} |`;
  };
  const versus = (name: string, guess: (row: Scored) => number): string => {
    const { difference, low, high, poorestWithoutOne, better } = against(free, guess);
    return `| ${name} | ${percent(difference)} | ${percent(low)} to ${percent(high)} | ${percent(poorestWithoutOne)} | ${better ? 'yes' : 'no'} |`;
  };
  const kinds = [...new Set(free.map(({ id }) => id))];
  return [
    '## The score of the crises',
    '',
    'By the rules in [score.md](score.md), fixed before the first result. A miss of 100% is as poor as saying that nothing changes.',
    '',
    `> ${sentenceOf(free, heldBy(free))}`,
    '',
    '| Figures | Numbers | Right direction | Typical miss | Falls as jobs fall | Miss with output kept | Real one in our 95% range | Width of the range | Interval score |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    line('not fitted', free),
    line(
      'fitted',
      all.filter(({ fitted }) => fitted),
    ),
    ...kinds.map(id =>
      line(
        id,
        free.filter(row => row.id === id),
      ),
    ),
    ...CRISES.map(({ iso3 }) =>
      line(
        iso3,
        free.filter(row => row.crisis === iso3),
      ),
    ),
    '',
    'In the lines of one crisis or one kind of figure the usual size is that of these numbers alone.',
    '',
    '| Against | Model less guess | 95% range | Poorest without one crisis | Better |',
    '| --- | --- | --- | --- | --- |',
    versus('nothing changes', NOTHING),
    versus('everything falls as jobs fall', AS_JOBS),
    '',
  ];
}

async function prices(): Promise<Row[]> {
  const [effects, episodes, file] = await Promise.all([
    library.effects(),
    library.episodes(),
    library.sources(),
  ]);
  const rows: Row[] = [];
  for (const slump of PRICE_SLUMPS) {
    const [country, records] = await Promise.all([
      library.country(slump.iso3),
      library.records(slump.iso3),
    ]);
    const result = comparePrices(country, slump, episodes, effects, { records, library: file });
    rows.push({
      bench: 'prices',
      case: `${slump.iso3} ${slump.from}-${slump.to}`,
      figure: 'prices at the end against the start',
      engine: result.model,
      real: result.real,
      fitted: result.fitted,
    });
  }
  return rows;
}

/** What running loans cost, points of rate against October 2016. The rule for them alone, not a whole run. */
async function runningLoans(): Promise<Row[]> {
  return brazilLoans(await library.country('BRA')).map(({ day, who, engine, real }) => ({
    bench: 'running loans, the rule alone',
    case: 'BRA 2016-2020',
    figure: `rate paid by ${day}, ${who}, points`,
    engine: 100 * engine,
    real: 100 * real,
  }));
}

/** GDP against the same run without it, % of the GDP of the start, after 2, 5 and 10 years. */
async function lasting(
  bench: string,
  make: (where: string, months: number, share: number) => { probe?: Probe; lost?: Float64Array },
): Promise<Row[]> {
  const effects = await library.effects();
  const rows: Row[] = [];
  for (const where of LASTING) {
    const country = await library.country(where);
    const scenario = emptyScenario(where, 2027, 2044);
    const quiet = simulate(country, scenario, effects, TAXONOMY);
    const gdp0 = quiet.metrics.gdp.baseline;
    const share = (0.01 * gdp0) / beginRun(country, scenario, effects, TAXONOMY).exports;
    const { probe, lost } = make(where, quiet.months, share);
    const run = simulate(
      country,
      scenario,
      effects,
      TAXONOMY,
      lost ? { exportsLost: lost } : undefined,
      undefined,
      probe,
    );
    for (const [year, [low, high]] of Object.entries(STUDIES)) {
      const m = 12 * Number(year);
      const engine = (100 * (run.metrics.gdp.values[m]! - quiet.metrics.gdp.values[m]!)) / gdp0;
      rows.push({ bench, case: where, figure: `GDP % after ${year} years`, engine, low, high });
    }
    const u =
      100 *
      (run.metrics.unemploymentRate.values[120]! - quiet.metrics.unemploymentRate.values[120]!);
    rows.push({
      bench,
      case: where,
      figure: 'unemployment, points after 10 years',
      engine: u,
      low: 0,
      high: 0.1,
    });
  }
  return rows;
}

const WAITING = [
  ['Ireland 2007-12', 'no records yet: research has the run, not yet an episode with provenance'],
  [
    'the central bank raises its rate by a point',
    'no records yet: published estimates to be opened',
  ],
  [
    "the state's rate per point of debt",
    "no records yet: research-2's study, on main once the interest branch lands",
  ],
] as const;

const show = (v: number | undefined, digits = 3) => (v === undefined ? '' : v.toFixed(digits));
const distance = (row: Row): string => {
  if (row.real !== undefined) {
    return show(row.engine - row.real);
  }
  if (row.low === undefined || row.high === undefined) {
    return '';
  }
  if (row.engine < row.low) {
    return show(row.engine - row.low);
  }
  if (row.engine > row.high) {
    return show(row.engine - row.high);
  }
  return 'inside';
};

describe.runIf(process.env.BENCH === 'score')('the score of the crises', () => {
  it('writes docs/model/bench/crises.md', async () => {
    const lines = await score();
    const commit = execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim();
    const day = new Date().toISOString().slice(0, 10);
    const page = [
      '# The score of the crises',
      '',
      `Made by npm run bench:score on ${day}, engine of commit ${commit}. The column of our 95% range needs 200 draws and more than ten minutes: BENCH_DRAWS=1 npm run bench:score, while nobody waits for the computer.`,
      '',
      ...lines.slice(2),
    ].join('\n');
    writeFileSync(join(OUT, 'crises.md'), page);
    process.stdout.write(`${page}\n`);
    expect(lines.length).toBeGreaterThan(0);
  }, 3_600_000);
});

describe.runIf(process.env.BENCH === '1')('the test bench', () => {
  it('runs the engine against reality and studies, and keeps a history', async () => {
    const rows = [
      ...(await crises()),
      ...(await bothForms()),
      ...(await prices()),
      ...(await runningLoans()),
      ...(await companyLoans()),
      ...(await lasting('budget cut for good, 1% of GDP', () => ({ probe: { stateCut: 0.01 } }))),
      ...(await lasting('exports lost for good, 1% of GDP', (_, months, share) => ({
        lost: new Float64Array(months + 1).fill(share),
      }))),
    ];
    const commit = execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim();
    const subject = execSync('git log -1 --format=%s', { cwd: ROOT }).toString().trim();
    const day = new Date().toISOString().slice(0, 10);
    mkdirSync(OUT, { recursive: true });
    const history = join(OUT, 'history.csv');
    if (!existsSync(history)) {
      appendFileSync(history, 'day,commit,bench,case,figure,engine,real,low,high,fitted\n');
    }
    const quote = (s: string) => (/[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
    appendFileSync(
      history,
      rows
        .map(r =>
          [
            day,
            commit,
            r.bench,
            r.case,
            r.figure,
            show(r.engine, 6),
            show(r.real, 6),
            show(r.low, 6),
            show(r.high, 6),
            r.fitted ? 'yes' : '',
          ]
            .map(quote)
            .join(','),
        )
        .join('\n') + '\n',
    );
    const lines = [
      '# The test bench',
      '',
      `Made by npm run bench on ${day}, commit ${commit} ("${subject}"). The engine against what was measured, or against the range of studies. Nothing here passes or fails: a number moves with each change, and history.csv keeps every run. "fitted": one of our numbers was chosen with this in view, so that it fits proves little.`,
      '',
      '| Bench | Case | Figure | Engine | Real | Studies | Distance | |',
      '| --- | --- | --- | --- | --- | --- | --- | --- |',
      ...rows.map(
        r =>
          `| ${r.bench} | ${r.case} | ${r.figure} | ${show(r.engine)} | ${show(r.real)} | ${r.low === undefined ? '' : `${r.low} to ${r.high}`} | ${distance(r)} | ${r.fitted ? 'fitted' : ''} |`,
      ),
      '',
      'Company loans use the demand path alone. The engine divides losses above the usual by the opening book, using recent loan shares. A negative number means lenders lost less than usual. The [Federal Reserve](https://www.federalreserve.gov/releases/chargeoff/chgallsa.htm) reports net charge-offs on a changing book of US business loans. We average four annualised rates and subtract the 2007 average.',
      '',
      'For Spain there is no matching bank series here. The [Banco de España](https://www.bde.es/f/webbde/SES/Secciones/Publicaciones/InformesBoletinesRevistas/BoletinEconomico/13/Nov/Files/be1311e.pdf#page=22) attributes a 5.5 percentage point fall in corporate debt relative to GDP to write-offs over the last 30 months. That wider measure includes transfers to Sareb. See [the scope of the comparison](../lost-loans.md).',
      '',
      ...WAITING.map(([what, why]) => `- ${what}: ${why}.`),
      '',
      'The crises are scored in [crises.md](crises.md).',
      '',
    ];
    writeFileSync(join(OUT, 'latest.md'), lines.join('\n'));
    process.stdout.write(lines.join('\n'));
    expect(rows.length).toBeGreaterThan(0);
  }, 600_000);
});
