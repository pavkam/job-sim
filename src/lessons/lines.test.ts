import { expect, test } from 'vitest';
import { apart, pointAt, valueAt, xOf, yOf, type Frame } from './lines';

const frame: Frame = { left: 100, right: 700, top: 50, bottom: 450, scale: 0.1 };

test('a point of the chart and its month and value are the same place', () => {
  expect([xOf(frame, 60), yOf(frame, -0.05)]).toEqual([400, 350]);
  expect(pointAt(frame, 400, 350)).toEqual({ month: 60, value: -0.05 });
  expect(pointAt(frame, 9999, -9999)).toEqual({ month: 120, value: 0.1 });
});

test('labels keep their distance and stay within the chart', () => {
  expect(apart([100, 300], 44, [0, 400])).toEqual([100, 300]);
  expect(apart([110, 100, 105], 44, [0, 400])).toEqual([188, 100, 144]);
  expect(apart([390, 395], 44, [0, 400])).toEqual([356, 400]);
  expect(apart([399, 400], 44, [0, 400])).toEqual([356, 400]);
});

test('between two months the line is between their values', () => {
  expect(valueAt([0, 2, 4], 1.5)).toBe(3);
  expect(valueAt([0, 2, 4], 2)).toBe(4);
});
