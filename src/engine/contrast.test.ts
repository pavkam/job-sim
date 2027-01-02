import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import {
  CONTRAST_CAUSES,
  CONTRAST_METRICS,
  CONTRAST_WORDS,
  contrastAt,
  emptyScenario,
  HARD_TO_RANK,
  WORLD,
  type Contrast,
  type Country,
  type Iso3,
  type Run,
  type Scenario,
} from '../contract';
import { toShocks } from '../curves/shape';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { readyIn } from '../scenario/useBuilder';
import { FACTS, IN_DOLLARS, OF_NO_GROUP, withFactsOf, withLawOf } from './contrast';
import { openLibrary } from './data/library';
import { createHost } from './host';
import { simulate } from './model/run';
import { linkOwners } from './owners';
import { TAXONOMY } from './taxonomy';

/** `npm test` writes the data first. */
const load = async (path: string): Promise<unknown> =>
  JSON.parse(await readFile(`public/data/${path}`, 'utf8'));
const host = createHost(load);

const { draft } = STORIES.find(({ id }) => id === 'desk')!;
const shockIn = (iso3: Iso3): Scenario => ({
  ...emptyScenario(iso3, draft.from, draft.to),
  groups: toShocks(draft),
});
const asked = new Map<string, Promise<Contrast>>();
/** Asked once for each pair, because it takes 24 runs. */
function contrastOf(own: Iso3, other: Iso3): Promise<Contrast> {
  const pair = `${own} ${other}`;
  const answer = asked.get(pair) ?? ask(own, other);
  asked.set(pair, answer);
  return answer;
}
async function ask(own: Iso3, other: Iso3): Promise<Contrast> {
  const scenario = shockIn(own);
  let done = 0;
  for (;;) {
    const part = await host.contrastPart(scenario, other);
    if (typeof part === 'object') {
      return part;
    }
    expect(part, 'progress goes up').toBeGreaterThan(done);
    done = part!;
  }
}
const lastMonth = ({ changes }: Contrast): number => changes.gdp.own.length - 1;

test('the reasons are what the runs with facts of the other country say, and nearly add up', async () => {
  const contrast = await contrastOf('USA', 'IND');
  const month = lastMonth(contrast);
  expect(contrast.parts.map(({ cause }) => cause)).toEqual([...CONTRAST_CAUSES]);
  // GDP falls further in the United States, where more people work at desks. Which side loses more jobs isn't asked.
  const jobs = contrastAt(contrast, 'employed', month);
  expect(jobs.harder === undefined ? jobs.reasons.length === 0 : jobs.reasons.length > 0).toBe(
    true,
  );
  for (const metric of CONTRAST_METRICS.filter(id => id !== 'employed')) {
    const { own, other, gap, harder, reasons } = contrastAt(contrast, metric, month);
    expect(harder).toBe('own');
    expect(gap).toBeCloseTo(own - other);
    expect(reasons.length).toBeGreaterThan(0);
    expect(reasons.length).toBeLessThanOrEqual(3);
    for (const { amount, borrowed } of reasons) {
      expect(borrowed, 'milder with this one thing of the other').toBeGreaterThan(own);
      expect(Math.sign(amount), 'only what makes it worse there').toBe(Math.sign(gap));
    }
    const sum = contrast.parts.reduce((all, { amounts }) => all + amounts[metric][month]!, 0);
    // One thing at a time leaves out what three or more do together. Beyond half of the gap the app says nothing. 13% here since trade
    // counts by its part (X7). It was 37% while it counted in full or not at all, because two of these runs crossed that line.
    expect(Math.abs(sum - gap)).toBeLessThan(Math.abs(gap) / 4);
  }
});

test('moves the entire payment schedule with the other benefit rules', async () => {
  const library = openLibrary(load);
  const [oman, elsewhere] = await Promise.all([library.country('OMN'), library.country('BHR')]);
  const mixed = withFactsOf(elsewhere, oman, 'benefits');
  expect(mixed.facts.benefit_paid_months?.value).toBe(12);
  expect(mixed.facts['benefit_steps:m7']?.value).toBe(oman.facts['benefit_steps:m7']?.value);
  expect(mixed.facts['benefit_steps:m13']?.value).toBe(0);
  expect(withFactsOf(oman, elsewhere, 'benefits').facts.benefit_paid_months).toEqual(
    elsewhere.facts.benefit_paid_months,
  );
});

