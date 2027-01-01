/** Who buys what, and what companies make, invest and sell. */
import { BAND_IDS, GROUP_IDS } from '../../../contract';
import { capitalPerPlaceOf } from '../capitalPerPlace';
import { beginBenefitsSpending } from '../benefitsNow';
import { beginComesOnce } from '../comesOnce';
import { beginDemand } from '../demand';
import { industriesOf } from '../industries';
import type { Labour } from '../labour';
import { machineCostOf } from '../machines';
import { EVERYONE, type MoneyNow, type PeopleNow, type Wanted, type Work } from '../month';
import { clamp, sumOf } from '../numbers';
import { BUYERS } from '../month';
import { beginOutput } from '../output';
import { paidBefore } from '../paidBefore';
import { tierSalesOf, tiersOf } from '../tiers';
import { beginWorkersSpending } from '../workersSpending';
import type { Households } from './households';
import type { Prices } from './money';
import type { Setting } from './setting';

export function beginCompanies(
  setting: Setting,
  labour: Labour,
  { pull, dealings, raw, rawOrders }: Pick<Prices, 'pull' | 'dealings' | 'raw' | 'rawOrders'>,
  {
    benefits,
    benefitPayBefore,
    theft,
  }: Pick<Households, 'benefits' | 'benefitPayBefore' | 'theft'>,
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
    income,
    gdp0,
    sectors,
    jobs0,
    working0,
    e,
    ownedAbroad,
    profits0,
    kept,
    missing,
    stateCut,
    stateActs,
    spentOfLasting,
    ownersSpending,
    ownHere,
    loansHere,
    ownersHere,
    employed,
    doors,
    stateStaff,
    childCare,
    byPeople,
    book,
  } = setting;
  const {
    shock,
    lostToSales,
    filled,
    filledPay,
    sales,
    jobSales,
    hiring,
    left,
    newJobs,
    statePay,
  } = labour;
  const { supportPay, support0 } = labour;
  if ((probe?.newRules?.investment ?? loansHere) && !probe?.newRules?.rate) {
    throw new Error(
      'What capital and loans cost goes by the path of the rate: turn on `rate` with `investment` and `interest`',
    );
  }

  if (ownersHere && !(probe?.newRules?.rate && loansHere)) {
    throw new Error(
      'What owners spend goes by the path of the rate, and without `interest` the old line would move the same spending: turn on `rate` and `interest` with `owners`',
    );
  }

  const sectorSales = Array.from({ length: sectors.count }, () =>
    new Float64Array(months + 1).fill(1),
  );
  const orders = sectorSales.map(values => values.slice());
  const changes = Array.from({ length: BUYERS }, () => new Float64Array(months + 1));
  const sectorJobSales = Array.from({ length: sectors.count }, () =>
    new Float64Array(months + 1).fill(1),
  );
  const tiers = tiersOf(
    taxonomy.sectors.map(({ id }) => id),
    effects,
  );
  const tierSales = tiers.map(() => ({ basic: tierSalesOf(months), higher: tierSalesOf(months) }));

  const spentOfMore =
    GROUP_IDS.reduce((sum, _, g) => sum + jobs0[g]! * start.mpc[g]!, 0) / working0;

  const production = beginOutput({
    ...(rawOrders && { rawOrders, raw }),
    markets: setting.markets,
    buysAbroad: dealings.buysAbroad,
    byCapital: !!setting.banks,
    start,
    sectors,
    industries: industriesOf(
      taxonomy.sectors.map(({ id }) => id),
      definition.industries,
      byPeople,
    ),
    gdp0,
    income,
    jobs0,
    shock,
    filled,
    filledPay,
    ...(setting.partners && { extraTime: setting.partners.timePay }),
    lostToSales,
    sales,
    sectorSales,
    changes,
    orders,
    tiers,
    tierSales,
    jobSales,
    hiring,
    stateStaff,
    left,
    newJobs,
    placesOpen: doors !== undefined,
    shiftedOrders: setting.starting?.cheaper?.orders,
    sectorJobSales,
    outputKept: scenario.outputKept,
    lostFrom: probe?.lostFrom,
    employed,
    machineCost: machineCostOf(
      scenario,
      effects.of('automation_cost_share_robots'),
      effects.of('automation_cost_share_ai'),
    ),
    // Software and computer services, computers and machines: what of them is bought abroad (FIGARO).
    // Where FIGARO has no row (or a test country lacks it), the import share of all that is bought here.
    machinesImported: clamp(setting.inputs.or(1 - kept, 'machine_import_share'), 0, 1),
    statePay,
    cheaperHiring: scenario.policy === 'cheaperHiring',
    buysTraining: scenario.policy === 'training',
    stateCut,
    childCare,
  });
  const takesOfProfit = profits0 > 0 ? start.taxes.profit / profits0 : 0;
  const demand = beginDemand(e, {
    ...(setting.shopPrices && { shopPrices: setting.shopPrices }),
    ...(setting.homeMarket && { homeMarket: setting.homeMarket }),
    ...(setting.holders && { holders: setting.holders }),
    ...(setting.banks && { banks: setting.banks }),
    healthPerIll: setting.healthPerIll,
    policing: setting.policing,
    theftRise: () => theft.rise(),
    start,
    gdp0,
    spentOfMore,
    spentByPoorest: effects.ofBand('mpc_by_band', BAND_IDS[0]),
    ownedAbroad,
    abroad,
    missing,
    pull,
    sectorSales,
    capitalPerValueAdded: taxonomy.sectors.map(({ id }) => fact('capital_per_value_added', id)),
    capitalToGdp: fact('business_capital_to_gdp'),
    stateInvests: fact('state_investment_share_gdp'),
    stateItself: taxonomy.sectors.findIndex(({ id }) => id === 'public_admin'),
    // Only with hiring, since jobs then follow those orders too, and all of it swings together.
    ordersEnd: hiring !== undefined,
    ...(spentOfLasting && {
      workersSpending: beginWorkersSpending({
        learnMonths: fact('slump_months'),
        ofLasting: spentOfLasting.workers,
        ofPassing: start.mpc,
      }),
      ownersSpending,
    }),
    ...((probe?.benefitsLower ?? stateActs) && {
      byBenefits: beginBenefitsSpending({
        less: (month, now) => benefits.now(month, now).less,
        learnMonths: fact('slump_months'),
        ofLasting: spentOfLasting?.fromState,
        ofPassing: start.mpc,
      }),
    }),
    ownHere,
    takesOfProfit,
    // Who owns what is built saves up for it. Without that book, what a company keeps to build is no income of its owners at all.
    ...(ownHere &&
      hiring && {
        comesOnce: beginComesOnce({
          sectors,
          gdp: gdp0,
          takes: {
            pay: start.taxOnPay,
            profit: takesOfProfit,
            spending: start.consumption > 0 ? start.taxes.consumption / start.consumption : 0,
          },
          everyone: start.byBuyer[EVERYONE]!,
          spentAtOnce: sumOf(start.mpc) / start.mpc.length,
        }),
      }),
    ...(loansHere && { byLoans: loansHere.spend }),
    ...(ownersHere && { byOwning: ownersHere.spend }),
    ...(probe?.newRules?.investment && {
      capitalPerPlace: (wear: number) =>
        capitalPerPlaceOf(country, effects, start.labourIncome / gdp0, wear, setting.inputs),
    }),
    ...(probe?.newRules?.endedBenefits && {
      paidBefore: ({ before }: PeopleNow) =>
        paidBefore(before, {
          onBenefits: start.onBenefits,
          benefitPay: benefitPayBefore,
          onSupport: support0,
          supportPay,
        }),
    }),
  });

  return {
    changes,
    orders,
    sectorSales,
    sectorJobSales,
    tiers,
    tierSales,
    production,
    askFor: (
      month: number,
      work: Work,
      badLoans: number,
      money: MoneyNow,
      now: PeopleNow,
    ): Wanted => demand.askFor(month, work, badLoans, money, now, book),
    makeAndSell: (month: number, wanted: Wanted, now: PeopleNow): void => {
      production.step(month, wanted, now, book, lost =>
        dealings.gain(wanted.lostAbroad, pull.onBills(), lost),
      );
      const stock = setting.homeMarket?.building;
      if (stock) {
        const newAtStart = sectors.building[0]! * gdp0;
        const delivered = Math.max(0, book.series.investment.values[month]!);
        const shortage =
          book.part('investment', 'shortage', month) + book.part('investment', 'unrest', month);
        const asked = delivered - shortage;
        const fill = asked > 0 ? Math.min(1, delivered / asked) : 0;
        stock.deliver((newAtStart + wanted.byHomesNew + wanted.byBanksHomes) * fill - newAtStart);
      }
    },
  };
}
export type Companies = ReturnType<typeof beginCompanies>;
