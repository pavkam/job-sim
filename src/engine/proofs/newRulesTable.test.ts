/**
 * Every country with the new rules on and off, in one story. It prints and proves nothing: no number is changed after it. A run of all
 * takes long, so each result goes to a file at once, and what is there already isn't run again.
 *
 * TABLE_OUT=<folder> npx vitest run --project logic src/engine/proofs/newRulesTable.test.ts
 * TABLE_COUNT: how many countries this time, 12 without it. TABLE_WHERE: only these, as "BRA USA". TABLE_KEPT: how much of the output
 * machines keep, 1 without it. TABLE_SETS: only these sets of rules, by name, as "today;comes back", or "every". TABLE_MOVES: spending_put_off, where
 * it isn't the default. TABLE_WORLD=1: all countries at once, so that what one buys less is missing in what the others sell. Then every
 * set that isn't there yet runs whole, whatever TABLE_COUNT says, and TABLE_WHERE makes a world of these alone, to try it.
 * TABLE_PAGE=1 writes docs/model/bench/new-rules.md from what is there, unless a run shows what can't be (tableChecks.ts).
 */
import { execSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, type Country, type MetricId, type Run, type Scenario } from '../../contract';
import { scenarioFor } from '../../curves/useScenario';
import { readyIn } from '../../scenario/useBuilder';
import { holds } from '../model/centralBank';
import { definitionOf, type CountryDefinition } from '../model/define';
import { hiringLacks } from '../model/hiringHere';
import { beginRun, simulate } from '../model/run';
import { stateAnswersLack } from '../model/stateAnswersOf';
import type { Abroad, NewRules, Probe, Simulation } from '../model/simulation';
import { NOTHING_MOVED } from '../model/worth';
import { TAXONOMY } from '../taxonomy';
import { beginWorld } from '../world';
import { NEW_RULES, openProofs } from './cases';
import { cannotBe, fewerOutOfWork, moreThanAdded, runsAway } from './tableChecks';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const {
  TABLE_OUT,
  TABLE_COUNT,
  TABLE_WHERE,
  TABLE_KEPT,
  TABLE_SETS,
  TABLE_MOVES,
  TABLE_WORLD,
  TABLE_PAGE,
} = process.env;

const ON: NewRules = { ownWork: 'nobody lays them off', hiring: 'where customers wait' };
const [comesBack, stays] = NEW_RULES;
/** Taken apart on the page: for them it is run too what happens when only their own bank holds. The page names others that ask for it. */
const EXPLAINED = ['USA', 'BRA', 'TUR'];
/** What else is held still in the world of a set, whatever happens. */
interface Held {
  /** Whose bank keeps its rate of the start: 'every bank', or that of one country. */
  readonly bank?: string;
  /** Whose money is worth as much as at the start. */
  readonly money?: string;
}
/** Whole places close and open too (openDoors.ts). Without it one strength for all says how many jobs follow what is sold. */
const PLACES = 'places close too';
/**
 * The state's answer to lost taxes: it closes its books by its own law, and without one within so many years. Only by name in TABLE_SETS:
 * where all states save at once GDP falls off a cliff, and nobody can say yet whether that is theory or a fault. Without these runs the page says so.
 */
const CLOSES = [
  ['books closed within 1 year', 'soon'],
  ['books closed within 7 years', 'late'],
] as const;
const end = (
  name: string,
  rules: NewRules | undefined,
  other: NewRules | undefined,
): (readonly [string, NewRules, Held?])[] => {
  const on = { ...rules, ...ON };
  return [
    [name, on],
    [`${name}, all of it`, { ...on, shortSpend: 'all of it' }],
    [`${name}, spent as at the other`, { ...on, lasting: other?.lasting }],
    [`${name}, nobody hired for who waits`, { ...on, hiring: undefined }],
    [`${name}, ${PLACES}`, { ...on, closing: 'whole places' }],
    ...CLOSES.map(([more, state]) => [`${name}, ${more}`, { ...on, state }] as const),
    [`${name}, no bank moves`, on, { bank: 'every bank' }],
    ...EXPLAINED.flatMap(where => [
      [`${name}, only ${where} holds`, on, { bank: where }] as const,
      [`${name}, money of ${where} still`, on, { money: where }] as const,
      [`${name}, only ${where} holds, its money still`, on, { bank: where, money: where }] as const,
    ]),
  ];
};
const SETS: readonly (readonly [string, NewRules | undefined, Held?])[] = [
  ['today', undefined],
  ...end('comes back', comesBack, stays),
  ...end('stays', stays, comesBack),
];
/** The country's own definition, with a bank that holds its rate. Its money still moves. */
const holding = (country: Country): CountryDefinition => {
  const own = definitionOf(country);
  return { ...own, money: { ...own.money, currency: { ...own.money.currency, bank: holds(0) } } };
};
/** The same from abroad, but its money doesn't gain or lose worth. What others tell it later still arrives. */
const withMoneyStill = (abroad: Abroad): Abroad =>
  Object.create(abroad, { worth: { value: abroad.worth?.map(() => NOTHING_MOVED) } }) as Abroad;
const WANTED =
  TABLE_SETS === 'every'
    ? SETS.map(([name]) => name).filter(name => !CLOSES.some(([more]) => name.endsWith(more)))
    : (TABLE_SETS ?? 'today;comes back;stays').split(';');

