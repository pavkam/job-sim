import { expect, test } from 'vitest';
import { emptyScenario } from '../contract';
import { exampleCountry, exampleRun } from '../engine/example';
import { fileName, billLine } from './names';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { movesLater } from '../stage/words';
import { shockWords } from './slide';

const run = exampleRun(exampleCountry('IND'), emptyScenario('IND', 2027, 2045));

test('a saved picture of a run with an answer names the answer in its file', () => {
  expect(fileName(run, 0, 'png')).toBe('if-ai-works-ind-2027-01.png');
  const hired = { ...run, scenario: { ...run.scenario, policy: 'publicJobs' as const } };
  expect(fileName(hired, 227, 'png')).toBe('if-ai-works-ind-the-state-hires-people-2045-12.png');
  // At the end of the run the last month stays, as in the picture's date.
  expect(fileName(hired, 228, 'png')).toBe('if-ai-works-ind-the-state-hires-people-2045-12.png');
});

test('"no change yet" only while the number still moves later, as on the stage', () => {
  expect(movesLater([1, 1, 1.2, 1.2], 1, 1)).toBe(true);
  expect(movesLater([1, 1, 1.2, 1], 1, 3)).toBe(false);
});

test('the bill on a picture says a debt only when its whole range says more', () => {
  expect(billLine(481e9, 521e9, 2045, { low: 300e9, high: 700e9 })).toBe(
    '$481bn paid by 2045, $521bn more debt in the end',
  );
  expect(billLine(481e9, 521e9, 2045, { low: -10e9, high: 700e9 })).toBe(
    '$481bn paid by 2045, the debt is open',
  );
  expect(billLine(481e9, -50e9, 2045, { low: -90e9, high: -10e9 })).toBe(
    '$481bn paid by 2045, the debt is open',
  );
  expect(billLine(481e9, 521e9, 2045, undefined)).toBe(
    '$481bn paid by 2045, the debt still being worked out',
  );
});

test('a saved run says which ready-made scenario it is, until somebody changes its curves', () => {
  for (const { name, draft } of STORIES) {
    const scenario = scenarioFor('IND', { draft, outputKept: 0.5, benefits: 1 });
    expect(shockWords({ ...run, scenario })).toMatch(new RegExp(`^${name}: `));
    const office = { ...scenario.groups.office, lost: scenario.groups.office.lost.map(() => 0.02) };
    const changed = { ...scenario, groups: { ...scenario.groups, office } };
    expect(shockWords({ ...run, scenario: changed })).toMatch(/^Curves drawn by hand: /);
  }
});
