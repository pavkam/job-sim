/** Pass a change of income on once. Shares and payment dates are explicit inputs to the experiment. */
export interface HolderShares {
  /** The part that goes straight to people is what is left. */
  readonly companies: number;
  readonly funds: number;
  readonly pensions: number;
  readonly state: number;
}

export type DistributionTime = number | 'saved';

export interface PaymentPlan {
  /** Shares of profits belonging to residents, income on foreign shares, and interest from abroad. */
  readonly domestic: HolderShares;
  readonly foreign: HolderShares;
  readonly interest: HolderShares;
  /** A number of months to distribute the whole of one receipt, in equal parts. One pays it all now. */
  readonly over: {
    readonly companies: DistributionTime;
    readonly funds: DistributionTime;
    readonly pensions: DistributionTime;
  };
}

const channels = ['companies', 'funds', 'pensions'] as const;

export function beginDistribution(shares: HolderShares, over: PaymentPlan['over']) {
  const direct = 1 - shares.state - shares.companies - shares.funds - shares.pensions;
  if (
    ![shares.state, ...channels.map(id => shares[id])].every(one => one >= 0 && one <= 1) ||
    !(direct >= -1e-12)
  ) {
    throw new Error('Income shares must be nonnegative and total at most one');
  }
  const streams = channels.map(id => {
    const time = over[id];
    if (time !== 'saved' && (!Number.isSafeInteger(time) || time <= 0)) {
      throw new Error('A payout takes a positive number of months');
    }
    const history: number[] = [];
    let flow = 0;
    let held = 0;
    return (received: number) => {
      const part = received * shares[id];
      if (time !== 'saved') {
        const k = history.length;
        history.push(part);
        flow += (part - (k >= time ? history[k - time]! : 0)) / time;
      }
      held += (part - flow) / 12;
      return { flow, held };
    };
  });
  return (income: number) => {
    const state = income * shares.state;
    const payments = streams.map(pass => pass(income));
    const paid = payments.reduce((sum, one) => sum + one.flow, income * Math.max(0, direct));
    const saved = payments.reduce((sum, one) => sum + one.held, 0);
    return { state, paid, saved };
  };
}

export function beginHolders(plan: PaymentPlan, months: number) {
  const home = beginDistribution(plan.domestic, plan.over);
  const abroad = beginDistribution(plan.foreign, plan.over);
  const loans = beginDistribution(plan.interest, plan.over);
  const line = () => new Float64Array(months + 1);
  const paidHere = line(),
    received = line(),
    interest = line(),
    state = line(),
    fromHere = line(),
    held = line();
  const privateInterest = line(),
    stateInterest = line();
  return {
    step(month: number, domestic: number, foreign: number, lenders: number) {
      const here = home(domestic);
      const there = abroad(foreign);
      const lending = loans(lenders);
      paidHere[month] = here.paid;
      received[month] = there.paid;
      interest[month] = lending.paid;
      privateInterest[month] = lenders - lending.state;
      stateInterest[month] = lending.state;
      state[month] = here.state + there.state + lending.state;
      fromHere[month] = here.state;
      held[month] = here.saved + there.saved + lending.saved;
    },
    paidHere,
    received,
    interest,
    state,
    privateInterest,
    stateInterest,
    fromHere,
    told: (until: number) => ({
      paidHere: paidHere.slice(0, until + 1),
      received: received.slice(0, until + 1),
      interest: interest.slice(0, until + 1),
      state: state.slice(0, until + 1),
      fromHere: fromHere.slice(0, until + 1),
      held: held.slice(0, until + 1),
    }),
  };
}
export type IncomeHolders = ReturnType<typeof beginHolders>;
