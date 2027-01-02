/**
 * One salaried job in India in the financial year April 2025 to March 2026, under the default tax regime. Amounts are rupees. The app
 * doesn't use it yet, see INDIA.missing. docs/research/tax_reductions.md explains the rules.
 */
import { amountOf, billOf, type Pending, type Read, type Slice } from './slices.ts';

export const INDIA_SOURCES = {
  tax: {
    title: 'Return applicable to individuals, rates of the new regime',
    url: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1',
    place: 'Assessment year 2026-27: slabs, surcharge with marginal relief, cess',
    read: '2027-01-01',
  },
  rebate: {
    title: 'Resident benefits allowable, section 87A',
    url: 'https://wm.incometaxindia.gov.in/w/resident-benefits-allowable',
    place: 'Rebate and marginal relief above ₹1,200,000',
    read: '2027-01-01',
  },
  example: {
    title: 'FAQs, Budget 2026',
    url: 'https://www.incometaxindia.gov.in/documents/20117/15766092/FAQs-Budget-2026.pdf',
    place: 'Page 66, ₹61,500 against ₹10,000',
    read: '2027-01-01',
  },
  fund: {
    title: 'EPFO annual report 2023-24',
    url: 'https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2025/08/Annual_Report_2023-24.pdf',
    place: 'Page 34, coverage and rates',
    read: '2027-01-01',
  },
  insurance: {
    title: 'ESI hospitals, answer of the Ministry of Labour',
    url: 'https://www.labour.gov.in/static/uploads/2025/09/d41796103a2224508f023b23c6842c5a.pdf',
    place: 'Wage limits of ₹21,000 and ₹25,000',
    read: '2027-01-02',
  },
  insuranceRates: {
    title: "ESIC citizen's charter",
    url: 'https://esic.gov.in/attachments/citizens_charter/485c7209dc413fcd841d4f59191e05a4.pdf',
    place: 'Page 30, 0.75% and 3.25%',
    read: '2027-01-01',
  },
  insurancePeriod: {
    title: 'ESI contribution after salary exceeds ₹21,000 under the Social Security Code',
    url: 'https://taxguru.in/corporate-law/esi-contribution-salary-exceeds-rs-21-000-social-security-code.html',
    place: 'Continuing cover to the end of the period, on all wages, each share rounded up. A commentary, not the regulation',
    read: '2027-01-02',
  },
  wages: {
    title: 'FAQs on the labour codes',
    url: 'https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf',
    place: 'Questions 1 to 6, 24, 25 and 97',
    read: '2027-01-02',
  },
  ceiling: {
    title: 'Announcement of S.O. 5109(E)',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313829&lang=2&reg=3',
    place: '₹25,000 from 17 September 2026',
    read: '2027-01-01',
  },
  pay: {
    title: 'Periodic Labour Force Survey 2025, statement 11',
    url: 'https://mospi.gov.in/uploads/publications_reports/publications_reports1780040415321_0624fb13-fb47-40bc-b470-7c7e9635c3ef_PLFS_2025_F_REV_29052026.pdf',
    place: 'Page 52, regular wage and salaried employees, ₹22,699 a month',
    read: '2027-01-01',
  },
} as const satisfies Readonly<Record<string, Read>>;

/** Average pay from the labour force survey. Only a hint of the scale, since it fits neither the worker nor the year of the schedule. */
export const INDIA_PAY_PROXY = {
  rupeesAMonth: 22_699,
  isProxy: true,
  why: 'Calendar 2025, not the financial year. Part-time and public jobs and jobs outside the payroll schemes are in it',
} as const;

export const INDIA: Pending = {
  active: false,
  worker:
    'One resident below 60 with one salary under the default regime, a member of the provident and pension funds',
  leavesOut: [
    'Casual and self-employed workers, and jobs in establishments below the size of the schemes',
    'Professional taxes of the states, the 10% establishments, voluntary contributions on wages above the ceiling',
    'Income taxed at special rates, and the rounding of a return',
  ],
  missing: [
    'Full-time nominal pay of private employees from April 2025 to March 2026',
    'How many of them contribute to each scheme, and how much of their pay counts as wages there',
    'An indicator for the levy on income tax, so that a country can hand it to the engine',
  ],
};

// ---- Income tax

