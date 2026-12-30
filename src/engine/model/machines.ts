import { GROUP_IDS, type Scenario } from '../../contract';
import { clamp } from './numbers';

/**
 * By group and year of the scenario: what the machines of all jobs lost to the shock so far cost a year, per dollar of the pay
 * they replace. Each year's losses bring robots and AI in that year's mix.
 */
export function machineCostOf(scenario: Scenario, robots: number, ai: number): Float64Array[] {
  return GROUP_IDS.map(id => {
    const { lost } = scenario.groups[id];
    const share = scenario.robotShare?.[id];
    const cost = new Float64Array(lost.length);
    let all = 0;
    let costs = 0;
    lost.forEach((value, y) => {
      const byRobots = clamp(share?.[y] ?? 0, 0, 1);
      all += value;
      costs += value * (byRobots * robots + (1 - byRobots) * ai);
      cost[y] = all > 0 ? costs / all : ai;
    });
    return cost;
  });
}
