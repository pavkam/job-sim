/**
 * Where the money of a run goes, read off a finished run. Nothing here changes a run.
 *
 * Two accounts. `wherePayGoes` follows the pay that people no longer earn to whoever has it now. `lendingOf` asks whether each
 * payment has a payer and a receiver: what a country doesn't spend, it lends abroad. All amounts are dollars a year against the
 * start, in prices of the start.
 */
import type { MetricId, Run } from '../contract';

const change = (run: Run, id: MetricId, month: number): number =>
  run.metrics[id].values[month]! - run.metrics[id].baseline;
/** What one cause made of a series by this month. Nothing where the series has no such cause. */
const part = (run: Run, id: MetricId, cause: string, month: number): number =>
  run.metrics[id].causes.find(one => one.id === cause)?.values[month] ?? 0;

/** The pay that people no longer earn, and where it is instead. The parts add up to `lost`. */
export interface PayGoes {
  /** Pay in money that is gone. Below zero where people earn more than at the start. */
  readonly lost: number;
  /** Comes back to those who work, as goods that got cheaper. */
  readonly cheaper: number;
  /** Nobody has it: it was pay for what is no longer made. */
  readonly notMade: number;
  /** Paid abroad for the machines that do the work. */
  readonly machinesAbroad: number;
  /** The state has it, from taxes on profits and on what is bought. Below zero where these fall. */
  readonly taxes: number;
  /** Belongs to owners abroad. */
  readonly ownersAbroad: number;
  /** Belongs to owners here, who spend it. */
  readonly ownersSpend: number;
  /** Belongs to owners here, who keep it, themselves or in their companies. */
  readonly ownersKeep: number;
  /** What the state pays companies on top, which no pay was lost for. Below zero, since it takes from the sum. */
  readonly subsidies: number;
  /** Stolen from companies: those who took it have it. */
  readonly stolen: number;
  /** The same for what companies gain on what they buy and sell abroad when the country's money is worth more. */
  readonly moneys: number;
  readonly materials: number;
}

/** What companies have less because more is stolen than at the start. */
const stolenFrom = (run: Run, month: number): number => -part(run, 'profits', 'theft', month);

// The additional tax in the shop was paid directly from the buyer's budget. GDP already counts the smaller volume.
const fromSellers = (run: Run, month: number) =>
  change(run, 'taxOnSpending', month) -
  part(run, 'taxOnSpending', 'changed', month) -
  part(run, 'taxOnSpending', 'duties', month);

/** What is left of a change in profits for the owners, after the taxes on profits and on what companies sell. */
export function leftForOwners(run: Run, month: number): number {
  // Profits are GDP less pay and what is stolen, and GDP counts goods at what buyers pay for them. The tax in that price is never the owners'.
  return (
    change(run, 'profits', month) - change(run, 'taxOnProfits', month) - fromSellers(run, month)
  );
}

/** `ownedAbroad`: the part of the country's profits that belongs to owners abroad (`profit_owned_abroad`). */
export function wherePayGoes(run: Run, month: number, ownedAbroad: number): PayGoes {
  const cheaper = part(run, 'labourIncome', 'prices', month);
  const machinesAbroad = -part(run, 'gdp', 'machines', month);
  const owners = leftForOwners(run, month);
  const spent =
    part(run, 'consumption', 'owners', month) + part(run, 'consumption', 'ownersAbroad', month);
  return {
    lost: cheaper - change(run, 'labourIncome', month),
    cheaper,
    notMade: -change(run, 'gdp', month) - machinesAbroad,
    machinesAbroad,
    taxes: change(run, 'taxOnProfits', month) + fromSellers(run, month),
    ownersAbroad: ownedAbroad * owners,
    ownersSpend: spent,
    ownersKeep: (1 - ownedAbroad) * owners - spent,
    subsidies: -part(run, 'profits', 'policy', month),
    stolen: stolenFrom(run, month),
    moneys: 0 - part(run, 'profits', 'moneys', month),
    materials: -part(run, 'profits', 'materials', month) - part(run, 'profits', 'makers', month),
  };
}

/**
 * Paid for machines that are made and run in the country itself, by the companies that use them to those that make them. It is part
 * of what owners here have, since makers belong to them. `imported`: the part of machines bought abroad (`machine_import_share`).
 */
export function machinesMadeHere(run: Run, month: number, imported: number): number {
  return imported > 0 ? (-part(run, 'gdp', 'machines', month) * (1 - imported)) / imported : 0;
}

