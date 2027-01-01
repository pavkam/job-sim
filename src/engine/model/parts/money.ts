/** Prices, the bank that sets the rate, what the money is worth, and how buyers follow all that. */
import { factOf } from '../../../contract';
import { calmingOf } from '../calming';
import { ownCode, ownCurrency, type Currency } from '../currency';
import { beginDealings } from '../dealings';
import { inflationAim } from '../inflationAim';
import { beginKindPrices, budgetsOf } from '../kindPrices';
import { beginMoney, PASSED_WITHIN } from '../money';
import type { MoneyNow, Work } from '../month';
import { clamp, sumOf } from '../numbers';
import type { Output } from '../output';
import { beginPull, billedAtHome } from '../pull';
import { againstUsual } from '../usualOutput';
import { WAYS } from '../pricePath';
import type { Simulation } from '../simulation';
import type { State } from '../state';
import type { Households } from './households';
import type { Setting } from './setting';

/** What other parts did last month. Asked for late, since they run after money. */
export interface AfterMoney {
  readonly made: Pick<Output, 'savedPay' | 'savedBy' | 'gap' | 'unmade'>;
  readonly importsLost: State['importsLost'];
  /** A country like this one with money of its own, in which the same happens. */
  readonly alike: (currency: Currency) => Simulation;
}

