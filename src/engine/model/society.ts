/** Inequality, resentment and unrest, and what owners get of a change in profits. */
import { equation } from './named';
import type { IncomeHolders } from './incomeHolders';
import type { Series } from '../../contract';
import { seriesOf, setSeries, type Book } from './book';
import type { Distribution } from './distribution';
import type { Effects } from './effects';
import type { PeopleNow, Work } from './month';
import { clamp, sumOf } from './numbers';
import type { Rules } from './rules';
import { GINI_ALL_CAUSES } from './series/households';
import type { Start } from './start';

/** Chance of unrest from its starting chance and pushes in log odds. */
const CHANCE_OF = (first: number, push: number, central = false): number => {
  const known = clamp(first, 0.0001, 0.9);
  const base = central ? equation('priorUnrest', known) : known;
  const change = central ? equation('logOdds', push) : push;
  return 1 / (1 + ((1 - base) / base) * Math.exp(-change));
};

const GROUPS = 8;
/** Months that a drawn time of unrest lasts. */
const UNREST_MONTHS = 2;

/** Whom the companies of a country belong to. */
export interface Owners {
  /** Part of the profits that belongs to owners abroad. */
  readonly abroad: number;
  /** Part of those profits that leaves the country. The rest stays in the companies here. */
  readonly paidOut: number;
}

export interface SocietySetup {
  readonly holders?: IncomeHolders;
  readonly interestAbroad?: () => ArrayLike<number> | undefined;
  readonly keptByBanks?: Float64Array;
  readonly start: Start;
  readonly incomes: Distribution;
  /** Pay of each group, by month. */
  readonly groupPay: readonly Float64Array[];
  readonly afterTax: readonly number[];
  /** The part of all benefits and support that the state still pays in a month. */
  readonly benefitsPart: (month: number) => number;
  /** Pay after tax of the people the state hired. */
  readonly stateKept: number;
  readonly total: number;
  readonly months: number;
  readonly gdp0: number;
  readonly profits0: number;
  readonly profitTax: number;
  readonly owners: Owners;
  /** What owners here get from companies abroad, compared with the start, dollars a year. */
  readonly fromAbroad: ArrayLike<number> | undefined;
  /** Under the new rules: what all owners here have, the amount that their spending goes by. Without it, a fixed part of profits. */
  readonly owned?: {
    /** What they have now, dollars a year. */
    have(): number;
    /** The part of it that is paid out to them, which published figures of incomes count. */
    readonly paidOut: number;
    /** Who has how much with every dollar of it counted. */
    readonly allIncomes: Distribution;
  };
  readonly draw: () => number;
  /** Babies born and the study's link to income, where the country was in it. */
  readonly infants: Infants | undefined;
}

/**
 * Babies born in a year, girls and boys, and how many more of each thousand die before their first birthday for each 1% that
 * income per person is below its usual path (Baird, Friedman and Schady). Only for the countries of their study: those are the
 * countries with infant mortality by sex (scripts/data/infant_deaths.mjs). Elsewhere undefined, and nothing moves.
 */
export interface Infants {
  readonly girlsBorn: number;
  readonly boysBorn: number;
  /** Extra deaths for each baby born, per percent below the path. */
  readonly girls: number;
  readonly boys: number;
  /** Percent below the path beyond which no more die than at it: the study saw no deeper falls on average. */
  readonly furthest: number;
}

const INFANT_FACTS = [
  'infant_mortality_girls',
  'infant_mortality_boys',
  'birth_rate',
  'population',
  'sex_ratio_at_birth',
] as const;

/** The effects of the rule. Only read in the countries of the study, so a run elsewhere goes without them. */
export const INFANT_EFFECTS: readonly string[] = [
  'infant_deaths_income_girls',
  'infant_deaths_income_boys',
  'infant_deaths_sample_mortality_girls',
  'infant_deaths_sample_mortality_boys',
  'infant_deaths_plain_share',
  'infant_deaths_largest_fall',
];

export function infantsAt(
  fact: (indicator: (typeof INFANT_FACTS)[number]) => number | undefined,
  effects: Effects,
): Infants | undefined {
  const [girlsDie, boysDie, rate, people, ratio] = INFANT_FACTS.map(fact);
  if ([girlsDie, boysDie, rate, people, ratio].some(value => value === undefined)) {
    return undefined;
  }
  // The study's mothers lived where about 8 of 100 babies died. Where fewer die today, fewer die of a fall in income too, in
  // proportion, unless the study's number holds as it is (the high end of infant_deaths_plain_share).
  const plain = clamp(effects.of('infant_deaths_plain_share'), 0, 1);
  const part = (today: number, sample: string): number =>
    plain + (1 - plain) * Math.min(1, today / effects.of(sample));
  const girlsBorn = (rate! * people!) / (1 + ratio!);
  return {
    girlsBorn,
    boysBorn: girlsBorn * ratio!,
    girls:
      (effects.of('infant_deaths_income_girls') / 1000) *
      part(girlsDie!, 'infant_deaths_sample_mortality_girls'),
    boys:
      (effects.of('infant_deaths_income_boys') / 1000) *
      part(boysDie!, 'infant_deaths_sample_mortality_boys'),
    furthest: effects.of('infant_deaths_largest_fall'),
  };
}

