/**
 * The model, month by month. docs/model/month.md describes it in plain words, in the same order; the blocks are in
 * month.ts (the order), society.ts, state.ts and demand.ts.
 * People are worked out in fractions and handed to the Ledger, which moves whole people. Money is a yearly rate.
 */
import {
  yearCount,
  type Country,
  type Progress,
  type Run,
  type Scenario,
  type Taxonomy,
} from '../../contract';
import type { PackedEffect } from '../files';
import { readEffects, type Effects } from './effects';
import { byItsPlan } from './currency';
import { definitionOf, type CountryDefinition } from './define';
import { jobsPerSalesOf } from './rules';
import { runMonth, type Stages, type Work } from './month';
import { sumOf } from './numbers';
import { soldByNewcomers, withNewcomers } from './informal';
import { beginLabour } from './labour';
import { prepare, type Start } from './start';
import type { Pace } from '../pace';
import { finishRun } from './finish';
import type { Abroad, Probe, Simulation } from './simulation';
import { beginCompanies } from './parts/companies';
import { beginHomes } from './parts/homes';
import { beginHouseholds } from './parts/households';
import { beginPrices } from './parts/money';
import { peopleNow } from './parts/peopleNow';
import { settingOf } from './parts/setting';
import { beginStateBooks } from './parts/state';

/** The run of a country on its own, with what people earn. */
function finishAlone(simulation: Simulation): Run {
  const run = simulation.finish();
  const earn = simulation.earn(run);
  return earn === undefined ? run : { ...run, earn };
}

export function simulate(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
  abroad?: Abroad,
  report?: (progress: Progress) => void,
  probe?: Probe,
): Run {
  const simulation = beginRun(country, scenario, records, taxonomy, abroad, probe);
  const months = yearCount(scenario) * 12;
  for (let month = 1; month <= months; month++) {
    simulation.step(month);
    if (month % 3 === 0) {
      report?.({ part: month / months, doing: 'months', done: month, of: months });
    }
  }
  return finishAlone(simulation);
}

/** The same without what people earn, for ranges: they run a country a hundred times and read none of it. */
export function simulateForRange(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
  abroad?: Abroad,
): Run {
  const simulation = beginRun(country, scenario, records, taxonomy, abroad);
  const months = yearCount(scenario) * 12;
  for (let month = 1; month <= months; month++) {
    simulation.step(month);
  }
  return simulation.finish();
}

/** The same, pausing now and then for the worker's messages, so that a cancel stops it there. */
export async function simulatePaced(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
  report: (progress: Progress) => void,
  pace: Pace,
  abroad?: Abroad,
): Promise<Run> {
  const simulation = beginRun(country, scenario, records, taxonomy, abroad);
  const months = yearCount(scenario) * 12;
  for (let month = 1; month <= months; month++) {
    simulation.step(month);
    await pace(1);
    if (month % 3 === 0) {
      report({ part: month / months, doing: 'months', done: month, of: months });
    }
  }
  return finishAlone(simulation);
}

interface Prepared {
  readonly effects: Effects;
  readonly start: Start;
}
const prepared = new WeakMap<Country, WeakMap<readonly PackedEffect[], Prepared>>();

/** What doesn't depend on the scenario, worked out once for a country and a set of effects. A run only reads it. */
function preparedFor(
  country: Country,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
): Prepared {
  const own = prepared.get(country) ?? new WeakMap<readonly PackedEffect[], Prepared>();
  prepared.set(country, own);
  const found = own.get(records);
  if (found !== undefined) {
    return found;
  }
  const effects = readEffects(records, country);
  const made = { effects, start: prepare(country, effects, taxonomy) };
  own.set(records, made);
  return made;
}

