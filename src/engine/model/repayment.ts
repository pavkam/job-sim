/** A missed payment is what remains due after meeting basic needs and drawing down available savings. */
import { byMoneys, sharesOf, type ByMoney } from './claims';
import { ownCode } from './currency';
import type { Labour } from './labour';
import { basicNeeds } from './jobSavings';
import { clamp } from './numbers';
import type { Setting } from './parts/setting';

/** Bank assets (including the loans above) and funding in foreign currencies, as fractions of GDP.
 * The reported country total includes all sectors, so it cannot identify either number for banks. */
export interface BankPosition {
  readonly assets: number;
  readonly funding: number;
  /** Share of the net open position hedged. */
  readonly covered: number;
}
export interface ForeignLoans {
  readonly banks?: BankPosition;
  /** Fraction of debt in foreign currency matched by earnings in the same currency. */
  readonly households: number;
  readonly companies: number;
}

/** An outstanding balance is revalued each month. Only the difference from last month reaches capital. */
export function bankExchange(position: BankPosition, gdp: number, months: number) {
  const { assets, funding, covered } = position;
  if (![assets, funding, covered].every(n => Number.isFinite(n) && n >= 0) || covered > 1) {
    throw new Error(
      'Foreign assets and funding must be nonnegative and hedge coverage between zero and one',
    );
  }
  const owe = new Float64Array(months + 1);
  const hold = new Float64Array(months + 1);
  const net = new Float64Array(months + 1);
  const loss = new Float64Array(months + 1);
  return {
    step(month: number, change: number) {
      owe[month] = gdp * funding * change;
      hold[month] = gdp * assets * change;
      net[month] = (owe[month] - hold[month]) * (1 - covered);
      loss[month] = net[month] - net[month - 1]!;
    },
    loss: (month: number) => loss[month]!,
    told: (until: number) => ({
      owed: owe.slice(0, until + 1),
      held: hold.slice(0, until + 1),
      net: net.slice(0, until + 1),
      loss: loss.slice(0, until + 1),
    }),
  };
}

/** All terms in months of the borrower's ordinary net income. Reserves belong to this borrower alone. */
export function settleBill(income: number, needs: number, due: number, cash: number) {
  const balance = income + cash - needs - due;
  return {
    cash: Math.min(cash, Math.max(0, balance)),
    missed: due > 0 ? clamp(-balance / due, 0, 1) : 0,
  };
}

/** The currency of private bank loans is seldom published. Use the foreign-currency mix of all debt, excluding home money. */
export function revalued(mix: ByMoney, now: ByMoney): number {
  const part = mix.dollar + mix.euro + mix.other;
  return part > 0 ? byMoneys(mix, now) / part : now.other - now.own;
}

/** Extra failures due to the larger bill only. A company that could not meet the old bill cannot fail twice. */
export function extraUnpaid(income: number, due: number, change: number): number {
  if (due <= 0 || change <= 0) {
    return 0;
  }
  return clamp((due * (1 + change) - Math.max(income, due)) / (due * (1 + change)), 0, 1);
}

interface Spells {
  readonly covered: Float64Array;
  readonly others: Float64Array;
  readonly months: number;
  readonly paid: Float64Array;
  readonly supported: number;
}

export function balances(savings: number) {
  const buckets = new Map<number, Float64Array>();
  return (
    key: number,
    d: number,
    months: number,
    earnings: number,
    needs: number,
    due: number,
    extra: number,
  ): number => {
    let cash = buckets.get(key);
    if (!cash) {
      cash = new Float64Array(months).fill(savings);
      buckets.set(key, cash);
    }
    // The labour market ages spells before bills are paid. A new spell is in bin one.
    const before = d === 1 ? savings + extra : cash[d - 1]!;
    const bill = settleBill(earnings, needs, due, before);
    cash[d] = bill.cash;
    return bill.missed;
  };
}

function householdsAt(setting: Setting, labour: Labour, service: number) {
  const { inputs, working0 } = setting;
  const basics = basicNeeds(inputs, working0);
  const savings = inputs.need('savings_months');
  const bill = balances(savings);
  const total = labour.afterTax.reduce((sum, pay, g) => sum + pay * setting.jobs0[g]!, 0);
  const employedCash = new Float64Array(labour.afterTax.length).fill(savings);
  return (month: number, higher: number, payLost: number): number => {
    const spells: Spells = labour.spells();
    const still = setting.benefitsPart(month);
    let missed = 0;
    for (const [g, pay] of labour.afterTax.entries()) {
      if (pay <= 0) {
        continue;
      }
      // The initial payment is affordable by construction. Do not turn pre-existing hardship into a new default.
      const needs = Math.min(Math.max(0, 1 - service), basics / pay);
      const due = service * Math.max(0, 1 + higher);
      const support = Math.min(1, labour.supportPay / pay) * still;
      const spent = settleBill(1 - payLost, needs, due, employedCash[g]!);
      employedCash[g] = spent.cash;
      const extra = labour.jobSavings?.extra(g, month) ?? 0;
      let seeking = 0;
      for (let d = spells.months - 1; d >= 1; d--) {
        const at = g * spells.months + d;
        const covered = spells.covered[at]!;
        const others = spells.others[at]!;
        seeking += covered + others;
        for (let status = 0; status < 4; status++) {
          const withRight = status >= 2;
          const helped = status % 2 === 1;
          const entitled = withRight ? spells.paid[d]! : 0;
          const has =
            entitled * (labour.payments?.rateAt(d) ?? labour.rate) * still +
            (helped ? (1 - entitled) * support : 0);
          const unpaid = bill(g * 4 + status, d, spells.months, has, needs, due, extra);
          const people =
            (withRight ? covered : others) * (helped ? spells.supported : 1 - spells.supported);
          missed += people * pay * unpaid;
        }
      }
      missed += Math.max(0, setting.jobs0[g]! - seeking) * pay * spent.missed;
    }
    return total > 0 ? clamp(missed / total, 0, 1) : 0;
  };
}

