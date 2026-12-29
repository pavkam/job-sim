/** Why more or fewer people are in one place than at the start: counted from everyone who moved, so it adds up exactly. */
import {
  GROUP_IDS,
  isGroup,
  NODE_IDS,
  nodeIndex,
  type CauseShare,
  type GroupId,
  type MetricId,
  type NodeId,
  type PlaceId,
  type Run,
  type Scenario,
} from '../contract';

interface Kind {
  readonly id: string;
  readonly up: string;
  readonly down: string;
  /** People who lost their job are behind it, so a click can go on to the job losses. */
  readonly losses?: 'up' | 'down' | 'both';
}

const OUT_OF_WORK: readonly PlaceId[] = ['benefits', 'noIncome'];
const isWork = (node: NodeId): node is GroupId => isGroup(node);
const isOut = (node: NodeId) => (OUT_OF_WORK as readonly NodeId[]).includes(node);

/** Only the balance: over the years many lose a job and find one more than once, so either number alone would mislead. */
const WORK: Kind = {
  id: 'jobs',
  up: 'More people found a job here than lost one',
  down: 'More people lost a job here than found one',
  losses: 'both',
};
const LEFT: Kind = {
  id: 'left',
  up: 'More people came back to work here than stopped',
  down: 'Some stopped working, fell ill or died',
};
const JOBS: Kind = {
  id: 'jobs',
  up: 'More people lost a job than found one',
  down: 'More people found a job than lost one',
  losses: 'up',
};
const GONE: Kind = {
  id: 'gone',
  up: 'More people look for work again',
  down: 'Some stopped looking, fell ill, turned to crime or died',
};
const ENDED: Readonly<Partial<Record<NodeId, Kind>>> = {
  benefits: {
    id: 'ended',
    up: 'People without an income got support',
    down: 'Benefits or support ended',
  },
  noIncome: {
    id: 'ended',
    up: 'Benefits or support ended',
    down: 'People without an income got support',
    losses: 'up',
  },
};
/** Whoever is in one of these came from work or from looking for it. */
const ARRIVED: Readonly<Partial<Record<NodeId, Kind>>> = {
  leftWorkforce: {
    id: 'arrived',
    up: 'People stopped looking or retired early',
    down: 'People look for work again',
    losses: 'up',
  },
  ill: { id: 'arrived', up: 'People fell ill', down: 'People got well', losses: 'up' },
  crime: {
    id: 'arrived',
    up: 'People turned to crime or went to prison',
    down: 'People left crime or prison',
    losses: 'up',
  },
  diedEarly: {
    id: 'arrived',
    up: 'People died earlier than they would have',
    down: 'People died earlier than they would have',
    losses: 'up',
  },
};

function kindOf(here: NodeId, there: NodeId): Kind {
  if (isWork(here)) {
    // From one kind of work straight to another go only those who swap informal work for a job from the state.
    return isOut(there) || isWork(there) ? WORK : LEFT;
  }
  if (isOut(here)) {
    return isWork(there) ? JOBS : isOut(there) ? ENDED[here]! : GONE;
  }
  return ARRIVED[here]!;
}

const draws = ({ groups }: Scenario, line: 'lost' | 'created', only: readonly GroupId[]) =>
  only.some(id => groups[id][line].some(value => value > 0));

/** The model counts everyone whom the state hires among those who care and teach. */
const STATE_JOBS_IN: GroupId = 'care';
const HIRED: Kind = {
  id: 'policy',
  up: 'The state hires people here',
  down: 'The state hires people here',
};

/** How many of the people here have a job from the state, by month. */
const hiredBy = ({ scenario, metrics }: Run, node: NodeId) =>
  scenario.policy === 'publicJobs' && node === STATE_JOBS_IN
    ? metrics.employed.causes.find(({ id }) => id === 'policy')?.values
    : undefined;

/** The series behind people who moved for want of work: the losses in the curves, or else those that came of them. */
function lossesBehind({ scenario }: Run, node: NodeId, isMore: boolean): MetricId {
  const isGain = isWork(node) && isMore;
  if (isGain && draws(scenario, 'created', [node])) {
    return 'jobsCreated';
  }
  // Fewer people work here because of the losses here. More do because others lost their job elsewhere.
  return draws(scenario, 'lost', isWork(node) && !isMore ? [node] : GROUP_IDS)
    ? 'jobsLostShock'
    : 'jobsLostKnockOn';
}

/** Every cause of the change since the start, largest first. */
export function movesAt(run: Run, node: NodeId, month: number): CauseShare[] {
  const here = nodeIndex(node);
  const sums = new Map<string, { readonly kind: Kind; readonly values: Float64Array }>();
  for (const { from, to, people } of run.flows) {
    if ((from === here) === (to === here)) {
      continue;
    }
    const comes = to === here;
    const kind = kindOf(node, NODE_IDS[comes ? from : to]!);
    const { values } =
      sums.get(kind.id) ??
      sums.set(kind.id, { kind, values: new Float64Array(run.months + 1) }).get(kind.id)!;
    let moved = 0;
    for (let m = 1; m <= run.months; m++) {
      moved += people[m]!;
      values[m]! += comes ? moved : -moved;
    }
  }
  const hired = hiredBy(run, node);
  const jobs = sums.get(WORK.id);
  if (hired && jobs) {
    jobs.values.forEach((value, m) => {
      jobs.values[m] = value - hired[m]!;
    });
    sums.set(HIRED.id, { kind: HIRED, values: Float64Array.from(hired) });
  }
  const found = [...sums.values()].filter(({ values }) => values[month] !== 0);
  const all = found.reduce((sum, { values }) => sum + Math.abs(values[month]!), 0);
  return found
    .map(({ kind, values }) => {
      const amount = values[month]!;
      const way = amount > 0 ? 'up' : 'down';
      const from =
        kind.losses === 'both' || kind.losses === way
          ? lossesBehind(run, node, amount > 0)
          : undefined;
      return {
        cause: { ...kind, effects: [], values, ...(from && { from }) },
        name: kind[way],
        amount,
        share: Math.abs(amount) / all,
      };
    })
    .sort((a, b) => b.share - a.share);
}