/** What owners here have more by each month than without the shock, because they didn't spend it: a twelfth of a year's each month. */
export function keptByOwners(run: Run, ownedAbroad: number): Float64Array {
  const kept = new Float64Array(run.months + 1);
  for (let m = 1; m <= run.months; m++) {
    kept[m] = kept[m - 1]! + wherePayGoes(run, m, ownedAbroad).ownersKeep / 12;
  }
  return kept;
}

/** What each part of the country lends to the others, or borrows below zero, against the start. */
export interface Lending {
  /** Households and companies: what they earn after taxes and payments from the state, less what they buy. */
  readonly households: number;
  readonly state: number;
  /** What the country sells abroad less what it buys there, at what it costs now that moneys moved. */
  readonly abroad: number;
  /** What the state pays that nobody in the run gets. With these, lending here is what is lent abroad. */
  readonly nobodyGets: {
    readonly health: number;
    readonly policing: number;
    readonly interest: number;
    readonly policy: number;
  };
}

/** What the state buys and what is sold abroad at the start, as shares of GDP (`government_consumption`, `exports`). */
export interface BoughtAtStart {
  readonly state: number;
  readonly exports: number;
}

/** For a run of one country, where owners abroad count as part of its companies until what they get is booked. */
export function lendingOf(run: Run, month: number, bought: BoughtAtStart): Lending {
  const of = (id: MetricId): number => change(run, id, month);
  const levy = part(run, 'taxOnProfits', 'policy', month);
  const training = part(run, 'gdp', 'training', month);
  const made = part(run, 'gdp', 'policy', month) + training;
  const subsidies = part(run, 'profits', 'policy', month);
  // Extra benefits and short-time pay are transfers to households outside ordinary welfare and wages.
  const transfers =
    run.scenario.policy === 'benefits' || run.scenario.policy === 'shortTime'
      ? of('policyCost')
      : 0;
  // Goods that are missing are missing for the state and for buyers abroad alike, and neither pays for them. The state's part is worked
  // out here once more and not read from its books, so that these accounts only close where it paid for just what came.
  const soldAbroad = bought.exports * run.metrics.gdp.baseline + part(run, 'gdp', 'abroad', month);
  // Training is bought like all else, from schools. What the state makes with people it hired itself is always delivered.
  const forState =
    bought.state * run.metrics.gdp.baseline +
    part(run, 'gdp', 'state', month) +
    training +
    part(run, 'gdp', 'health', month) +
    part(run, 'gdp', 'policing', month);
  const both = forState + soldAbroad;
  const interestReceived = part(run, 'interestHere', 'abroad', month);
  const border = run.markets?.border;
  const paidAway = border && typeof border !== 'string' ? border.premium[month]! : 0;
  const sentHome = run.migration?.received[month] ?? 0;
  const mining = part(run, 'taxRevenue', 'materials', month);
  const fund = part(run, 'budgetBalance', 'fund', month);
  const propertyHere = run.distributions?.fromHere[month] ?? 0;
  const propertyAway = part(run, 'budgetBalance', 'property', month) - propertyHere;
  const undelivered = both > 0 ? (-part(run, 'gdp', 'missing', month) * forState) / both : 0;
  return {
    households:
      sentHome +
      of('interestHere') -
      propertyHere +
      of('labourIncome') +
      of('profits') +
      stolenFrom(run, month) -
      (of('taxRevenue') - mining) +
      of('welfareCost') +
      levy +
      transfers -
      of('consumption') -
      of('investment') -
      (run.markets?.households[month] ?? 0) -
      (run.markets?.investors[month] ?? 0),
    state: of('budgetBalance') - fund,
    abroad: ['abroad', 'imports', 'machines', 'missing'].reduce(
      (sum, cause) => sum + part(run, 'gdp', cause, month),
      // What lenders abroad get in interest leaves the country, as what is bought there does.
      undelivered +
        propertyAway +
        sentHome +
        interestReceived -
        of('interestAbroad') +
        part(run, 'profits', 'moneys', month) +
        mining +
        part(run, 'profits', 'materials', month) +
        part(run, 'profits', 'makers', month) +
        (run.markets?.abroad[month] ?? 0) -
        paidAway,
    ),
    nobodyGets: {
      health:
        of('healthCost') -
        part(run, 'gdp', 'health', month) -
        part(run, 'healthCost', 'missing', month),
      policing:
        of('policingCost') -
        part(run, 'gdp', 'policing', month) -
        part(run, 'policingCost', 'missing', month),
      // What the state pays, less what lenders here and abroad get and what comes back to it from its central bank.
      interest:
        of('interestCost') +
        interestReceived -
        of('interestHere') -
        of('interestAbroad') -
        part(run, 'budgetBalance', 'centralBank', month),
      policy: of('policyCost') - levy - made - subsidies - transfers,
    },
  };
}
