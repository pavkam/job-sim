import {
  BAND_IDS,
  type FactGap,
  type RunFarms,
  GROUP_IDS,
  shareOut,
  TAX_IDS,
  type Country,
  type Taxonomy,
} from '../../contract';
import { equation } from './named';
import { farmMix, type Farms } from './farmMix';
import { readFacts, type ReadFacts } from './readFacts';
import { RENT, SPENDING_KINDS } from '../spendingKinds';
import { askedAtStart } from './capitalCost';
import type { Effects } from './effects';
import { payOfKinds, payOfWorkers } from './kindPay';
import { clamp, sumOf } from './numbers';
import { payTaxOf, type PayTax } from './payTax';

/** Everything about a country that stays the same during a run. Money is a yearly rate in dollars. */
export interface Start {
  readonly farms?: RunFarms;
  readonly factGaps?: readonly FactGap[];
  readonly total: number;
  readonly jobs: readonly number[];
  readonly onBenefits: number;
  readonly noIncome: number;
  /** Labour income of one worker by group, in national accounts terms. */
  readonly income: readonly number[];
  /** Pay before tax that people see, as a part of `income`. */
  readonly payPart: number;
  readonly labourIncome: number;
  /** Part of all pay that goes to income tax and contributions, and what is left of one worker's income by group. */
  readonly taxOnPay: number;
  readonly afterTax: readonly number[];
  readonly payTax: PayTax;
  /** Household spending that rests on one worker's pay, by group. */
  readonly spending: readonly number[];
  /** Share of a lost dollar that is no longer spent, by group. */
  readonly mpc: readonly number[];
  /** Chance that someone from group g looks in group h: `looks[g][h]`. */
  readonly looks: readonly (readonly number[])[];
  readonly gdp: number;
  readonly consumption: number;
  readonly investment: number;
  readonly state: number;
  readonly exports: number;
  readonly imports: number;
  readonly taxes: Readonly<Record<(typeof TAX_IDS)[number], number>>;
  readonly sectors: SectorStart;
  /**
   * How sales of each kind of business move per 1 dollar a year less that one buyer spends, all suppliers included, as a share of
   * those sales. Rows by buyer: the 8 groups, then owners, then what everyone shares (BUYERS in month.ts). What is cut first is cut
   * most (spending_elasticity_*), and each row moves GDP as much as before: only who loses the sales changes.
   */
  readonly byBuyer: readonly Float64Array[];
  /** A change of each final purchase for a one percent change in household spending. */
  readonly cuts: Float64Array;
  /**
   * By buyer as in byBuyer: how much more its lost dollar at restaurants falls on the cheap places than on those with table
   * service, against the average household (1 = alike). Above 1 a buyer gives up mostly cheap meals out, below 1 mostly the
   * dearer ones.
   */
  readonly eatingOutTilt: readonly number[];
}

