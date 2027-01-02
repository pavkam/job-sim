import { test, expect } from 'vitest';
import { branchScale, miningAndPower, miningNote, miningRents } from '../data/lib/mining-balance';
import { records } from '../world/records.mjs';
import { cutToFit, minesAndPower } from '../data/lib/un-branches';

test('branch shares respect both national ceilings without growing a smaller sum', () => {
  for (const [parts, va, gdp, want] of [
    [[45, 55], 88, 90, 0.88],
    [[30, 70], 110, 95, 0.95],
    [[15, 20], 80, 90, 1],
  ] as const) {
    const factor = branchScale(parts[0] + parts[1], va, gdp);
    expect(factor).toBe(want);
    expect(factor).toBe(cutToFit([...parts], va, gdp));
  }
  expect(() => branchScale(0, 100, 100)).toThrow();
});
test('a change in utility workers changes the mining split, keeping the combined total', () => {
  const total = 0.2634163;
  for (const power of [0.008, 0.006]) {
    const [mining, utilities] = miningAndPower(total, miningRents.COD, 0.03, power);
    expect(utilities).toBe(power);
    expect(mining).toBeCloseTo(total - power, 12);
  }
});
test('the two Luxembourg estimates shrink together when they do not fit', () => {
  const total = 0.0086683;
  const rent = miningRents.LUX!;
  const [m, u] = miningAndPower(total, rent, 0.0008, 0.019);
  const together = m + u;
  expect(together).toBeGreaterThan(total);
  const again = minesAndPower(total, rent.v, { mining: 0.0008, utilities: 0.019 });
  expect((total * m) / together).toBeCloseTo(again.get('mining')!, 12);
  expect((total * u) / together).toBeCloseTo(again.get('utilities')!, 12);
  expect((total * u) / together + (total * m) / together).toBeCloseTo(total, 12);
});
test('the note names what was scaled, and keeps the rents', async () => {
  const notes = (await records('facts')).filter(
    f => f.indicator === 'sector_value_added' && ['mining', 'utilities'].includes(f.category!),
  );
  for (const [iso3, line, miners, power] of [
    ['LUX', 0.0086682635, 0.00084, 0.019757],
    ['COD', 0.2634163, 0.0001, 0.00624818],
  ] as const) {
    const note = miningNote(line, miningRents[iso3]!, miners, power);
    const own = notes.filter(f => f.iso3 === iso3).map(f => f.note);
    expect(own).toEqual([note, note]);
  }
  // Where the ground earns more than the miners would add, both estimates are named as before.
  expect(miningNote(0.01, { v: 0.005, from: 2019, to: 2021 }, 0.002, 0.015)).toMatch(
    /Both estimates are scaled to 50\.0%/,
  );
});
test('the boundary for assigning the residual is one percent', () => {
  expect(miningAndPower(0.06, { v: 0.01 }, 0.009, 0.02)[0]).toBeCloseTo(0.04);
  expect(miningAndPower(0.06, { v: 0.009 }, 0.009, 0.02)[1]).toBeCloseTo(0.051);
});
