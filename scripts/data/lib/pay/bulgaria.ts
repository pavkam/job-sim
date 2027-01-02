/**
 * One ordinary job in Bulgaria in 2025, with the same pay each month. Pay comes in euros, the law is in leva. The app doesn't use it yet,
 * see BULGARIA.missing. docs/research/european_pay_checks.md explains the rules.
 */
import { amountOf, type Pending, type Read } from './slices.ts';

export const BULGARIA_SOURCES = {
  rates: {
    title: 'Remuneration, income tax and social security contributions',
    url: 'https://www.mi.government.bg/en/general/vaznagrajdeniya-i-osigurovki/',
    place:
      'Worker 13.78%, employer 18.92 to 19.62%, tax 10% after contributions, lowest and highest insured pay',
    read: '2027-01-02',
  },
  limits: {
    title: 'Annex 1, contributions of 2025',
    url: 'https://nra.bg/wps/wcm/connect/nra.bg25863/bf946fec-c77d-469a-bf77-9b4a035c90c4/%D0%9F%D1%80%D0%B8%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5_1_20-28-1_08.01.2024.pdf?MOD=AJPERES',
    place: 'Row 1.2, people born after 1959: BGN 3,750 to 31 March 2025, BGN 4,130 from 1 April',
    read: '2027-01-02',
  },
  risk: {
    title: 'Bulgaria, individual: other taxes',
    url: 'https://taxsummaries.pwc.com/bulgaria/individual/other-taxes',
    place: 'Accident fund 0.4 to 1.1% by activity, 0.5% in administration and services',
    read: '2027-01-02',
  },
  euro: {
    title: 'Bilateral conversion rates',
    url: 'https://ec.europa.eu/eurostat/cache/metadata/EN/ert_bil_conv_esms.htm',
    place: 'Bulgarian lev, 1.95583 per euro',
    read: '2027-01-01',
  },
} as const satisfies Readonly<Record<string, Read>>;

export const BULGARIA: Pending = {
  active: false,
  worker: 'One employee born after 1959 in ordinary work (third category), one job all year',
  leavesOut: [
    'Workers born before 1960 and heavier categories of work',
    'Lowest insured pay by occupation and activity, which can be above the general one',
    'Several jobs at once, and deductions beyond contributions',
  ],
  missing: [
    'The risk charge of the average employer. 19.22% is only what the levels of pay at Eurostat imply',
    'A confirmation from Eurostat that it counts the limit of April for all twelve months. That would explain why it has more from the worker than the law: €9.26 at 125% and €80.37 at 167% of average pay',
  ],
};

/** Leva per euro, fixed by law. Only the limits of the law need it. Eurostat gives Bulgarian pay of 2025 in euros already. */
export const LEVA = 1.95583;
const WORKER = 0.1378;
/** What every employer pays. The charge for accidents comes on top. */
const COMPANY = 0.1852;
export const ACCIDENTS = {
  lowest: 0.004,
  offices: 0.005,
  impliedByEurostat: 0.007,
  highest: 0.011,
};
const TAX = 0.1;
/** Insured pay a month in leva. */
export const PERIODS = [
  { months: 3, from: '2025-01-01', lowest: 933, highest: 3750 },
  { months: 9, from: '2025-04-01', lowest: 1077, highest: 4130 },
] as const;

/** Insured pay of the year in euros, for somebody who earns `pay` a year. */
export const insuredOf = (pay: number): number => {
  const month = (amountOf(pay, 'Pay') * LEVA) / 12;
  return (
    PERIODS.reduce(
      (sum, { months, lowest, highest }) =>
        sum + months * Math.min(highest, Math.max(lowest, month)),
      0,
    ) / LEVA
  );
};
export const workerOn = (pay: number): number => WORKER * insuredOf(pay);
export const taxOn = (pay: number): number => TAX * Math.max(0, pay - workerOn(pay));
export function companyOn(pay: number, accidents: number): number {
  if (!(accidents >= ACCIDENTS.lowest && accidents <= ACCIDENTS.highest)) {
    throw new Error('The accident charge lies between 0.4% and 1.1%');
  }
  return (COMPANY + accidents) * insuredOf(pay);
}
/** Yearly pay in euros at which a limit begins or ends. */
export const BREAKS: readonly number[] = PERIODS.flatMap(({ lowest, highest }) =>
  [lowest, highest].map(one => (12 * one) / LEVA),
);

/**
 * Eurostat, earn_nt_net, 2025, one person without children, updated 10 November 2026. Eurostat works these out for an invented worker,
 * so they are modelled and no tax returns. The series breaks in 2024, so no earlier year stands beside them.
 */
export const PAY_POINTS = {
  quality: 'modelled',
  year: 2025,
  // `gross` was asked for in national currency and `euros` in euros. Both are the same, so pay isn't converted again.
  rows: [
    {
      share: 50,
      gross: 9310.77,
      euros: 9310.77,
      tax: 802.77,
      worker: 1283.02,
      all: 11100.3,
      net: 7224.97,
    },
    {
      share: 67,
      gross: 12476.43,
      euros: 12476.43,
      tax: 1075.72,
      worker: 1719.25,
      all: 14874.4,
      net: 9681.46,
    },
    {
      share: 80,
      gross: 14897.23,
      euros: 14897.23,
      tax: 1284.44,
      worker: 2052.84,
      all: 17760.48,
      net: 11559.95,
    },
    {
      share: 100,
      gross: 18621.54,
      euros: 18621.54,
      tax: 1605.55,
      worker: 2566.05,
      all: 22200.6,
      net: 14449.94,
    },
    {
      share: 125,
      gross: 23276.92,
      euros: 23276.92,
      tax: 2006.94,
      worker: 3207.56,
      all: 27750.74,
      net: 18062.42,
    },
    {
      share: 167,
      gross: 31097.97,
      euros: 31097.97,
      tax: 2760.61,
      worker: 3491.85,
      all: 35968.32,
      net: 24845.5,
    },
  ],
} as const;
