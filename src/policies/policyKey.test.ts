import { expect, test } from 'vitest';
import { emptyScenario } from '../contract';
import { exampleCountry, exampleRun } from '../engine/example';
import { whySoLittle } from './policyKey';

test('why the answers do so little names how far the economy falls without any', () => {
  const run = exampleRun(exampleCountry('DEU'), emptyScenario('DEU', 2027, 2045));
  const gdp = run.metrics.gdp;
  const lower = {
    ...run,
    metrics: {
      ...run.metrics,
      gdp: { ...gdp, values: Float64Array.from(gdp.values, () => gdp.baseline * 0.977) },
    },
  };
  expect(whySoLittle(lower, 10)).toBe(
    'Why so little: the economy is 2.3% smaller at its worst, most answers spend up to 1% of GDP a year.',
  );
  expect(
    whySoLittle(
      {
        ...run,
        metrics: {
          ...run.metrics,
          gdp: { ...gdp, values: Float64Array.from(gdp.values, () => gdp.baseline) },
        },
      },
      10,
    ),
  ).toBe('Why so little: most answers spend up to 1% of GDP a year.');
});
