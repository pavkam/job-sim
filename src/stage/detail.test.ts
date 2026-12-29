import { expect, test } from 'vitest';
import { Detail } from './detail';

/** Half a second and more of frames that take so long. Whether the sharpness changed in between. */
const frames = (detail: Detail, ms: number, count = 24) =>
  Array.from({ length: count }, () => detail.passed(ms)).some(Boolean);

test('people stay sharp on a computer that keeps up, also with a late frame now and then', () => {
  const detail = new Detail(2);
  for (let k = 0; k < 500; k += 1) {
    expect(detail.passed(k % 10 === 0 ? 50 : 16.7)).toBe(false);
  }
  expect(detail.moving).toBe(2);
});

test('late frames cost pixels step by step, until it is fast enough', () => {
  const detail = new Detail(2);
  expect(frames(detail, 50)).toBe(true);
  expect(detail.moving).toBe(1.5);
  expect(frames(detail, 33)).toBe(true);
  expect(detail.moving).toBe(1);
  expect(frames(detail, 16.7, 200)).toBe(false);
  expect(detail.moving).toBe(1);
  expect(detail.full).toBe(2);
});

test('where fewer pixels change nothing, people are sharp again and stay so', () => {
  const detail = new Detail(2);
  // Safari draws 30 frames a second while it saves power.
  frames(detail, 33.3, 24 * 3);
  expect(detail.moving).toBe(2);
  expect(frames(detail, 33.3, 200)).toBe(false);
});

test('a hidden tab is no slow computer, and a plain screen has one step of its own', () => {
  const detail = new Detail(1);
  expect(frames(detail, 5000, 100)).toBe(false);
  expect(frames(detail, 40)).toBe(true);
  expect(detail.moving).toBe(0.75);
});