export interface SectorStart {
  readonly factGaps?: readonly FactGap[];
  readonly count: number;
  /** Share of GDP. Adds up to 1. */
  readonly valueAdded: Float64Array;
  /** Sales at the start, as a share of GDP. */
  readonly sales: Float64Array;
  /** Which businesses buy from each seller. Same shares as in behind(), before indirect purchases. */
  readonly customers?: readonly (readonly number[])[];
  /** Jobs by kind of business s and group g at `s * 8 + g`. Adds up to the jobs of each group. */
  readonly jobs: Float64Array;
  /**
   * What one worker of group g earns a year in kind of business s, at `s * 8 + g`, US dollars. All workers of a group together earn what
   * the group does, and each kind pays what its own accounts say, as near as both can hold (kindPay.ts).
   */
  readonly pay: Float64Array;
  /** What each kind of business pays its employees by the accounts, a share of GDP. The rest of `pay` is earned by who works alone. */
  readonly paid: Float64Array;
  /** What households buy directly from each kind of business, as a share of its sales. */
  readonly household: Float64Array;
  /**
   * How sales of each kind of business move per 1 of a first change in what is bought from them, all suppliers included, scaled so
   * that GDP moves by exactly the part of it that is met at home.
   */
  passOn(first: ArrayLike<number>, part: number): Float64Array;
  /** The same without the scale: of what each kind of business sells, the part behind these first purchases. Never above 1. */
  behind(first: ArrayLike<number>): Float64Array;
  /**
   * By how much sales fall per 1 that investment or exports fall, all suppliers included. Investment is that of businesses: homes
   * that households build or repair are buyers of their own (byHomesNew, byHomesRepair), and so is the state as a builder.
   */
  readonly byInvestment: Float64Array;
  readonly byHomesNew: Float64Array;
  readonly byHomesRepair: Float64Array;
  /**
   * What builders sell to each of their four buyers (BUILDERS_BUYERS), as a share of GDP: the part of their sales that is neither
   * households' own purchases, exports nor other businesses, split by construction_share_by_buyer.
   */
  readonly building: Float64Array;
  /**
   * Who buys what each kind of business sells, as shares of its sales that add up to 1. `homes` is only at builders. The split of
   * investment and the state is our estimate, see NEVER_INVESTED.
   */
  readonly sold: Readonly<
    Record<'households' | 'abroad' | 'businesses' | 'investment' | 'homes' | 'state', Float64Array>
  >;
  /** Investment of businesses, a share of GDP: all investment less new homes, repairs and the state's building. */
  readonly invested: number;
  readonly byExports: Float64Array;
  /** The same per 1 that the state buys less: what it employs and buys to run, and what it builds. */
  readonly byState: Float64Array;
  /** What the state buys to run and to build, a share of GDP. */
  readonly stateBuys: number;
  /** By how much sales rise per 1 of GDP more that is bought from schools, all suppliers included. */
  readonly byTraining: Float64Array;
  /** The same for extra orders from hospitals and from public administration. */
  readonly byHealth: Float64Array;
  readonly byPolicing: Float64Array;
  /** Where the data give a kind of business less to sell than goes abroad, see placeExports. Absent where all fits. */
  readonly oversold?: Oversold;
}

/** Exports that the kinds of business of the data cannot make, which the run puts on shops instead. */
export interface Oversold {
  /** Share of exports, 0 to 1. */
  readonly share: number;
  /** The kinds of business that lose all their sales when exports end, largest first. */
  readonly sectors: readonly string[];
}

const GROUPS = GROUP_IDS.length;
/** The first trade shares need only the national accounts, even when 180 countries are sorted. */
export function spendingAtStart({ need: fact }: ReadFacts) {
  const gdp = fact('gdp');
  const consumption = fact('household_consumption') * gdp;
  const investment = fact('investment') * gdp;
  const state = fact('government_consumption') * gdp;
  const exports = fact('exports') * gdp;
  // The published parts rarely add up to GDP exactly. Imports take the difference, so that ours do.
  const imports = consumption + investment + state + exports - gdp;
  return { consumption, investment, state, exports, imports };
}

