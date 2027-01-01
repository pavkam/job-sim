/** Local incidence of an already counted national shock. Each job, sale, tax payment and dollar of income
 * belongs to exactly one place. A shop draws customers from nearby, an exporter from the whole market. */
import type { Industry } from '../../../model/kit/names';
import { GROUP_IDS, shareOut, type Run, type RunTown, type Taxonomy } from '../../contract';
import type { Start } from './start';

export interface TownPlan {
  readonly areas: readonly {
    readonly id: string;
    /** Share of homes and residents. Also the share of an industry unless specified below. */
    readonly residents: number;
    /** Of all the country's jobs in each industry, what part is in this area at the start. */
    readonly jobs?: Partial<Record<Industry, number>>;
  }[];
  /** Part of purchases made close to home. */
  readonly local: number;
  /** Mean months for shops and buyers of homes to adjust to a change in relative incomes. */
  readonly months: number;
}

interface Setup {
  readonly plan: TownPlan;
  readonly taxonomy: Taxonomy;
  readonly start: Start;
  readonly employment: readonly Float64Array[];
  readonly sales: readonly Float64Array[];
  readonly pay: readonly Float64Array[];
  readonly metrics: Run['metrics'];
}

const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);
const weightsOf = (amount: readonly number[], fallback: readonly number[]): readonly number[] => {
  const all = sum(amount);
  return all > 0 ? amount.map(one => one / all) : fallback;
};

export function townsOf({
  plan,
  taxonomy,
  start,
  employment,
  sales,
  pay,
  metrics,
}: Setup): RunTown[] {
  const { areas, local, months } = plan;
  const { sectors } = start;
  const ids = taxonomy.sectors.map(({ id }) => id);
  const rest = 1 - sum(areas.map(area => area.residents));
  const names = new Set(['elsewhere']);
  if (
    !areas.length ||
    !(local >= 0 && local <= 1) ||
    !(months >= 1 && Number.isFinite(months)) ||
    !(rest >= 0)
  ) {
    throw new Error(
      'Towns need population shares, a local share in [0,1] and at least one month of adjustment',
    );
  }
  for (const area of areas) {
    if (!area.id.trim() || names.has(area.id) || !(area.residents > 0)) {
      throw new Error('Give each populated town a distinct name');
    }
    names.add(area.id);
    for (const [id, share] of Object.entries(area.jobs ?? {})) {
      if (!ids.includes(id) || !(share >= 0 && share <= 1)) {
        throw new Error('Unknown industry or invalid job share in ' + area.id + ' for ' + id);
      }
    }
  }
  const places = [...areas, ...(rest > 0 ? [{ id: 'elsewhere', residents: rest }] : [])];
  const residents = places.map(place => place.residents);
  const parts = ids.map(id => {
    const here = areas.map(area => area.jobs?.[id as Industry] ?? area.residents);
    const left = 1 - sum(here);
    if (left < -1e-12 || (!rest && left > 1e-12)) {
      throw new Error('The shares of jobs in ' + id + ' do not fit the regions');
    }
    return weightsOf(rest ? [...here, Math.max(0, left)] : here, residents);
  });
  const entries = metrics.employed.values.length;
  const line = () => new Float64Array(entries);
  const towns = places.map(({ id, residents }) => ({
    id,
    residents,
    employed: line(),
    earnings: line(),
    spending: line(),
    homePrices: line(),
    taxRevenue: line(),
    budgetBalance: line(),
    industries: ids.map(id => ({ id, people: line(), sales: line() })),
  }));
  // A local fall in pay costs local shops customers next month. Only their location changes here.
  const buying = places.map(() => 1);
  let starting: readonly number[] = residents;
  for (let month = 0; month < entries; month++) {
    const earned = places.map(() => 0);
    ids.forEach((_, s) => {
      const near = local * sectors.household[s]!;
      const shares = parts[s]!;
      const relative = shares.map((share, k) => share * (1 + near * (buying[k]! - 1)));
      const weights = weightsOf(relative, shares);
      const jobs = shareOut(weights, employment[s]![month]!);
      const sold = sales[s]![month]! * sectors.sales[s]! * start.gdp;
      let wages = 0;
      let heads = 0;
      for (let g = 0; g < GROUP_IDS.length; g++) {
        const pos = s * GROUP_IDS.length + g;
        const people = sectors.jobs[pos]!;
        const factor = pay[g]![0]! > 0 ? pay[g]![month]! / pay[g]![0]! : 1;
        heads += people;
        wages += people * sectors.pay[pos]! * factor;
      }
      const rate =
        heads > 0 ? wages / heads : start.labourIncome / Math.max(1, metrics.employed.baseline);
      towns.forEach((town, k) => {
        town.industries[s]!.people[month] = jobs[k]!;
        town.industries[s]!.sales[month] = sold * weights[k]!;
        town.employed[month]! += jobs[k]!;
        earned[k]! += jobs[k]! * Math.max(0, rate);
      });
    });
    const incomes = weightsOf(earned, residents);
    if (!month) {
      starting = incomes;
    }
    // With a fixed stock of homes, bids per home follow relative earning power. Rebase to national prices.
    const bids = weightsOf(
      residents.map((share, k) => share * buying[k]!),
      residents,
    );
    const spending = weightsOf(
      starting.map((share, k) => share * buying[k]!),
      starting,
    );
    const receipts = metrics.taxRevenue.values[month]!;
    const wages = metrics.taxOnPay.values[month]!;
    const purchases = metrics.taxOnSpending.values[month]!;
    towns.forEach((town, k) => {
      const population = residents[k]!;
      town.earnings[month] = metrics.labourIncome.values[month]! * incomes[k]!;
      town.spending[month] = metrics.consumption.values[month]! * spending[k]!;
      town.homePrices[month] = (metrics.housePrices.values[month]! * bids[k]!) / population;
      const taxes =
        wages * incomes[k]! +
        purchases * spending[k]! +
        (receipts - wages - purchases) * population;
      town.taxRevenue[month] = taxes;
      // Other receipts and public services are shared by population. No second stimulus or loss of national output.
      town.budgetBalance[month] =
        taxes + (metrics.budgetBalance.values[month]! - receipts) * population;
      const aim = starting[k]! > 0 ? incomes[k]! / starting[k]! : 1;
      buying[k]! += (aim - buying[k]!) / months;
    });
  }
  return towns;
}