export function beginRepayment(setting: Setting, labour: Labour) {
  const { country, definition, probe, inputs, months, debts, gdp0, profits0 } = setting;
  const foreign = probe?.newRules?.foreignLoans;
  const bySavings = probe?.newRules?.arrears;
  if (!foreign && !bySavings) {
    return undefined;
  }
  if (
    foreign &&
    ![foreign.households, foreign.companies].every(share => share >= 0 && share <= 1)
  ) {
    throw new Error('The share of loans matched by foreign earnings must be between zero and one');
  }
  if (foreign?.banks && !setting.banks) {
    throw new Error('A bank currency position needs the lending rule and its capital account');
  }
  const banks = foreign?.banks && bankExchange(foreign.banks, gdp0, months);
  const mix =
    foreign &&
    sharesOf(country, 'foreign_debt_in_currency', ownCode(definition.money.currency), inputs);
  const owes = (who: 'households' | 'companies') =>
    foreign ? clamp(inputs.or(0, 'loans_in_foreign_currency_by_borrower', who), 0, 1) : 0;
  const firms = owes('companies');
  const people = owes('households');
  const exposed = people * (1 - (foreign?.households ?? 0));
  const companies = inputs.or(0, 'bank_loans_companies') * gdp0;
  const services =
    bySavings || people ? inputs.optionalFact('household_debt_service_ratio') : undefined;
  const companyService = firms ? inputs.or(0, 'company_debt_service_ratio') : 0;
  const observed = services !== undefined && inputs.optionalFact('poverty_line') !== undefined;
  if ((bySavings || people) && !observed) {
    inputs.missing(
      services === undefined ? 'household_debt_service_ratio' : 'poverty_line',
      'defaults by income lost',
    );
  }
  const domestic =
    observed && (bySavings || exposed) ? householdsAt(setting, labour, services) : undefined;
  const inForeign = observed && exposed ? householdsAt(setting, labour, services) : undefined;
  const line = () => new Float64Array(months + 1);
  const householdsOwe = line(),
    companiesOwe = line(),
    unpaid = line(),
    missed = line(),
    foreignMissed = line();
  return {
    step(month: number, now: ByMoney, payLost: number) {
      const change = mix ? revalued(mix, now) : 0;
      banks?.step(month, change);
      householdsOwe[month] = (debts.homes + debts.other) * people * change;
      companiesOwe[month] = companies * firms * change;
      const income =
        profits0 > 0 ? Math.max(0, 1 + setting.book.change('profits', month - 1) / profits0) : 1;
      // Landlord loans fail through office vacancy. A settled debt cannot also miss this month's instalment.
      const failed = Math.max(
        0,
        setting.doors?.lostThisMonth(month, setting.probe?.newRules?.lending?.first ?? 'lenders') ??
          0,
      );
      const stillOwed = Math.max(
        0,
        companies - debts.offices - (setting.e.bankLoss > 0 ? failed / setting.e.bankLoss : 0),
      );
      unpaid[month] =
        stillOwed *
        firms *
        (1 - (foreign?.companies ?? 0)) *
        extraUnpaid(income, companyService, change);
      const here = domestic?.(month, 0, payLost);
      missed[month] = here ?? 0;
      if (inForeign) {
        const there = inForeign(month, change, payLost);
        foreignMissed[month] =
          exposed * (bySavings ? there - (here ?? 0) : Math.max(0, there - (here ?? 0)));
      }
    },
    home: (month: number) => (domestic && bySavings ? missed[month] : undefined),
    foreign: (month: number) => foreignMissed[month]!,
    business: (month: number) => unpaid[month]!,
    exchange: (month: number) => banks?.loss(month) ?? 0,
    told: (until: number) => ({
      ...(banks && { banks: banks.told(until) }),
      householdsOwe: householdsOwe.slice(0, until + 1),
      companiesOwe: companiesOwe.slice(0, until + 1),
      unpaid: unpaid.slice(0, until + 1),
      missed: missed.slice(0, until + 1),
      foreignMissed: foreignMissed.slice(0, until + 1),
    }),
  };
}
