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

/**
 * Share of the tasks that need a body on the spot, by occupation of data/taxonomy/occupations.csv. Software alone never does them,
 * however good it gets. What robots can do of it when they come is published: `robot_exposure`.
 */
export const HANDS: Readonly<Record<string, number>> = {
  farm_market: 0.65,
  forest_fish: 0.7,
  subsistence: 0.8,
  farm_labour: 0.85,
  metal_mach: 0.7,
  craft_print: 0.65,
  food_garment: 0.7,
  plant_ops: 0.7,
  assemblers: 0.68,
  build_trades: 0.75,
  elec_trades: 0.65,
  drivers: 0.75,
  labourers: 0.8,
  refuse_other: 0.7,
  sales: 0.4,
  personal_serv: 0.6,
  fast_food: 0.8,
  cleaners: 0.85,
  health_pro: 0.4,
  health_assoc: 0.5,
  teachers: 0.3,
  care_personal: 0.65,
  protect: 0.5,
  armed: 0.5,
  clerks_gen: 0.05,
  clerks_cust: 0.15,
  clerks_num: 0.25,
  clerks_other: 0.25,
  sci_eng: 0.15,
  ict_pro: 0.03,
  bus_pro: 0.03,
  legal_culture: 0.15,
  tech_sci: 0.35,
  bus_assoc: 0.05,
  ict_tech: 0.25,
  mgr_top: 0.05,
  mgr_admin: 0.05,
  mgr_prod: 0.1,
  mgr_hosp: 0.15,
};

/** Share of work that is in firms with AI today: `ai_use_firms_start` of model/effects. Its spread goes on from there. */
export const AI_START = 0.32;
/**
 * That is counted in the US. Elsewhere it goes with how ready a country is for AI (`ai_preparedness`): the more ready, the more of its
 * firms use AI already. `ai_start_per_preparedness` of model/effects, against the index of the US.
 */
export const START_PER_READINESS = 5.29;
export const US_READINESS = 0.771;
/** Nowhere is it in use everywhere already. No country comes near. */
const MOST_START = 0.95;
/** Where no index is known, the start of the US stands in. */
export const startAt = (readiness: number | undefined): number =>
  readiness === undefined
    ? AI_START
    : Math.min(MOST_START, AI_START * Math.exp(START_PER_READINESS * (readiness - US_READINESS)));
/** The records of how fast technologies spread begin when 10% have them. So robots do too, in the year they come. */
export const ROBOTS_START = 0.1;
/**
 * How much better AI got each year since 2025: `ai_ability_growth` of model/effects says 0.77, from 0.35 to 2.26. The dial goes in
 * steps of 0.05, so this is the nearest. It counts what software does. Nobody has measured robots, so they take the low end.
 */
export const MEASURED_GROWTH = 0.75;
export const SLOWEST_GROWTH = 0.35;
/**
 * New work after lost jobs, as measured: `new_work_per_job_lost` (0 to 1), `new_work_years_later` (0 to 10) and `new_work_pay`
 * (0.65 to 0.93) of model/effects.
 */
export const MEASURED_NEW_WORK = { share: 0.5, later: 2, pay: 0.8 };
/** With robots, less of it comes, later and at lower pay: they can do part of the new work as well. Our choice, inside the ranges. */
export const NEW_WORK_BESIDE_ROBOTS = { share: 0.4, later: 3, pay: 0.7 };
/** The records of model/effects behind the answers and the speed, for the (i). */
export const MEASURED: readonly string[] = [
  'ai_ability_growth',
  'jobs_per_time_saved',
  'new_work_per_job_lost',
  'new_work_years_later',
  'new_work_pay',
  'ai_use_firms_start',
  'ai_start_per_preparedness',
  'use_half_years',
  'robots_half_years',
];

const ours = (
  record: Pick<EffectRecord, 'id' | 'cause' | 'outcome' | 'default' | 'low' | 'high' | 'note'> &
    Partial<Pick<EffectRecord, 'unit'>>,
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

/** The table as one record for the (i): the middle of all occupations, and how far it goes. */
const SHARES = Object.values(HANDS).toSorted((a, b) => a - b);
const HANDS_SHARE = ours({
  id: 'ai_hands_share',
  cause: 'the need for hands',
  outcome: 'what software alone can do',
  default: SHARES[Math.floor(SHARES.length / 2)]!,
  low: SHARES[0]!,
  high: SHARES.at(-1)!,
  note: 'Our own judgement for each of 39 occupations, from 3% for software developers to 85% for cleaners. No study behind it yet. Where robots can do more with hands than this, their published share counts.',
});

/** `robotReach` in draw.ts: robots get better exactly as AI does. */
const ROBOTS_IMPROVE = ours({
  id: 'ai_robots_improve',
  cause: 'better AI',
  outcome: 'how much of the work with hands robots can do',
  default: 1,
  low: 0,
  high: 1,
  note: 'Our own judgement. AI is what steers a robot, so robots get better in step with it from the year they come. They start with the published share and can reach all work with hands. Nobody has measured how much of a gain in AI reaches robots. At the low end they would stay as they are today.',
});

/** `jobsLost` in draw.ts: when AI and robots do everything, everyone is gone. */
const NOTHING_LEFT = ours({
  id: 'ai_nothing_left_to_do',
  cause: 'having nothing left to do',
  outcome: 'the jobs lost in an occupation',
  default: 1,
  low: 0.5,
  high: 1,
  unit: 'share of jobs',
  note: 'Our own judgement. A little help makes people faster, and companies can use the time for something else. But nobody is paid for a job in which nothing is left to do. So the more AI and robots do of a job, the more of the time saved costs jobs, up to all of it. Telephone operators vanished when machines did nearly all of their work. We found no study that measured the way there. At the low end only half of these jobs would go.',
});

export const JUDGED: readonly EffectRecord[] = [
  SCORE_AS_SHARE,
  HANDS_SHARE,
  ROBOTS_IMPROVE,
  NOTHING_LEFT,
];