const LEVELS: readonly MetricId[] = [
  'gdp',
  'employed',
  'consumption',
  'investment',
  'labourIncome',
  'profits',
  'taxRevenue',
  'interestCost',
];
const SHARES: readonly MetricId[] = ['unemploymentRate', 'publicDebt'];

/** The commit that last changed what a run gives, by its title, since landing gives it another number. */
const engineNow = (): string =>
  execSync(
    'git log -1 --format=%s -- src/engine/model src/engine/world.ts src/engine/trade.ts data model',
    { cwd: ROOT },
  )
    .toString()
    .trim();

/** At the end of each year. */
function yearly(run: Run) {
  const ends = Array.from({ length: run.months / 12 }, (_, k) => 12 * (k + 1));
  const { metrics, money, ownersMoved } = run;
  const gdp0 = metrics.gdp.baseline;
  const of = (value: (month: number) => number): number[] =>
    ends.map(month => Number(value(month).toFixed(5)));
  const waits = [metrics.consumption, metrics.investment].map(
    ({ causes }) => causes.find(({ id }) => id === 'shortage')?.values,
  );
  const rate = money?.policyRate;
  const floor = rate?.causes.find(({ id }) => id === 'floor')?.values;
  return {
    ...Object.fromEntries(
      LEVELS.map(id => [
        id,
        of(
          m =>
            (metrics[id].values[m]! - metrics[id].baseline) /
            (id === 'gdp' ? gdp0 : metrics[id].baseline),
        ),
      ]),
    ),
    ...Object.fromEntries(
      SHARES.map(id => [id, of(m => metrics[id].values[m]! - metrics[id].baseline)]),
    ),
    gdp0,
    employed0: metrics.employed.baseline,
    unemployed0: metrics.unemploymentRate.baseline,
    canMake: (metrics.capacity.values[run.months]! - metrics.capacity.baseline) / gdp0,
    // What the story does by itself to what can be made: less for work that nobody and no machine does, more for new jobs.
    added:
      metrics.capacity.causes
        .filter(({ id }) => id === 'lost' || id === 'created')
        .reduce((sum, { values }) => sum + values[run.months]!, 0) / gdp0,
    lost: metrics.jobsLostShock.values[run.months]! / metrics.employed.baseline,
    created: metrics.jobsCreated.values[run.months]! / metrics.employed.baseline,
    // What others buy more or less from here than at the start, a share of GDP.
    soldAbroad: of(m => metrics.gdp.causes.find(({ id }) => id === 'abroad')!.values[m]! / gdp0),
    knockOn: of(m => metrics.jobsLostKnockOn.values[m]! / metrics.employed.baseline),
    waiting: of(m => -waits.reduce((sum, values) => sum + (values?.[m] ?? 0), 0) / gdp0),
    ...(money && {
      prices: of(m => money.priceLevel.values[m]! - 1),
      worth: of(m => money.worth[m]! - 1),
    }),
    ...(rate && { rate: of(m => rate.values[m]!) }),
    ...(floor && { monthsAtFloor: floor.filter(held => held > 1e-9).length }),
    ...(ownersMoved && { awayAtEnd: of(m => ownersMoved.awayAtEnd[m]!) }),
  };
}

/** The parts of the new rules that are off here, because nobody knows what they read. */
const offIn = (country: Country, run: Run): string[] => [
  ...(hiringLacks(country).length > 0 ? ['hiring'] : []),
  ...(factOf(country, 'depreciation_rate') === undefined ? ['what capital costs'] : []),
  ...(run.ownersMoved && run.ownersMoved.missing.length > 0 ? ['what owners spend'] : []),
  ...(run.interestMoved && !run.interestMoved.paid.households ? ['loans of people'] : []),
  ...(run.interestMoved && !run.interestMoved.paid.companies ? ['loans of companies'] : []),
];

type Yearly = ReturnType<typeof yearly> & Readonly<Record<MetricId, readonly number[]>>;
type Line = { readonly where: string; readonly set: string; readonly engine: string } & (
  { readonly broke: string } | ({ readonly off: readonly string[] } & Yearly)
);
const fileOf = (kept: number, moves?: string, world?: unknown): string =>
  join(TABLE_OUT!, `${world ? 'world-' : ''}kept-${kept}${moves ? `-moves-${moves}` : ''}.jsonl`);
const linesOf = (path: string): Line[] =>
  (existsSync(path) ? readFileSync(path, 'utf8') : '')
    .split('\n')
    .filter(line => line !== '')
    .map(line => JSON.parse(line) as Line);

const storyOf = (country: Country, kept: number): Scenario => {
  const { draft } = readyIn(country, TAXONOMY).find(({ id }) => id === 'stops')!;
  return scenarioFor(country.iso3, { draft, outputKept: kept, benefits: 1 });
};
/** The set as it can be on in this country. */
const probeOf = (country: Country, rules: NewRules | undefined): Probe | undefined => {
  const { hiring, state, ...others } = rules ?? {};
  const known = hiring && hiringLacks(country).length === 0;
  const lawKnown = state && stateAnswersLack(country).length === 0;
  return rules && { newRules: { ...others, ...(known && { hiring }), ...(lawKnown && { state }) } };
};
const strengths = async (): Promise<Awaited<ReturnType<typeof library.effects>>> =>
  (await library.effects()).map(effect =>
    TABLE_MOVES && effect.id === 'spending_put_off'
      ? { ...effect, default: Number(TABLE_MOVES) }
      : effect,
  );