export function prepare(
  country: Country,
  effects: Effects,
  taxonomy: Taxonomy,
  mix?: Farms,
): Start {
  const inputs = readFacts(country);
  const farms = mix === undefined ? undefined : farmMix(inputs, mix);
  const { optionalFact, need: fact } = inputs;
  const total = equation('labourForce', Math.round(equation('workforceSurvey', fact('workforce'))));
  const unemployed = equation(
    'lookingAtStart',
    Math.round(total * equation('initialUnemployment', fact('unemployment_rate'))),
  );
  const onBenefits = Math.round(unemployed * fact('benefit_coverage'));
  const jobs = shareOut(
    GROUP_IDS.map(id => fact('employment_by_group', id)),
    total - unemployed,
  );
  const working = equation('initialWorkers', total - unemployed);
  const gdp = equation('initialGdp', fact('gdp'));
  const labourIncome = equation(
    'initialIncome',
    equation('initialLabourShare', fact('labour_share')) * gdp,
  );
  // Most farmers work for themselves and can't earn more than their work makes, compared with everybody's. The tables do the same.
  const [made, farmed] = [
    optionalFact('sector_value_added', 'agri'),
    optionalFact('employment_by_sector', 'agri'),
  ];
  const mostFarmers = made !== undefined && farmed ? made / farmed : Infinity;
  const ratio = GROUP_IDS.map(id => {
    const pay = fact('pay_by_group', id);
    if (id !== 'farming') {
      return pay;
    }
    if (!farms) {
      return Math.min(pay, mostFarmers);
    }
    // Pay surveys see a job. Divide the staff's total by its share of output to include the households' work.
    if (farms.householdOutput === 1 || farms.householdOutput === farms.households) {
      return pay;
    }
    return (pay * (1 - farms.households)) / (1 - farms.householdOutput);
  });
  const average = jobs.reduce((sum, count, g) => sum + count * ratio[g]!, 0) / working;
  const income = ratio.map(own => (own / average) * (labourIncome / working));

  const taxTotal = fact('tax_revenue') * gdp;
  const byType = TAX_IDS.map(id => inputs.or(0, 'tax_by_type', id));
  const typed = byType.reduce((a, b) => a + b, 0);
  const taxes = Object.fromEntries(
    TAX_IDS.map((id, k) => [id, typed > 0 ? (taxTotal * byType[k]!) / typed : taxTotal / 7]),
  ) as Start['taxes'];
  const payTax = payTaxOf({
    inputs,
    country,
    taxonomy,
    jobs,
    income,
    brings: taxes,
    onIncome: effects.of('tax_elasticity'),
  });
  const taxOnPay = payTax.total / labourIncome;
  const afterTax = income.map((own, g) => own - payTax.owed(g, own));

  const { consumption, investment, state, exports, imports } = spendingAtStart(inputs);

  const bands = BAND_IDS.filter(id => id !== 'top1');
  const bandOf = (relative: number): string =>
    bands.reduce((best, id) =>
      Math.abs(10 * fact('income_share_by_band', id) - relative) <
      Math.abs(10 * fact('income_share_by_band', best) - relative)
        ? id
        : best,
    );
  const groupBands = ratio.map(own => bandOf(own / average));
  const mpc = groupBands.map(band => effects.ofBand('mpc_by_band', band));
  const wanted = afterTax.map(
    (own, g) => own * (1 - Math.min(0.9, Math.max(0, fact('saving_rate_by_band', groupBands[g]!)))),
  );
  const allSpending = wanted.reduce((sum, one, g) => sum + one * jobs[g]!, 0);
  const fit = Math.min(1, consumption / allSpending);
  const spending = wanted.map(one => one * fit);

  const buildSectors = () =>
    prepareSectors(
      taxonomy,
      jobs,
      readFacts(country),
      {
        consumption: consumption / gdp,
        investment: investment / gdp,
        state: state / gdp,
        exports: exports / gdp,
        kept: gdp / (gdp + Math.max(0, imports)),
      },
      { income, gdp, farms },
    );
  // A scenario can change the initial split and pay. It must not change later runs of the country.
  const sectors = farms ? buildSectors() : sectorsOf(country, taxonomy, buildSectors);
  return {
    ...(farms && { farms }),
    total,
    jobs,
    onBenefits,
    noIncome: unemployed - onBenefits,
    income,
    payPart: equation(
      'initialWagePart',
      equation('observedPay', fact('average_pay')) / (labourIncome / working),
    ),
    labourIncome,
    taxOnPay,
    afterTax,
    payTax,
    spending,
    mpc,
    looks: whereTheyLook(jobs, ratio, effects),
    gdp,
    consumption,
    investment,
    state,
    exports,
    imports,
    taxes,
    sectors,
    ...buyersOf(inputs, taxonomy, effects, sectors, gdp, groupBands),
    factGaps: [...inputs.gaps(), ...(sectors.factGaps ?? [])],
  };
}

/**
 * What a buyer's lost dollar takes from each kind of business. The input-output table says how much households buy from each kind
 * at home, imports already out (sectors.household); the budgets say how a buyer differs from the average household. Each group buys
 * as the tenth of incomes its pay belongs to (spending_share_by_band) and cuts each kind of spending by how much it moves with a
 * household's own spending, in the lower or the upper half (spending_cut_<kind>_<lower|upper>). Mapped onto the kinds of business
 * (data/taxonomy/spending_kinds.csv), the cut at each kind is taken against what the average household buys there:
 * h_s x D_b,s / B_s. A high earner who loses pay gives up restaurants and travel first, a low earner food much less. Owners buy as
 * the top tenth, and what everyone shares as all tenths together, by their income. Each row moves GDP as much as before: only who
 * loses the sales changes.
 */
