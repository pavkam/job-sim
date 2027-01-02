/**
 * One ordinary job in Shanghai in 2025. It is a local case and never stands for China, see SHANGHAI.missing. Amounts are yuan.
 * docs/research/insured_pay.md explains the rules.
 */
import { amountOf, billOf, type Pending, type Read, type Slice } from './slices.ts';

export const SHANGHAI_SOURCES = {
  earlierInsurance: {
    title: 'Shanghai Changning District, insured pay of an employee',
    url: 'https://www.shcn.gov.cn/col5865/20241025/1270226.html',
    place: '25 October 2024, final paragraph, rates in force from 1 July 2024',
    read: '2027-01-02',
  },
  earlierFund: {
    title: 'Shanghai Housing Fund Management Committee notice 5 of 2024, reproduced by 51Shebao',
    url: 'https://zc.51shebao.com/detail/824005',
    place: 'Section one, monthly basis from 1 July 2024',
    read: '2027-01-02',
  },
  insured: {
    title: 'Limits of insured pay in Shanghai for 2025',
    url: 'https://rsj.sh.gov.cn/tgsgg_17341/20250918/t0035_1435637.html',
    place: 'RMB 7,460 to 37,302 a month from 1 July 2025',
    read: '2027-01-02',
  },
  rule: {
    title: 'Answer of the municipal bureau of human resources on insured pay',
    url: 'https://rsj.sh.gov.cn/tzxgzbldfqk_17405/20231121/t0035_1419612.html',
    place: 'Own average pay of the year before, between 60% and 300% of the local average',
    read: '2027-01-02',
  },
  worker: {
    title: 'Shanghai: first job and social insurance',
    url: 'https://rsj.sh.gov.cn/tmsztc_17502/20240416/t0035_1423576.html',
    place: 'Worker 8%, 2% and 0.5%',
    read: '2027-01-02',
  },
  company: {
    title: 'Shanghai: what an employer pays',
    url: 'https://rsj.sh.gov.cn/tdjjf_17554/20250120/t0035_1430072.html',
    place: '16%, 9% with maternity, 0.5%, accidents 0.2% to 1.9%',
    read: '2027-01-02',
  },
  housing: {
    title: 'Notes on the housing fund for 2025',
    url: 'https://zjw.sh.gov.cn/bmtishi/20250704/7961083f6a9d4c648577e6576a596466.html',
    place:
      'Points 2 to 4: pay of the year before, RMB 36,921 until the new ceiling is published, floor of RMB 2,690',
    read: '2027-01-02',
  },
  housingCeiling: {
    title: 'Housing fund limits of 2025, as passed on by a service company',
    url: 'https://hrlib.ciic-cloud.cn/news/info?id=01k5rb6nd7j4n3ntyfyzv4g1w4',
    place: 'RMB 37,302 a month, and RMB 5,222 for both sides at 7%',
    read: '2027-01-01',
  },
  tax: {
    title: 'Individual income tax schedule',
    url: 'https://shanghai.chinatax.gov.cn/zcfw/zcfgk/grsds/201809/t441789.html',
    place: 'Annual comprehensive income',
    read: '2027-01-01',
  },
} as const satisfies Readonly<Record<string, Read>>;

export const SHANGHAI: Pending = {
  active: false,
  worker:
    'One resident employee with the same employer since 2023, no additional deductions, no bonus taxed apart',
  leavesOut: [
    'New hires and people who change employer, whose insured pay follows other rules',
    'Supplementary housing fund, and the accident rate that a firm earns by its record',
    'Everybody outside Shanghai',
  ],
  missing: [
    'Weights of all cities with their own limits and rates, or a reason to let one city stand for the country',
    'Nominal full-time pay of insured employees in the country, and how many are insured',
  ],
};

const WORKER = { pension: 0.08, health: 0.02, unemployment: 0.005 };
const COMPANY = { pension: 0.16, health: 0.09, unemployment: 0.005 };
export const ACCIDENTS = { lowest: 0.002, highest: 0.019 };
export const HOUSING = { lowest: 0.05, highest: 0.07 };

const BEFORE_JULY_CEILING = 36_921;
/** Limits of insured pay a month. They change on 1 July. The preceding limits remain in force through June. */
export const SOCIAL = {
  firstHalf: { lowest: 7384, highest: BEFORE_JULY_CEILING },
  secondHalf: { lowest: 7460, highest: 37_302 },
} as const;
/** The housing fund has a floor of its own, at the minimum wage. */
export const FUND = {
  firstHalf: { lowest: 2690, highest: BEFORE_JULY_CEILING },
  secondHalf: { lowest: 2690, highest: 37_302 },
} as const;

const within = ({ lowest, highest }: { lowest: number; highest: number }, pay: number): number =>
  Math.min(highest, Math.max(lowest, pay));
const cents = (amount: number): number => Math.round(amount * 100) / 100;

export interface Job {
  /** Pay of each month in 2025. */
  readonly pay: number;
  /** Average monthly pay of 2023, which counts until June, and of 2024, which counts from July. */
  readonly average: { readonly in2023: number; readonly in2024: number };
  /** The share for the housing fund, the same from both sides. */
  readonly housing: number;
  readonly accidents: number;
}

export function monthOf({ average, housing, accidents }: Job, month: number) {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error('Choose a month of 2025');
  }
  if (!(housing >= HOUSING.lowest && housing <= HOUSING.highest)) {
    throw new Error('The housing fund takes 5% to 7%');
  }
  if (!(accidents >= ACCIDENTS.lowest && accidents <= ACCIDENTS.highest)) {
    throw new Error('The accident rate lies between 0.2% and 1.9%');
  }
  const half = month <= 6 ? 'firstHalf' : 'secondHalf';
  const before = amountOf(month <= 6 ? average.in2023 : average.in2024, 'Average pay');
  const insured = within(SOCIAL[half], before);
  /** Each side pays whole yuan into the housing fund. */
  const fund = Math.round(housing * within(FUND[half], before));
  const all = (rates: object): number =>
    (Object.values(rates) as number[]).reduce((sum, rate) => sum + cents(rate * insured), 0);
  return {
    worker: { insurance: all(WORKER), housing: fund },
    company: { insurance: all({ ...COMPANY, accidents }), housing: fund },
  };
}

const BANDS: readonly Slice[] = [
  { from: 0, rate: 0.03 },
  { from: 36_000, rate: 0.1 },
  { from: 144_000, rate: 0.2 },
  { from: 300_000, rate: 0.25 },
  { from: 420_000, rate: 0.3 },
  { from: 660_000, rate: 0.35 },
  { from: 960_000, rate: 0.45 },
];
const ALLOWANCE = 60_000;
/** The tax of the year. It follows pay of this year, while contributions follow pay of the year before. */
export function annualTax(job: Job): number {
  const paidIn = Array.from({ length: 12 }, (_, k) => monthOf(job, k + 1).worker).reduce(
    (sum, { insurance, housing }) => sum + insurance + housing,
    0,
  );
  return billOf(BANDS, Math.max(0, 12 * amountOf(job.pay, 'Pay') - ALLOWANCE - paidIn));
}
