import { useMemo } from 'react';
import { useLoaded, useSimulator } from '../app/simulator';
import { formatPeople } from '../app/format';
import {
  WORLD,
  type Country,
  type Scenario,
  type SimulatedFigure,
  type Simulator,
} from '../contract';
import type { Simulated } from './chain';
import { baselineOf } from './words';

const NOT_ASKED = Promise.resolve(undefined);
/** Someone who moved the dial sees no difference: it is about one step of the last digit that we show. */
const UNSEEN = 0.0015;
/** Fewer than this get benefits at all, so little can change. */
const FEW_COVERED = 0.35;
const LEAST_PEOPLE = 0.01;

/** Why the dial for unemployment benefits hardly moved this number, and whom it did move. Undefined where it mattered. */
export function useBenefits({ figure, scenario, month, inWorld }: Simulated): string | undefined {
  const simulator = useSimulator();
  const id = figure.of === 'metric' ? figure.id : undefined;
  const isWanted =
    (id === 'gdp' || id === 'consumption') &&
    inWorld === undefined &&
    scenario.where !== WORLD &&
    scenario.benefits !== 1;
  const promise = useMemo(
    () => (isWanted ? benefitsWords(simulator, scenario, month, id) : NOT_ASKED),
    [simulator, scenario, month, isWanted, id],
  );
  return useLoaded(promise).value;
}

export async function benefitsWords(
  simulator: Pick<Simulator, 'explain' | 'country'>,
  scenario: Scenario,
  month: number,
  id: 'gdp' | 'consumption',
): Promise<string | undefined> {
  // Not `run`: a newer run takes the place of a waiting one.
  const ask = (figure: SimulatedFigure, benefits = scenario.benefits) =>
    simulator.explain({ kind: 'simulated', scenario: { ...scenario, benefits }, month, figure });
  const metric: SimulatedFigure = { of: 'metric', id };
  const poor: SimulatedFigure = { of: 'people', id: 'noIncome' };
  const [own, today, without, withoutToday, country] = await Promise.all([
    ask(metric),
    ask(metric, 1),
    ask(poor),
    ask(poor, 1),
    simulator.country(scenario.where),
  ]);
  const baseline = baselineOf(own);
  if (own.value === undefined || today.value === undefined || !baseline || !country) {
    return undefined;
  }
  const isUnseen = Math.abs(own.value - today.value) < baseline * UNSEEN;
  const hasMoved = Math.abs(own.value - baseline) > baseline * 0.0005;
  if (!isUnseen || !hasMoved) {
    return undefined;
  }
  const start = 'With today’s unemployment benefits this would be almost the same.';
  return [start, reasonIn(country, month), moved(without.value, withoutToday.value)]
    .filter(Boolean)
    .join(' ');
}

function reasonIn(country: Country, month: number): string {
  const covered = country.facts.benefit_coverage?.value;
  const months = country.facts.benefit_paid_months?.value ?? country.facts.benefit_months?.value;
  const support = country.facts.assistance_coverage?.value ?? 0;
  if (covered !== undefined && covered < FEW_COVERED) {
    const few = Math.round(covered * 100);
    return few < 1
      ? 'Almost nobody out of work gets them here.'
      : `Only ${few}% of people out of work get them here.`;
  }
  if (months === undefined || month < months) {
    return '';
  }
  const after = `They end after ${Math.round(months)} months here`;
  return support >= 0.01
    ? `${after}. After that ${Math.round(support * 100)}% get basic income support, whatever you choose.`
    : `${after}.`;
}

function moved(own = 0, today = 0): string {
  const change = own - today;
  if (Math.abs(change) < Math.max(1, today * LEAST_PEOPLE)) {
    return '';
  }
  return `What your choice does change: ${formatPeople(Math.abs(change))} ${change > 0 ? 'more' : 'fewer'} people are out of work without an income.`;
}