test('benefits decide how many need informal work, by what the law of each country pays', async () => {
  const library = openLibrary(load);
  const effects = await library.effects();
  const [usa, deu] = [await library.country('USA'), await library.country('DEU')];
  const informalIn = (country: Country): number => {
    const run = simulate(country, shockIn(country.iso3), effects, TAXONOMY);
    return run.informal[run.months]! / run.total;
  };
  expect(informalIn(withFactsOf(usa, deu, 'benefits'))).toBeLessThan(informalIn(usa));
  expect(informalIn(withFactsOf(deu, usa, 'benefits'))).toBeGreaterThan(informalIn(deu));
});

test('asked the other way round it gives the same reasons for the same country', async () => {
  const [one, back] = [await contrastOf('USA', 'IND'), await contrastOf('IND', 'USA')];
  const [a, b] = [contrastAt(one, 'gdp', lastMonth(one)), contrastAt(back, 'gdp', lastMonth(back))];
  expect([a.harder, b.harder]).toEqual(['own', 'other']);
  expect(b.gap).toBeCloseTo(-a.gap);
  expect(b.reasons.map(({ because }) => because)).toEqual(a.reasons.map(({ because }) => because));
});

test('a country has nothing to explain against itself, nor has a month before the shock', async () => {
  const same = await contrastOf('FRA', 'FRA');
  expect(contrastAt(same, 'gdp', lastMonth(same))).toMatchObject({ gap: 0, reasons: [] });
  expect(contrastAt(await contrastOf('USA', 'DEU'), 'gdp', 0).reasons).toEqual([]);
});

test('says nothing where the parts miss the gap by more than half', () => {
  const months = (value: number): Float32Array => Float32Array.of(value);
  const contrast = (amount: number): Contrast => ({
    own: 'AAA',
    other: 'BBB',
    changes: {
      gdp: { own: months(-0.1), other: months(-0.05) },
      employed: { own: months(0), other: months(0) },
    },
    parts: [
      {
        cause: 'taxes',
        amounts: { gdp: months(amount), employed: months(0) },
        borrowed: {
          gdp: { own: months(-0.1 - amount), other: months(-0.05 + amount) },
          employed: { own: months(0), other: months(0) },
        },
        facts: [{ indicator: 'tax_revenue', own: 0.2, other: 0.4 }],
        estimated: false,
      },
    ],
  });
  expect(contrastAt(contrast(-0.04), 'gdp', 0).reasons).toHaveLength(1);
  expect(contrastAt(contrast(-0.02), 'gdp', 0)).toMatchObject({ harder: 'own', reasons: [] });
  expect(contrastAt(contrast(0.04), 'gdp', 0).reasons).toEqual([]);
});

const GROUPED = Object.values(FACTS).flat();

test('every fact that a run reads is in exactly one group, or left out with a reason', async () => {
  expect(GROUPED.filter((id, k) => GROUPED.indexOf(id) !== k)).toEqual([]);
  expect(GROUPED.filter(id => id in OF_NO_GROUP)).toEqual([]);
  const library = openLibrary(load);
  const effects = await library.effects();
  const read = new Set<string>();
  const watched = (country: Country): Country => ({
    ...country,
    facts: new Proxy(country.facts, {
      get: (all, key) => {
        read.add(String(key).split(':')[0]!);
        return all[String(key)];
      },
    }),
  });
  // Its own rate, a union's, a peg and another country's money. With and without figures on informal work, and rich and poor.
  for (const iso3 of ['USA', 'DEU', 'DNK', 'ECU', 'BRA', 'IND', 'NGA', 'SAU', 'JPN', 'TKM']) {
    const plain = await library.country(iso3);
    const country = watched(plain);
    linkOwners([country]);
    for (const lossesWithin of ['evenly', 'exposure'] as const) {
      simulate(country, { ...shockIn(iso3), lossesWithin }, effects, TAXONOMY);
    }
    for (const { draft: offered } of readyIn(plain, TAXONOMY)) {
      const scenario = scenarioFor(iso3, { draft: offered, outputKept: 0.8, benefits: 1 });
      simulate(country, scenario, effects, TAXONOMY);
    }
  }
  expect(read.size).toBeGreaterThan(50);
  const known: ReadonlySet<string> = new Set([...GROUPED, ...Object.keys(OF_NO_GROUP)]);
  expect(
    [...read].filter(id => !known.has(id)),
    'put it into a group of FACTS',
  ).toEqual([]);
});