export interface Society {
  /** The gap between rich and poor with every dollar that owners have. Under the new rules only. */
  readonly giniAll: Series | undefined;
  /** What owners have got so far of a change in profits after tax. Demand reads it. */
  payoutMoved(): number;
  /** The part of it that left for owners abroad. */
  profitsSent(): number;
  step(month: number, work: Work, now: PeopleNow, book: Book): void;
  readonly unrest: { from: number; to: number }[];
  readonly unrestRange: { readonly low: Float64Array; readonly high: Float64Array };
}

/** Where society stands at the start. Pure: the book needs it before the run begins. */
export function societyStart(
  fact: (indicator: 'gini' | 'trust_in_government') => number,
  effects: Effects,
) {
  const unrestBase = effects.range('unrest_base');
  return {
    gini0: fact('gini'),
    unrestBase,
    unrestWork: effects.range('unrest_unemployment'),
    unrestGap: effects.range('unrest_inequality'),
    unrest0: CHANCE_OF(unrestBase.default, 0),
    distrust: clamp(1 - fact('trust_in_government'), 0, 1),
  };
}
export type SocietyStart = ReturnType<typeof societyStart>;

/**
 * The share of people who don't trust the state, and what each reason adds to it. A reason can only turn someone who still trusts,
 * and who is hit by two counts once: of those who still trust, each reason leaves exp(-reason). Where things get better, those who
 * don't trust shrink in the same way.
 */
export function resentmentOf<Id extends string>(
  distrust: number,
  reasons: Readonly<Record<Id, number>>,
): [value: number, parts: Record<Id, number>] {
  const all = sumOf(Object.values<number>(reasons));
  const moved = all >= 0 ? -(1 - distrust) * Math.expm1(-all) : distrust * Math.expm1(all);
  // Each reason has its part of the change, so that the parts add up.
  const each = Math.abs(all) < 1e-9 ? (all >= 0 ? 1 - distrust : distrust) : moved / all;
  const parts = Object.fromEntries(
    Object.entries<number>(reasons).map(([id, reason]) => [id, reason * each]),
  ) as Record<Id, number>;
  return [
    equation('resentment', equation('troubleBefore', distrust) + equation('shift', moved)),
    parts,
  ];
}

