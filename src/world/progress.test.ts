import { expect, test } from 'vitest';
import { settle } from '../app/simulator';
import type { Progress } from '../contract';
import { inTurn, passOn, progressOf, tellsLike, withProgress, type Tell } from './progress';

const month = (done: number, of = 216): Progress => ({
  part: done / of,
  doing: 'months',
  done,
  of,
});

/** Work that is told and answered by hand. */
function work() {
  let tell: Tell = () => undefined;
  let answer: (value: string) => void = () => undefined;
  const { promise } = withProgress<string>(hear => {
    tell = hear;
    return new Promise(resolve => (answer = resolve));
  });
  return { promise, tell: (done: number | Progress) => tell(done), answer: () => answer('done') };
}

test('the promise of a piece of work says how far it is, and so does one for a part of its answer', () => {
  const one = work();
  const part = tellsLike(
    one.promise.then(all => all.length),
    progressOf(one.promise),
  );
  expect(progressOf(part).words()).toBe('');
  one.tell(month(96));
  expect(progressOf(part).words()).toBe('Month 96 of 216');
  one.tell({ part: 0.9, doing: 'countries', done: 100, of: 181 });
  expect(progressOf(part).words()).toBe('Adding up, 100 of 181 countries');
  expect(progressOf(part).part()).toBe(0.9);
});

test('two runs in turn have one bar that never goes back', async () => {
  const [first, second] = [work(), work()];
  const next = withProgress(tell => first.promise.then(() => passOn(second.promise, tell))).promise;
  const both = inTurn([first.promise, next]);
  const seen: number[] = [];
  both.subscribe(() => seen.push(both.part()));
  first.tell(month(108));
  expect(both.words()).toBe('First of 2 runs, month 108 of 216');
  first.tell(month(216));
  first.answer();
  await settle(first.promise);
  await Promise.resolve();
  second.tell(month(108));
  expect(both.words()).toBe('Second of 2 runs, month 108 of 216');
  second.tell(month(216));
  expect(seen).toEqual([0.25, 0.5, 0.75, 1]);
});

test('a run that was there already doesn’t count, so the bar begins at nothing', async () => {
  const [first, second] = [work(), work()];
  first.answer();
  await settle(first.promise);
  const both = inTurn([first.promise, second.promise]);
  expect(both.part()).toBe(0);
  second.tell(month(54));
  expect(both.part()).toBe(0.25);
  expect(both.words()).toBe('Month 54 of 216');
});
