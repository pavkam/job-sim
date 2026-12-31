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
import { wantsLack } from '../model/wantsToOwn';
import { NOTHING_MOVED } from '../model/worth';
import { TAXONOMY } from '../taxonomy';
import { beginWorld } from '../world';
import { NEW_RULES, openProofs } from './cases';
import {
  bankHere,
  byCountry,
  cannotBe,
  gaveUp,
  lastMoves,
  moreThanAdded,
  overheats,
  stillMoving,
  runsAway,
  type BankHere,
  type Found,
} from './tableChecks';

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

/** In every set of new rules. */
const ON: NewRules = {
  ownWork: 'nobody lays them off',
  hiring: 'where customers wait',
  machines: 'paid to makers',
};
const [comesBack, stays] = NEW_RULES;
/** The sets of which the page tells how far they still move. */
const MOVED = [
  'today',
  ...['comes back', 'stays'].flatMap(name => [
    name,
    `${name}, spent as at the other`,
    `${name}, people save up to what they want to own, profit as in surveys`,
    `${name}, people save up to what they want to own, profit to who owns`,
  ]),
];
/** Taken apart on the page: for them it is run too what happens when only their own bank holds. The page names others that ask for it. */
const EXPLAINED = ['USA', 'BRA', 'TUR'];
/**
 * Countries where more people have work than at the start for some years, though their own bank answers, and somebody has tested why: with
 * its rate held, and with a bank that means to close a gap within 3 months and not 18. What holds for one alone stands here.
 * Any other country with such a bank stops the page.
 */
const BOOMS: Readonly<Record<string, string | undefined>> = {
  KEN: undefined,
  IND: 'Where people save up to what they want to own, its rate and what its money is worth also chase each other. With its money held still the boom gets larger there, not smaller',
};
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
 * The state's answer to lost taxes: it closes its books by its own law, and without one within so many years.
 */