function buyersOf(
  inputs: ReadFacts,
  { sectors: kinds }: Taxonomy,
  effects: Effects,
  sectors: SectorStart,
  gdp: number,
  groupBands: readonly string[],
): Pick<Start, 'byBuyer' | 'eatingOutTilt' | 'cuts'> {
  const ids = kinds.map(({ id }) => id);
  const bands: readonly string[] = BAND_IDS.filter(id => id !== 'top1');
  /** The tenth's budget in the kinds of the cuts, adding up to 1. Undefined where none is known. */
  const budgetOf = (band: string): Map<string, number> | undefined => {
    const share = (kind: string) => inputs.or(0, 'spending_share_by_band', band, kind);
    const cheap = clamp(inputs.or(0.5, 'eating_out_cheap_share_by_band', band), 0, 1);
    const budget = new Map<string, number>();
    for (const kind of SPENDING_KINDS.keys()) {
      budget.set(
        kind,
        kind === 'eat_out_cheap'
          ? share('eat_out') * cheap
          : kind === 'eat_out_full'
            ? share('eat_out') * (1 - cheap)
            : share(kind),
      );
    }
    const spent = [...budget.values()].reduce((a, b) => a + b, 0);
    return spent > 0 ? new Map([...budget].map(([kind, part]) => [kind, part / spent])) : undefined;
  };
  /**
   * Where a lost dollar of the tenth goes, by kind of spending, adding up to 1. None of it is rent: the homes stay and people go on
   * living in them, so less income makes homes cheaper (tenants.ts) and no landlord sells less. The whole dollar falls on the rest.
   */
  const lostDollar = (band: string, budget: ReadonlyMap<string, number>): Map<string, number> => {
    const half = bands.indexOf(band) < bands.length / 2 ? 'lower' : 'upper';
    const rest = new Map([...budget].filter(([kind]) => kind !== RENT));
    const cut = new Map(
      [...rest].map(([kind, part]) => [kind, part * effects.of(`spending_cut_${kind}_${half}`)]),
    );
    const all = [...cut.values()].reduce((a, b) => a + b, 0);
    const left = [...rest.values()].reduce((a, b) => a + b, 0);
    // Should the cuts of a draw add up to nothing, the dollar is lost as it was spent.
    const [of, sum] = all > 0 ? [cut, all] : [rest, left];
    return new Map([...of].map(([kind, part]) => [kind, sum > 0 ? part / sum : 0]));
  };
  /** Dollars by kind of business. */
  const bySector = (parts: ReadonlyMap<string, number>): Float64Array => {
    const out = new Float64Array(ids.length);
    for (const [kind, part] of parts) {
      for (const { sector, share } of SPENDING_KINDS.get(kind) ?? []) {
        const s = ids.indexOf(sector);
        if (s >= 0) {
          out[s]! += part * share;
        }
      }
    }
    return out;
  };
  const weights = bands.map(band => inputs.or(0.1, 'income_share_by_band', band));
  const total = weights.reduce((a, b) => a + b, 0);
  const budgets = new Map(bands.map(band => [band, budgetOf(band)]));
  const lost = new Map(
    bands.map(band => {
      const budget = budgets.get(band);
      return [band, budget && lostDollar(band, budget)];
    }),
  );
  const mixOf = (of: ReadonlyMap<string, Map<string, number> | undefined>) => {
    const mix = new Map<string, number>();
    bands.forEach((band, k) =>
      of
        .get(band)
        ?.forEach((part, kind) =>
          mix.set(kind, (mix.get(kind) ?? 0) + (part * weights[k]!) / total),
        ),
    );
    return mix.size > 0 ? mix : undefined;
  };
  const everyoneBudget = mixOf(budgets);
  const average = everyoneBudget && bySector(everyoneBudget);
  const rowOf = (dollar: ReadonlyMap<string, number> | undefined): Float64Array => {
    const cut = dollar && bySector(dollar);
    // What households buy from each kind, times how much more or less than the average this buyer's dollar falls there.
    const first = Float64Array.from(sectors.household, (own, s) =>
      cut && average && average[s]! > 0 ? (own * cut[s]!) / average[s]! : own,
    );
    // Per dollar a year, not per share of GDP: a row times what a buyer spends less gives the change in sales.
    return sectors.passOn(first, 1).map(value => value / gdp);
  };
  /** Cheap over table service in a buyer's lost dollar, each against the average budget. */
  const tiltOf = (dollar: ReadonlyMap<string, number> | undefined): number => {
    const part = (kind: string, of: ReadonlyMap<string, number> | undefined) => of?.get(kind) ?? 0;
    const cheap = part('eat_out_cheap', everyoneBudget);
    const full = part('eat_out_full', everyoneBudget);
    const own = part('eat_out_full', dollar);
    return cheap > 0 && full > 0 && own > 0
      ? part('eat_out_cheap', dollar) / cheap / (own / full)
      : 1;
  };
  const top = bands.at(-1)!;
  const dollars = [...groupBands.map(band => lost.get(band)), lost.get(top), mixOf(lost)];
  const allCuts = dollars.at(-1);
  const changes = allCuts && bySector(allCuts);
  const cuts = Float64Array.from(ids, (_, s) =>
    average && changes && average[s]! > 0 ? changes[s]! / average[s]! : 1,
  );
  return { byBuyer: dollars.map(rowOf), eatingOutTilt: dollars.map(tiltOf), cuts };
}

