import { expect, test } from 'vitest';
import { DIALS } from './dials';
import type { Answers } from './draw';
import { readAnswers, writeAnswers } from './link';
import { READY } from './ready';
import { chosenIn, STEPS } from './steps';

const all: Answers[] = [
  ...READY.map(({ answers }) => answers),
  ...STEPS.flatMap(({ choices }) => choices.map(({ give }) => give(READY[2]!.answers))),
];

test('answers come back from a link as they were', () => {
  for (const answers of all) {
    expect(readAnswers(writeAnswers(answers))).toEqual(answers);
    for (const { read, write, min, max } of DIALS) {
      if (read(answers) !== undefined) {
        for (const value of [min, max]) {
          const turned = write(answers, value);
          expect(read(turned)).toBe(value);
          expect(readAnswers(writeAnswers(turned))).toEqual(turned);
        }
      }
    }
  }
});

test('a link that was cut or changed is refused', () => {
  const text = writeAnswers(READY[2]!.answers);
  const parts = text.split('_');
  const damaged = [
    '',
    text.slice(0, -3),
    `${text}_1`,
    text.replace(/^1/, '2'),
    ...[1, 2, 5, 6, 7, 8, 9, 10, 11].map(k => parts.with(k, '999').join('_')),
  ];
  for (const one of damaged) {
    expect(readAnswers(one), one).toBeUndefined();
  }
});

test('every quick answer is recognised once it is given', () => {
  for (const step of STEPS) {
    for (const choice of step.choices) {
      expect(chosenIn(step, choice.give(READY[0]!.answers))).toBe(choice);
    }
  }
});
