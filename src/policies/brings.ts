/** What an answer costs and what it brings, in one line: over the whole run the first, at its end the second. */
import { formatMoney, formatPeople } from '../app/format';
import {
  fifthsRatio,
  nodeIndex,
  type DifferenceRanges,
  type PolicyId,
  type Run,
} from '../contract';
import { timesWords } from '../stage/words';
import { doesNothing } from './answers';
import { overRun } from './bill';
import type { Piece } from './words';

type What = 'work' | 'income' | 'gap';

/** What each answer is there for, so what its line counts. */
const FOR: Readonly<Record<PolicyId, What>> = {
  benefits: 'income',
  training: 'work',
  shortTime: 'work',
  publicJobs: 'work',
  profitTax: 'gap',
  cheaperHiring: 'work',
};
const ALL: readonly What[] = ['work', 'income', 'gap'];
const SAID = { work: 'at work', income: 'without income' } as const;
/** Of all workers. Fewer than these are no result. */
const HARDLY = 0.0005;

const bare = (times: string) => times.replace(' times', '');

interface Brought {
  readonly pieces: readonly Piece[];
  /** Worse than without the answer, in the whole range. */
  readonly isHarm: boolean;
}

/** "604,000 more at work", or that it is open where the range goes from less to more. */
function broughtIn(
  what: What,
  run: Run,
  without: Run,
  ranges: DifferenceRanges,
  isShort: boolean,
): Brought {
  const end = run.months;
  const band = {
    work: ranges.metrics.employed,
    income: ranges.places.noIncome,
    gap: ranges.fifthsRatio,
  }[what];
  const [low, high] = [band.low[end]!, band.high[end]!];
  const isOpen = low < 0 && high > 0;
  const isWorse = what === 'work' ? high < 0 : low > 0;
  if (what === 'gap') {
    const [now, else_] = [run, without].map(one => timesWords(fifthsRatio(one)[end]!)) as [
      string,
      string,
    ];
    if (isOpen) {
      return { pieces: ['rich–poor gap: ', { strong: 'open' }], isHarm: false };
    }
    return now === else_
      ? { pieces: ['about the same rich–poor gap'], isHarm: false }
      : {
          pieces: ['rich–poor gap ', { strong: isShort ? bare(now) : now }, `, not ${bare(else_)}`],
          isHarm: isWorse,
        };
  }
  const of = ({ metrics, people }: Run) =>
    what === 'work' ? metrics.employed.values[end]! : people[nodeIndex('noIncome')]![end]!;
  const more = of(run) - of(without);
  if (Math.abs(more) < HARDLY * run.total) {
    return { pieces: [`about as many ${SAID[what]}`], isHarm: false };
  }
  if (isOpen) {
    return { pieces: [`more or fewer ${SAID[what]}: `, { strong: 'open' }], isHarm: false };
  }
  const people = formatPeople(Math.abs(more), 'short', { steady: true });
  return {
    pieces: [{ strong: `${people} ${more > 0 ? 'more' : 'fewer'}` }, ` ${SAID[what]}`],
    isHarm: isWorse,
  };
}

/** What it is there for, and the first other thing that it clearly makes worse: "3.99m fewer without income, but 9.78m fewer at work". */
function bringsWords(
  id: PolicyId,
  run: Run,
  without: Run,
  ranges: DifferenceRanges,
  isShort: boolean,
): readonly Piece[] {
  const of = (what: What) => broughtIn(what, run, without, ranges, isShort);
  const { pieces, isHarm } = of(FOR[id]);
  const harm = ALL.filter(what => what !== FOR[id])
    .map(of)
    .find(one => one.isHarm);
  return harm ? [...pieces, isHarm ? ', and ' : ', but ', ...harm.pieces] : pieces;
}

/**
 * "$893bn paid by 2045, 604,000 more at work". What it brings waits for its range: a number that is taken back after some
 * seconds is worse than a short wait. In the pill, where a phone has little room: "$893bn by 2045, 604,000 more at work".
 */
export function lineOf(
  id: PolicyId,
  run: Run,
  without: Run,
  ranges: DifferenceRanges | undefined,
  isShort = false,
): readonly Piece[] {
  if (doesNothing(run)) {
    return ['Changes nothing here'];
  }
  const paid = formatMoney(Math.abs(overRun(run, 'policyCost')), 'short', { steady: true });
  const by = isShort ? ' by ' : id === 'profitTax' ? ' from companies by ' : ' paid by ';
  return [
    { strong: paid },
    `${by}${run.scenario.to}`,
    ...(ranges ? [', ', ...bringsWords(id, run, without, ranges, isShort)] : []),
  ];
}