const setsWanted = (): typeof SETS => {
  const sets = SETS.filter(([name]) => WANTED.includes(name));
  expect(sets.length, 'every set that is asked for is known').toBe(WANTED.length);
  return sets;
};

describe.runIf(TABLE_OUT && TABLE_WORLD && !TABLE_PAGE)('the table, all countries at once', () => {
  it('runs the world by each set, and writes its countries at once', async () => {
    mkdirSync(TABLE_OUT!, { recursive: true });
    const kept = Number(TABLE_KEPT ?? 1);
    const out = fileOf(kept, TABLE_MOVES, TABLE_WORLD);
    const done = new Set(linesOf(out).map(({ set }) => set));
    const effects = await strengths();
    const engine = engineNow();
    const among = TABLE_WHERE?.split(' ') ?? (await places());
    const all = await Promise.all(among.map(where => library.country(where)));
    const countries = all.filter(({ cannotRun }) => !cannotRun);
    for (const [set, rules, { bank, money } = {}] of setsWanted().filter(
      ([name]) => !done.has(name),
    )) {
      let last = '';
      const running: Simulation[] = [];
      const world = beginWorld(storyOf(countries[0]!, kept), countries, (country, _, abroad) => {
        const own = storyOf(country, kept);
        const held = bank === 'every bank' || bank === country.iso3;
        const one = beginRun(
          country,
          own,
          effects,
          TAXONOMY,
          money === country.iso3 ? withMoneyStill(abroad) : abroad,
          probeOf(country, rules),
          held ? holding(country) : undefined,
        );
        running.push(one);
        return {
          ...one,
          step: month => {
            last = `${country.iso3} in month ${month}`;
            one.step(month);
          },
        };
      });
      const lines = (() => {
        try {
          for (let month = 1; month <= world.months; month++) {
            world.step(month);
          }
          return countries.map((country, c) => {
            const run = running[c]!.finish();
            return { where: country.iso3, off: rules ? offIn(country, run) : [], ...yearly(run) };
          });
        } catch (error) {
          return countries.map(({ iso3 }) => ({ where: iso3, broke: `${last}: ${String(error)}` }));
        }
      })();
      // Where something is held in one country, only that one has something to say.
      const only = money ?? (bank === 'every bank' ? undefined : bank);
      const told = lines.filter(({ where }) => only === undefined || where === only);
      appendFileSync(
        out,
        told.map(line => JSON.stringify({ set, engine, ...line }) + '\n').join(''),
      );
      process.stdout.write(`WORLD ${set}: ${lines.length} countries\n`);
    }
  }, 3_600_000);
});

describe.runIf(TABLE_OUT && !TABLE_WORLD && !TABLE_PAGE)('the table of the new rules', () => {
  it('runs the next countries, and writes each result at once', async () => {
    mkdirSync(TABLE_OUT!, { recursive: true });
    const kept = Number(TABLE_KEPT ?? 1);
    const out = fileOf(kept, TABLE_MOVES);
    const done = new Set(linesOf(out).map(({ where, set }) => `${where} ${set}`));
    const effects = await strengths();
    const engine = engineNow();
    const sets = setsWanted();
    const left = (TABLE_WHERE?.split(' ') ?? (await places())).filter(where =>
      sets.some(([set]) => !done.has(`${where} ${set}`)),
    );
    for (const where of left.slice(0, Number(TABLE_COUNT ?? 12))) {
      const country = await library.country(where);
      if (country.cannotRun) {
        appendFileSync(
          out,
          sets
            .map(([set]) => JSON.stringify({ where, set, engine, broke: 'cannot run' }) + '\n')
            .join(''),
        );
        continue;
      }
      const scenario = storyOf(country, kept);
      for (const [set, rules] of sets.filter(([name]) => !done.has(`${where} ${name}`))) {
        const told = (() => {
          try {
            const run = simulate(
              country,
              scenario,
              effects,
              TAXONOMY,
              undefined,
              undefined,
              probeOf(country, rules),
            );
            return { off: rules ? offIn(country, run) : [], ...yearly(run) };
          } catch (error) {
            return { broke: String(error) };
          }
        })();
        appendFileSync(out, JSON.stringify({ where, set, engine, ...told }) + '\n');
      }
    }
    process.stdout.write(`TABLE left ${Math.max(0, left.length - Number(TABLE_COUNT ?? 12))}\n`);
  }, 3_600_000);
});

const percent = (share: number): string =>
  `${share > 0.0005 ? '+' : share < -0.0005 ? '−' : ''}${Math.abs(100 * share).toFixed(1)}`;
/** Theory leaves two things open that pull apart, so the ends of what may be are among all four. */
const CORNERS = [
  ['rate comes back, all spend alike', 'comes back'],
  ['rate comes back, the richest pile up', 'comes back, spent as at the other'],
  ['rate stays, all spend alike', 'stays, spent as at the other'],
  ['rate stays, the richest pile up', 'stays'],
] as const;
const middle = (values: readonly number[]): number =>
  [...values].sort((a, b) => a - b)[Math.floor((values.length - 1) / 2)]!;