export function beginRun(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
  abroad?: Abroad,
  probe?: Probe,
  // How this economy is put together: the standard rules, but where the country's facts or its own definition say otherwise.
  given: CountryDefinition = definitionOf(country),
): Simulation {
  if (country.cannotRun) {
    throw new Error(
      `Nobody has counted the people at work in ${country.name}, so nothing can be simulated`,
    );
  }
  const currency = byItsPlan(
    given.money.currency,
    probe?.newRules?.plans,
    probe?.newRules?.heldClose !== undefined,
    probe?.newRules?.bankWatches !== undefined,
  );
  const definition = { ...given, money: { ...given.money, currency } };
  const farms = probe?.newRules?.farms;
  if (farms && !(probe?.newRules?.ownWork && probe.newRules.ownEarns)) {
    throw new Error('Farms need ownWork and ownEarns');
  }
  const standard = farms ? undefined : preparedFor(country, records, taxonomy);
  const effects = standard?.effects ?? readEffects(records, country);
  const start = standard?.start ?? prepare(country, effects, taxonomy, farms);
  const setting = settingOf({
    country,
    scenario,
    taxonomy,
    definition,
    effects,
    start,
    abroad,
    probe,
  });
  const { months, e, employed, ownIncome } = setting;
  const perSales = jobsPerSalesOf(
    e,
    taxonomy.sectors.map(({ id }) => id),
  );
  const jobsPerSales: typeof perSales = employed
    ? (s, monthsDown) => employed.ofKind[s]! * perSales(s, monthsDown)
    : perSales;
  const labour = beginLabour({
    linksOnly: !!probe?.linksOnly,
    entrants: probe?.newRules?.entrants,
    priceFixedWork: !!probe?.newRules?.plans,
    ...setting,
    jobsPerSales,
    // Last month's: money runs after the labour market. The same pay buys 1/P - 1 more where prices are P of what they were.
    pricesFell: () => 1 / (prices.last()?.costLevel ?? 1) - 1,
  });

  const households = beginHouseholds(setting, labour, () => prices.last()?.priceLevel ?? 1);
  // Money runs before companies and the state, so it reads what they did the month before.
  const prices = beginPrices(setting, households, {
    made: {
      savedPay: () =>
        ownIncome
          ? sumOf(ownIncome.forBuyers(companies.production.savedBy()))
          : companies.production.savedPay(),
      savedBy: () => {
        const saved = companies.production.savedBy();
        return ownIncome ? ownIncome.forBuyers(saved) : saved;
      },
      gap: () => companies.production.gap(),
      unmade: () => companies.production.unmade(),
    },
    importsLost: () => books.state.importsLost(),
    alike: currency =>
      beginRun(
        country,
        scenario,
        records,
        taxonomy,
        undefined,
        { ...probe, others: true },
        { ...definition, money: { ...definition.money, currency } },
      ),
  });
  const homes = beginHomes(setting, labour, prices, households);
  const companies = beginCompanies(setting, labour, prices, households);
  const books = beginStateBooks(setting, labour, households, prices, companies.production);
  const now = peopleNow(labour, households, books);
  let work: Work | undefined;
  /** Of all pay at the start, what doesn't follow the customers of who earns it. */
  const payOfEmployees = start.labourIncome - (ownIncome ? sumOf(ownIncome.start) : 0);
  const stages: Stages = {
    answer: labour.answer,
    loseJobs: labour.loseJobs,
    fillOpenings: labour.fillOpenings,
    findWork: labour.findWork,
    leaveOrWait: labour.leaveOrWait,
    closePeople: month => labour.ledger.close(month),
    movePay: labour.movePay,
    countWork: month => (work = labour.countWork(month)),
    moveWorry: month => households.moveWorry(month, now),
    moveMoney: prices.moveMoney,
    moveHomes: homes.moveHomes,
    moveDebts: homes.moveDebts,
    rescueBanks: homes.rescueBanks,
    moveSociety: (month, work) => households.moveSociety(month, work, now),
    askFor: (month, work, badLoans, money) => companies.askFor(month, work, badLoans, money, now),
    makeAndSell: (month, wanted) => {
      companies.makeAndSell(month, wanted, now);
      if (setting.markets) {
        labour.ownOut[month]! += setting.markets.selfEmployed[month]!;
      }
      const started = soldByNewcomers(work?.informalNetIn, start);
      ownIncome?.step({
        // Newcomers sell to customers of this kind too, so for who shares them nothing is lost by that.
        sales: withNewcomers(labour.sales, started),
        started,
        left: labour.left,
        saved: companies.production.savedBy(),
        lowerPay: (work?.paySaved ?? 0) / payOfEmployees,
        still: labour.stillOwn,
      });
    },
    keepTheBooks: (month, work, wanted) => books.keepTheBooks(month, work, wanted, now),
    effort: () => labour.effort,
  };
  const step = (month: number): void => runMonth(month, stages);

  return {
    exports: start.exports,
    imports: Math.max(0, start.imports),
    step,
    currency,
    moneyTold: () => prices.currency.told(),
    worthTold: prices.dealings.worthTold,
    worthNow: prices.dealings.worthNow,
    importsInSlump: prices.dealings.importsInSlump,
    importsLost: () => -books.state.importsMoved(),
    away: () => prices.pull.away(),
    profitsSent: () => households.society.profitsSent(),
    ...(prices.dealings.withheld && { withheld: prices.dealings.withheld }),
    ...(probe?.newRules?.payments && { payments: probe.newRules.payments }),
    ...(probe?.newRules?.payments?.interest && { interestSent: () => books.state.interestSent() }),
    machinesPaid: books.machinesPaid,
    ...(prices.materialMarket && { materials: prices.materialMarket }),
    finish: (until = months) => {
      if (probe?.linksOnly) {
        throw new Error('Trading partners have no charts');
      }
      return finishRun(
        { setting, labour, households, companies, prices, homes, jobsPerSales },
        until,
      );
    },
    earn: run => households.earnings.finish(run.occupations),
    market: () => labour.market,
    whoSells: sector => labour.whoSells(sector),
    earnKinds: (run, month) => households.earnings.kinds(run.occupations, month),
  };
}