export function beginSociety(at: SocietyStart, e: Rules, setup: SocietySetup): Society {
  const { gini0, unrestBase, unrestWork, unrestGap, unrest0, distrust } = at;
  const chanceOf = CHANCE_OF;
  const unrest: { from: number; to: number }[] = [];
  const unrestRange = {
    low: new Float64Array(setup.months + 1).fill(chanceOf(unrestBase.low, 0)),
    high: new Float64Array(setup.months + 1).fill(chanceOf(unrestBase.high, 0)),
  };
  const netPay = new Float64Array(GROUPS);
  const state = { payoutMoved: 0 };
  // Nobody publishes this gap. It lies above the published one by as much as the model's own two figures lie apart at the start.
  const { owned: all } = setup;
  const giniAll =
    all &&
    seriesOf(
      clamp(gini0 + all.allIncomes.gini0 - setup.incomes.gini0, 0, 1),
      GINI_ALL_CAUSES,
      setup.months,
    );

  function step(month: number, { without, payLost }: Work, now: PeopleNow, book: Book): void {
    const profitsBefore = book.change('profits', month - 1);
    // Owners get and spend a change in profits little by little.
    const keptProfits =
      profitsBefore -
      book.change('taxOnProfits', month - 1) -
      (setup.keptByBanks?.[month - 1] ?? 0);
    state.payoutMoved += (keptProfits - state.payoutMoved) / e.payoutMonths;
    const domestic = (1 - setup.owners.abroad) * state.payoutMoved;
    setup.holders?.step(
      month,
      domestic,
      setup.fromAbroad?.[month] ?? 0,
      setup.interestAbroad?.()?.[month] ?? 0,
    );
    const adjustment = setup.holders ? setup.holders.paidHere[month]! - domestic : 0;
    const payout =
      (1 - setup.owners.abroad) * (setup.profits0 - setup.profitTax + state.payoutMoved) +
      adjustment +
      (setup.holders?.received[month] ?? setup.fromAbroad?.[month] ?? 0);
    for (let g = 0; g < GROUPS; g++) {
      netPay[g] = (setup.groupPay[g]![month]! / setup.start.payPart) * now.keptPart[g]!;
    }
    // Those who left work for good with a pension or a disability benefit live on it, as others on benefits do.
    const { onPension, onDisability, pensionPay, disabilityPay } = now.leftForGood;
    const onAny = now.onBenefits.map(
      (count, g) => count + now.onLonger[g]! + onPension[g]! + onDisability[g]!,
    );
    const paidEach = onAny.map((count, g) =>
      count > 0
        ? (setup.afterTax[g]! *
            (now.onBenefits[g]! * (now.payments?.rates[g] ?? now.benefitRate) +
              now.onLonger[g]! * e.benefitFloor) +
            onPension[g]! * pensionPay[g]! +
            onDisability[g]! * disabilityPay[g]!) /
          count
        : 0,
    );
    const leftWithPay = sumOf(onPension) + sumOf(onDisability);
    const { owned } = setup;
    const have = owned?.have() ?? 0;
    const who = {
      jobs: now.atWork,
      pay: netPay,
      ...(now.sentHome && { sentHome: now.sentHome }),
      onBenefits: onAny,
      ...(setup.incomes.pools && {
        formerly: {
          support: now.onSupport,
          hired: now.hiredByState,
          without: now.stillLooking.map((people, g) =>
            Math.max(
              0,
              people -
                onAny[g]! -
                now.onSupport[g]! +
                now.away.leftWorkforce[g]! +
                now.away.ill[g]! +
                now.away.crime[g]!,
            ),
          ),
        },
      }),
      ...((now.payments !== undefined || now.paidOut > 0 || leftWithPay > 0) && {
        benefitPay: paidEach,
      }),
      benefitsPart: setup.benefitsPart(month),
      benefitsBefore: now.before.benefits,
      onSupport: now.before.support + sumOf(now.onSupport),
      noIncome:
        now.before.noIncome +
        sumOf(now.stillLooking) -
        sumOf(onAny) -
        sumOf(now.onSupport) +
        sumOf(now.away.leftWorkforce) +
        sumOf(now.away.ill) +
        sumOf(now.away.crime),
      payout: owned ? owned.paidOut * have : e.payout * e.perOwnedHere * Math.max(0, payout),
      hiredByState: {
        count: sumOf(now.hiredByState),
        pay: setup.stateKept,
      },
      forEveryone: now.levy / setup.total,
    };
    const spread = setup.incomes.at(month, who);
    if (owned && giniAll) {
      const { total, ...parts } = owned.allIncomes.at(month, { ...who, payout: have });
      setSeries(giniAll, month, clamp(giniAll.baseline + total, 0, 1), parts);
    }
    book.set(
      'gini',
      month,
      equation(
        'gini',
        clamp(equation('giniBefore', gini0) + equation('spread', spread.total), 0, 1),
      ),
      spread,
    );
    const gap = book.change('gini', month);
    const anger = {
      jobless: e.angerWork * without,
      inequality: e.angerGap * gap,
      pay: e.angerPay * payLost,
    };
    book.set('resentment', month, ...resentmentOf(distrust, anger));
    const [work, inequality] = [without * 100, gap * 100];
    const odds = {
      jobless: unrestWork.default * work,
      inequality: unrestGap.default * inequality,
    };
    const unrestChance = equation(
      'unrest',
      chanceOf(unrestBase.default, sumOf(Object.values(odds)), true),
    );
    // Each rule at the end that makes unrest least or most likely. Which end that is depends on the direction of the change.
    const ends = [
      [unrestWork.low * work, unrestWork.high * work],
      [unrestGap.low * inequality, unrestGap.high * inequality],
    ] as const;
    unrestRange.low[month] = chanceOf(
      unrestBase.low,
      ends.reduce((sum, [a, b]) => sum + Math.min(a, b), 0),
    );
    unrestRange.high[month] = chanceOf(
      unrestBase.high,
      ends.reduce((sum, [a, b]) => sum + Math.max(a, b), 0),
    );
    book.set('unrestChance', month, unrestChance, odds);
    // More babies die while income per person is below its usual path, which is the run without the shock. Last month's output,
    // since this month's is made later. The population stays as it was, so output and output per person fall alike.
    const infants = setup.infants;
    const below = Math.min(
      infants?.furthest ?? 0,
      Math.max(0, -book.change('gdp', month - 1) / setup.gdp0) * 100,
    );
    book.add('infantDeaths', month, {
      girls: infants ? infants.girlsBorn * infants.girls * below : 0,
      boys: infants ? infants.boysBorn * infants.boys * below : 0,
    });
    book.add('unrestCost', month, {
      chance: (unrestChance - unrest0) * e.unrestDamage * setup.gdp0,
      orders: 0,
    });
    const added = Math.max(0, unrestChance - unrest0);
    const luck = setup.draw();
    if (luck < 1 - (1 - added) ** (1 / 12) && (unrest.at(-1)?.to ?? 0) < month) {
      unrest.push({ from: month, to: Math.min(setup.months, month + UNREST_MONTHS - 1) });
    }
  }

  return {
    giniAll,
    payoutMoved: () => state.payoutMoved,
    profitsSent: () => setup.owners.abroad * setup.owners.paidOut * state.payoutMoved,
    step,
    unrest,
    unrestRange,
  };
}
