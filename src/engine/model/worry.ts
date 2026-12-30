/**
 * Worry about jobs: how much more people fear unemployment than before the shock, what those who still have work save because of it,
 * and how much less they get done. No shock, no worry: all of it counts from the start.
 */
import type { Book } from './book';
import type { Effects } from './effects';
import type { PeopleNow } from './month';
import { clamp, sumOf } from './numbers';

const GROUPS = 8;
const YEAR = 12;

export interface WorrySetup {
  /** Pay of each group by month, as the run shows it, and what part of labour income it is. */
  readonly groupPay: readonly Float64Array[];
  readonly payPart: number;
  readonly taxOnPay: number;
  /** Pay of the people the state hired. */
  readonly statePay: number;
  /** Unemployment at the start, a share. */
  readonly unemployment0: number;
  readonly months: number;
}

type WhoWorks = Pick<PeopleNow, 'atWork' | 'hiredByState' | 'stillLooking' | 'before'>;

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
  /** Part of their pay at the highest worry. One point more unemployment within a year brings the saving that the study measured. */
  const savedAtWorst = effects.of('precautionary_saving') / (perRise + perLevel);
  /** Points of their pay, as a share. */
  const mostSaved = effects.of('precautionary_saving_ceiling') / 100;
  const lessAtWorst = effects.of('worry_output');
  const saved = new Float64Array(GROUPS);
  /** In fractions of people: in a small country the whole people of the book would make worry jump. */
  const unemployment = new Float64Array(setup.months + 1).fill(setup.unemployment0);
  const state = { lessDone: 0 };

  function step(month: number, now: WhoWorks, book: Book): void {
    const { benefits, support, noIncome } = now.before;
    const looking = benefits + support + noIncome + sumOf(now.stillLooking);
    unemployment[month] = looking / (looking + sumOf(now.atWork) + sumOf(now.hiredByState));
    const more = unemployment[month] - setup.unemployment0;
    // Before the shock unemployment stood still, so in the first year the rise counts from the start.
    const pushes = {
      speed: perRise * (unemployment[month] - unemployment[Math.max(0, month - YEAR)]!),
      level: perLevel * more,
    };
    const worry = clamp(pushes.speed + pushes.level, 0, 1);
    book.set('worry', month, worry, pushes);
    // By worry, not by unemployment itself: people get used to a high level, and then they save little more than before.
    const part = Math.min(savedAtWorst * worry, mostSaved);
    for (let g = 0; g < GROUPS; g++) {
      const pay =
        (setup.groupPay[g]![month]! / setup.payPart) * now.atWork[g]! +
        now.hiredByState[g]! * setup.statePay;
      saved[g] = part * pay * (1 - setup.taxOnPay);
    }
    state.lessDone = lessAtWorst * worry;
  }

  return { step, saved, lessDone: () => state.lessDone };
}
