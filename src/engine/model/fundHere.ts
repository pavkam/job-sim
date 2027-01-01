/** The treasury and its savings abroad. Only a recorded rule can move the budget's receipts. */
import type { RunFund } from '../../contract';
import type { ReadFacts } from './readFacts';
import { beginStateFund, type FundSetup } from './stateFund';
import { clamp } from './numbers';

export interface FundHere {
  readonly record: RunFund;
  settle(month: number, groundLost: number, otherDeficit: number): number;
  /** A smaller deposit or a larger withdrawal. No second export receipt. */
  releasedAbroad(month: number): number;
}

/** All flows are changes from the same fund without a shock. A country without a rule
 * may have financial assets, but they are not automatically available for its budget. */
export function fundHere(
  inputs: ReadFacts,
  gdp: number,
  ground: number,
  months: number,
): FundHere | undefined {
  const { optionalFact: at } = inputs;
  const incoming = ['all', 'above_price', 'surplus', 'none'].find(
    rule => at('swf_in_rule', rule) === 1,
  );
  if (!incoming || incoming === 'none') {
    return undefined;
  }
  const outgoing = ['return', 'shortfall', 'budget', 'loan', 'emergency', 'ceiling', 'need'].find(
    rule => at('swf_out_rule', rule) === 1,
  );
  const known = inputs.whenKnown('swf_assets_share_gdp', 'no fund balance available');
  if (known === undefined) {
    return undefined;
  }
  const size0 = gdp * Math.max(0, known);
  const abroad = clamp(inputs.or(0, 'swf_abroad_share'), 0, 1);
  const takesAll = incoming === 'all';
  const in0 = takesAll
    ? ground
    : incoming === 'surplus'
      ? gdp * Math.max(0, inputs.need('government_balance'))
      : 0;
  const withdrawal = at('swf_withdrawal_rate');
  // Where the law explicitly budgets the real return, use its own estimate.
  // Otherwise the local safe return is an assumption on unallocated assets.
  const earns =
    outgoing === 'return' && withdrawal !== undefined
      ? withdrawal
      : Math.max(0, inputs.or(0, 'safe_return'));
  function payouts(): FundSetup['givesOut'] {
    switch (outgoing) {
      case 'return': {
        const part = at('swf_return_share');
        if (withdrawal === undefined && part === undefined) {
          inputs.missing(
            'swf_withdrawal_rate',
            'no regular transfer without a rate or share of earnings',
          );
          return { rule: 'nothing' };
        }
        return { rule: 'part of fund', aYear: withdrawal ?? earns * part! };
      }
      case 'budget':
      case 'ceiling': {
        const ratio = inputs.whenKnown('swf_out_per_in', 'no change in discretionary transfers');
        if (ratio === undefined) {
          return { rule: 'nothing' };
        }
        return { rule: 'same sum', sum0: ratio * in0 };
      }
      case 'loan':
        return { rule: 'loans', aYear: earns, inAll: inputs.or(0, 'swf_loan_limit') };
      case 'shortfall':
      case 'need': {
        if (withdrawal === undefined) {
          inputs.missing('swf_withdrawal_rate', 'no draw without an observed limit');
          return { rule: 'nothing' };
        }
        return { rule: 'what is missing', part: 1, mostAYear: withdrawal };
      }
      case 'emergency':
        return { rule: 'nothing' };
      default:
        inputs.missing('swf_out_rule', 'no automatic withdrawal');
        return { rule: 'nothing' };
    }
  }
  const givesOut = payouts();
  const next = beginStateFund({
    size0,
    earns,
    takesIn: { rule: takesAll ? 'all' : 'left over', in0 },
    givesOut,
  });
  const line = () => new Float64Array(months + 1);
  const size = line();
  size[0] = size0;
  const record: RunFund = {
    abroad,
    rule: givesOut.rule,
    size,
    holdsLess: line(),
    goesInLess: line(),
    comesOutMore: line(),
    earnsLess: line(),
    budgetFeels: line(),
  };
  return {
    record,
    settle(month, groundLost, otherDeficit) {
      const news = next({ groundLost, budgetLacks: otherDeficit });
      record.size[month] = news.size;
      record.holdsLess[month] = news.holdsLess;
      record.goesInLess[month] = news.goesInLess;
      record.comesOutMore[month] = news.comesOutMore;
      record.earnsLess[month] = news.earnsLess;
      record.budgetFeels[month] = news.budgetFeels;
      return news.goesInLess + news.comesOutMore;
    },
    releasedAbroad: month => abroad * (record.goesInLess[month]! + record.comesOutMore[month]!),
  };
}
