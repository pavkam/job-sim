/** Those who live here: what they have, whether they rent, what they fear, and what becomes of trust, theft and unrest. */
import { hash, random } from '../../random';
import { sharingHere } from '../sharedPay';
import { beginBenefits } from '../benefitsNow';
import { Distribution } from '../distribution';
import { beginEarnings } from '../earnings';
import type { Labour } from '../labour';
import type { PeopleNow, Work } from '../month';
import { beginSociety, infantsAt } from '../society';
import { FIFTHS, tenantsOf, type RentsByMonth } from '../tenants';
import { beginTheft } from '../theft';
import { beginWorry } from '../worry';
import type { Setting } from './setting';

/** `priceLevel`: prices without rents this month, 1 at the start. */
export function beginHouseholds(setting: Setting, labour: Labour, priceLevel: () => number) {
  const {
    country,
    scenario,
    taxonomy,
    abroad,
    effects,
    start,
    fact,
    months,
    total,
    gdp0,
    jobs0,
    working0,
    e,
    profits0,
    benefitsPart,
    ownedAbroad,
    ownedHere,
    ownersHave,
    paidOut,
    ownersSpending,
    societyAt,
    base,
    taxes,
    groupPay,
    groupMarketPay,
    book,
  } = setting;
  const {
    replaced,
    afterTax,
    averageAfterTax,
    supportPay,
    informal,
    informalEarned,
    support0,
    statePay,
    stateKept,
  } = labour;

  const benefitPay = afterTax.map(own => own * replaced);
  /** What someone gets who was on benefits before the shock. Today's rules hold for them, whatever the scenario says. */
  const benefitPayBefore = averageAfterTax * fact('benefit_replacement');
  const benefits = beginBenefits({
    atStart: base.welfareCost,
    benefitPay,
    supportPay,
    before: {
      onBenefits: start.onBenefits,
      benefitPay: benefitPayBefore,
      onSupport: support0,
      supportPay,
    },
    ...(scenario.policy === 'benefits' && { answered: people => people.paidOut }),
    part: benefitsPart,
  });
  /**
   * Under the new rules there are two gaps: with every dollar that owners here have, and as published figures count it, with the part
   * that is paid out. What was measured against published figures, such as unrest, goes by the second.
   */
  const theirs = ownersSpending && { atStart: ownersHave(), paidOut: paidOut() };
  const plan = setting.probe?.newRules?.sharing;
  const sharing = plan && sharingHere(setting.inputs, taxonomy.occupations, plan);
  const atFirst = {
    jobs: jobs0,
    pay: Float64Array.from(afterTax),
    onBenefits: new Float64Array(jobs0.length),
    benefitPay,
    benefitsBefore: start.onBenefits,
    benefitPayBefore,
    onSupport: support0,
    supportPay,
    noIncome: start.noIncome - support0,
    sharing: sharing ? 1 : effects.of('household_sharing'),
    ...(sharing && { families: sharing }),
    profitsSeen: ownersSpending ? 1 : effects.of('profits_in_inequality'),
    // Where companies belong to owners abroad, fewer owners live here, each as rich as elsewhere.
    owners: effects.of('owners_share') * total * ownedHere,
    payout: theirs
      ? theirs.paidOut * theirs.atStart
      : e.payout * ownedHere * Math.max(0, profits0 - taxes.profit),
  };
  const incomes = new Distribution(country, months, atFirst);
  const allIncomes =
    theirs && new Distribution(country, months, { ...atFirst, payout: theirs.atStart });

  const draw = random(hash(`${country.iso3} ${scenario.seed}`));

  const society = beginSociety(societyAt, e, {
    ...(setting.banks && { keptByBanks: setting.banks.kept }),
    start,
    benefitsPart: benefits.part,
    incomes,
    groupPay,
    afterTax,
    stateKept,
    total,
    months,
    gdp0,
    profits0,
    profitTax: taxes.profit,
    owners: { abroad: ownedAbroad, paidOut: e.paidAbroad },
    fromAbroad: abroad?.profitsReceived,
    ...(setting.holders && {
      holders: setting.holders,
      interestAbroad: () => abroad?.interestReceived,
    }),
    ...(theirs &&
      allIncomes && {
        owned: {
          allIncomes,
          paidOut: theirs.paidOut,
          have: () => Math.max(0, theirs.atStart + (ownersSpending?.have() ?? 0)),
        },
      }),
    draw,
    infants: infantsAt(
      indicator =>
        setting.inputs.whenKnown(indicator, 'no estimate of the change in infant deaths'),
      effects,
    ),
  });
  const earnings = beginEarnings({
    inputs: setting.inputs,
    benefitsPart: benefits.part,
    country,
    taxonomy,
    start,
    working0,
    groupPay,
    groupMarketPay,
    afterTax,
    benefitFloor: e.benefitFloor,
    supportPay,
    statePay,
    total,
    informal,
    informalEarned,
  });
  const tenants = tenantsOf(country, start, effects, setting.inputs);
  const rents: RentsByMonth | undefined = tenants && {
    fifths: FIFTHS.map(() => new Float64Array(months + 1).fill(1)),
    saved: new Float64Array(months + 1),
    landlordsLose: new Float64Array(months + 1),
    taxLost: new Float64Array(months + 1),
  };
  const { jobSavings, laidOff, market } = labour;
  const worry = beginWorry(effects, {
    ...(jobSavings && {
      reserve: (month: number, g: number, jobs: number, pay: number) =>
        jobSavings.save(month, g, jobs, laidOff[g]![month]!, pay),
    }),
    groupPay,
    payPart: start.payPart,
    stateKept,
    unemployment0: base.unemploymentRate,
    months,
  });
  const theft = beginTheft({
    perWithout: e.theft,
    fromCompanies0: base.crimeCost,
    fromInsurers0: base.insuranceLosses,
  });

  return {
    sharing,
    benefits,
    benefitPayBefore,
    incomes,
    society,
    earnings,
    tenants,
    rents,
    worry,
    theft,
    moveWorry: (month: number, now: PeopleNow): void => {
      jobSavings?.before(month, market);
      worry.step(month, now, book);
    },
    moveSociety: (month: number, work: Work, now: PeopleNow): void => {
      theft.step(month, work.without, book);
      society.step(month, work, now, book);
      if (tenants && rents) {
        tenants.step(incomes.incomes(month), priceLevel());
        const rent = tenants.now();
        rents.fifths.forEach((values, q) => (values[month] = rent.rents[q]!));
        rents.saved[month] = rent.saved;
        rents.landlordsLose[month] = rent.landlordsLose;
        rents.taxLost[month] = rent.taxLost;
      }
      if (!setting.probe?.linksOnly) {
        earnings.record(month, now);
      }
    },
  };
}
export type Households = ReturnType<typeof beginHouseholds>;