/**
 * For each group, where those of its people look who lost their job. Some take whatever kind of work there is, by its size, their own
 * included. So in normal times as many move from one kind to another as the other way, which is what the studies see: nine of ten such
 * moves cancel out. After a layoff a little fewer move up than down, and the rest of them stay with their own.
 */
function whereTheyLook(
  jobs: readonly number[],
  pay: readonly number[],
  effects: Effects,
): number[][] {
  const elsewhere = effects.of('downgrade_share');
  const upward = effects.of('upward_moves');
  const all = jobs.reduce((sum, count) => sum + count, 0);
  return jobs.map((_, g) => {
    const row = jobs.map((count, h) =>
      h === g || all <= 0 ? 0 : (elsewhere * count * (pay[h]! <= pay[g]! ? 1 : upward)) / all,
    );
    row[g] = 1 - row.reduce((a, b) => a + b, 0);
    return row;
  });
}

const sectorsBefore = new WeakMap<Country, WeakMap<Taxonomy, SectorStart>>();

/** The businesses of a country don't depend on any effect, so all runs of the range share them. A run only reads them. */
function sectorsOf(country: Country, taxonomy: Taxonomy, make: () => SectorStart): SectorStart {
  const own = sectorsBefore.get(country) ?? new WeakMap<Taxonomy, SectorStart>();
  sectorsBefore.set(country, own);
  const sectors = own.get(taxonomy) ?? make();
  own.set(taxonomy, sectors);
  return sectors;
}

interface Demand {
  readonly consumption: number;
  readonly investment: number;
  readonly state: number;
  readonly exports: number;
  /** Part of demand that is met at home. */
  readonly kept: number;
}

/** Builders' buyers, in the order of construction_share_by_buyer's categories. */
export const BUILDERS_BUYERS = ['homes_new', 'homes_renovation', 'business', 'state'] as const;
const BUILT_BY_BUSINESS = 2;
const BUILT_BY_STATE = 3;
const BUILDING = 'construction';
const SCHOOLS = 'education';
/**
 * Kinds of business whose work is no investment by the definition of national accounts: nobody buys an office of the state, a lesson, a
 * treatment, a night in a hotel, a meal or a haircut to produce with it for years. What households, buyers abroad and other
 * businesses don't buy there is bought by the state.
 */
const NEVER_INVESTED: ReadonlySet<string> = new Set([
  'public_admin',
  'education',
  'health',
  'social_care',
  'hotels',
  'food_service',
  'personal_household',
]);

