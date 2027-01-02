import { expect, it } from 'vitest';
import { emptyScenario, factKey, GROUP_IDS, nodeIndex } from '../../contract';
import { exampleCountry, exampleRun } from '../example';
import { benefitSchedule, groupedPayments, valueOfBenefits } from './benefitSchedule';
import { expectedGap } from './jobSavings';
import { readFacts } from './readFacts';

function worker(earlyEnd = false) {
  return exampleCountry('USA', {
    benefit_replacement: 0.6,
    benefit_months: 6,
    benefit_paid_months: earlyEnd ? 6 : 12,
    benefit_coverage: 1,
    benefit_right_after_job_loss: 1,
    assistance_replacement: 0,
    assistance_coverage: 0,
    [factKey('benefit_steps', 'm1')]: 0.6,
    [factKey('benefit_steps', 'm7')]: earlyEnd ? 0 : 0.5,
    [factKey('benefit_steps', 'm10')]: 0.4,
    [factKey('benefit_steps', 'm13')]: 0,
  });
}
it('ends payments only after the final month and runs down savings at the rates actually paid', () => {
  const plan = benefitSchedule(readFacts(worker()))!;
  expect([1, 6, 7, 9, 10, 12, 13].map(d => plan.rate[d])).toEqual([
    0.6, 0.6, 0.5, 0.5, 0.4, 0.4, 0,
  ]);
  expect(plan.fraction[12]).toBe(1);
  expect(plan.fraction[13]).toBe(0);
  expect(plan.broke(6, 2.65)).toBe(0);
  expect(plan.broke(7, 2.65)).toBeCloseTo(0.5);
  expect(plan.broke(8, 2.65)).toBe(1);
});
it('keeps the scenario multiplier on both payment and duration, while respecting the cap', () => {
  const input = readFacts(worker());
  const half = benefitSchedule(input, 0.5)!;
  expect(half.rate[1]).toBe(0.3);
  expect(half.rate[5]).toBeCloseTo(0.225);
  expect(half.rate[6]).toBe(0.2);
  expect(half.rate[7]).toBe(0);
  expect(benefitSchedule(input, 2)?.rate[12]).toBe(1);
  expect(benefitSchedule(input, 0)).toBeUndefined();
  expect(benefitSchedule(readFacts(exampleCountry('USA')))).toBeUndefined();
  expect(() =>
    benefitSchedule(readFacts(exampleCountry('USA', { benefit_paid_months: 2 }))),
  ).toThrow();
  expect(() =>
    benefitSchedule(
      readFacts(
        exampleCountry('USA', { benefit_paid_months: 2, [factKey('benefit_steps', 'm1')]: 0.6 }),
      ),
    ),
  ).toThrow();
});
it('tops up each duration separately without booking a policy raise as ordinary welfare', () => {
  const pay = groupedPayments(benefitSchedule(readFacts(worker()))!, [1000, 2000], 0.5);
  pay.include(0, 2, 2);
  pay.include(0, 10, 2);
  pay.include(1, 7, 1);
  pay.average(0, 4);
  pay.average(1, 1);
  expect(Array.from(pay.ordinaryPay)).toEqual([500, 1000]);
  expect(pay.raises[0]).toBeCloseTo(0.05);
  pay.raise(0.5);
  expect(pay.rates[0]).toBeCloseTo(0.525);
  expect(pay.rateAt(10)).toBeCloseTo(0.45);
  expect(pay.rateAt(2)).toBe(0.6);
  expect(pay.ordinaryPay[0]).toBe(500);
  pay.reset();
  expect(pay.rates[0]).toBe(0);
  expect(pay.raises[0]).toBe(0);
});
it('weights every month of insurance by the probability of remaining out of work', () => {
  const schedule = benefitSchedule(readFacts(worker()))!;
  const stays = 0.85;
  const paid =
    0.6 * (1 - stays ** 6) + 0.5 * (stays ** 6 - stays ** 9) + 0.4 * (stays ** 9 - stays ** 12);
  expect(valueOfBenefits(schedule, stays)).toBeCloseTo(paid, 12);
  expect(expectedGap({ losing: 1, finding: 0.15, covered: 0.7, months: 12, schedule })).toBeCloseTo(
    (1 - 0.7 * paid) / 0.15,
    12,
  );
});
it('pays the reduced instalments in the simulation and disables payments when the slider is zero', () => {
  const quiet = emptyScenario('USA', 2027, 2028);
  const shock = {
    ...quiet,
    groups: {
      ...quiet.groups,
      ...Object.fromEntries(
        GROUP_IDS.map(id => [id, { lost: [0.05, 0], created: [0, 0], pay: [1, 1] }]),
      ),
    },
  };
  const twelve = exampleRun(worker(), shock);
  const six = exampleRun(worker(true), shock);
  expect(twelve.people[nodeIndex('benefits')]![12]).toBeGreaterThan(
    six.people[nodeIndex('benefits')]![12]!,
  );
  expect(twelve.metrics.welfareCost.values[12]).toBeGreaterThan(
    six.metrics.welfareCost.values[12]!,
  );
  const disabled = { ...shock, benefits: 0 };
  expect(exampleRun(worker(), disabled).metrics.welfareCost.values).toEqual(
    exampleRun(worker(true), disabled).metrics.welfareCost.values,
  );
});