const CLOSES = [
  ['books closed within 1 year', 'soon'],
  ['books closed within 7 years', 'late'],
] as const;
/** One rule put back to what it was, or another in its place, so that one sees what each does. */
const EACH: readonly (readonly [string, NewRules])[] = [
  ['makers of machines not paid', { machines: undefined }],
  ['people learn that a rate stays', { rate: 'is learned' }],
  ['people save up to what they want to own, profit as in surveys', { wants: 'as surveys say' }],
  ['people save up to what they want to own, profit to who owns', { wants: 'to who owns' }],
];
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
    ...EACH.map(([more, rule]) => [`${name}, ${more}`, { ...on, ...rule }] as const),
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
    ? SETS.map(([name]) => name)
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
    'git log -1 --format=%s -- src/engine/model src/engine/world.ts src/engine/trade.ts src/engine/links.ts src/engine/owners.ts src/engine/makers.ts data model',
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
    // What people make whom companies hired beyond those that the shock left, a share of GDP.
    byHired: metrics.capacity.causes.find(({ id }) => id === 'grown')!.values[run.months]! / gdp0,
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
  const { hiring, state, wants, ...others } = rules ?? {};
  const known = hiring && hiringLacks(country).length === 0;
  const lawKnown = state && stateAnswersLack(country).length === 0;
  const ownKnown = wants && wantsLack(country).length === 0;
  return (
    rules && {
      newRules: {
        ...others,
        ...(known && { hiring }),
        ...(lawKnown && { state }),
        ...(ownKnown && { wants }),
      },
    }
  );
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
    const bankOf = new Map(
      countries.map(
        country => [country.iso3, bankHere(definitionOf(country).money.currency)] as const,
      ),
    );
    const bankIn = (where: string): BankHere => bankOf.get(where)!;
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
    const shown = (value: number | undefined): string =>
      value === undefined ? 'not run' : percent(value);
    /** The end of a path, with a mark where that is no place where it stays. */
    const ended = (path: readonly number[] | undefined): string =>
      `${shown(path?.at(-1))}${path && stillMoving(path) ? ' ↕' : ''}`;
    const row = (where: string, set: string, line = at.get(`${where} ${set}`)): string => {
      if (!line || 'broke' in line) {
        return `| ${names.get(where)} | ${set} | broke off | | | | | | | | |`;
      }
      const own = alone.get(`${where} ${set}`);
      const [first, last] = [line.rate?.[0], line.rate?.at(-1)];
      return `| ${names.get(where)} | ${set} | ${[4, 9].map(k => percent(line.gdp[k]!)).join(' | ')} | ${ended(line.gdp)} | ${own && 'gdp' in own ? ended(own.gdp) : 'not run'} | ${percent(line.employed.at(-1)!)} | ${percent(line.unemploymentRate.at(-1)!)} | ${percent(line.publicDebt.at(-1)!)} | ${first === undefined ? 'none' : `${(100 * first).toFixed(1)} to ${(100 * last!).toFixed(1)}`} | ${line.monthsAtFloor ?? 0} |`;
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
      named(
        line => cannotBe(line, { bank: bankIn(line.where), boomExplained: line.where in BOOMS }),
        runs,
      );
    // What the page rests on has to be free of it. In the runs with another value it is named as the fault that it is.
    expect(wrongIn(everyRun.slice(0, 2)), "what can't be in a story of lost jobs").toEqual([]);
    const faults = wrongIn(everyRun.slice(2));
    /** In which runs something was found, and how much of it. */
    const foundIn = (
      sizeOf: (line: { readonly where: string } & Yearly) => number | undefined,
    ): Found[] =>
      everyRun.flatMap(([of, more]) =>
        of.flatMap(line => {
          const size = 'broke' in line ? undefined : sizeOf(line);
          return size === undefined ? [] : [{ where: line.where, run: `${line.set}${more}`, size }];
        }),
      );
    /** The one with the most of it by its name, and how many more there are. */
    const inRuns = ([first, ...more]: readonly string[]): string =>
      more.length === 0
        ? `in "${first}"`
        : more.length <= 2
          ? `in "${first}", and less in ${more.map(run => `"${run}"`).join(' and ')}`
          : `in "${first}", and less in ${more.length} more runs`;
    const boomsWhere = (of: (where: string) => boolean) =>
      byCountry(
        foundIn(line =>
          of(line.where) && overheats(line).length > 0 ? Math.max(...line.employed) : undefined,
        ),
      );
    const noResult = {
      none: boomsWhere(where => bankIn(where) === 'none'),
      abroad: boomsWhere(where => bankIn(where) === 'from abroad'),
      own: boomsWhere(where => bankIn(where) === 'answers'),
    };
    const boomLine = ({ where, runs, most }: ReturnType<typeof boomsWhere>[number]): string =>
      `${names.get(where)}: ${most > 0.0005 ? `up to ${(100 * most).toFixed(1)}% more people at work than at the start` : 'hardly anybody left out of work'}, ${inRuns(runs)}`;
    const stoppedLooking = byCountry(
      foundIn(line => {
        const part = gaveUp(line);
        return part === undefined ? undefined : -part;
      }),
    );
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
    const gdpPath = (where: string, set: string): readonly number[] | undefined => {
      const line = at.get(`${where} ${set}`);
      return line && 'gdp' in line ? line.gdp : undefined;
    };
    const worldPath = (set: string): readonly number[] | undefined => {
      const years = gdpPath(wheres[0]!, 'today')?.length ?? 0;
      const path = Array.from({ length: years }, (_, k) => ofWorld(at, set, k, 'gdp'));
      return years > 0 && path.every(one => one !== undefined) ? path : undefined;
    };
    const MOVING =
      '↕ This number isn’t where GDP ends: it moved by 2 points or more in the last five years, or went both up and down by 1 or more in the last ten. A number without the mark can still turn later.';
    const movesOf = (set: string): string => {
      const path = worldPath(set);
      const { last, before } = path ? lastMoves(path) : {};
      const ran = wheres.filter(where => gdpPath(where, set)).length;
      const moving = wheres.filter(where => stillMoving(gdpPath(where, set) ?? [])).length;
      return `| ${set} | ${shown(before)} | ${shown(last)} | ${ran > 0 ? `${moving} of ${ran}` : 'not run'} |`;
    };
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
    /** Where nobody knows what people want to own, so they spend a gain that lasts by the end of the row's set. */
    const ownUnknown = countries
      .filter(country => wantsLack(country).length > 0)
      .map(({ iso3 }) => iso3);
    const eachRule = (name: string): string[] => {
      const sets = [
        name,
        ...EACH.map(([more]) => `${name}, ${more}`),
        `${name}, nobody hired for who waits`,
      ];
      return [
        `| Country | ${['all rules', ...EACH.map(([more]) => more), 'nobody hired for who waits'].join(' | ')} |`,
        `| --- | ${sets.map(() => '---').join(' | ')} |`,
        `| **The world** | ${sets.map(set => ended(worldPath(set))).join(' | ')} |`,
        ...all.map(
          where =>
            `| ${marked(where)} | ${sets.map(set => ended(gdpPath(where, set))).join(' | ')} |`,
        ),
      ];
    };
    const PLACE_SETS = ['comes back', 'stays'].flatMap(name => [name, `${name}, ${PLACES}`]);
    const gdpAnd = (where: string, set: string, other: 'publicDebt' | 'employed'): string => {
      const line = at.get(`${where} ${set}`);
      return line && 'gdp' in line
        ? `${ended(line.gdp)} (${percent(line[other].at(-1)!)})`
        : 'not run';
    };
    const doubts = byCountry(
      CORNERS.flatMap(([run, set]) =>
        wheres.flatMap(where => {
          const line = at.get(`${where} ${set}`);
          return line && 'gdp' in line && moreThanAdded(line)
            ? [{ where, run, size: line.gdp.at(-1)! - Math.max(0, line.added) }]
            : [];
        }),
      ),
    );
    const doubted = new Set(doubts.map(({ where }) => where));
    /** The name in a row, with a mark where the gain is larger than the story explains. */
    const marked = (where: string): string =>
      `${names.get(where)}${doubted.has(where) ? ' \\*' : ''}`;
    const MARK =
      '\\* In at least one of the four answers GDP ends higher than what the story’s own new jobs add. Why there is so much more isn’t explained yet.';
    /** Why no bank answers there, by what the engine and the facts say. */
    const silent = countries.filter(({ iso3 }) => wheres.includes(iso3) && bankIn(iso3) === 'none');
    const REGIME = 'monetary_regime:';
    const whySilent = (country: Country): 'follows' | 'no rule' | 'no rate' | 'nothing' => {
      if (definitionOf(country).money.currency.kind !== 'none') {
        return 'follows';
      }
      const regime = Object.keys(country.facts).find(id => id.startsWith(REGIME));
      return regime === undefined
        ? 'nothing'
        : regime.slice(REGIME.length).startsWith('none')
          ? 'no rule'
          : 'no rate';
    };
    const silentFor = (why: ReturnType<typeof whySilent>): number =>
      silent.filter(country => whySilent(country) === why).length;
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
    const corners = (
      name: string,
      pathOf: (set: string) => readonly number[] | undefined,
    ): string => {
      const paths = CORNERS.map(([, set]) => pathOf(set));
      const known = paths.flatMap(path => path?.at(-1) ?? []);
      const [low, high] = [Math.min(...known), Math.max(...known)];
      const cells = paths.map(path => {
        const value = path?.at(-1);
        return value === undefined
          ? 'broke off'
          : value === low || value === high
            ? `**${ended(path)}**`
            : ended(path);
      });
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
          ? `${ended(one.gdp)} (${one.worth ? percent(one.worth.at(-1)!) : 'not told'})`
          : 'not run';
      const gdpOf = (more: string): string => withWorth(at.get(`${where} ${set}, ${more}`));
      const [gdp, jobs] = [line.gdp.at(-1)!, line.employed.at(-1)!];
      return `| ${names.get(where)} | ${set} | ${withWorth(line)} | ${percent(line.added)} | ${percent(line.canMake - line.added)} | ${gdp <= line.canMake && jobs <= 0 ? 'yes' : 'NO'} | ${gdpOf('nobody hired for who waits')} | ${gdpOf('no bank moves')} | ${gdpOf(`only ${where} holds`)} | ${gdpOf(`money of ${where} still`)} | ${gdpOf(`only ${where} holds, its money still`)} |`;
    };
    /** What can be made at the end, by who makes it. */
    const makers = (where: string, set: string): string => {
      const line = at.get(`${where} ${set}`);
      if (!line || 'broke' in line) {
        return `| ${names.get(where)} | ${set} | broke off | | | | | | | | |`;
      }
      const hired = Math.max(0, -line.knockOn.at(-1)!);
      const { lost, created, added, byHired, canMake, employed } = line;
      const cells = [
        -lost,
        created,
        hired,
        // Whom companies hire because pay fell, and who takes informal work.
        employed.at(-1)! + lost - created - hired,
        employed.at(-1)!,
        added,
        byHired,
        canMake - added - byHired,
      ];
      return `| ${names.get(where)} | ${set} | ${[...cells, canMake].map(percent).join(' | ')} |`;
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
      `**Only the first ${all.length} countries can be a result, once the wrong numbers named below are mended, and not all of them.** For them every fact is known that the new rules read. But Brazil, Turkey and Sweden aren’t one yet, for the reasons below, and for the United States only the whole range is. ${all
        .filter(where => doubted.has(where))
        .map(where => names.get(where))
        .join(
          ', ',
        )} end higher than the story’s own new jobs explain, in at least one answer, and nobody can say yet why it is so much. For all others some parts of the rules are off, and what stands here is a preview. So the world as a whole is one too. A part that is off mostly means that the bank's rate does less.`,
      '',
      `**In ${silent.length} countries with ${(100 * partOfWorld(silent.map(({ iso3 }) => iso3))).toFixed(0)}% of the world’s GDP no bank answers, China among them.** The rate never moves there, whatever happens to jobs and prices. In ${silentFor('no rule')} of them, China too, the engine has no rule yet for how the bank decides: it neither aims for a rise in prices nor holds a fixed rate. In ${silentFor('follows')} the money follows other money, and the engine doesn’t know whose rate comes with it. In ${silentFor('no rate')} the bank’s rate isn’t among our facts, and in ${silentFor('nothing')} nothing about how the money works is. China ends at ${shown(gdpAt('CHN', 'comes back'))} and ${shown(gdpAt('CHN', 'stays'))} here. A bank that helps could change that, so it is no result either.`,
      '',
      'What is missing for all of them:',
      '',
      '- In the tables the state doesn’t answer lost taxes. It borrows for ever, whatever its law says. What changes when it closes its books is in a part of its own below.',
      '- Child care that closes when fewer parents work isn’t in it.',
      '- Whole places that close and open are in a part of their own below, and not in the other tables. Nothing is said here yet about shocks that take output too.',
      '- The bank reckons with what past studies say that its rate does to GDP, the same for every country, and not with what it does in this engine.',
      '- Homes, offices and shops still count as gone with the jobs of those who manage them. The rule that lets them stand isn’t in this set yet.',
      '- What a money is worth goes by one fixed time that people expect rates to stay apart, and not by the path that they expect. That is being built.',
      '- What companies pay for machines abroad arrives in the countries that make them. The profits of companies that owners abroad hold don’t yet: they are shared out alike among rich countries, whoever owns the companies. So what Ireland and others like it pay out goes to the wrong places.',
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
          `| ${set} | ${[4, 9].map(k => shown(ofWorld(at, set, k, 'gdp'))).join(' | ')} | ${ended(worldPath(set))} | ${shown(ofWorld(alone, set, -1, 'gdp'))} | ${shown(ofWorld(at, set, -1, 'employed'))} |`,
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
      `Of the world’s GDP, ${(100 * partOfWorld(silent.map(({ iso3 }) => iso3))).toFixed(0)}% is in countries where no bank answers. And ${(
        100 *
        partOfWorld([
          ...new Set(
            Object.values(noResult)
              .flat()
              .map(({ where }) => where),
          ),
        ])
      ).toFixed(
        1,
      )}% is in countries that are named below as "not a result yet", because more people work there than at the start, some of them the same. All of them are counted in the rows above.`,
      '',
      '### What still moves after 19 years',
      '',
      'A number after 19 years is where GDP ends only if it has stopped moving by then. How far the world’s GDP moved, in points, and in how many countries it still moves by the measure of ↕, which marks such a number in every table of this page:',
      '',
      '| Rules | World, years 9 to 14 | World, years 14 to 19 | Countries still moving |',
      '| --- | --- | --- | --- |',
      ...MOVED.map(movesOf),
      '',
      MOVING,
      '',
      '**No number in the two columns "people save up to what they want to own" is a level.** In these runs owners live on the profit from building orders as if those went on for ever. With profit as in surveys and a rate that stays, the whole world booms on it and then crashes within these 19 years. The cause of the crash is mended ([what comes once](../lasting-shortage.md#what-comes-once)), slower waves stay, and the next run brings new numbers.',
      '',
      '### From the lowest to the highest',
      '',
      'Theory leaves two things open. What do people expect of the bank’s rate: that it comes back as jobs do, or that it stays? And who gets a gain that lasts, do all spend it alike, or do the richest pile it up? So there are four answers, the lowest and the highest in bold. This isn’t the whole range: how readily people move spending to a later year matters as much, see "What else theory leaves open". GDP after 19 years.',
      '',
      `| Country | ${CORNERS.map(([name]) => name).join(' | ')} |`,
      `| --- | ${CORNERS.map(() => '---').join(' | ')} |`,
      corners('**The world**', worldPath),
      ...all.map(where => corners(marked(where), set => gdpPath(where, set))),
      '',
      MARK,
      '',
      MOVING,
      '',
      '## What each rule does by itself',
      '',
      `One rule at a time is put back or takes the place of another, and all others stay. GDP after 19 years. "Learn": people expect the bank’s rate to come back at first, and more and more to stay the longer it does. "Want to own": people save until they own as many years of their income as today, and spend what is too much, in place of one fixed part of each gain that lasts. For ${ownUnknown.length} countries nobody knows what people own, so that rule is off there.`,
      '',
      'Where the rate comes back:',
      '',
      ...eachRule('comes back'),
      '',
      'Where the rate stays:',
      '',
      ...eachRule('stays'),
      '',
      MARK,
      '',
      MOVING,
      '',
      '## When whole places close',
      '',
      'Above, one strength for all kinds of business says how many jobs follow what is sold. Here places close when their lease or their money ends and new ones open where customers are, and part of the staff is there as long as the doors are open. GDP after 19 years, and jobs in brackets.',
      '',
      `| Country | ${PLACE_SETS.join(' | ')} |`,
      `| --- | ${PLACE_SETS.map(() => '---').join(' | ')} |`,
      `| **The world** | ${PLACE_SETS.map(set => `${ended(worldPath(set))} (${shown(ofWorld(at, set, -1, 'employed'))})`).join(' | ')} |`,
      ...all.map(
        where =>
          `| ${names.get(where)} | ${PLACE_SETS.map(set => gdpAnd(where, set, 'employed')).join(' | ')} |`,
      ),
      '',
      '## What the state does about lost taxes',
      '',
      '**The numbers in this part are wrong and will be replaced.** Where the state buys less, half of its staff stayed at work in these runs, and the profits of companies paid for them. The rule is being mended, and the next run brings new numbers.',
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
      '### Where debt or the rate runs away',
      '',
      'It rises by more than a point of GDP a year, or the rate by more than half a point, and faster in the last five years than in the five before. Both limits are our judgement. A state that owes more pays more interest, people spend it, goods run short and the bank raises its rate, which costs the state more again. No country goes on like that, so these are no results.',
      '',
      ...[...new Set([...PLACE_SETS, ...STATE_SETS])].flatMap(set => {
        const some = awayIn(set);
        return [
          `- **${set}:** ${some.length === 0 ? 'none.' : `${some.map(([where, what]) => `${names.get(where)} (${what.join(', ')})`).join('; ')}.`}`,
        ];
      }),
      '',
      '## Hard to believe',
      '',
      `In ${doubts.length} countries GDP ends higher than what the story’s own new jobs add. It can: a bank that cuts its rate far gets more people hired. But why a bank would bring so much isn’t explained yet. So look at these first, before you trust them. The number says how many points of GDP lie above what the story adds.`,
      '',
      ...(doubts.length > 0
        ? doubts.map(
            ({ where, runs, most }) =>
              `- ${names.get(where)}: ${(100 * most).toFixed(1)} points ${inRuns(runs)}`,
          )
        : ['None.']),
      '',
      '### Not a result yet: more people at work than at the start',
      '',
      'In a story of lost jobs a bank should take such a boom back. A country is named here where that doesn’t happen in at least one run.',
      '',
      ...(noResult.none.length > 0
        ? [
            '**No bank answers there in the engine**, for the reasons at the top:',
            '',
            ...noResult.none.map(one => `- ${boomLine(one)}`),
            '',
          ]
        : []),
      ...(noResult.abroad.length > 0
        ? [
            '**The bank of another country sets the rate**, by who is idle there and not here. So when it cuts, more is bought here too, and nobody takes that back:',
            '',
            ...noResult.abroad.map(one => `- ${boomLine(one)}`),
            '',
          ]
        : []),
      ...(noResult.own.length > 0
        ? [
            '**Their own bank answers, but late.** It means to close a gap within 18 months, so its rate is still low when companies already hire again. This was tested in the run where the boom is largest. With the rate held there is none. With a bank that means to close the gap within 3 months at most 0.2% in a single year is left. Whether real banks are as late as this isn’t checked yet:',
            '',
            ...noResult.own.map(one => {
              const more = BOOMS[one.where];
              return `- ${boomLine(one)}.${more === undefined ? '' : ` ${more}.`}`;
            }),
            '',
          ]
        : []),
      ...(stoppedLooking.length > 0
        ? [
            '**No good news:** in these countries fewer people are out of work than at the start, but no more have work. The others gave up looking. So many fewer work or look for work at the end, in % of those at the start:',
            '',
            ...stoppedLooking.map(
              ({ where, runs, most }) => `- ${names.get(where)}: ${percent(most)}% ${inRuns(runs)}`,
            ),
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
      '### Who makes what can be made',
      '',
      'In this story machines make all that the people made whose jobs went. So whoever finds work again makes something on top of that, and beside machines each of them makes more than before. If nearly all find work, GDP ends about as much higher as the part of the work that machines do. That is what the story says, and no forecast. Jobs are parts of all jobs at the start, what people make is a part of GDP. The first four columns of jobs add up to the fifth.',
      '',
      'People hired again are hired because companies sell more. The others who found work are hired because pay fell, or they have no income and take informal work.',
      '',
      '| Country | Rules | Jobs that machines took | New jobs of the story | People hired again | Others who found work | All at work, against the start | What new jobs make | What those hired again make | Everything else | Can be made |',
      '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
      ...EXPLAINED.flatMap(where => ['comes back', 'stays'].map(set => makers(where, set))),
      '',
      ...(notApart.length > 0
        ? [`Not taken apart yet, though they are hard to believe too: ${notApart.join(', ')}.`, '']
        : []),
      '- **United States.** The answers lie far apart, and that is the main thing to know about it. It hangs on what the owners of the machines do with a gain that lasts: spend it like everybody else, or pile it up. No fact says which, and the table above, from the lowest to the highest, shows what that alone does. Why GDP ends above what the story adds, taken apart, with a loss that the rules leave out: [a page of its own](../above-the-story.md).',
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
            .map(line => (line && !('broke' in line) ? ended(line.gdp) : 'not run'))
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
      ...some.map(where => corners(names.get(where)!, set => gdpPath(where, set))),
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
