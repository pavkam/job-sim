import { describe, expect, it } from 'vitest';
import crises from '../../../data/episodes/labour_crises.csv?raw';
import economy from '../../../data/episodes/economy.csv?raw';
import labour from '../../../data/episodes/labour.csv?raw';
import modelMd from '../../../docs/MODEL.md?raw';
import { emptyScenario, GROUP_IDS, type BeyondWhy } from '../../contract';
import { CRISES } from '../crises';
import { parseCsv } from '../csv';
import { exampleCountry, exampleRun } from '../example';
import { beyondLimits } from './beyond';
import { LIMITS, limitsOf, MISSING_LIMITS } from './limits';

const records = [...parseCsv(labour), ...parseCsv(crises), ...parseCsv(economy)];

const record = (iso3: string, indicator: string, year: number): number => {
  const found = records.find(
    one => one.iso3 === iso3 && one.indicator === indicator && one.year === String(year),
  );
  if (found === undefined) {
    throw new Error(`No ${indicator} for ${iso3} in ${year}`);
  }
  return Number(found.value);
};

/** Each figure's move from year a to year b, written out once more from the records. */
const BY_HAND: Readonly<Record<BeyondWhy, (iso3: string, a: number, b: number) => number>> = {
  jobs: (c, a, b) =>
    (record(c, 'employment', a) - record(c, 'employment', b)) / record(c, 'workforce', a),
  unemployment: (c, a, b) => record(c, 'unemployment_rate', b) - record(c, 'unemployment_rate', a),
  gdp: (c, a, b) => 1 - record(c, 'gdp', b) / record(c, 'gdp', a),
  consumption: (c, a, b) =>
    1 -
    (record(c, 'household_consumption', b) * record(c, 'gdp', b)) /
      (record(c, 'household_consumption', a) * record(c, 'gdp', a)),
  pay: (c, a, b) => {
    let prices = 1;
    for (let y = a + 1; y <= b; y++) {
      prices *= 1 + record(c, 'inflation', y);
    }
    return 1 - record(c, 'average_pay', b) / record(c, 'average_pay', a) / prices;
  },
  prices: (c, a, b) => Math.abs(record(c, 'inflation', b) - record(c, 'inflation', a)),
  badLoans: (c, a, b) => record(c, 'bad_loans', b) - record(c, 'bad_loans', a),
  publicDebt: (c, a, b) => record(c, 'public_debt', b) - record(c, 'public_debt', a),
};

describe('the limits of the model', () => {
  it('are read from the records for every figure that every crisis has records of, and the others say what they wait for', () => {
    const named = [...LIMITS.map(({ why }) => why), ...MISSING_LIMITS.map(({ why }) => why)];
    expect([...named].sort()).toEqual(Object.keys(BY_HAND).sort());
    for (const { why, without } of MISSING_LIMITS) {
      expect(without.length, why).toBeGreaterThan(0);
      for (const iso3 of without) {
        const crisis = CRISES.find(one => one.iso3 === iso3)!;
        for (let y = crisis.from + 1; y <= crisis.to; y++) {
          expect(() => BY_HAND[why](iso3, crisis.from, y), `${why} ${iso3} ${y}`).toThrow();
        }
      }
    }
  });

  it.each(LIMITS.map(limit => [limit.why, limit] as const))(
    'for %s equal the move on record in the crisis and year they name, and no crisis moved further',
    (why, { limit, crisis, year }) => {
      expect(limit).toBeCloseTo(BY_HAND[why](crisis.iso3, crisis.from, year), 12);
      for (const other of CRISES) {
        for (let y = other.from + 1; y <= other.to; y++) {
          let moved: number;
          try {
            moved = BY_HAND[why](other.iso3, other.from, y);
          } catch {
            continue;
          }
          expect(moved).toBeLessThanOrEqual(limit);
        }
      }
    },
  );

  it('stand in docs/MODEL.md as they are', () => {
    for (const { why, limit, measure, measuredIn } of LIMITS) {
      const shown =
        measure === 'rise' ? `${(100 * limit).toFixed(1)} points` : `${(100 * limit).toFixed(1)}%`;
      expect(modelMd, why).toContain(`| ${shown} | ${measuredIn} |`);
    }
  });

  it('keep the largest fall in jobs, Greece from 2008 to 2013', () => {
    const jobs = LIMITS.find(({ why }) => why === 'jobs')!;
    expect(jobs.measuredIn).toBe('Greece, 2008 to 2013');
    expect(jobs.limit).toBeCloseTo(0.218, 3);
  });

  it('are left out where no crisis has the records, rather than guessed', () => {
    expect(limitsOf([])).toEqual([]);
    const withoutGreece = records.filter(({ iso3 }) => iso3 !== 'GRC');
    expect(limitsOf(withoutGreece)).toEqual([]);
  });
});

