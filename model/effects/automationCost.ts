/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const automationCost: readonly Effect[] = [
  effect({
    id: 'automation_cost_share_robots',
    cause: 'automation',
    outcome: 'company_costs',
    form: 'share',
    default: 0.25,
    low: 0.1,
    high: 0.72,
    unit: 'of the yearly pay of the work a robot takes over, what the robot costs in a year (price over its life, upkeep, energy)',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Fortune, 16 October 2026 (Chaddha and Minevich), quoting Roland Berger and JPMorgan; BLS ECEC CMU2013000000000D, 2026 Q03: $48.92 an hour',
    confidence: 'low',
    note: 'Default: about $12 an hour against $48.92 an hour of US manufacturing pay with all costs. "Consider a $90,000 industrial robot amortized over five years. At 2,000 working hours per year, the hardware contributes about $9 to each operating hour. Add maintenance and other expenses, and the total might approach $12." Low: two shifts halve the hardware share, about $5 an hour. High: early deployments, $35. "a robot costs $2 an hour, according to a Roland Berger study earlier this year; $10 to $12 , according to JPMorgan or more than $35, according to reports on early industrial deployments" Integration and programming come on top and are left out. Robots work where wages are lower too: in a poorer country the same robot costs a larger share of local pay.',
    sources: [from.fortuneRobotCost2026, from.blsEcecMfg],
  }),
  effect({
    id: 'automation_cost_share_ai',
    cause: 'automation',
    outcome: 'company_costs',
    form: 'share',
    default: 0.5,
    low: 0.1,
    high: 0.9,
    unit: 'of the yearly pay of the work AI takes over, what the AI costs in a year (building, running, upkeep, oversight)',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Svanberg and others (2024), abstract; Li and others (2026), section on deployment scale',
    confidence: 'low',
    note: 'Our estimate: no study I opened publishes the cost as a share of the pay it replaces. A firm automates a task only when the AI costs less than the pay, so the share lies between 0 and 1: near 1 for tasks just worth automating, lower for tasks shared at large scale. Default halfway, 0.5. How much exposed work is cheap enough at all is a separate question: "only 23% of worker wages being paid for vision tasks would be attractive to automate" (computer vision, firm scale); "At the firm level, total automation accounts for 10.8% of labor compensation: 8.4% through partial automation and 2.4% through full automation". Shared platforms raise both shares and lower the cost.',
    sources: [from.svanberg2024, from.li2026PartialAutomation],
  }),
];