export function beginPrices(
  setting: Setting,
  { society, tenants }: Households,
  { made, importsLost, alike }: AfterMoney,
) {
  const {
    country,
    scenario,
    taxonomy,
    definition,
    abroad,
    probe,
    effects,
    start,
    fact,
    months,
    gdp0,
    sectors,
    e,
    base,
    usualRise,
    kept,
    alone,
    ownIncome,
    book,
  } = setting;

  /** This month's, undefined before the first. */
  let last: MoneyNow | undefined;
  // Where FIGARO has no table, the share of all goods used that is made abroad stands in, as for machines.
  const madeAbroad = clamp(setting.inputs.or(1 - kept, 'consumption_import_share'), 0, 1);
  const budgets = budgetsOf(country, start, taxonomy, madeAbroad, tenants?.pay, setting.inputs);
  const kindPrices =
    budgets &&
    beginKindPrices(budgets, {
      sales: sectors.sales.map(share => share * gdp0),
      months,
      passOn: effects.of('cost_price_pass_through'),
      within: PASSED_WITHIN,
    });
  const moneyCode = ownCode(definition.money.currency);
  if (definition.money.currency.rate === undefined && !factOf(country, 'policy_rate')) {
    setting.inputs.missing(
      'policy_rate',
      'the rate of the currency area when available, otherwise no own rate',
    );
  }
  if (Object.keys(country.facts).some(key => key.startsWith('monetary_regime:union|none|'))) {
    setting.inputs.whenKnown('union_gdp_weight', 'no rate response from a shared bank');
  }
  const rateAbroad = setting.inputs.whenKnown(
    'policy_rate_abroad',
    'no comparison with an independent foreign rate',
  );
  const dealings = beginDealings({
    inputs: setting.inputs,
    country,
    start,
    e,
    effects,
    fact,
    currency: definition.money.currency,
    kept,
    alone,
    abroad,
    probe,
    told: () => currency.told(),
    // At settlement we know this month's output. The bank moved before
    // production, when only last month's missing orders were available.
    atSettlement: (month, normal) => {
      if (!normal) {
        return made.gap();
      }
      const output = made.unmade();
      return againstUsual(
        {
          ...output,
          people: -book.change('unemploymentRate', month) / (1 - base.unemploymentRate),
        },
        {
          people: book.part('employed', 'informal', month) / book.series.employed.baseline,
          sells: output.informal,
        },
      );
    },
    importsLost,
    profitsSent: () => society.profitsSent(),
    paidNormally:
      Math.max(0, setting.profits0 - setting.taxes.profit) * setting.ownedAbroad * e.paidAbroad,
    likeThis: () => alike(ownCurrency(rateAbroad ?? setting.inputs.or(0, 'policy_rate_abroad'))),
  });
  const { onePrice, wishedAbroad, bankAbroad, priceAbroad } = dealings;
  const byThePath = probe?.newRules?.moneys === 'by the path';
  if (byThePath && !probe?.newRules?.rate) {
    throw new Error(
      'What a money is worth goes by the path of the rate: turn on `rate` with `moneys`',
    );
  }
  if (probe?.newRules?.bankCounts === 'all idle' && !probe.newRules.hiring) {
    throw new Error(
      'A bank that counts all idle people cuts and raises by turns if nobody hires them: turn on `hiring` with `bankCounts`',
    );
  }
  if (probe?.newRules?.bankSees && !(probe.newRules.bankCounts && probe.newRules.hiring)) {
    throw new Error(
      'Who fell back on informal work comes back only where companies hire: turn on `hiring` and `bankCounts` with `bankSees`',
    );
  }
  const goal = probe?.newRules?.priceGoal;
  const currency = beginMoney(definition.money.currency, {
    ...(probe?.newRules?.trust && { aim: inflationAim(country, scenario.from, setting.inputs) }),
    ...(goal?.where === country.iso3 && { priceGoal: { by: goal.by, believed: goal.believed } }),
    abroad: () => abroad?.bank,
    effects,
    alone,
    gdp0,
    consumption0: start.consumption,
    investment0: start.investment,
    calming: probe?.others ? undefined : calmingOf(country, scenario.from, setting.inputs),
    ...(abroad === undefined &&
      !alone &&
      !probe?.others &&
      rateAbroad !== undefined && { rateAbroad, wishedAbroad, bankAbroad }),
    unemployment0: base.unemploymentRate,
    payShare: start.labourIncome / gdp0,
    usualRise,
    months,
    worth: dealings.worth,
    buysAbroad: dealings.buysAbroad,
    pricesApart: () => dealings.worthNow().pricesApart ?? 0,
    forInterest: () => {
      const { interest = 0, held = 0 } = dealings.worthNow();
      return interest + held;
    },
    // Read from the month before: output runs after money.
    savedPay: () => made.savedPay(),
    gap: () => made.gap(),
    ...(kindPrices && {
      inPrices: paySaved => kindPrices.save(made.savedBy(), paySaved / start.labourIncome),
    }),
    madeAtHome: 1 - (budgets?.all.abroad ?? madeAbroad),
    ...(tenants && {
      savedOnRent: () => tenants.now().saved / (budgets?.spending ?? start.consumption),
    }),
    ...(probe?.newRules?.rate && {
      expects: {
        ...WAYS[probe.newRules.rate],
        gapFades: fact('slump_months'),
      },
    }),
    ...(byThePath && { tradeMonths: effects.lag('trade_price_years') }),
    ...(probe?.newRules?.bankCounts && { unmade: () => made.unmade() }),
    seesInformal: probe?.newRules?.bankSees !== undefined,
    looksAhead: probe?.newRules?.bankPrices !== undefined,
    ...(setting.markets && { marketInflation: setting.markets.inflation }),
    ...(setting.shopPrices && { shopPrices: setting.shopPrices }),
    ...(probe?.pricesTimes !== undefined && { pricesTimes: probe.pricesTimes }),
  });
  const pull = beginPull(e, {
    kept,
    onePrice,
    billedAtHome: billedAtHome(country, moneyCode, setting.inputs),
    moved: abroad?.moved,
    // The world run compares the prices of all countries itself. In a run of one, others go through the same until their banks can do
    // what this one can't.
    ...(abroad === undefined && !alone && { priceAbroad }),
  });

  return {
    kindPrices,
    currency,
    dealings,
    pull,
    last: () => last,
    moveMoney: (month: number, work: Work): MoneyNow => {
      // Where who works alone has to follow the price of the places, buyers gain on what those sell too.
      const paySaved =
        ownIncome?.buyers === 'one price'
          ? (work.paySaved * start.labourIncome) / (start.labourIncome - sumOf(ownIncome.start))
          : work.paySaved;
      last = currency.step(month, ownIncome ? { ...work, paySaved } : work, book);
      kindPrices?.note(month, last.importsDearer);
      return last;
    },
  };
}
export type Prices = ReturnType<typeof beginPrices>;
