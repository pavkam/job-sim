import { describe, expect, it } from 'vitest';
import { jobsIn, payIn, type Quarter, ROWS, statesFor, UNSEEN } from './states.ts';
import file from './states.json' with { type: 'json' };

const changes = (row: keyof typeof file.rows): string[] => {
  const [before, middle, after] = file.rows[row].jobs as [number, number, number];
  return [middle / before, after / middle].map(times => (100 * (times - 1)).toFixed(1));
};

describe('care by US state', () => {
  it('has the growth of the note, each row over the same states', () => {
    expect(
      Object.fromEntries(
        (Object.keys(file.rows) as (keyof typeof file.rows)[]).map(row => [row, changes(row)]),
      ),
    ).toEqual({
      'home health': ['29.3', '25.1'],
      'individual and family services': ['28.5', '19.7'],
      'homes for the old': ['6.4', '7.8'],
      'child care': ['7.8', '2.9'],
      hospitals: ['6.0', '3.1'],
      restaurants: ['12.1', '1.4'],
      'outside care': ['5.5', '-6.6'],
    });
    expect(file.rows['home health'].jobs).toEqual([590_604, 763_435, 954_948]);
    expect([file.rows['home health'].states, file.rows.hospitals.states]).toEqual([23, 22]);
  });

  it('finds home health growing in 22 states in the slump, and slower in 14', () => {
    const states = file.homeHealth as [number, number, number][];
    expect(states.filter(([, b, c]) => c > b)).toHaveLength(22);
    expect(states.filter(([a, b, c]) => c / b < b / a)).toHaveLength(14);
  });

  it('weights the pay of those who stayed by those who stayed', () => {
    const { pay } = file.rows['home health'];
    expect(pay.stayed.map(Math.round)).toEqual([1647, 1694]);
    expect(pay.came.map(Math.round)).toEqual([1640, 1697]);
    const child = file.rows['child care'].pay;
    expect(100 * (child.stayed[1]! / child.stayed[0]! - 1)).toBeCloseTo(6.1, 1);
  });

  it('keeps a withheld cell a gap', () => {
    const quarter = (jobs?: number): Quarter => ({
      state: '01',
      industry: '6216',
      year: 2007,
      ...(jobs !== undefined && { jobs }),
      earned: 10,
      stayed: 2,
      came: 5,
    });
    const year = [quarter(1), quarter(2), quarter(3), quarter(4)];
    expect(jobsIn(year, ['6216'], 2007, ['01'])).toBe(2.5);
    expect(() => jobsIn([...year.slice(1), quarter()], ['6216'], 2007, ['01'])).toThrow('3 cells');
    expect(payIn(year, ['6216'], 2007, ['01'])).toBe(10);
    expect(file.withheld).toBe(4);
    expect(statesFor(['01', '04', '27'], 'hospitals')).toEqual(['01']);
    expect(statesFor(['01', '04', '27'], 'home health')).toEqual(['01', '27']);
  });

  it('has the rows of the earlier extract, and restaurants alone', () => {
    expect(file.sameRows).toBe(17_664);
    expect(ROWS.restaurants).toEqual(['7225']);
  });

  it('leaves later years for a test', () => {
    expect(Math.max(...file.years)).toBeLessThan(UNSEEN.years[0]);
  });
});