export const SALARY_DEDUCTION = 75_000;
/** Of the tax after rebate, relief and surcharge. */
export const CESS = 0.04;
const SLABS: readonly Slice[] = [
  { from: 0, rate: 0 },
  { from: 400_000, rate: 0.05 },
  { from: 800_000, rate: 0.1 },
  { from: 1_200_000, rate: 0.15 },
  { from: 1_600_000, rate: 0.2 },
  { from: 2_000_000, rate: 0.25 },
  { from: 2_400_000, rate: 0.3 },
];
const REBATE_TO = 1_200_000;
/** Of the tax, where taxable income is above `over`. */
const SURCHARGES = [
  { over: 5_000_000, rate: 0.1 },
  { over: 10_000_000, rate: 0.15 },
  { over: 20_000_000, rate: 0.25 },
] as const;

export interface IndianTax {
  readonly taxable: number;
  /** By the slabs alone. */
  readonly ordinary: number;
  /** After rebate or relief, before the surcharge. */
  readonly afterRelief: number;
  /** With the surcharge and its own relief. This is what the steps of the engine hold. */
  readonly beforeCess: number;
  readonly cess: number;
  readonly total: number;
}
export function incomeTaxOn(salary: number): IndianTax {
  const taxable = Math.max(0, amountOf(salary, 'Salary') - SALARY_DEDUCTION);
  const ordinary = billOf(SLABS, taxable);
  // Above the limit of the rebate nobody pays more than what they earn above it.
  const afterRelief =
    taxable <= REBATE_TO ? 0 : Math.min(ordinary, taxable - REBATE_TO);
  const reached = SURCHARGES.findLastIndex(({ over }) => taxable > over);
  let beforeCess = afterRelief;
  if (reached >= 0) {
    const { over, rate } = SURCHARGES[reached]!;
    const before = SURCHARGES[reached - 1]?.rate ?? 0;
    // The same relief at each new surcharge: no more than the tax at its threshold and all that is earned above.
    beforeCess = Math.min(
      ordinary * (1 + rate),
      billOf(SLABS, over) * (1 + before) + taxable - over,
    );
  }
  const cess = CESS * beforeCess;
  return { taxable, ordinary, afterRelief, beforeCess, cess, total: beforeCess + cess };
}
/** The salaries at which one more rupee begins to be taxed at another rate. */
export function salaryBreaks(): number[] {
  const reliefEnds = SURCHARGES.map(({ over, rate }, k) => {
    const before = SURCHARGES[k - 1]?.rate ?? 0;
    return over + ((rate - before) * billOf(SLABS, over)) / (1 - 0.3 * (1 + rate));
  });
  const taxed = [
    REBATE_TO,
    REBATE_TO + billOf(SLABS, REBATE_TO) / (1 - 0.15),
    ...SLABS.map(({ from }) => from).filter(from => from > REBATE_TO),
    ...SURCHARGES.map(({ over }) => over),
    ...reliefEnds,
  ];
  return taxed.map(amount => amount + SALARY_DEDUCTION);
}

// ---- What counts as wages

/** Days are written 2025-11-21, so they can be compared as text. */
type Day = string;
const dayOf = (day: Day): Day => {
  if (!/^\d{4}-\d\d-\d\d$/.test(day) || Number.isNaN(Date.parse(day))) {
    throw new Error(`${day} is no day`);
  }
  return day;
};
const NEW_WAGES: Day = '2025-11-21';
const YEAR = { from: '2025-04-01', to: '2026-03-31' } as const;
const inYear = (day: Day): Day => {
  if (dayOf(day) < YEAR.from || day > YEAR.to) {
    throw new Error(`${day} lies outside the financial year 2025-26`);
  }
  return day;
};

export interface MonthPay {
  /** Basic wages, dearness allowance and retaining allowance. */
  readonly basic: number;
  /** Allowances that the law leaves out of wages, up to half of all pay. */
  readonly allowances: number;
  /** Paid, but neither wages nor part of the test of one half: gratuity, retrenchment pay, yearly performance pay. */
  readonly aside?: number;
}
/** The wages that contributions count on this day. Since 21 November 2025 allowances beyond half of pay are added back. */
export function wagesOn(day: Day, { basic, allowances, aside = 0 }: MonthPay): number {
  amountOf(basic, 'Basic pay');
  amountOf(allowances, 'Allowances');
  amountOf(aside, 'Other payments');
  return dayOf(day) < NEW_WAGES
    ? basic
    : basic + Math.max(0, allowances - 0.5 * (basic + allowances));
}

