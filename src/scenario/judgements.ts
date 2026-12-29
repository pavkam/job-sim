/**
 * Numbers between the answers and the curves that no study gives us yet. They are our own judgement, all in this one file, each
 * with an ID, so that a source can take the place of one without a change elsewhere. The (i) of the builder shows them as ours.
 */
import type { EffectRecord, SourceRecord } from '../contract';

const OURS: SourceRecord = {
  id: 'team_model',
  title: 'Rules of this model, set by us and not by a study',
  publisher: 'If AI Works team',
  url: 'docs/SCENARIOS.md',
  accessed: '2026-12-29',
  licence: 'project internal',
};

/** What is known, or judged, about the tasks of one occupation. Both are shares of all its tasks. */
export interface Hands {
  /** Tasks that need a body on the spot. Software alone never does them, however good it gets. */
  readonly hands: number;
  /** Tasks that robots could do once they are on the market. A part of `hands`, so that no task is counted twice. */
  readonly robots: number;
}

/** By occupation of data/taxonomy/occupations.csv. IDs: ai_hands_share and ai_robot_reach, with the occupation behind a colon. */
export const HANDS: Readonly<Record<string, Hands>> = {
  farm_market: { hands: 0.65, robots: 0.4 },
  forest_fish: { hands: 0.7, robots: 0.25 },
  subsistence: { hands: 0.8, robots: 0.1 },
  farm_labour: { hands: 0.85, robots: 0.5 },
  metal_mach: { hands: 0.7, robots: 0.35 },
  craft_print: { hands: 0.65, robots: 0.4 },
  food_garment: { hands: 0.7, robots: 0.45 },
  plant_ops: { hands: 0.7, robots: 0.5 },
  assemblers: { hands: 0.68, robots: 0.6 },
  build_trades: { hands: 0.75, robots: 0.2 },
  elec_trades: { hands: 0.65, robots: 0.15 },
  drivers: { hands: 0.75, robots: 0.5 },
  labourers: { hands: 0.8, robots: 0.5 },
  refuse_other: { hands: 0.7, robots: 0.35 },
  sales: { hands: 0.4, robots: 0.2 },
  personal_serv: { hands: 0.6, robots: 0.15 },
  fast_food: { hands: 0.8, robots: 0.45 },
  cleaners: { hands: 0.85, robots: 0.3 },
  health_pro: { hands: 0.4, robots: 0.05 },
  health_assoc: { hands: 0.5, robots: 0.1 },
  teachers: { hands: 0.3, robots: 0.02 },
  care_personal: { hands: 0.65, robots: 0.08 },
  protect: { hands: 0.5, robots: 0.1 },
  armed: { hands: 0.5, robots: 0.1 },
  clerks_gen: { hands: 0.05, robots: 0 },
  clerks_cust: { hands: 0.15, robots: 0.05 },
  clerks_num: { hands: 0.25, robots: 0.15 },
  clerks_other: { hands: 0.25, robots: 0.15 },
  sci_eng: { hands: 0.15, robots: 0.02 },
  ict_pro: { hands: 0.03, robots: 0 },
  bus_pro: { hands: 0.03, robots: 0 },
  legal_culture: { hands: 0.15, robots: 0.01 },
  tech_sci: { hands: 0.35, robots: 0.1 },
  bus_assoc: { hands: 0.05, robots: 0 },
  ict_tech: { hands: 0.25, robots: 0.03 },
  mgr_top: { hands: 0.05, robots: 0 },
  mgr_admin: { hands: 0.05, robots: 0 },
  mgr_prod: { hands: 0.1, robots: 0 },
  mgr_hosp: { hands: 0.15, robots: 0.02 },
};

/** For an occupation that the table doesn't know. */
export const NO_HANDS: Hands = { hands: 0, robots: 0 };

const ours = (
  record: Pick<EffectRecord, 'id' | 'cause' | 'outcome' | 'default' | 'low' | 'high' | 'note'>,
): EffectRecord => ({
  form: 'share',
  unit: 'share of tasks',
  lagMonths: 0,
  appliesTo: 'WLD',
  sources: [OURS],
  locator: 'docs/SCENARIOS.md, What the answers mean',
  confidence: 'low',
  ...record,
});

/** Reading the published score as a share of tasks. `workOf` multiplies by it. 1 takes the score as it stands. */
export const SCORE_AS_SHARE = ours({
  id: 'ai_score_as_share',
  cause: 'the published score',
  outcome: 'the share of tasks that AI could do today',
  default: 1,
  low: 0.3,
  high: 1,
  note: 'Our own judgement. The score says how well the tasks of an occupation suit AI. We take it as the share of tasks that AI could do, which is the most it can mean. The low end is a guess too.',
});

/** All of it as records for the (i). For the two tables: the middle of all occupations, and how far it goes. */
const TABLES: readonly EffectRecord[] = (['hands', 'robots'] as const).map(which => {
  const values = Object.values(HANDS)
    .map(one => one[which])
    .toSorted((a, b) => a - b);
  const range = {
    default: values[Math.floor(values.length / 2)]!,
    low: values[0]!,
    high: values.at(-1)!,
  };
  return which === 'hands'
    ? ours({
        ...range,
        id: 'ai_hands_share',
        cause: 'the need for hands',
        outcome: 'what software alone can do',
        note: 'Our own judgement for each of 39 occupations, from 3% for software developers to 85% for cleaners. No study behind it yet.',
      })
    : ours({
        ...range,
        id: 'ai_robot_reach',
        cause: 'the arrival of robots',
        outcome: 'what machines can do with hands',
        note: 'Our own judgement for each of 39 occupations, from none for office clerks to 60% for assemblers. The published exposure scores say nothing about robots.',
      });
});

export const JUDGED: readonly EffectRecord[] = [SCORE_AS_SHARE, ...TABLES];
