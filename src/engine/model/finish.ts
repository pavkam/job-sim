/** What a run hands out: whole people, series with their causes, and what lies beyond what anyone has seen. */
import {
  effectiveShares,
  GROUP_IDS,
  type WorkTaken,
  type Scenario,
  shareOut,
  type GroupId,
  type GroupSeries,
  type MetricId,
  type Run,
  type Series,
} from '../../contract';
import { allocation } from './named';
import { workerResidence } from './permitLoss';
import { townsOf } from './towns';
import { beyondLimits, beyondReal } from './beyond';
import { heldMoneyLacks } from './define';
import { sumOf } from './numbers';
import { splitOccupations } from './occupations';
import type { jobsPerSalesOf } from './rules';
import { alsoGone } from './stateStaff';
import { beyondSpans } from './spans';
import { tierSeries } from './tiers';
import type { Labour } from './labour';
import type { Companies } from './parts/companies';
import type { Homes } from './parts/homes';
import type { Households } from './parts/households';
import type { Prices } from './parts/money';
import type { Setting } from './parts/setting';

const GROUPS = GROUP_IDS.length;

/** The parts of a run, which keep what they did by month: index 0 is the start. */
/** Read the same capped annual curves as the labour market. A job saved by
 * shorter hours remains in the drawing but never counts as a dismissal. */
function workTaken(
  scenario: Scenario,
  jobs: Float64Array,
  employees: Float64Array,
  until: number,
): WorkTaken {
  const drawn = new Float64Array(until + 1);
  const alone = new Float64Array(until + 1);
  GROUP_IDS.forEach((id, g) => {
    const shares = effectiveShares(scenario, id, 'lost');
    let share = 0;
    for (let m = 1; m <= until; m++) {
      const year = Math.floor((m - 1) / 12);
      const inYear = shares[year]!;
      const month = ((m - 1) % 12) + 1;
      const here = jobs[g]! * (share + (inYear * month) / 12);
      drawn[m]! += here;
      alone[m]! += here * (1 - employees[g]!);
      if (month === 12) {
        share += inYear;
      }
    }
  });
  return { employees: employees.slice(), drawn, alone };
}

export interface Parts {
  readonly setting: Setting;
  readonly labour: Labour;
  readonly households: Households;
  readonly homes: Homes;
  readonly companies: Companies;
  readonly prices: Prices;
  readonly jobsPerSales: ReturnType<typeof jobsPerSalesOf>;
}

