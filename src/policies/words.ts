/** Words of "What could be done?" that more than one screen says. */
import { formatMoney } from '../app/format';
import type { PolicyId } from '../contract';
import type { Bill } from './bill';

/** The run beside one with an answer. It is read alone in the top bar, so it says without what. Never "doing nothing": benefits and basic income support are paid in both. */
export const WITHOUT_IT = 'the same run without this answer';

/** What it is, under its name, at most 45 characters, and one disputed point below the list, at most 60 (DESIGN.md). */
export const SHORT: Readonly<
  Record<PolicyId, { readonly what: string; readonly disputed: string }>
> = {
  benefits: {
    what: '60% of former pay for as long as people look.',
    disputed: 'how much longer people then look for work.',
  },
  training: {
    what: 'Training, and help with the search.',
    disputed: 'how many take a job others would have got.',
  },
  shortTime: {
    what: 'Fewer hours, part of the pay from the state.',
    disputed: 'if the work never returns, it only delays the move.',
  },
  publicJobs: {
    what: 'Care or school work at half of average pay.',
    disputed: 'how many other jobs then go.',
  },
  profitTax: {
    what: 'Half of the rise in profits, for everyone.',
    disputed: 'how much less companies invest.',
  },
  cheaperHiring: {
    what: 'New hires at lower pay cost companies less.',
    disputed: 'how many would have been hired anyway.',
  },
};

/** A piece of a sentence; the amounts stand strong. */
export type Piece = string | { readonly strong: string };

/** A range of the debt added, in dollars, or undefined while the engine works it out. */
export interface DebtRange {
  readonly low: number;
  readonly high: number;
}

const money = (value: number) => formatMoney(Math.abs(value), 'short', { steady: true });
/** Below this share of what was paid, nothing comes back worth a word. */
const NOTHING_BACK = 0.005;

/** A debt is a number only when its whole range says more; otherwise open, also when the whole range says less. */
export const debtOpen = (range: DebtRange | undefined) => range !== undefined && range.low <= 0;

/**
 * The debt in "All side by side": the number when the whole range says more, both ends when it goes from less to more, the
 * same two amounts as in the list. "open" only when all of it says less, which our model is too hopeful to claim.
 */
export function debtCell(range: DebtRange | undefined, text: string): string {
  if (!range) {
    return '…';
  }
  if (!debtOpen(range)) {
    return text;
  }
  const signed = (value: number) => `${value < 0 ? '−' : '+'}${money(value)}`;
  return range.high < 0 ? 'open' : `${signed(range.low)} to ${signed(range.high)}`;
}

const end = (value: number) => `${money(value)} ${value < 0 ? 'less' : 'more'}`;

/** "$435bn paid by 2045, $218bn comes back." and its kin, one sum over the whole run, never "a year" (DESIGN.md). */
export function paidWords(id: PolicyId, bill: Bill, range: DebtRange | undefined): Piece[] {
  const by = ` paid by ${bill.until}`;
  if (id === 'profitTax') {
    // The tax itself never counts as coming back.
    return [{ strong: money(bill.paid) }, `${by}, by companies.`];
  }
  if (debtOpen(range)) {
    return [{ strong: money(bill.paid) }, `${by}. What comes back is open.`];
  }
  if (bill.back < bill.paid * NOTHING_BACK) {
    return [{ strong: money(bill.paid) }, `${by}, nothing comes back.`];
  }
  return [{ strong: money(bill.paid) }, `${by}, `, { strong: money(bill.back) }, ' comes back.'];
}

/** "$233bn more debt in the end.", with the interest when it is over a tenth, or the range unless all of it says more. */
export function debtWords(bill: Bill, range: DebtRange | undefined): Piece[] {
  if (!range) {
    return ['Working out the debt'];
  }
  if (range.high < 0) {
    // A saving would be the claim; the model is too hopeful there.
    return [
      'Debt then: ',
      { strong: 'open' },
      '. Our model says less, but it is too hopeful here.',
    ];
  }
  if (debtOpen(range)) {
    return ['Debt then: ', { strong: `${end(range.low)} to ${end(range.high)}` }, '.'];
  }
  const more = bill.debt >= 0;
  const head = { strong: `${money(bill.debt)} ${more ? 'more' : 'less'} debt` };
  return more && bill.interest > bill.debt / 10
    ? [head, ` in the end, ${money(bill.interest)} of it interest.`]
    : [head, ' in the end.'];
}

/** Under a name in the table: "$435bn paid, $218bn back", "$121bn paid, back: open", "$698bn, companies pay". */
export function paidShort(id: PolicyId, bill: Bill, range: DebtRange | undefined): string {
  if (id === 'profitTax') {
    return `${money(bill.paid)}, companies pay`;
  }
  if (debtOpen(range)) {
    return `${money(bill.paid)} paid, back: open`;
  }
  if (bill.back < bill.paid * NOTHING_BACK) {
    return `${money(bill.paid)} paid`;
  }
  return `${money(bill.paid)} paid, ${money(bill.back)} back`;
}
