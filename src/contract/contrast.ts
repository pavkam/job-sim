/** Why the same shock hits one country harder than another. */
import type { Iso3 } from './ids';
import type { IndicatorId } from './indicators';

/** What is compared: GDP against the start, and people at work out of the whole workforce. */
export const CONTRAST_METRICS = ['gdp', 'employed'] as const;
export type ContrastMetric = (typeof CONTRAST_METRICS)[number];

/** In what the two countries differ. The engine gives each country these facts of the other, one group at a time. */
export const CONTRAST_CAUSES = [
  'work',
  'benefits',
  'informal',
  'finding',
  'homeLoans',
  'taxes',
  'exports',
  'investment',
  'spending',
  'pay',
  'sectors',
  'money',
] as const;
export type ContrastCause = (typeof CONTRAST_CAUSES)[number];

export interface ContrastFact {
  readonly indicator: IndicatorId;
  readonly own: number;
  readonly other: number;
}

export interface ContrastPart {
  readonly cause: ContrastCause;
  /** Its part of `own` minus `other`, by month. The parts nearly add up to it. */
  readonly amounts: Readonly<Record<ContrastMetric, Float32Array>>;
  /** The change of each country, by month, with this one group of facts taken from the other. */
  readonly borrowed: Contrast['changes'];
  /** The main facts of this group in both countries. */
  readonly facts: readonly ContrastFact[];
  /** At least one of its facts is an estimate in one of the countries. Mark it. */
  readonly estimated: boolean;
}

export interface Contrast {
  readonly own: Iso3;
  readonly other: Iso3;
  /** The change since the start by month, as a share: -0.05 is 5% of GDP less, or 5 of 100 working people fewer at work. */
  readonly changes: Readonly<
    Record<ContrastMetric, { readonly own: Float32Array; readonly other: Float32Array }>
  >;
  readonly parts: readonly ContrastPart[];
}

export interface ContrastReason {
  readonly cause: ContrastCause;
  readonly name: string;
  /** Its part of the gap, as a share like the gap. */
  readonly amount: number;
  /** The change of the harder hit country if it had this one thing from the other. Always milder than its own. */
  readonly borrowed: number;
  /** Goes on after "It hits the United States harder because". Without a full stop. */
  readonly because: string;
  /** The fact that the sentence speaks of. Missing where it speaks of a law or of the shock itself. */
  readonly fact?: ContrastFact;
  readonly estimated: boolean;
}

export interface ContrastAt {
  readonly own: number;
  readonly other: number;
  /** `own` minus `other`. */
  readonly gap: number;
  /** Which one is hit harder. Missing where it hits both about alike: then there are no reasons. */
  readonly harder?: 'own' | 'other';
  /**
   * The largest first, at most three. Only what makes it worse there, never what makes up for it. Empty also where the two differ in
   * so many ways at once that taking them one by one explains less than half.
   */
  readonly reasons: readonly ContrastReason[];
}

interface Words {
  readonly name: string;
  /** What to say if this fact is higher or lower where it hits harder. The fact that differs most is said. */
  readonly facts: Partial<Record<IndicatorId, { readonly more?: string; readonly less?: string }>>;
}