function prepareSectors(
  { sectors }: Taxonomy,
  groupJobs: readonly number[],
  inputs: ReadFacts,
  demand: Demand,
  {
    income,
    gdp,
    farms,
  }: {
    readonly income: readonly number[];
    readonly gdp: number;
    readonly farms: RunFarms | undefined;
  },
): SectorStart {
  const { optionalFact, or } = inputs;
  const count = sectors.length;
  const ids = sectors.map(({ id }) => id);
  // Pay shares are compensation per dollar of value added at basic prices. Only the weights
  // used to distribute GDP include net product taxes. Reweighting pay too would pay them out as wages.
  const basic = Float64Array.from(ids, id => Math.max(0, or(0, 'sector_value_added', id)));
  const all = basic.reduce((a, b) => a + b, 0);
  const valueAdded = basic.map(value => (all > 0 ? value / all : 1 / count));

  // What each kind of business buys from each other, and how large its sales are.
  const buys = ids.map(buyer =>
    ids.map(seller => Math.max(0, or(0, 'sector_inputs', buyer, seller))),
  );
  const sales = buys.map((row, s) => {
    const inputs = Math.min(
      0.9,
      row.reduce((a, b) => a + b, 0),
    );
    return valueAdded[s]! / (1 - inputs);
  });

  // Who buys: households, abroad, other businesses, and the rest is split between investment and the state.
  const household = ids.map(id => Math.max(0, or(0, 'sector_household_share', id)));
  const abroad = ids.map(id => Math.max(0, or(0, 'sector_export_share', id)));
  const toBusiness = ids.map((_, seller) =>
    ids.map((_, buyer) =>
      sales[seller]! > 0 ? (buys[buyer]![seller]! * sales[buyer]!) / sales[seller]! : 0,
    ),
  );
  const direct = ids.map((_, s) => {
    const business = toBusiness[s]!.reduce((a, b) => a + b, 0);
    const sum = Math.max(1, household[s]! + abroad[s]! + business);
    const rest = 1 - (household[s]! + abroad[s]! + business) / sum;
    toBusiness[s]!.forEach((part, t) => (toBusiness[s]![t] = part / sum));
    return { c: household[s]! / sum, x: abroad[s]! / sum, i: 0, state: rest, rest };
  });
  // Builders' rest goes to their four buyers. Where the shares are missing, builders are a business like the others.
  const builders = ids.indexOf(BUILDING);
  const shares = BUILDERS_BUYERS.map(buyer =>
    Math.max(0, or(0, 'construction_share_by_buyer', buyer)),
  );
  const shared = shares.reduce((a, b) => a + b, 0);
  const building = new Float64Array(BUILDERS_BUYERS.length);
  const splitsBuilders = builders >= 0 && shared > 0;
  if (splitsBuilders) {
    const own = direct[builders]!;
    shares.forEach((share, k) => (building[k] = (own.rest * share * sales[builders]!) / shared));
    own.i = (own.rest * shares[BUILT_BY_BUSINESS]!) / shared;
    own.state = (own.rest * shares[BUILT_BY_STATE]!) / shared;
  }
  // The others' rest is split between investment and the state, so that all investment has its share of all that is left. No kind
  // that is never invested in gets any, so the rest of the kinds get more. They can't get more than all.
  const left = (s: number): number => direct[s]!.rest * sales[s]!;
  const all0 = ids.reduce((sum, _, s) => sum + left(s), 0);
  const invests = demand.investment / (demand.investment + demand.state);
  const built = building[0]! + building[1]! + building[BUILT_BY_BUSINESS]!;
  const canBe = ids.map((id, s) => !NEVER_INVESTED.has(id) && !(splitsBuilders && s === builders));
  const mayBe = ids.reduce((sum, _, s) => sum + (canBe[s] ? left(s) : 0), 0);
  const part = mayBe > 0 ? clamp((invests * all0 - built) / mayBe, 0, 1) : 0;
  direct.forEach((own, s) => {
    if (canBe[s]) {
      own.i = own.rest * part;
      own.state = own.rest - own.i;
    }
  });
  const atBuilders = Float64Array.from(ids, (_, s) => (s === builders ? 1 : 0));
  // Never below a tenth of all investment, where the sources disagree on how large building is.
  const invested = Math.max(
    0.1 * demand.investment,
    demand.investment - building[0]! - building[1]! - building[BUILT_BY_STATE]!,
  );

  const sold = {
    households: Float64Array.from(direct, ({ c }) => c),
    abroad: Float64Array.from(direct, ({ x }) => x),
    businesses: Float64Array.from(toBusiness, row => row.reduce((a, b) => a + b, 0)),
    investment: Float64Array.from(direct, ({ i }) => i),
    homes: Float64Array.from(direct, ({ rest, i, state }) => Math.max(0, rest - i - state)),
    state: Float64Array.from(direct, ({ state }) => state),
  };

  const behind = (first: ArrayLike<number>): Float64Array => {
    // Use the same order of addition in every round. A fixed point is final only
    // when the next round would take exactly the same inputs.
    let reaction = Float64Array.from(first);
    let next = new Float64Array(first.length);
    for (let round = 0; round < 60; round++) {
      let same = true;
      for (let s = 0; s < toBusiness.length; s++) {
        const weights = toBusiness[s]!;
        let sum = first[s]!;
        for (let buyer = 0; buyer < weights.length; buyer++) {
          sum += weights[buyer]! * reaction[buyer]!;
        }
        next[s] = sum;
        if (!Object.is(sum, reaction[s])) {
          same = false;
        }
      }
      if (same) {
        break;
      }
      const old = reaction;
      reaction = next;
      next = old;
    }
    return reaction;
  };
  const passOn = (first: ArrayLike<number>, part: number): Float64Array => {
    const reaction = behind(first);
    // Scaled so that GDP moves by exactly the part of this demand that is met at home.
    const found = reaction.reduce((sum, value, s) => sum + value * valueAdded[s]!, 0);
    const wanted = part * demand.kept;
    return reaction.map(value => (found > 0 ? (value * wanted) / found : wanted));
  };

  const service = (sector: string) =>
    passOn(
      ids.map(id => (id === sector ? 1 : 0)),
      1,
    );
  const jobs = jobsBySector(ids, groupJobs, inputs);
  const ofGroup = income.map((own, g) => (own * groupJobs[g]!) / gdp);
  const hasPeople = (s: number) => jobs.subarray(s * GROUPS, (s + 1) * GROUPS).some(n => n > 0);
  const accounts = ids.map(id => optionalFact('sector_pay_share', id));
  if (accounts.some(share => share === undefined)) {
    inputs.missing('sector_pay_share', 'the same pay in each industry for a given group');
  }
  // Without accounts every worker of a group earns the same everywhere.
  const added = (all > 0 ? basic : valueAdded).map((value, s) => (hasPeople(s) ? value : 0));
  const paid = added.map((value, s) => value * (accounts[s] ?? 0));
  const pay = accounts.every(share => share !== undefined)
    ? payOfWorkers(
        jobs,
        payOfKinds({
          added,
          employees: accounts,
          ownWork: ids.map(
            (id, s) =>
              ((farms && id === 'agri'
                ? 1 - farms.hired
                : or(0, 'sector_self_employed_share', id)) *
                income.reduce((sum, own, g) => sum + own * jobs[s * GROUPS + g]!, 0)) /
              gdp,
          ),
          capital: costOfCapital(ids, valueAdded, inputs),
          all: ofGroup.reduce((a, b) => a + b, 0),
        }),
        ofGroup,
      ).map(one => one * gdp)
    : jobs.map((_, k) => income[k % GROUPS]!);

  return {
    count,
    valueAdded,
    factGaps: inputs.gaps(),
    sales: Float64Array.from(sales),
    customers: toBusiness,
    jobs,
    pay,
    paid,
    household: Float64Array.from(direct, ({ c }) => c),
    passOn,
    behind,
    byInvestment: passOn(
      direct.map(({ i }) => i),
      invested,
    ),
    byHomesNew: passOn(atBuilders, building[0]!),
    byHomesRepair: passOn(atBuilders, building[1]!),
    building,
    sold,
    invested,
    byState: passOn(
      direct.map(({ state }) => state),
      demand.state + building[BUILT_BY_STATE]!,
    ),
    stateBuys: demand.state + building[BUILT_BY_STATE]!,
    byTraining: service(SCHOOLS),
    byHealth: service('health'),
    byPolicing: service('public_admin'),
    ...placeExports(
      ids,
      valueAdded,
      passOn(
        direct.map(({ x }) => x),
        demand.exports,
      ),
    ),
  };
}