const run = (lost: number, informal_share = 0.1) => {
  const quiet = emptyScenario('USA', 2027, 2030);
  const shock = { lost: [lost, 0, 0, 0], created: [0, 0, 0, 0], pay: [1, 1, 1, 1] };
  return exampleRun(exampleCountry('USA', { informal_share }), {
    ...quiet,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
  });
};
const jobsLimit = LIMITS.find(({ why }) => why === 'jobs')!.limit;

it('says from when on a run is outside the range of the model, and stays silent inside it', () => {
  expect(run(0)).not.toHaveProperty('beyond');
  expect(run(0)).not.toHaveProperty('beyondAll');
  expect(run(0.1)).not.toHaveProperty('beyond');
  const { beyond, metrics, total } = run(0.9);
  const { values, baseline } = metrics.employed;
  expect(beyond?.why).toBe('jobs');
  expect(baseline - values[beyond!.from]!).toBeGreaterThan(jobsLimit * total);
  expect(baseline - values[beyond!.from - 1]!).toBeLessThanOrEqual(jobsLimit * total);
});

it('lists every figure outside, earliest first, each with its value, its limit and where it was measured', () => {
  const extreme = run(0.9);
  const all = extreme.beyondAll!;
  expect(all.length).toBeGreaterThan(1);
  expect(all.map(({ from }) => from)).toEqual(
    [...all.map(({ from }) => from)].sort((a, b) => a - b),
  );
  for (const one of all) {
    expect(one.value).toBeGreaterThan(one.limit);
    expect(one.measuredIn).toMatch(/^[A-Z].*, \d{4} to \d{4}(, a rise within \d+ years)?$/);
  }
  expect(all.find(({ why }) => why === 'jobs')?.from).toBe(extreme.beyond!.from);
  expect(beyondLimits(extreme)).toEqual(all);
});

it('measures state debt by how fast it rises, so a slow rise over many years stays inside', () => {
  const debt = LIMITS.find(({ why }) => why === 'publicDebt')!;
  const span = 12 * (debt.year - debt.crisis.from);
  const quiet = exampleRun(exampleCountry('USA'), emptyScenario('USA', 2027, 2045));
  const climbing = (rise: number, months: number) => {
    const values = new Float64Array(quiet.months + 1);
    values.forEach((_, m) => (values[m] = 0.5 + (rise * Math.min(m, months)) / months));
    return {
      ...quiet,
      metrics: {
        ...quiet.metrics,
        publicDebt: { ...quiet.metrics.publicDebt, values, baseline: 0.5 },
      },
    };
  };
  const fast = beyondLimits(climbing(1.1 * debt.limit, span)).find(
    ({ why }) => why === 'publicDebt',
  );
  expect(fast?.within).toBe(span);
  expect(fast?.measuredIn).toBe(`${debt.measuredIn}, a rise within ${span / 12} years`);
  expect(fast?.value).toBeGreaterThan(debt.limit);
  const slow = beyondLimits(climbing(1.1 * debt.limit, quiet.months)).find(
    ({ why }) => why === 'publicDebt',
  );
  expect(quiet.months).toBeGreaterThan(1.2 * span);
  expect(slow).toBeUndefined();
});

it('is not calmed by informal work, which many fall back on where most work is informal', () => {
  const { beyond, metrics, total, informal } = run(0.4, 0.9);
  const { values, baseline } = metrics.employed;
  expect(informal.at(-1)!).toBeGreaterThan(0.1 * total);
  expect(baseline - values.at(-1)!).toBeLessThan(jobsLimit * total);
  expect(beyond?.why).toBe('jobs');
});
