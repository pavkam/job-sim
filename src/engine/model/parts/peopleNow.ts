import type { Labour } from '../labour';
import type { PeopleNow } from '../month';
import { NO_RENT } from '../tenants';
import type { Households } from './households';
import type { StateBooks } from './state';

/** What the month's later stages see of people: the arrays of the labour market itself, and what the others say when they are asked. */
export function peopleNow(
  labour: Labour,
  { society, theft, tenants, worry }: Households,
  books: StateBooks,
): PeopleNow {
  const {
    atWork,
    onBenefits,
    onLonger,
    onSupport,
    stillLooking,
    informal,
    hiredByState,
    onHours,
    away,
    before,
    spendingLost,
    keptPart,
  } = labour;
  return {
    ...(labour.migration && { sentHome: labour.migration.receipts }),
    atWork,
    onBenefits,
    onLonger,
    onSupport,
    stillLooking,
    informal,
    hiredByState,
    onHours,
    away,
    leftForGood: labour.leftForGood,
    before,
    ...(labour.payments && { payments: labour.payments }),
    get benefitRate() {
      return labour.rate;
    },
    get paidOut() {
      return labour.paidOut;
    },
    get levy() {
      return labour.levy;
    },
    get supportInLonger() {
      return labour.supportInLonger;
    },
    spendingLost,
    keptPart,
    get taxPush() {
      return labour.taxPush;
    },
    get payoutMoved() {
      return society.payoutMoved();
    },
    get stolen() {
      return theft.stolen();
    },
    interestHere: books.interestHere,
    get rent() {
      return tenants?.now() ?? NO_RENT;
    },
    savedOutOfWorry: worry.saved,
    get lessDone() {
      return worry.lessDone();
    },
  };
}