/** Below this share of exports the sources are taken to agree. */
const OVERSOLD_FROM = 0.01;

/**
 * A kind of business can lose no more than all its sales when nothing goes abroad. Where the mix of business in the data is too small
 * for the exports, as where it is the median of similar countries, the rest falls on shops: the sales that are surely there. The run
 * says so, because the sources disagree.
 */
function placeExports(
  ids: readonly string[],
  valueAdded: Float64Array,
  byExports: Float64Array,
): { byExports: Float64Array; oversold?: Oversold } {
  const placed = byExports.slice();
  const over: { id: string; gdp: number }[] = [];
  let rest = 0;
  placed.forEach((value, s) => {
    if (value > 1) {
      const gdp = (value - 1) * valueAdded[s]!;
      rest += gdp;
      over.push({ id: ids[s]!, gdp });
      placed[s] = 1;
    }
  });
  const all = byExports.reduce((sum, value, s) => sum + value * valueAdded[s]!, 0);
  if (rest === 0 || all === 0) {
    return { byExports };
  }
  // Shops first, and what they can't take by size among those that can.
  const shops = ids.indexOf('retail');
  const room = (s: number): number => Math.max(0, (1 - placed[s]!) * valueAdded[s]!);
  const intoShops = shops >= 0 ? Math.min(rest, room(shops)) : 0;
  if (intoShops > 0) {
    placed[shops]! += intoShops / valueAdded[shops]!;
  }
  let left = rest - intoShops;
  for (let round = 0; round < 20 && left > 1e-12; round++) {
    const rooms = ids.map((_, s) => room(s));
    const free = rooms.reduce((a, b) => a + b, 0);
    if (free <= 0) {
      break;
    }
    const share = Math.min(1, left / free);
    rooms.forEach((one, s) => {
      if (one > 0) {
        placed[s]! += (share * one) / valueAdded[s]!;
      }
    });
    left -= share * free;
  }
  const share = rest / all;
  return share < OVERSOLD_FROM
    ? { byExports: placed }
    : {
        byExports: placed,
        oversold: { share, sectors: over.sort((a, b) => b.gdp - a.gdp).map(({ id }) => id) },
      };
}

