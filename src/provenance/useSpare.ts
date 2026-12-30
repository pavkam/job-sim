import { useMemo } from 'react';
import { useLoaded, useSimulator } from '../app/simulator';
import { WORLD, type Explanation, type MetricId, type Scenario, type Simulator } from '../contract';
import type { Simulated } from './chain';
import { baselineOf } from './words';

const NOT_ASKED = Promise.resolve(false);
/** What "a little more or less" means: 20 of 100 dollars that the lost workers made. */
const STEP = 0.2;
/** It hardly matters if the GDP moves by less than this part of its whole change. */
const HARDLY = 0.05;

/**
 * Whether it hardly matters for the GDP of this month if companies kept a little more or less of their output. The model tries
 * it: that companies could make more than is bought isn't enough, since with a little less they often couldn't any more.
 */
export function useSpare({ figure, scenario, month, inWorld }: Simulated): boolean {
  const simulator = useSimulator();
  const isWanted =
    figure.of === 'metric' &&
    figure.id === 'gdp' &&
    inWorld === undefined &&
    scenario.where !== WORLD &&
    Object.values(scenario.groups).some(({ lost }) => lost.some(share => share > 0));
  const promise = useMemo(
    () => (isWanted ? hasSpare(simulator, scenario, month) : NOT_ASKED),
    [simulator, scenario, month, isWanted],
  );
  return useLoaded(promise).value ?? false;
}

const amountOf = ({ causes }: Explanation, id: string) =>
  causes.find(({ cause }) => cause.id === id)?.amount ?? 0;

export async function hasSpare(
  simulator: Pick<Simulator, 'explain'>,
  scenario: Scenario,
  month: number,
): Promise<boolean> {
  // Not `run`: a newer run takes the place of a waiting one, also of the one that the stage waits for.
  const ask = (id: MetricId, outputKept = scenario.outputKept) =>
    simulator.explain({
      kind: 'simulated',
      scenario: { ...scenario, outputKept },
      month,
      figure: { of: 'metric', id },
    });
  const [gdp, capacity, more, less] = await Promise.all([
    ask('gdp'),
    ask('capacity'),
    ask('gdp', Math.min(2, scenario.outputKept + STEP)),
    ask('gdp', Math.max(0, scenario.outputKept - STEP)),
  ]);
  const { value } = gdp;
  const baseline = baselineOf(gdp);
  if (value === undefined || baseline === undefined) {
    return false;
  }
  const change = Math.abs(value - baseline);
  return (
    change > baseline * 0.001 &&
    (capacity.value ?? 0) > value &&
    // Each cause has to stay, not only their sum: where two of them make up for each other, spare room is not the reason.
    [more, less].every(other =>
      [...new Set([...gdp.causes, ...other.causes].map(({ cause }) => cause.id))].every(
        id => Math.abs(amountOf(other, id) - amountOf(gdp, id)) <= change * HARDLY,
      ),
    ) &&
    [more, less].every(other => Math.abs((other.value ?? 0) - value) <= change * HARDLY)
  );
}
