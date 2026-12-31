import { describe, expect, it } from 'vitest';
import { fewPeople } from './few-people.mjs';

const similar = [0.2, 0.3, 0.25, 0.28, 0];

describe('people where a survey finds nobody', () => {
  it('takes the surveys before it, when they found some', () => {
    const { people, by } = fewPeople({ surveys: [0, 0.1, 0.2].map((part, k) => ({ year: 2024 - k, part })), similar, section: 0.1, smallest: 0.001 });
    expect(by).toBe('own');
    expect(people).toBeCloseTo(0.01);
  });

  it('counts the empty years too', () => {
    const { people } = fewPeople({ surveys: [0, 0, 0, 0.04].map((part, k) => ({ year: 2024 - k, part })), similar, section: 0.1, smallest: 0.001 });
    expect(people).toBeCloseTo(0.001);
  });

  // The usual share of a rich country gave Uganda, Tajikistan and Brunei car plants of 4% of GDP and more, without one worker.
  it('never gives a country more than its surveys could have missed', () => {
    const { people } = fewPeople({ surveys: [2024, 2022, 2020].map(year => ({ year, part: 0 })), similar, section: 0.1, smallest: 0.001 });
    expect(people).toBeLessThanOrEqual(0.0005);
  });

  it('asks similar countries where a single survey has put a kind of business under another', () => {
    const { people, by } = fewPeople({ surveys: [{ year: 2012, part: 0 }], similar: [0.2, 0.3, 0.25], section: 0.2, smallest: 0.001 });
    expect(by).toBe('similar');
    expect(people).toBeCloseTo(0.05);
  });
});