test('what is owed in foreign money stays foreign in a country whose own money that is', async () => {
  const library = openLibrary(load);
  const names = ['own', 'USD', 'EUR', 'other'];
  const owed = async (taker: Iso3, giver: Iso3) => {
    const [own, other] = [await library.country(taker), await library.country(giver)];
    const mixed = CONTRAST_CAUSES.reduce((all, cause) => withFactsOf(all, other, cause), own);
    return names.map(money =>
      [other, mixed].map(({ facts }) => facts[`foreign_owed_in_currency:${money}`]?.value ?? 0),
    );
  };
  const [own, dollar, euro, rest] = await owed('DEU', 'USA');
  expect(own![1]).toBe(dollar![0]);
  expect(dollar![1]).toBe(euro![0]);
  expect(euro![1]).toBe(0);
  expect(rest![1]).toBe(rest![0]);
  // Yen have no name of their own, so what Japan owes in euros is among the others in France.
  const [ownYen, dollars, euros, others] = await owed('FRA', 'JPN');
  expect(ownYen![1]).toBe(ownYen![0]);
  expect(dollars![1]).toBe(dollars![0]);
  expect(euros![0]).toBeGreaterThan(0);
  expect(euros![1]).toBe(0);
  expect(others![1]).toBeCloseTo(others![0]! + euros![0]!, 12);
});

test('with all groups of the other at once a country does as the other does', async () => {
  const library = openLibrary(load);
  const effects = await library.effects();
  const endOf = ({ metrics: { gdp, employed }, months, total }: Run): number[] => [
    gdp.values[months]! / gdp.baseline - 1,
    (employed.values[months]! - employed.baseline) / total,
  ];
  for (const [a, b] of [
    ['USA', 'DEU'],
    ['DEU', 'USA'],
    ['BRA', 'IND'],
    ['FRA', 'JPN'],
    ['NGA', 'GBR'],
  ] as const) {
    const [own, other] = [await library.country(a), await library.country(b)];
    const all = CONTRAST_CAUSES.reduce((mixed, cause) => withFactsOf(mixed, other, cause), own);
    const swapped = endOf(simulate(all, shockIn(a), withLawOf(effects, other), TAXONOMY));
    const there = endOf(simulate(other, shockIn(b), effects, TAXONOMY));
    swapped.forEach((value, k) => {
      expect(Math.abs(value - there[k]!), `${a} with all of ${b}`).toBeLessThan(0.0005);
    });
    // What is left is OF_NO_GROUP, mostly theft, and how large the country is. With those too nothing is left, but for Germany: what
    // the United States own and owe in euros is then in Germany's own money.
    const isLeft = (key: string): boolean =>
      [...IN_DOLLARS, ...Object.keys(OF_NO_GROUP)].includes(key.split(':')[0]!);
    const whole: Country = {
      ...all,
      facts: Object.fromEntries([
        ...Object.entries(all.facts).filter(([key]) => !isLeft(key)),
        ...Object.entries(other.facts).filter(([key]) => isLeft(key)),
      ]),
    };
    endOf(simulate(whole, shockIn(a), withLawOf(effects, other), TAXONOMY)).forEach((value, k) => {
      expect(Math.abs(value - there[k]!), `${a} as ${b}`).toBeLessThan(a === 'DEU' ? 0.0005 : 1e-9);
    });
  }
});