/** Fits the table of jobs to both the published sectors and the published groups by scaling rows and columns in turn. */
function jobsBySector(
  ids: readonly string[],
  groupJobs: readonly number[],
  inputs: ReadFacts,
): Float64Array {
  const { optionalFact, or } = inputs;
  const working = groupJobs.reduce((a, b) => a + b, 0);
  const wanted = ids.map(id => or(0, 'employment_by_sector', id) * working);
  const table = new Float64Array(ids.length * GROUPS);
  ids.forEach((id, s) => {
    const found = GROUP_IDS.map(group => optionalFact('group_by_sector', id, group));
    // A survey has no record for a group it didn't find. Only a business it says nothing about gets the mix of the country.
    const unknown = found.every(share => share === undefined);
    if (unknown && wanted[s]! > 0) {
      inputs.missing('group_by_sector', 'the country’s overall mix of jobs');
    }
    if (!unknown && wanted[s]! > 0 && found.some(share => share === undefined)) {
      inputs.missing(
        'group_by_sector',
        'unlisted survey groups have no measured share. A small weight lets the totals balance',
      );
    }
    found.forEach((share, g) => {
      // A trace everywhere, so that each group finds a place even if the table leaves it out.
      table[s * GROUPS + g] =
        wanted[s]! * Math.max(unknown ? groupJobs[g]! / working : (share ?? 0), 1e-6);
    });
  });
  for (let round = 0; round < 40; round++) {
    for (let s = 0; s < ids.length; s++) {
      const row = table.subarray(s * GROUPS, (s + 1) * GROUPS);
      const sum = row.reduce((a, b) => a + b, 0);
      row.forEach((value, g) => (row[g] = sum > 0 ? (value * wanted[s]!) / sum : 0));
    }
    for (let g = 0; g < GROUPS; g++) {
      let sum = 0;
      for (let s = 0; s < ids.length; s++) {
        sum += table[s * GROUPS + g]!;
      }
      for (let s = 0; s < ids.length; s++) {
        table[s * GROUPS + g] = sum > 0 ? (table[s * GROUPS + g]! * groupJobs[g]!) / sum : 0;
      }
    }
  }
  return table;
}

/**
 * What the machines and buildings of each kind of business cost a year, a share of GDP: what wears out, and what owners and lenders ask.
 * Capital by kind is scaled to all that companies have. Missing wear gives a lower bound on costs, also used in atStart.ts.
 */
function costOfCapital(
  ids: readonly string[],
  valueAdded: Float64Array,
  inputs: ReadFacts,
): Float64Array {
  const { optionalFact, or } = inputs;
  const capital = valueAdded.map(
    (value, s) => value * inputs.need('capital_per_value_added', ids[s]!),
  );
  const all = sumOf(capital);
  const [safeReturn, ownersForRisk, lendersForRisk, borrowed] = (
    [
      'safe_return',
      'owners_ask_for_risk',
      'lenders_ask_for_risk',
      'company_capital_borrowed',
    ] as const
  ).map(id => {
    const value = optionalFact(id);
    if (value === undefined) {
      inputs.missing(id, 'capital costs left out');
    }
    return value;
  });
  if (
    !(all > 0) ||
    safeReturn === undefined ||
    ownersForRisk === undefined ||
    lendersForRisk === undefined ||
    borrowed === undefined
  ) {
    return new Float64Array(ids.length);
  }
  const asked = askedAtStart({ safeReturn, ownersForRisk, lendersForRisk, borrowed });
  const aYear = or(0, 'depreciation_rate') + asked;
  const scale = inputs.need('business_capital_to_gdp') / all;
  return capital.map(value => value * scale * aYear);
}