describe.runIf(TABLE_OUT && TABLE_PAGE)('the page of the table', () => {
  it('writes docs/model/bench/new-rules.md', async () => {
    const countries = await Promise.all((await places()).map(where => library.country(where)));
    const names = new Map(countries.map(({ iso3, name }) => [iso3, name] as const));
    /** Whose rate the bank of another country sets, by who is idle there. */
    const rateFromAbroad = new Set(
      countries
        .filter(country => definitionOf(country).money.currency.follows !== undefined)
        .map(({ iso3 }) => iso3),
    );
    const kept = Number(TABLE_KEPT ?? 1);
    const lines = linesOf(fileOf(kept, undefined, true));
    const byThemselves = linesOf(fileOf(kept));
    const alone = new Map(byThemselves.map(line => [`${line.where} ${line.set}`, line]));
    const at = new Map(lines.map(line => [`${line.where} ${line.set}`, line]));
    const wheres = [...new Set(lines.map(({ where }) => where))];
    const offAt = (where: string): readonly string[] => {
      const line = at.get(`${where} stays`);
      return line && 'off' in line ? line.off : [];
    };
    const broken = lines.filter(line => 'broke' in line);
    const row = (where: string, set: string, line = at.get(`${where} ${set}`)): string => {
      if (!line || 'broke' in line) {
        return `| ${names.get(where)} | ${set} | broke off | | | | | | | | |`;
      }
      const own = alone.get(`${where} ${set}`);
      const [first, last] = [line.rate?.[0], line.rate?.at(-1)];
      return `| ${names.get(where)} | ${set} | ${[4, 9, line.gdp.length - 1].map(k => percent(line.gdp[k]!)).join(' | ')} | ${own && 'gdp' in own ? percent(own.gdp.at(-1)!) : 'not run'} | ${percent(line.employed.at(-1)!)} | ${percent(line.unemploymentRate.at(-1)!)} | ${percent(line.publicDebt.at(-1)!)} | ${first === undefined ? 'none' : `${(100 * first).toFixed(1)} to ${(100 * last!).toFixed(1)}`} | ${line.monthsAtFloor ?? 0} |`;
    };
    const head = [
      '| Country | Rules | GDP after 5 years | after 10 | after 19 | after 19, alone | Jobs after 19 | Out of work, points | State debt, points of GDP | Bank rate, after 1 year and at the end | Months at the floor |',
      '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ];
    const SHOWN = ['today', 'comes back', 'stays'];
    const groupOf = (least: number, most: number): string[] =>
      wheres
        .filter(where => offAt(where).length >= least && offAt(where).length <= most)
        .sort((a, b) => names.get(a)!.localeCompare(names.get(b)!));
    const [all, some, few] = [groupOf(0, 0), groupOf(1, 2), groupOf(3, 9)];
    const endOf = (of: readonly string[], set: string, id: MetricId): number[] =>
      of.flatMap(where => {
        const line = at.get(`${where} ${set}`);
        return line && !('broke' in line) ? [line[id].at(-1)!] : [];
      });
    const others: readonly (readonly [string, readonly Line[], string])[] = [
      ['who is short of money spends all of the interest that it saves', lines, ', all of it'],
      ...['0.06', '0.8'].map(
        moves =>
          [
            `people move spending to a later year by ${moves}, not 0.35`,
            linesOf(fileOf(kept, moves, true)),
            '',
          ] as const,
      ),
    ];
    /** All runs that the page rests on, and what is different in them. */
    const everyRun: readonly (readonly [readonly Line[], string])[] = [
      [lines, ''],
      [byThemselves, ', alone'],
      ...['0.06', '0.8'].map(
        moves =>
          [linesOf(fileOf(kept, moves, true)), `, people move spending by ${moves}`] as const,
      ),
    ];
    const named = (
      whatOf: (line: { readonly where: string } & Yearly) => readonly string[],
      runs = everyRun,
    ): string[] =>
      runs.flatMap(([of, more]) =>
        of.flatMap(line =>
          'broke' in line
            ? []
            : whatOf(line).map(what => `${names.get(line.where)}, ${line.set}${more}: ${what}`),
        ),
      );
    const wrongIn = (runs: typeof everyRun): string[] =>
      named(line => cannotBe(line, rateFromAbroad.has(line.where)), runs);
    // What the page rests on has to be free of it. In the runs with another value it is named as the fault that it is.
    expect(wrongIn(everyRun.slice(0, 2)), "what can't be in a story of lost jobs").toEqual([]);
    const faults = wrongIn(everyRun.slice(2));
    const broughtIn = named(line => {
      const fewer = fewerOutOfWork(line);
      return fewer && rateFromAbroad.has(line.where) ? [fewer] : [];
    });
    /** All countries added up: what they make by its dollars, and people at work. */
    const ofWorld = (
      from: ReadonlyMap<string, Line>,
      set: string,
      k: number,
      id: 'gdp' | 'employed',
    ): number | undefined => {
      let [change, start] = [0, 0];
      for (const where of wheres) {
        const line = from.get(`${where} ${set}`);
        if (line && !('broke' in line)) {
          const size = id === 'gdp' ? line.gdp0 : line.employed0;
          change += line[id].at(k)! * size;
          start += size;
        }
      }
      return start > 0 ? change / start : undefined;
    };
    const shown = (value: number | undefined): string =>
      value === undefined ? 'not run' : percent(value);
    /** Whose debt or rate rises ever faster in this set. */
    const awayIn = (set: string): (readonly [string, readonly string[]])[] =>
      wheres.flatMap(where => {
        const line = at.get(`${where} ${set}`);
        const what = line && 'gdp' in line ? runsAway(line) : [];
        return what.length > 0 ? [[where, what] as const] : [];
      });
    const partOfWorld = (some: readonly string[]): number => {
      const sizeOf = (of: readonly string[]): number =>
        of.reduce((sum, where) => {
          const line = at.get(`${where} today`);
          return sum + (line && 'gdp' in line ? line.gdp0 : 0);
        }, 0);
      return sizeOf(some) / sizeOf(wheres);
    };
    const lawUnknown = countries
      .filter(country => wheres.includes(country.iso3) && stateAnswersLack(country).length > 0)
      .map(({ iso3 }) => iso3);
    const STATE_SETS = ['comes back', 'stays'].flatMap(name => [
      name,
      ...CLOSES.map(([more]) => `${name}, ${more}`),
    ]);
    const stateRuns = lines.some(({ set }) => CLOSES.some(([more]) => set.endsWith(more)));
    const PLACE_SETS = ['comes back', 'stays'].flatMap(name => [name, `${name}, ${PLACES}`]);
    const gdpAnd = (where: string, set: string, other: 'publicDebt' | 'employed'): string => {
      const line = at.get(`${where} ${set}`);
      return line && 'gdp' in line
        ? `${percent(line.gdp.at(-1)!)} (${percent(line[other].at(-1)!)})`
        : 'not run';
    };
    const doubts = CORNERS.flatMap(([name, set]) =>
      wheres.flatMap(where => {
        const line = at.get(`${where} ${set}`);
        const what = !line || 'broke' in line ? undefined : moreThanAdded(line);
        return what ? [`- ${names.get(where)}, ${name}: ${what}`] : [];
      }),
    );
    const notApart = all
      .filter(where => !EXPLAINED.includes(where))
      .filter(where =>
        CORNERS.some(([, set]) => {
          const line = at.get(`${where} ${set}`);
          return line && 'gdp' in line && moreThanAdded(line);
        }),
      )
      .map(where => names.get(where)!);
    /** GDP at the end in the four corners, the lowest and the highest in bold. */
    const corners = (name: string, gdpOf: (set: string) => number | undefined): string => {
      const values = CORNERS.map(([, set]) => gdpOf(set));
      const known = values.filter(value => value !== undefined);
      const [low, high] = [Math.min(...known), Math.max(...known)];
      const cells = values.map(value =>
        value === undefined
          ? 'broke off'
          : value === low || value === high
            ? `**${percent(value)}**`
            : percent(value),
      );
      return `| ${name} | ${cells.join(' | ')} |`;
    };
    const gdpAt = (where: string, set: string): number | undefined => {
      const line = at.get(`${where} ${set}`);
      return line && 'gdp' in line ? line.gdp.at(-1) : undefined;
    };
    /** One result taken apart: whether it can be made, and what the bank and those hired again do to it. */
    const explained = (where: string, set: string): string => {
      const line = at.get(`${where} ${set}`);
      if (!line || 'broke' in line) {
        return `| ${names.get(where)} | ${set} | broke off | | | | | | | | |`;
      }
      const withWorth = (one: Line | undefined): string =>
        one && 'gdp' in one
          ? `${percent(one.gdp.at(-1)!)} (${one.worth ? percent(one.worth.at(-1)!) : 'not told'})`
          : 'not run';
      const gdpOf = (more: string): string => withWorth(at.get(`${where} ${set}, ${more}`));
      const [gdp, jobs] = [line.gdp.at(-1)!, line.employed.at(-1)!];
      return `| ${names.get(where)} | ${set} | ${withWorth(line)} | ${percent(line.added)} | ${percent(line.canMake - line.added)} | ${gdp <= line.canMake && jobs <= 0 ? 'yes' : 'NO'} | ${gdpOf('nobody hired for who waits')} | ${gdpOf('no bank moves')} | ${gdpOf(`only ${where} holds`)} | ${gdpOf(`money of ${where} still`)} | ${gdpOf(`only ${where} holds, its money still`)} |`;
    };
    /** What of a country's result hangs on its money, in words: where people expect the rate to come back. */
    const moneyIn = (where: string): string => {
      const [line, still] = ['comes back', `comes back, money of ${where} still`].map(set =>
        at.get(`${where} ${set}`),
      );
      if (!line || !still || 'broke' in line || 'broke' in still || !line.worth) {
        return `${names.get(where)}: not run.`;
      }
      const worth = line.worth.at(-1)!;
      return `${names.get(where)} ends at ${percent(line.gdp.at(-1)!)}, and at ${percent(still.gdp.at(-1)!)} if its money keeps its worth. It ${worth < 0 ? 'loses' : 'gains'} ${(100 * Math.abs(worth)).toFixed(0)}% of it.`;
    };
    /** Who ends lower by the new rules than by today's, though they give people more to spend, and whether their money is worth more then. */
    const lower = wheres.flatMap(where => {
      const today = at.get(`${where} today`);
      const runs = SHOWN.slice(1).flatMap(set => {
        const line = at.get(`${where} ${set}`);
        return line &&
          'gdp' in line &&
          today &&
          'gdp' in today &&
          line.gdp.at(-1)! < today.gdp.at(-1)! - 0.01
          ? [line.worth && today.worth ? line.worth.at(-1)! > today.worth.at(-1)! : false]
          : [];
      });
      return runs.length > 0 ? [{ where, dearer: runs.every(Boolean) }] : [];
    });
    const lowerShown = lower.filter(({ where }) => offAt(where).length <= 2);
    const engines = [...new Set([...lines, ...byThemselves].map(({ engine }) => engine))];
    expect(engines.length, 'all runs come from the same engine').toBe(1);
    const met = (is: boolean): string => (is ? 'as expected' : '**not as expected**');
    const alike = ['comes back', 'stays, spent as at the other'];
    const piled = ['comes back, spent as at the other', 'stays'];
    const each = (
      where: string,
      sets: readonly string[],
      holds: (line: Yearly) => boolean,
    ): string => {
      const runs = sets.flatMap(set => {
        const line = at.get(`${where} ${set}`);
        return line && 'gdp' in line ? [line] : [];
      });
      return `${runs.map(line => percent(line.gdp.at(-1)!)).join(' and ')}, ${met(runs.length === sets.length && runs.every(holds))}`;
    };
    /** Fewer at work than at the start and more than by today's rules, GDP above the start and below what can be made. */
    const between = (where: string) => (line: Yearly) => {
      const today = at.get(`${where} today`);
      return (
        line.gdp.at(-1)! > 0 &&
        line.gdp.at(-1)! < line.canMake &&
        line.employed.at(-1)! < 0 &&
        today !== undefined &&
        'gdp' in today &&
        line.employed.at(-1)! > today.employed.at(-1)!
      );
    };
    /** What the rate still counts for in what owners decide when the years end that they look ahead. It counts less the later it is. */
    const away = lines.flatMap(line =>
      'awayAtEnd' in line && line.awayAtEnd ? [Math.abs(line.awayAtEnd.at(-1)!)] : [],
    );
    const page = [
      '# Every country, today’s rules and the new ones',
      '',
      `Made by newRulesTable.test.ts on ${new Date().toISOString().slice(0, 10)}, with the engine as of "${engines[0]}". The story is "AI stops improving in 2027", ${kept === 1 ? 'and machines keep all the output' : `and machines keep ${100 * kept}% of the output`}. Each country has its own version of it, by the kinds of work that people do there. All go through it at once, so what one buys less is missing in what the others sell. "Alone" is the same country by itself, while everybody else goes on buying from it as before. All numbers are against the start, in %. No number of the engine was changed after seeing it, and none of it is a forecast.`,
      '',
      `**Only the first ${all.length} countries can be a result, once the wrong numbers named below are mended, and not all of them.** For them every fact is known that the new rules read. But Brazil, Turkey and Sweden aren’t one yet, for the reasons below, and for the United States only the whole range is. For all others some parts of the rules are off, and what stands here is a preview. So the world as a whole is one too. A part that is off mostly means that the bank's rate does less.`,
      '',
      'What is missing for all of them:',
      '',
      '- In the tables the state doesn’t answer lost taxes. It borrows for ever, whatever its law says. We left its answer out on purpose: where all states save at once GDP falls off a cliff in some runs, and nobody can say yet whether that is theory or a fault.',
      '- Child care that closes when fewer parents work isn’t in it.',
      '- Whole places that close and open are in a part of their own below, and not in the other tables. Nothing is said here yet about shocks that take output too.',
      '- The bank reckons with what past studies say that its rate does to GDP, the same for every country, and not with what it does in this engine.',
      '- Homes, offices and shops still count as gone with the jobs of those who manage them. The rule that lets them stand isn’t in this set yet.',
      '- How the bank goes too far, and what its money is worth while it is at its floor, is still being looked at.',
      '',
      '"Comes back" and "stays" are two of four answers to what theory leaves open. In "comes back" people expect the bank’s rate to come back, and all spend a gain that lasts alike. In "stays" they expect it to stay, and the richest pile the gain up. The other two are in a table of their own below.',
      '',
      '## The world',
      '',
      '| Rules | GDP after 5 years | after 10 | after 19 | after 19, each alone | Jobs after 19 |',
      '| --- | --- | --- | --- | --- | --- |',
      ...SHOWN.map(
        set =>
          `| ${set} | ${[4, 9, -1].map(k => shown(ofWorld(at, set, k, 'gdp'))).join(' | ')} | ${shown(ofWorld(alone, set, -1, 'gdp'))} | ${shown(ofWorld(at, set, -1, 'employed'))} |`,
      ),
      '',
      ...['comes back', 'stays'].flatMap(set => {
        const some = awayIn(set).map(([where]) => where);
        return some.length > 0
          ? [
              `In "${set}" the state’s debt or the bank’s rate rises ever faster in ${some.length} countries with ${(100 * partOfWorld(some)).toFixed(1)}% of the world’s GDP. They are counted in the row, but their numbers say when the story stops and not where they end.`,
              '',
            ]
          : [];
      }),
      '### From the lowest to the highest',
      '',
      'Theory leaves two things open. What do people expect of the bank’s rate: that it comes back as jobs do, or that it stays? And who gets a gain that lasts, do all spend it alike, or do the richest pile it up? So there are four answers, the lowest and the highest in bold. This isn’t the whole range: how readily people move spending to a later year matters as much, see "What else theory leaves open". GDP after 19 years.',
      '',
      `| Country | ${CORNERS.map(([name]) => name).join(' | ')} |`,
      `| --- | ${CORNERS.map(() => '---').join(' | ')} |`,
      corners('**The world**', set => ofWorld(at, set, -1, 'gdp')),
      ...all.map(where => corners(names.get(where)!, set => gdpAt(where, set))),
      '',
      '## When whole places close',
      '',
      'Above, one strength for all kinds of business says how many jobs follow what is sold. Here places close when their lease or their money ends and new ones open where customers are, and part of the staff is there as long as the doors are open. GDP after 19 years, and jobs in brackets.',
      '',
      `| Country | ${PLACE_SETS.join(' | ')} |`,
      `| --- | ${PLACE_SETS.map(() => '---').join(' | ')} |`,
      `| **The world** | ${PLACE_SETS.map(set => `${shown(ofWorld(at, set, -1, 'gdp'))} (${shown(ofWorld(at, set, -1, 'employed'))})`).join(' | ')} |`,
      ...all.map(
        where =>
          `| ${names.get(where)} | ${PLACE_SETS.map(set => gdpAnd(where, set, 'employed')).join(' | ')} |`,
      ),
      '',
      ...(stateRuns
        ? [
            '## What the state does about lost taxes',
            '',
            `In the tables above the state borrows for ever. Here it closes its books by its own law, and where that names no time within 1 or within 7 years: it pays people less, buys less and asks more tax. GDP after 19 years, and in brackets the state’s debt in points of GDP. For ${lawUnknown.length} countries nobody has collected what this needs, so there the state goes on borrowing${
              all.some(where => lawUnknown.includes(where))
                ? `, among them ${all
                    .filter(where => lawUnknown.includes(where))
                    .map(where => names.get(where))
                    .join(', ')}`
                : ''
            }.`,
            '',
            `| Country | ${STATE_SETS.join(' | ')} |`,
            `| --- | ${STATE_SETS.map(() => '---').join(' | ')} |`,
            `| **The world** | ${STATE_SETS.map(set => shown(ofWorld(at, set, -1, 'gdp'))).join(' | ')} |`,
            ...all
              .filter(where => !lawUnknown.includes(where))
              .map(
                where =>
                  `| ${names.get(where)} | ${STATE_SETS.map(set => gdpAnd(where, set, 'publicDebt')).join(' | ')} |`,
              ),
            '',
          ]
        : []),
      '### Where debt or the rate runs away',
      '',
      'It rises by more than a point of GDP a year, or the rate by more than half a point, and faster in the last five years than in the five before. Both limits are our judgement. A state that owes more pays more interest, people spend it, goods run short and the bank raises its rate, which costs the state more again. No country goes on like that, so these are no results.',
      '',
      ...[...new Set([...PLACE_SETS, ...(stateRuns ? STATE_SETS : [])])].flatMap(set => {
        const some = awayIn(set);
        return [
          `- **${set}:** ${some.length === 0 ? 'none.' : `${some.map(([where, what]) => `${names.get(where)} (${what.join(', ')})`).join('; ')}.`}`,
        ];
      }),
      '',
      '## Hard to believe',
      '',
      'Here GDP ends higher than what the story’s own new jobs add. It can: a bank that cuts its rate far gets more people hired. But look at these first, before you trust them.',
      '',
      ...(doubts.length > 0 ? doubts : ['None.']),
      '',
      ...(broughtIn.length > 0
        ? [
            'In a few runs fewer people are out of work than at the start. In all of these countries the bank of another country sets the rate, by who is idle there and not here. So when it cuts, more is bought here too, and nobody takes that back. We gave Cambodia and Nicaragua a bank of their own as a test, in a world of 26 countries. It cut later, and nobody fewer was out of work than at the start.',
            '',
            ...broughtIn.map(what => `- ${what}`),
            '',
          ]
        : []),
      `## ${EXPLAINED.length} countries taken apart`,
      '',
      'After 19 years. "Can be made": GDP is no higher than what the machines and the people at work can make, and no more people work than at the start. In brackets is what the country’s money is worth against all others by then, in % against the start. Where a bank holds its rate its money moves too. The last two columns keep the money still, so what lies between them is what the rate does by itself.',
      '',
      '| Country | Rules | GDP | What the story’s new jobs can make | What people hired again can make | Can be made | GDP if nobody is hired for customers who wait | GDP if no bank moves its rate | GDP if only its own bank doesn’t | GDP if its bank moves and its money keeps its worth | GDP if its bank doesn’t and its money keeps its worth |',
      '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
      ...EXPLAINED.flatMap(where => ['comes back', 'stays'].map(set => explained(where, set))),
      '',
      ...(notApart.length > 0
        ? [`Not taken apart yet, though they are hard to believe too: ${notApart.join(', ')}.`, '']
        : []),
      '- **United States.** The answers lie far apart, and that is the main thing to know about it. It hangs on what the owners of the machines do with a gain that lasts: spend it like everybody else, or pile it up. No fact says which, and the table above, from the lowest to the highest, shows what that alone does.',
      `- **How much of it is the money.** ${EXPLAINED.map(moneyIn).join(' ')}`,
      '- **Brazil and Turkey.** Their banks begin with a high rate and have far to go. In theory a bank only closes the gap. A rate that stays that much lower for good has to follow from what people save and what machines bring, and lenders may ask more for the risk. Why the gap would stay open otherwise is an open question. So is whether their money can lose that much and never win it back. So this is no result yet.',
      '',
      '## What was written down before the first run',
      '',
      'From [rate.md](../rate.md#what-i-expect) and [workplaces.md](../workplaces.md#what-i-expect). GDP after 19 years, first where people expect the bank’s rate to come back, then where they expect it to stay. The lines on what owners spend were written for a part of the rules, here all of them are on.',
      '',
      '| Expected | United States | Brazil |',
      '| --- | --- | --- |',
      `| Brazil's rate falls far, here from 13.5%, and its GDP ends clearly below +4.4 | | ${each('BRA', SHOWN.slice(1), line => line.gdp.at(-1)! < 0.044)} |`,
      `| Where all spend a gain that lasts, GDP ends above the start and below what can be made. Fewer work than at the start, more than by today's rules | ${each('USA', alike, between('USA'))} | ${each('BRA', alike, between('BRA'))} |`,
      `| Where owners spend little of it, GDP ends below the start | ${each('USA', piled, line => line.gdp.at(-1)! < 0)} | ${each('BRA', piled, line => line.gdp.at(-1)! < 0)} |`,
      '',
      `How far the bank’s rate is still from where it began when the years end that people look ahead counts for little in what owners decide: at most ${(100 * Math.max(...away)).toFixed(1)} points a year. That is because it counts less the later it comes, not because the rate is back.`,
      '',
      '## Known to be wrong',
      '',
      ...faults.map(
        what =>
          `- **${what}.** Its own bank should have kept that from happening. It leaves its rate low for too long and then has to turn round, so jobs swing. This is only in the runs with another value for how readily people move spending, but the fault can be behind smaller swings elsewhere.`,
      ),
      '- **Sweden.** Its money gains worth for 19 years, so it loses customers abroad. The model takes what idle people no longer buy abroad for a surplus that lasts. That is being mended.',
      ...(lower.length > 0
        ? [
            `- **${lower.length} countries end at least a point lower than by today’s rules**, in at least one of the two answers${lowerShown.length > 0 ? `, among them ${lowerShown.map(({ where }) => names.get(where)).join(', ')}` : ''}. In ${lower.filter(({ dearer }) => dearer).length} of them their money is worth more by then than by today’s rules, as in Sweden. So it is probably the same fault. Nobody has tested that yet.`,
          ]
        : []),
      '',
      '## All facts',
      '',
      ...head,
      ...all.flatMap(where => SHOWN.map(set => row(where, set))),
      '',
      '### What else theory leaves open',
      '',
      'GDP after 19 years, comes back / stays.',
      '',
      `| Country | as above | ${others.map(([name]) => name).join(' | ')} |`,
      `| --- | --- | ${others.map(() => '---').join(' | ')} |`,
      ...all.map(where => {
        const pair = (from: readonly Line[], more = ''): string =>
          ['comes back', 'stays']
            .map(set => from.find(line => line.where === where && line.set === set + more))
            .map(line => (line && !('broke' in line) ? percent(line.gdp.at(-1)!) : 'not run'))
            .join(' / ');
        return `| ${names.get(where)} | ${pair(lines)} | ${others.map(([, from, more]) => pair(from, more)).join(' | ')} |`;
      }),
      '',
      '## Preview: some parts off',
      '',
      ...some.map(where => `- ${names.get(where)}: ${offAt(where).join(', ')}`),
      '',
      ...head,
      ...some.flatMap(where => SHOWN.map(set => row(where, set))),
      '',
      'GDP after 19 years, from the lowest to the highest:',
      '',
      `| Country | ${CORNERS.map(([name]) => name).join(' | ')} |`,
      `| --- | ${CORNERS.map(() => '---').join(' | ')} |`,
      ...some.map(where => corners(names.get(where)!, set => gdpAt(where, set))),
      '',
      '## Preview: most parts off',
      '',
      `${few.length} countries. Nobody has collected there what people own, how fast loans follow the bank, or both. Only the middle one and the ends are shown.`,
      '',
      '| After 19 years | Rules | Least | Middle | Most |',
      '| --- | --- | --- | --- | --- |',
      ...(
        [
          ['GDP', 'gdp'],
          ['Jobs', 'employed'],
          ['Out of work, points', 'unemploymentRate'],
        ] as const
      ).flatMap(([name, id]) =>
        SHOWN.map(set => {
          const values = endOf(few, set, id);
          return values.length === 0
            ? `| ${name} | ${set} | | | |`
            : `| ${name} | ${set} | ${percent(Math.min(...values))} | ${percent(middle(values))} | ${percent(Math.max(...values))} |`;
        }),
      ),
      '',
      '## Runs that broke off',
      '',
      ...(broken.length > 0
        ? broken.map(
            line => `- ${names.get(line.where)}, ${line.set}: ${'broke' in line ? line.broke : ''}`,
          )
        : ['None.']),
      '',
    ].join('\n');
    writeFileSync(join(ROOT, 'docs/model/bench/new-rules.md'), page);
    expect(all.length).toBeGreaterThan(0);
  });
});
