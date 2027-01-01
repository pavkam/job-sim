/**
 * Worry about jobs: how much more people fear unemployment than before the shock, and how much less they get done because of it.
 * And what those who still have work save more while unemployment rises. No shock, neither of them: all of it counts from the start.
 */
import { equation } from './named';
import type { Book } from './book';
import type { Effects } from './effects';
import type { PeopleNow } from './month';
import { clamp, sumOf } from './numbers';

const GROUPS = 8;
const YEAR = 12;
/** After so many months a rise of unemployment no longer moves what people save. */
const FORGOTTEN = 60;

export interface WorrySetup {
  readonly reserve?: (month: number, group: number, people: number, pay: number) => number;
  /** Pay of each group by month, as the run shows it, and what part of labour income it is. */
  readonly groupPay: readonly Float64Array[];
  readonly payPart: number;
  /** Pay after tax of the people the state hired. */
  readonly stateKept: number;
  /** Unemployment at the start, a share. */
  readonly unemployment0: number;
  readonly months: number;
}

type WhoWorks = Pick<
  PeopleNow,
  'atWork' | 'keptPart' | 'hiredByState' | 'stillLooking' | 'informal' | 'before'
>;

export interface Worry {
  step(month: number, now: WhoWorks, book: Book): void;
  /** What those in work save more than at the start, by group, dollars a year. Demand reads it. */
  readonly saved: Float64Array;
  /** Share less that each person in work gets done. Output reads it. */
  lessDone(): number;
}

export function beginWorry(effects: Effects, setup: WorrySetup): Worry {
  const perRise = effects.of('worry_per_unemployment_rise');
  const perLevel = effects.of('worry_per_unemployment_level');
  /** Part of their pay for each point that unemployment rose within the last year, and in the four years before it. */
  const savedPerRise = effects.of('precautionary_saving_rise');
  const savedLater = effects.of('precautionary_saving_rise_later');
  /** Points of their pay, as a share. */
  const mostSaved = effects.of('precautionary_saving_ceiling') / 100;
  const lessAtWorst = effects.of('worry_output');
  const saved = new Float64Array(GROUPS);
  /**
   * Who fears for their job sees others lose theirs, also those who live from informal work since. In the countries where worry was
   * measured hardly anyone does, so there it is the unemployment rate. In fractions of people: in a small country the whole people
   * of the book would make worry jump.
   */
  const withoutTheirJob = new Float64Array(setup.months + 1).fill(setup.unemployment0);
  const state = { lessDone: 0 };

  function step(month: number, now: WhoWorks, book: Book): void {
    const { benefits, support, noIncome } = now.before;
    const looking = benefits + support + noIncome + sumOf(now.stillLooking);
    withoutTheirJob[month] =
      (looking + sumOf(now.informal)) / (looking + sumOf(now.atWork) + sumOf(now.hiredByState));
    // Before the shock unemployment stood still, so in the first years a rise counts from the start.
    const yearAgo = withoutTheirJob[Math.max(0, month - YEAR)]!;
    const rise = withoutTheirJob[month] - yearAgo;
    const riseBefore = yearAgo - withoutTheirJob[Math.max(0, month - FORGOTTEN)]!;
    const pushes = {
      speed: perRise * rise,
      level: perLevel * (withoutTheirJob[month] - setup.unemployment0),
    };
    const worry = equation(
      'worry',
      clamp(
        equation('unemploymentRise', pushes.speed) + equation('lastingJobLoss', pushes.level),
        0,
        1,
      ),
    );
    book.set('worry', month, worry, pushes);
    // By the rise, not by the level: within a country, saving is no higher where unemployment has long been high.
    const part = clamp(savedPerRise * rise + savedLater * riseBefore, 0, mostSaved);
    for (let g = 0; g < GROUPS; g++) {
      const each = setup.groupPay[g]![month]! / setup.payPart;
      if (setup.reserve) {
        const jobs = Math.max(0, now.atWork[g]! - now.informal[g]!);
        saved[g] = setup.reserve(month, g, jobs, each * now.keptPart[g]!);
        continue;
      }
      const pay = each * now.atWork[g]!;
      saved[g] = part * (pay * now.keptPart[g]! + now.hiredByState[g]! * setup.stateKept);
    }
    state.lessDone = lessAtWorst * worry;
  }

  return { step, saved, lessDone: () => state.lessDone };
}
