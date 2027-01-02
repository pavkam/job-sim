/**
 * One ordinary insured job in Indonesia in 2025. Amounts are rupiah. The app doesn't use it yet, see INDONESIA.missing.
 * docs/research/insured_pay.md explains the rules.
 */
import { amountOf, billOf, type Pending, type Read, type Slice } from './slices.ts';

export const INDONESIA_SOURCES = {
  tax: {
    title: 'Regulation of the Minister of Finance 168 of 2023',
    url: 'https://jdih.kemenkeu.go.id/api/download/e60a82e0-b218-40f5-9d18-b924aa1e11ce/2023pmkeuangan168.pdf',
    place:
      'Art. 5: premiums of the employer are income. Art. 8: rounding. Art. 10: job expense and deductions',
    read: '2027-01-02',
  },
  bands: {
    title: 'Law 7 of 2021 on the harmonisation of tax rules',
    url: 'https://stats.pajak.go.id/berkas/peraturan/BG15zk0dVk/naskah',
    place: 'Income tax law as changed, art. 17 (1) a',
    read: '2027-01-02',
  },
  rates: {
    title: 'BPJS Ketenagakerjaan: employees',
    url: 'https://www.bpjsketenagakerjaan.go.id/penerima-upah.html',
    place: 'Shares for old-age savings, pension, accidents and death',
    read: '2027-01-01',
  },
  health: {
    title: 'Presidential Regulation 64 of 2020',
    url: 'https://jdih.setneg.go.id/api/hukumproduk/pdf?f=Perpres+Nomor+64+Tahun+2020.pdf&fl=P18873&l=uploads#page=3',
    place: 'Art. 30 and 32: ceiling of Rp12,000,000, floor at the local minimum wage',
    read: '2027-01-02',
  },
  pension: {
    title: 'Letter B/726/022025 of BPJS Ketenagakerjaan, as passed on by an employer',
    url: 'https://www.ptgasi.co.id/wp-content/uploads/2025/05/B-726-022025-PERUBAHAN-BATASAN-UPAH-DAN-MANFAAT-JP-2025.pdf',
    place: 'Points 4 and 6: Rp10,547,400 from 1 March 2025',
    read: '2027-01-02',
  },
  pensionBefore: {
    title: 'Letter B/1387/022024 of BPJS Ketenagakerjaan, as passed on by a payroll company',
    url: 'https://www.ramco.com/hubfs/B%201387%20022024%20Pemberitahuan%20Kenaikan%20Batasan%20Upah%20untuk%20Perhitungan%20Iuran%20Jaminan%20Pensiun%20Tahun%202024.pdf',
    place: 'Points 4 and 5: Rp10,042,300 from March 2024',
    read: '2027-01-02',
  },
  allowance: {
    title: 'Annual tax return, paper form',
    url: 'https://www.pajak.go.id/media/spt-tahunan-op-kertas-v20260205-1f522c00',
    place: 'Page 12: Rp54,000,000 for one person',
    read: '2027-01-01',
  },
} as const satisfies Readonly<Record<string, Read>>;

export const INDONESIA: Pending = {
  active: false,
  worker:
    'One unmarried employee without dependants, one private employer for the whole year, all pay fixed, a member of every programme',
  leavesOut: [
    'Informal and self-employed workers, and firms outside the programmes',
    "Pay that isn't fixed, several employers, and jobs that begin or end during the year",
    'Taxes that the state pays for some industries',
  ],
  missing: [
    'Nominal full-time pay of insured private employees in 2025',
    'How many employees are in each programme, and the average risk charge of their employers',
    'Who got the lower accident premium of 2025. The regulation is on a site that refuses programs',
    'The table of monthly tax rates, to work out what is withheld before December',
  ],
};

const WORKER = { oldAge: 0.02, pension: 0.01, health: 0.01 };
const COMPANY = { oldAge: 0.037, pension: 0.02, health: 0.04, death: 0.003 };
export const ACCIDENTS = { lowest: 0.0024, highest: 0.0174 };
const HEALTH_TO = 12_000_000;
/** Pension insurance counts pay up to this much a month. The limit changes each March. */
export const pensionTo = (month: number): number => (month < 3 ? 10_042_300 : 10_547_400);

export interface Employer {
  /** The local minimum wage a month. Health insurance counts no less. */
  readonly floor: number;
  /** Accident premium by the risk of the work. */
  readonly accidents: number;
  /** Which part of the accident premium a relief takes away. */
  readonly relief?: number;
}

/** One calendar month of 2025. `pay` is fixed pay. */
export function monthOf(pay: number, month: number, { floor, accidents, relief = 0 }: Employer) {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error('Months run from 1 to 12');
  }
  if (!(accidents >= ACCIDENTS.lowest && accidents <= ACCIDENTS.highest)) {
    throw new Error('The accident premium lies between 0.24% and 1.74%');
  }
  if (!(relief >= 0 && relief <= 1)) {
    throw new Error('A relief is a share');
  }
  const pension = Math.min(amountOf(pay, 'Pay'), pensionTo(month));
  const health = Math.min(HEALTH_TO, Math.max(amountOf(floor, 'The minimum wage'), pay));
  const worker = {
    oldAge: WORKER.oldAge * pay,
    pension: WORKER.pension * pension,
    health: WORKER.health * health,
  };
  const company = {
    oldAge: COMPANY.oldAge * pay,
    pension: COMPANY.pension * pension,
    health: COMPANY.health * health,
    accidents: accidents * (1 - relief) * pay,
    death: COMPANY.death * pay,
  };
  return {
    worker,
    company,
    /** Premiums for health, accidents and death count as income of the worker. Old-age savings and pensions don't. */
    taxedGross: pay + company.health + company.accidents + company.death,
    /** The worker's own health premium is not deducted. */
    deducted: worker.oldAge + worker.pension,
  };
}

const BANDS: readonly Slice[] = [
  { from: 0, rate: 0.05 },
  { from: 60_000_000, rate: 0.15 },
  { from: 250_000_000, rate: 0.25 },
  { from: 500_000_000, rate: 0.3 },
  { from: 5_000_000_000, rate: 0.35 },
];
const ALLOWANCE = 54_000_000;
/** 5% of gross, at most Rp500,000 for each month worked. */
export const jobExpense = (gross: number, months: number): number =>
  Math.min(0.05 * amountOf(gross, 'Gross income'), 500_000 * months);
/** Taxable income counts in whole thousands. */
export const taxableOf = (gross: number, deducted: number): number =>
  Math.floor(Math.max(0, gross - jobExpense(gross, 12) - deducted - ALLOWANCE) / 1000) * 1000;

/** The tax of a whole year. `extra` is pay that isn't fixed, such as holiday pay: taxed, but without contributions. */
export function annualTax(pays: readonly number[], employer: Employer, extra = 0): number {
  if (pays.length !== 12) {
    throw new Error('Only whole years were worked out');
  }
  const months = pays.map((pay, k) => monthOf(pay, k + 1, employer));
  const gross = months.reduce(
    (sum, { taxedGross }) => sum + taxedGross,
    amountOf(extra, 'Extra pay'),
  );
  const deducted = months.reduce((sum, one) => sum + one.deducted, 0);
  return billOf(BANDS, taxableOf(gross, deducted));
}
/** What December withholds, or gives back below zero, after what the eleven months before withheld. */
export const decemberTax = (year: number, withheld: readonly number[]): number => {
  if (withheld.length !== 11) {
    throw new Error('Eleven months come before December');
  }
  return year - withheld.reduce((sum, one) => sum + one, 0);
};