/** The run up to a month that is done. Only reads, and copies what it hands out before the end, so that the months can go on after it. */
export function finishRun(
  { setting, labour, households, companies, prices, homes, jobsPerSales }: Parts,
  until: number,
): Run {
  const {
    country,
    scenario,
    taxonomy,
    months,
    total,
    jobs0,
    sectors,
    employed,
    ownPay,
    ownAlike,
    doors,
    book,
    groupPay,
    groupMarketPay,
    stateActs,
    stateStaff,
  } = setting;
  const cannotPay = stateActs?.cannotPayFrom() ?? Infinity;
  const { ledger, longOut, informalOut, informalPay, hiring, ownOut, fellBackOut } = labour;
  const { incomes, society, rents } = households;
  const { sectorSales, sectorJobSales, tiers, tierSales } = companies;
  const { currency, kindPrices } = prices;
  const entries = until + 1;
  const cut = (values: Float64Array): Float64Array =>
    entries === values.length ? values : values.slice(0, entries);
  const cutSeries = (series: Series): Series => ({
    ...series,
    values: cut(series.values),
    causes: series.causes.map(cause => ({ ...cause, values: cut(cause.values) })),
  });
  const isWhole = until === months;
  const people = ledger.people.map(cut);
  const measured = isWhole
    ? book.series
    : (Object.fromEntries(
        Object.entries(book.series).map(([id, series]) => [id, cutSeries(series)]),
      ) as Record<MetricId, Series>);
  // The earlier split by purchaser is the complete account until a tax rate actually changes.
  // Leave the live book alone so that an early result cannot drop the causes of a later tax change.
  const atShop = (id: string) => id === 'changed' || id === 'duties';
  const taxesMove =
    setting.shopPrices &&
    measured.taxOnSpending.causes.some(c => atShop(c.id) && c.values.some(amount => amount !== 0));
  const withTax = taxesMove
    ? measured
    : {
        ...measured,
        taxOnSpending: {
          ...measured.taxOnSpending,
          causes: measured.taxOnSpending.causes.filter(c => !atShop(c.id)),
        },
        consumption: {
          ...measured.consumption,
          causes: measured.consumption.causes.filter(
            c => c.id !== 'shop' || c.values.some(amount => amount !== 0),
          ),
        },
      };
  const metrics = setting.probe?.newRules?.foreignLoans?.banks
    ? withTax
    : {
        ...withTax,
        bankLosses: {
          ...withTax.bankLosses,
          causes: withTax.bankLosses.causes.filter(c => c.id !== 'currency'),
        },
      };
  const informal = cut(informalOut);
  // Whole people by kind of business: the jobs of each group there, moved by its own sales
  const inSectors = sectorSales.map(() => new Float64Array(entries));
  const monthsDown = new Float64Array(sectors.count);
  for (let m = 0; m < entries; m++) {
    const weights = sectorJobSales.map((values, s) => {
      monthsDown[s] = values[m]! < 1 ? monthsDown[s]! + 1 : 0;
      let there = 0;
      for (let g = 0; g < GROUPS; g++) {
        if (jobs0[g]! > 0) {
          const here = sectors.jobs[s * GROUPS + g]!;
          there += (here * people[g]![m]!) / jobs0[g]!;
          if (employed) {
            // Who has an employer goes first, so a kind where few have one keeps more of its people.
            there += here * (1 - employed.losesMore(s, g)) * (1 - people[g]![m]! / jobs0[g]!);
          }
        }
      }
      if (hiring) {
        return Math.max(0, there + hiring.uneven[s]![m]!);
      }
      const places = doors?.jobsMoved(s, m);
      const moved = places
        ? places.byDoors + places.bySales
        : jobsPerSales(s, monthsDown[s]) * (values[m]! - 1) -
          alsoGone(jobsPerSales(s, monthsDown[s]), stateStaff.less(s, m));
      return Math.max(0, there) * Math.max(0, 1 + moved);
    });
    shareOut(weights, metrics.employed.values[m]!).forEach(
      (count, s) =>
        (inSectors[s]![m] = allocation(metrics.employed.values[m]!, weights, s, count, m)),
    );
  }
  const plain = (values: Float64Array): Series => ({ values, baseline: values[0]!, causes: [] });
  const ownWork = ownPay &&
    employed && {
      people: sumOf(employed.forThemselves),
      ...(setting.ownIncome && { workTaken: workTaken(scenario, jobs0, employed.ofGroup, until) }),
      ...((setting.ownLeaves || setting.starting) && { still: cut(labour.aloneOut) }),
      earned: plain(cut(ownOut)),
      employees: plain(
        cut(ownOut).map((own, m) => metrics.labourIncome.values[m]! - own - fellBackOut[m]!),
      ),
      fellBack: plain(cut(fellBackOut)),
      alike: ownAlike,
    };
  const baseMoney = currency.finish?.();
  const all =
    baseMoney && setting.markets
      ? { ...baseMoney, priceLevel: setting.markets.prices(baseMoney.priceLevel) }
      : baseMoney;
  const kinds = all && kindPrices?.finish(all.priceLevel, all.costLevel);
  const rules = setting.probe?.newRules;
  const missing =
    rules?.heldClose || rules?.plans || rules?.bankWatches
      ? heldMoneyLacks(country, rules.bankWatches !== undefined, rules.heldClose !== undefined)
      : [];
  const money = all && {
    ...all,
    ...(missing.length && { missing }),
    ...(all.policyRate && { policyRate: cutSeries(all.policyRate) }),
    priceLevel: cutSeries(all.priceLevel),
    costLevel: cut(all.costLevel),
    homePrice: cut(all.homePrice),
    worth: cut(all.worth),
    ...(kinds && {
      kinds: {
        necessities: cutSeries(kinds.necessities),
        goods: cutSeries(kinds.goods),
        services: cutSeries(kinds.services),
        ...(kinds.homes && { homes: cutSeries(kinds.homes) }),
      },
    }),
  };
  const pieces = { metrics, informal, total, ...(money && { money }) };
  const beyond = beyondReal(pieces);
  const beyondAll = beyondLimits(pieces);
  const beyondStudies = beyondSpans(pieces);
  const factGaps = setting.inputs.gaps();
  return {
    scenario,
    months: until,
    ...(factGaps.length && { factGaps }),
    ...(setting.abroad?.recipients && { recipients: setting.abroad.recipients }),
    total,
    people,
    flows: ledger.flows().map(flow => ({ ...flow, people: cut(flow.people) })),
    metrics,
    groups: Object.fromEntries(
      GROUP_IDS.map((id, g) => [
        id,
        { pay: cut(groupPay[g]!), marketPay: cut(groupMarketPay[g]!) } satisfies GroupSeries,
      ]),
    ) as Record<GroupId, GroupSeries>,
    ...(households.sharing && { sharing: households.sharing }),
    ...(setting.migration && { migration: setting.migration.told(until) }),
    ...(rules?.permitCases && {
      permitCases: rules.permitCases
        .filter(item => item.iso3 === country.iso3)
        .map(workerResidence),
    }),
    ...(labour.entrants && { entrants: labour.entrants.told(until) }),
    ...(setting.partners && { partners: setting.partners.told(until, setting.income) }),
    ...(setting.probe?.newRules?.towns && {
      towns: townsOf({
        plan: setting.probe.newRules.towns,
        start: setting.start,
        taxonomy,
        employment: inSectors,
        sales: sectorSales,
        pay: groupMarketPay,
        metrics,
      }),
    }),
    fifths: incomes.fifths.map(cut),
    ...(society.giniAll && { giniAll: cutSeries(society.giniAll) }),
    ...(setting.loansHere && {
      interestMoved: {
        paid: Object.fromEntries(
          Object.entries(setting.loansHere.interest.paid).map(([id, values]) => [id, cut(values)]),
        ),
        got: { lenders: cut(setting.loansHere.interest.got.lenders) },
      },
    }),
    ...(setting.start.farms && { farms: setting.start.farms }),
    ...(ownWork && { ownWork }),
    ...(setting.fund && {
      fund: {
        ...setting.fund.record,
        size: cut(setting.fund.record.size),
        holdsLess: cut(setting.fund.record.holdsLess),
        goesInLess: cut(setting.fund.record.goesInLess),
        comesOutMore: cut(setting.fund.record.comesOutMore),
        earnsLess: cut(setting.fund.record.earnsLess),
        budgetFeels: cut(setting.fund.record.budgetFeels),
      },
    }),
    ...(prices.goods &&
      setting.abroad?.materials && {
        materials: {
          prices: {
            fuel: cut(Float64Array.from(setting.abroad.materials.prices.fuel)),
            metals: cut(Float64Array.from(setting.abroad.materials.prices.metals)),
            food: cut(Float64Array.from(setting.abroad.materials.prices.food)),
          },
          net: cut(prices.goods.net),
          stateLoses: cut(prices.goods.stateLoses),
          makersLose: cut(prices.goods.makersLose),
          usersSave: cut(prices.goods.usersSave),
          householdsSave: cut(prices.goods.householdsSave),
        },
      }),
    ...(setting.childCareMissing && {
      childCare: {
        ...setting.childCare?.told(until),
        ...(setting.childCare && doors && { open: doors.childCareOpen(until) }),
        missing: setting.childCareMissing,
      },
    }),
    ...(doors && { places: doors.told(until) }),
    ...(labour.jobSavings && { jobSavings: labour.jobSavings.told(until) }),
    ...(setting.homeMarket && { housing: setting.homeMarket.told(until) }),
    ...(setting.holders && { distributions: setting.holders.told(until) }),
    ...(homes.repayment && { privateLoans: homes.repayment.told(until) }),
    ...(setting.banks && { banks: setting.banks.told(until) }),
    ...(setting.markets && { markets: setting.markets.told(until) }),
    ...(stateActs && { state: cannotPay <= until ? { cannotPayFrom: cannotPay } : {} }),
    ...(setting.ownHere && {
      owned: {
        owned: cut(setting.ownHere.run.owned),
        inCompanies: cut(setting.ownHere.run.inCompanies),
        inHomes: cut(setting.ownHere.run.inHomes),
        byState: cut(setting.ownHere.run.byState),
      },
    }),
    ...(setting.ownersHere && {
      ownersMoved: {
        spending: cut(setting.ownersHere.run.spending),
        awayAtEnd: cut(setting.ownersHere.run.awayAtEnd),
        missing: setting.ownersHere.run.missing,
      },
    }),
    ...(rents && {
      rents: {
        fifths: rents.fifths.map(cut),
        saved: cut(rents.saved),
        landlordsLose: cut(rents.landlordsLose),
        taxLost: cut(rents.taxLost),
      },
    }),
    unrest: society.unrest
      .filter(({ from }) => from <= until)
      .map(({ from, to }) => ({ from, to: Math.min(to, until) })),
    unrestRange: { low: cut(society.unrestRange.low), high: cut(society.unrestRange.high) },
    longOut: cut(longOut),
    ...(labour.skillLoss && { skillLoss: cut(labour.skillLoss) }),
    informal,
    ...(labour.fromInformal && {
      fromInformal: {
        seeking: cut(labour.fromInformal.seeking),
        hired: cut(labour.fromInformal.hired),
      },
    }),
    informalPay: cut(informalPay),
    occupations: splitOccupations(country, taxonomy, people, scenario, employed?.ofGroup),
    customers: {
      changes: companies.changes.map(cut),
      orders: companies.orders.map(cut),
      // The starting arrays may be cached for another run. A worker can hand out only its own copies.
      perDollar: setting.start.byBuyer.map(row => row.slice()),
      nearJobs: setting.start.byBuyer.map(row =>
        Float64Array.from(jobs0, (total, g) =>
          total > 0
            ? row.reduce((sum, part, s) => sum + part * (sectors.jobs[s * GROUPS + g]! / total), 0)
            : 0,
        ),
      ),
    },
    sectors: taxonomy.sectors.map(({ id }, s) => {
      const t = tiers.findIndex(({ sector }) => sector === s);
      const [tier, its] = [tiers[t], tierSales[t]];
      return {
        id,
        sales: cut(sectorSales[s]!),
        ...(tier &&
          its && {
            tiers: {
              basic: tierSeries(tier, true, its.basic, cut, companies.orders[s]!, sectorSales[s]!),
              higher: tierSeries(
                tier,
                false,
                its.higher,
                cut,
                companies.orders[s]!,
                sectorSales[s]!,
              ),
            },
          }),
        people: inSectors[s]!,
      };
    }),
    ...(beyond && { beyond }),
    ...(beyondAll.length > 0 && { beyondAll }),
    ...(beyondStudies.length > 0 && { beyondStudies }),
    ...(money && { money }),
    ...(sectors.oversold && { exportsOversold: sectors.oversold }),
  };
}