// ---- Provident fund, pension and the insurance that goes with them

const FUND = {
  rate: 0.12,
  pension: 0.0833,
  depositInsurance: 0.005,
  administration: 0.005,
} as const;
const RAISED: Day = '2026-09-17';
/** Up to which monthly wages the fund is compulsory. */
export const fundCeiling = (day: Day): number => (dayOf(day) < RAISED ? 15_000 : 25_000);

/** Who was a member stays one when pay rises. Who starts above the ceiling and never was one needs not join. */
export type Membership = 'member' | 'entrant';
export interface FundMonth {
  readonly day: Day;
  readonly wages: number;
  readonly membership: Membership;
  /** Whether the pension scheme covers the member. */
  readonly pension: boolean;
}
export interface FundBill {
  readonly worker: number;
  /** All of the employer's 12%: `toPension` and `toFund` are its two parts. */
  readonly employer: number;
  readonly toPension: number;
  readonly toFund: number;
  readonly depositInsurance: number;
  /** On this worker's wages. The least that an establishment pays is a cost of the firm, not of one worker. */
  readonly administration: number;
}
/** Undefined where the worker isn't covered. Before rounding to whole rupees. */
export function fundOn({ day, wages, membership, pension }: FundMonth): FundBill | undefined {
  amountOf(wages, 'Wages');
  const ceiling = fundCeiling(inYear(day));
  if (membership === 'entrant' && wages > ceiling) {
    return undefined;
  }
  const counted = Math.min(wages, ceiling);
  const employer = FUND.rate * counted;
  const toPension = pension ? FUND.pension * counted : 0;
  return {
    worker: FUND.rate * counted,
    employer,
    toPension,
    toFund: employer - toPension,
    depositInsurance: FUND.depositInsurance * counted,
    administration: FUND.administration * counted,
  };
}

// ---- Health insurance of employees (ESI)

const ESI = {
  worker: 0.0075,
  employer: 0.0325,
  upTo: 21_000,
  upToDisabled: 25_000,
  freeDailyWage: 176,
} as const;
/** April to September, and October to March. */
export const contributionPeriod = (day: Day): string => {
  const [year, month] = [Number(dayOf(day).slice(0, 4)), Number(day.slice(5, 7))];
  return month >= 4 && month <= 9 ? `${year}-04` : `${month >= 10 ? year : year - 1}-10`;
};
export interface InsuredMonth {
  readonly day: Day;
  readonly wages: number;
  readonly daysPaid: number;
}
export interface InsuranceBill {
  readonly covered: boolean;
  readonly worker: number;
  readonly employer: number;
}
/**
 * Month by month, in order, for one job at a covered workplace. Who is covered when a period begins, or when the job does, stays so until it
 * ends and pays on all wages, also above the limit. Before rounding each share up to a whole rupee.
 */
export function insuranceOver(
  months: readonly InsuredMonth[],
  { disabled = false }: { readonly disabled?: boolean } = {},
): InsuranceBill[] {
  const upTo = disabled ? ESI.upToDisabled : ESI.upTo;
  let period = '';
  let covered = false;
  return months.map(({ day, wages, daysPaid }, k) => {
    amountOf(wages, 'Wages');
    inYear(day);
    if (k > 0 && day <= months[k - 1]!.day) {
      throw new Error('The months have to stand in order');
    }
    if (!(daysPaid > 0 && daysPaid <= 31)) {
      throw new Error('A month has 1 to 31 paid days');
    }
    if (contributionPeriod(day) !== period) {
      period = contributionPeriod(day);
      covered = false;
    }
    // Wages that rise above the limit let nobody out before the period ends. That wages which fall to it bring somebody in at once is
    // our reading: the texts we could open only speak of a rise.
    covered ||= wages <= upTo;
    return {
      covered,
      worker: covered && wages / daysPaid > ESI.freeDailyWage ? ESI.worker * wages : 0,
      employer: covered ? ESI.employer * wages : 0,
    };
  });
}
