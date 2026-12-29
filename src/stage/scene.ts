import { GROUP_IDS, trackFigures } from '../contract';
import type { GroupId, Run } from '../contract';
import { choreograph } from './choreography';
import type { Choreography } from './choreography';
import { layOut, LEAST_SEAT, openUp } from './layout';
import type { StageLayout } from './layout';
import { openGroup } from './open';
import type { Team } from './open';
import { isPhone, layOutPhone } from './phone';

export interface Cast {
  readonly peoplePerFigure: number;
  readonly plan: Choreography;
  readonly layout: StageLayout;
}

/** More figures than this are a texture, no longer people, and cost the slowest computers their 60 frames. */
export const MOST_FIGURES = 2500;
/** Round numbers close enough together that a stage is never half empty for want of one between. */
const ROUND = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

/** The smallest round number from `least` up. People are whole, so 1.5 and 2.5 begin at 15 and 25. */
export function roundUp(least: number): number {
  const power = 10 ** Math.floor(Math.log10(Math.max(1, least)));
  const step = ROUND.find(
    round => round * power >= least * (1 - 1e-9) && Number.isInteger(round * power),
  );
  return (step ?? 10) * power;
}

/** Finds how many people a figure stands for, so that everyone fits on this stage in a size that can be read. */
export function castFor(
  run: Run,
  width: number,
  height: number,
  /** `note`: beside another country a doubt about a number has its own line in the places, one per country. */
  {
    calm = false,
    compared = false,
    note = false,
    story = false,
    pill = false,
  }: {
    calm?: boolean;
    compared?: boolean;
    note?: boolean | number;
    story?: boolean;
    pill?: boolean;
  } = {},
): Cast {
  let each = roundUp(run.total / MOST_FIGURES);
  for (;;) {
    const plan = choreograph(
      trackFigures(run, each),
      (group, month) => run.people[group]![month]! >= each / 2,
      calm,
    );
    const layout = isPhone(width)
      ? layOutPhone(width, height, plan)
      : layOut(width, height, plan, { compared, note, calm, story, pill });
    // Seats come out up to 3% smaller than the height allows.
    const least = Math.min(LEAST_SEAT, layout.seatLimit * 0.96);
    if ((layout.seatWidth >= least && layout.placesFit) || plan.figures < 50) {
      return { peoplePerFigure: each, plan, layout };
    }
    // Seats grow with the root of the people per figure. A cautious leap saves trying every step.
    each = roundUp(each * Math.max(1.01, (LEAST_SEAT / layout.seatWidth) ** 1.6));
  }
}

/** The same people with one group opened into its occupations. */
export function openCast(closed: Cast, group: GroupId, teams: readonly Team[]): Cast {
  const plan = openGroup(closed.plan, group, teams, closed.peoplePerFigure);
  return {
    ...closed,
    plan,
    layout: openUp(
      closed.layout,
      plan,
      GROUP_IDS.indexOf(group),
      teams.map(({ name }) => name),
    ),
  };
}
