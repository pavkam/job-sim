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

/** What each answer is there for, so what its line counts. */
const FOR: Readonly<Record<PolicyId, 'work' | 'income' | 'gap'>> = {
  benefits: 'income',
  training: 'work',
  shortTime: 'work',
  publicJobs: 'work',
  profitTax: 'gap',
  cheaperHiring: 'work',
};
const SAID = { work: 'at work', income: 'without income' } as const;
/** Of all workers. Fewer than these are no result. */
const HARDLY = 0.0005;

const bare = (times: string) => times.replace(' times', '');

/** "604,000 more at work", or that it is open where the range goes from less to more. */
function bringsWords(
  id: PolicyId,
  run: Run,
  without: Run,
  ranges: DifferenceRanges,
  isShort: boolean,
): readonly Piece[] {
  const what = FOR[id];
  const end = run.months;
  const { low, high } = {
    work: ranges.metrics.employed,
    income: ranges.places.noIncome,
    gap: ranges.fifthsRatio,
  }[what];
  const isOpen = low[end]! < 0 && high[end]! > 0;
  if (what === 'gap') {
    const [now, else_] = [run, without].map(one => timesWords(fifthsRatio(one)[end]!)) as [
      string,
      string,
    ];
    return isOpen
      ? ['rich–poor gap: ', { strong: 'open' }]
      : now === else_
        ? ['about the same rich–poor gap']
        : ['rich–poor gap ', { strong: isShort ? bare(now) : now }, `, not ${bare(else_)}`];
  }
  const of = ({ metrics, people }: Run) =>
    what === 'work' ? metrics.employed.values[end]! : people[nodeIndex('noIncome')]![end]!;
  const more = of(run) - of(without);
  if (Math.abs(more) < HARDLY * run.total) {
    return [`about as many ${SAID[what]}`];
  }
  return isOpen
    ? [`more or fewer ${SAID[what]}: `, { strong: 'open' }]
    : [
        {
          strong: `${formatPeople(Math.abs(more), 'short', { steady: true })} ${more > 0 ? 'more' : 'fewer'}`,
        },
        ` ${SAID[what]}`,
      ];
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
