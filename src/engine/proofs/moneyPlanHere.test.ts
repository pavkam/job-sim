/**
 * Banks that plan how much money there is, in whole runs (../model/moneyPlan.ts). What has to hold was written down before the first run:
 * docs/model/managed-money.md, "Before the first whole run" and "Proofs".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Scenario } from '../../contract';
import { BY_CHANCE, BY_PLAN } from '../model/moneyPlan';
import type { PlanEnd } from '../model/currency';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { aiStory, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** Their banks steer an amount, publish a rate and let the money float. */
const PLANNERS = ['NGA', 'BLR', 'COD'] as const;
const ENDS: readonly PlanEnd[] = [BY_PLAN, ...BY_CHANCE].flatMap(holding =>
  (['never', 'what is made'] as const).map(plan => ({ holding, plan })),
);
const nameOf = ({ plan, holding }: PlanEnd): string =>
  `plan ${plan}, root ${holding.root}, output ${holding.ofOutput}`;
const [NOW] = NEW_RULES as readonly [NewRules, ...NewRules[]];
const HIRING: NewRules = { ...NOW, hiring: 'where customers wait', bankCounts: 'all idle' };

interface Followed {
  /** Of the rate, as a share a year against its start. */
  readonly moved: readonly number[];
  readonly prices: readonly number[];
  readonly gdp: readonly number[];
}
async function follow(
  iso3: string,
  scenario: Scenario,
  newRules: NewRules,
  probe: { readonly alone?: boolean; readonly stateCut?: number } = {},
): Promise<Followed> {
  const run = beginRun(
    await library.country(iso3),
    scenario,
    await library.effects(),
    TAXONOMY,
    undefined,
    { ...probe, newRules },
  );
  const months = 12 * (scenario.to - scenario.from + 1);
  const moved = [0];
  for (let month = 1; month <= months; month++) {
    run.step(month);
    moved.push(run.moneyTold().change);
  }
  const { metrics, money } = run.finish();
  return {
    moved,
    prices: Array.from(money!.priceLevel.values),
    gdp: Array.from(metrics.gdp.values),
  };
}

describe('banks that plan the amount of money, in a run', () => {
  it('PM9 nothing moves in a country whose bank does not plan, or holds its money close to another', async () => {
    for (const iso3 of ['USA', 'CHN', 'GMB', 'SAU']) {
      const story = aiStory(iso3);
      const without = await follow(iso3, story, NOW);
      expect(await follow(iso3, story, { ...NOW, plans: ENDS[1]! }), iso3).toEqual(without);
    }
  });

  // Theory: a plan made once a year moves the rate in one step each January. Between two Januaries prices, output and pay go one way in a
  // slow story, so a rate that goes up and down by the month would come from the rule itself.
  it.each([
    { name: 'as today', rules: NOW },
    { name: 'with hiring', rules: HIRING },
  ])('PM10 between two Januaries the rate does not turn round, $name', async ({ rules }) => {
    for (const iso3 of PLANNERS) {
      for (const plans of ENDS) {
        const { moved } = await follow(iso3, aiStory(iso3), { ...rules, plans });
        let turns = 0;
        for (let month = 3; month < moved.length; month++) {
          const [now, before] = [0, 1].map(
            back => moved[month - back]! - moved[month - back - 1]!,
          ) as [number, number];
          const january = month % 12 === 1 || month % 12 === 2;
          turns += Number(!january && now * before < 0 && Math.abs(now) > 1e-5);
        }
        expect(turns, `${iso3}, ${nameOf(plans)}`).toBeLessThan(2);
      }
    }
  });

  // Theory: a rate that falls with prices holds against their fall. One that stands still gets dearer in what it buys while they fall.
  it('PM11 prices and what is made end nearer to their start than with a rate that stands still', async () => {
    for (const iso3 of PLANNERS) {
      const still = await follow(iso3, aiStory(iso3), NOW, { alone: true });
      for (const plans of ENDS) {
        const own = await follow(iso3, aiStory(iso3), { ...NOW, plans }, { alone: true });
        const name = `${iso3}, ${nameOf(plans)}`;
        expect(own.prices.at(-1)!, name).toBeGreaterThan(still.prices.at(-1)!);
        expect(own.gdp.at(-1)!, name).toBeGreaterThan(still.gdp.at(-1)!);
      }
    }
  });

  // Theory: what the state no longer buys is one change, so everything finds a new place after it. A rule that pushes itself on would not.
  it('PM12 after one change that lasts, the rate comes to rest', async () => {
    for (const iso3 of PLANNERS) {
      for (const plans of ENDS) {
        const { moved } = await follow(
          iso3,
          emptyScenario(iso3, 2027, 2065),
          { ...NOW, plans },
          { alone: true, stateCut: 0.01 },
        );
        const late = moved.slice(-36);
        const early = moved.slice(0, 120);
        const width = (all: readonly number[]): number => Math.max(...all) - Math.min(...all);
        expect(width(late), `${iso3}, ${nameOf(plans)}`).toBeLessThan(0.1 * width(early));
      }
    }
  });
});