/** Only what the model does: a test swaps each of these facts alone and holds the sentence against the result. */
export const CONTRAST_WORDS: Readonly<Record<ContrastCause, Words>> = {
  work: { name: 'Kinds of work', facts: {} },
  benefits: {
    name: 'Benefits',
    facts: {
      benefit_right_after_job_loss: {
        less: 'fewer of those who lose their job have a right to unemployment benefits',
      },
      benefit_replacement: { less: 'benefits replace less of the pay that is gone' },
      benefit_months: { less: 'benefits fall below the comparison level sooner' },
      benefit_paid_months: { less: 'unemployment benefits end sooner' },
      assistance_coverage: { less: 'fewer people get basic support' },
      assistance_replacement: { less: 'basic support is lower' },
    },
  },
  informal: {
    name: 'Informal work',
    facts: {
      informal_share: {
        less: 'fewer people can fall back on informal work',
      },
    },
  },
  finding: {
    name: 'Finding work again',
    facts: { job_finding_rate: { less: 'people out of work take longer to find a job' } },
  },
  homeLoans: {
    name: 'Loans',
    facts: {
      savings_months: { less: 'people have less saved' },
    },
  },
  taxes: {
    name: 'Taxes and public debt',
    facts: {
      tax_revenue: { less: 'taxes are lower, so people feel more of each dollar of lost pay' },
    },
  },
  exports: {
    name: 'Exports',
    facts: {
      exports: {
        less: 'it sells less to other countries, so more of what it makes needs buyers at home',
      },
    },
  },
  investment: {
    name: 'Investment',
    facts: {
      investment: { more: 'more of its economy is investment, which companies cut first' },
      machine_import_share: {
        more: 'more of the machines and software it buys are made abroad, so that money leaves',
      },
    },
  },
  spending: {
    name: 'Spending at home',
    facts: {
      government_consumption: {
        less: 'less of its economy is what the state buys, which goes on as before',
      },
    },
  },
  pay: {
    name: 'Pay and profits',
    facts: {
      labour_share: { more: 'more of what the economy earns is pay, so lost jobs take more away' },
    },
  },
  sectors: { name: 'Kinds of business', facts: {} },
  money: {
    name: 'The central bank',
    facts: {
      union_gdp_weight: {
        less: 'its interest rate is set for many countries together, or follows another country’s, so it is cut less for this slump',
      },
      policy_rate: { less: 'its central bank has less room to cut its rate' },
    },
  },
};

const ALIKE = 0.005;
const LEAST_PART = 0.15;
const MOST = 3;

function sayWhy(
  { cause, facts }: ContrastPart,
  contrast: Contrast,
  harder: 'own' | 'other',
): Pick<ContrastReason, 'because' | 'fact'> | undefined {
  const softer = harder === 'own' ? 'other' : 'own';
  if (cause === 'work') {
    return { because: 'more of its people do the work that is hit' };
  }
  if (cause === 'homeLoans' && contrast[harder] === 'USA') {
    return {
      because: 'in many places people can walk away from a home that is worth less than its loan',
    };
  }
  const said = facts.flatMap(fact => {
    const [there, here] = [fact[harder], fact[softer]];
    const because = CONTRAST_WORDS[cause].facts[fact.indicator]?.[there > here ? 'more' : 'less'];
    const apart = Math.abs(there - here) / Math.max(Math.abs(there), Math.abs(here), 1e-12);
    return because === undefined || apart < 0.05 ? [] : [{ because, fact, apart }];
  });
  const [first] = said.sort((a, b) => b.apart - a.apart);
  return first && { because: first.because, fact: first.fact };
}

/** The gap in one month and what is behind it, ready to be said. */
export function contrastAt(contrast: Contrast, metric: ContrastMetric, month: number): ContrastAt {
  const [own, other] = [
    contrast.changes[metric].own[month] ?? 0,
    contrast.changes[metric].other[month] ?? 0,
  ];
  const gap = own - other;
  if (Math.abs(gap) < ALIKE) {
    return { own, other, gap, reasons: [] };
  }
  const harder = gap < 0 ? 'own' : 'other';
  const explained = contrast.parts.reduce(
    (sum, part) => sum + (part.amounts[metric][month] ?? 0),
    0,
  );
  if (Math.abs(explained - gap) > Math.abs(gap) / 2) {
    return { own, other, gap, harder, reasons: [] };
  }
  const reasons = contrast.parts
    .flatMap(part => {
      const amount = part.amounts[metric][month] ?? 0;
      const borrowed = part.borrowed[metric][harder][month] ?? 0;
      const helps = amount / gap >= LEAST_PART && borrowed > (harder === 'own' ? own : other);
      const why = helps ? sayWhy(part, contrast, harder) : undefined;
      const { cause, estimated } = part;
      return why
        ? [{ cause, name: CONTRAST_WORDS[cause].name, amount, borrowed, estimated, ...why }]
        : [];
    })
    .sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))
    .slice(0, MOST);
  return { own, other, gap, harder, reasons };
}