test('each sentence about a fact says what the model does with it', async () => {
  const library = openLibrary(load);
  const effects = await library.effects();
  const lossIn = (country: Country): number => {
    const { metrics, months } = simulate(country, shockIn(country.iso3), effects, TAXONOMY);
    // Over the whole run. In its last month what a country can make decides, and people without benefits make a little more in
    // informal work, while the sentences are about what a country loses until then.
    const made = metrics.gdp.values.slice(1, months + 1).reduce((sum, value) => sum + value, 0);
    return 1 - made / (months * metrics.gdp.baseline);
  };
  const places = [
    'USA',
    'DEU',
    'BRA',
    'IND',
    'FRA',
    'JPN',
    'NGA',
    'GBR',
    'POL',
    'IDN',
    'MEX',
    'SWE',
  ];
  const countries = await Promise.all(places.map(place => library.country(place)));
  const losses = countries.map(lossIn);
  // A last payment and its terminal zero move together. Indonesia and Vietnam pay
  // the same rate for different lengths of time. Keep all other facts fixed.
  const [short, long] = await Promise.all([library.country('IDN'), library.country('VNM')]);
  const schedule = (country: Country, law: Country): Country => {
    const from = (key: string) => key === 'benefit_paid_months' || key.startsWith('benefit_steps:');
    return {
      ...country,
      facts: Object.fromEntries([
        ...Object.entries(country.facts).filter(([key]) => !from(key)),
        ...Object.entries(law.facts).filter(([key]) => from(key)),
      ]),
    };
  };
  for (const { facts } of Object.values(CONTRAST_WORDS)) {
    for (const [id, { more, less }] of Object.entries(facts)) {
      // Said of who sets the rate, which is more than this one fact.
      if (id === 'union_gdp_weight') {
        continue;
      }
      expect(more === undefined, `${id}: one direction`).toBe(less !== undefined);
      if (id === 'benefit_paid_months') {
        expect(short.facts[id]!.value).toBeLessThan(long.facts[id]!.value);
        for (const law of [short, long]) {
          const until = law.facts[id]!.value;
          const steps = Object.keys(law.facts).filter(key => key.startsWith('benefit_steps:'));
          expect(steps.sort()).toEqual(['benefit_steps:m1', 'benefit_steps:m' + (until + 1)]);
          expect(law.facts['benefit_steps:m1']!.value).toBe(short.facts['benefit_steps:m1']!.value);
          expect(law.facts['benefit_steps:m' + (until + 1)]!.value).toBe(0);
        }
        const withMore = countries.reduce(
          (sum, country) =>
            sum + Math.sign(lossIn(schedule(country, long)) - lossIn(schedule(country, short))),
          0,
        );
        expect(Math.sign(withMore), less ?? more).toBe(more === undefined ? -1 : 1);
        continue;
      }
      // In how many countries more is lost with more of it than less, each beside the next. By number and not by size: where a bank has
      // much room to cut, as in Indonesia, people who stay out of work for longer make it cut more, and that one would outweigh all.
      const withMore = countries.reduce((sum, country, k) => {
        const given = countries[(k + 1) % countries.length]!.facts[id];
        const own = country.facts[id];
        if (given === undefined || own === undefined || given.value === own.value) {
          return sum;
        }
        const lost = lossIn({ ...country, facts: { ...country.facts, [id]: given } }) - losses[k]!;
        return sum + Math.sign(given.value > own.value ? lost : -lost);
      }, 0);
      expect(Math.sign(withMore), `${id}: ${more ?? less}`).toBe(more === undefined ? -1 : 1);
    }
  }
});

test('no country is left with less than the imports of either', async () => {
  const library = openLibrary(load);
  const [own, other] = [await library.country('TKM'), await library.country('USA')];
  const imports = (facts: typeof own.facts): number =>
    ['household_consumption', 'government_consumption', 'investment', 'exports'].reduce(
      (sum, key) => sum + facts[key]!.value,
      -1,
    );
  const least = Math.min(imports(own.facts), imports(other.facts));
  for (const cause of CONTRAST_CAUSES) {
    expect(imports(withFactsOf(own, other, cause).facts), cause).toBeGreaterThan(least - 1e-9);
  }
});

test('the world has no such answer, and all places hard to rank exist', async () => {
  const scenario = emptyScenario('USA', 2027, 2028);
  expect(await host.contrastPart(scenario, WORLD)).toBeUndefined();
  const known = (await host.countries()).map(({ iso3 }) => iso3);
  expect(HARD_TO_RANK.filter(iso3 => !known.includes(iso3))).toEqual([]);
});
