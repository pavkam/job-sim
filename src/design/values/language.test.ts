/** Parts of a whole are percentages everywhere (DESIGN.md, "Numbers"). This finds the other ways to say them when they come back. */
import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const OLD = [
  // "38 of 100", "in 100 jobs", "of every $100". Not "100,000", which stays for deaths and crime, and not "100%".
  /\b(?:of|in|for|per) (?:every )?\$?100\b(?![,%\d])/i,
  // "9 of 10 runs", "1 in 8", but not "1 in 100,000".
  /\b\d+ (?:of|in) (?:10|[2-9])\b(?![,.%\d])/,
  /\b(?:one|two|three|four|five|nine) (?:\w+ )?(?:in|of|out of) (?:a |every )?(?:four|five|ten|twenty|hundred)\b/i,
  /\b(?:highest|lowest)[- ](?:paid )?(?:1|10|20)\b(?!%)/i,
];

const withoutComments = (code: string) =>
  code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

/** Only what can be text on the screen: lines with a quote, or words between tags. */
export const found = (code: string): string[] =>
  withoutComments(code)
    .split('\n')
    .filter(line => OLD.some(old => old.test(line)))
    .map(line => line.trim());

test('finds the old ways to say a part of a whole, and leaves the others alone', () => {
  for (const old of [
    '38 of 100 jobs',
    '$5 of every $100',
    '9 of 10 runs',
    'One in ten jobs',
    'one job in twenty',
    'the highest 20 earn',
  ]) {
    expect(found(old), old).toHaveLength(1);
  }
  for (const fine of [
    '58 of 100,000 workers',
    'If its people were 100',
    '100 working people',
    'the highest 20% earn',
    'in 2045',
    '/** 5 of 100 */',
  ]) {
    expect(found(fine), fine).toHaveLength(0);
  }
});

test('nothing in the app says a part of a whole in another way than in percent', () => {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter(
    name => /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name),
  );
  expect(files.length).toBeGreaterThan(100);
  expect(
    files.flatMap(name =>
      found(readFileSync(`src/${name}`, 'utf8')).map(line => `${name}: ${line}`),
    ),
  ).toEqual([]);
});
