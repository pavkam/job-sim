// Independent reconstruction of the cases entered in December 2026.
// Preserve the old law and pay vintages when a newer schedule replaces them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { calendarMonths, monthsAt } from './benefit-schedules.mjs';

export const previous = {
  OMN: {
    year: 2023,
    second: 0.6,
    threshold: 6,
    paid: 6,
    steps: [
      [1, 0.6],
      [7, 0],
    ],
  },
  RUS: {
    year: 2023,
    second: 0.2235,
    threshold: 3,
    paid: 6,
    steps: [
      [1, 0.2235],
      [4, 0.0874],
      [7, 0],
    ],
  },
  THA: {
    year: 2025,
    second: 0.539,
    threshold: 6,
    paid: 6,
    steps: [
      [1, 0.539],
      [6, 0.4947],
      [7, 0],
    ],
  },
};

export function archive(payInDollars, path = 'data/raw/benefit_laws/') {
  const earnings = readTable(path + 'pay.csv').filter(
    r => r.sex === 'SEX_T' && r.classif1 === 'ECO_SECTOR_TOTAL' && r.classif2 === 'CUR_TYPE_LCU',
  );
  const minima = readTable(path + 'minimum.csv');
  const value = (rows, iso, year) => {
    const matches = rows.filter(r => r.ref_area === iso && +r.time === year && r.obs_value !== '');
    assert.equal(matches.length, 1, iso + ' ' + year);
    const v = +matches[0].obs_value;
    assert(v > 0);
    return v;
  };
  const wage = (iso, year) => value(earnings, iso, year);
  const minimum = (iso, year) => value(minima, iso, year);
  const fx = JSON.parse(readFileSync(path + 'dza_rate.json', 'utf8'))[1].find(
    r => r.date === '2025',
  ).value;
  const dz = (payInDollars * fx) / 12;
  const br = wage('BRA', 2025);
  const za = wage('ZAF', 2020);
  const ar = wage('ARG', 2024);
  const cl = wage('CHL', 2024);
  const ru = wage('RUS', 2021);
  const th = wage('THA', 2025);
  const co = wage('COL', 2024);
  const dzBasis = (dz + minimum('DZA', 2024)) / (2 * dz);
  const arBase = Math.min(0.75, minimum('ARG', 2024) / ar);
  const bh = wage('BHR', 2020);
  assert(br > 2222.17 && br < 3703 && 0.6 * bh >= 200 && 0.6 * bh <= 1000);
  assert(za < 17712 && 0.75 * wage('UZB', 2022) <= 3813000);
  assert.equal(minimum('OMN', 2024), 325);
  const clRates = [0.7, 0.6, 0.45, 0.4, 0.35];
  const clCaps = [1003056, 859762, 644820, 573176, 501529];
  const clFloors = [300917, 257928, 193446, 171953, 150460];
  return {
    ARG: [
      [1, 0.85, 0.7].flatMap(f => monthsAt(4, f * arBase)),
      '2024 minimum wage / pay binds before reductions to 85% and 70% in months 5 and 9.',
    ],
    BHR: [
      monthsAt(9, 0.6),
      '2019 ordinary case. 60% of 2020 earnings falls between 200 and 1,000 dinars.',
    ],
    BRA: [
      monthsAt(5, (1777.74 + (br - 2222.17) / 2) / br),
      'Second 2026 band, 1,777.74 plus half the excess over 2,222.17 at 2025 earnings.',
    ],
    CHL: [
      clRates.map((r, i) => Math.min(clCaps[i], Math.max(clFloors[i], r * cl)) / cl),
      'March 2026 shared fund, five monthly bands against 2024 earnings. Month two uses 859,762 pesos.',
    ],
    CHN: [
      monthsAt(24, (0.9 * minimum('CHN', 2022)) / wage('CHN', 2022)),
      '2022 provincial target at nine tenths of the ILO minimum, a proxy for the national payment.',
    ],
    COL: [
      [0.4, 0.3, 0.2, 0.1].map(f => (1.5 * f * minimum('COL', 2024)) / co),
      '2024 earnings and minimum. Four declining pieces of 1.5 minima, 30% in month two.',
    ],
    CPV: [
      monthsAt(4, 0.65),
      'Age 35–49 after more than two insured years. The 2024 case assumes the ceiling does not bind.',
    ],
    DZA: [
      [1, 0.8, 0.6, 0.5].flatMap(f => monthsAt(9, f * dzBasis)),
      '2026 rule, mean of monthly 2025 pay at the WDI official exchange rate and the 2024 minimum.',
    ],
    EGY: [
      calendarMonths([28, 0.75], [28, 0.65], [28, 0.55], [112, 0.45]),
      '2019 law, first insured claim. Integrate 28, 28, 28 and 112 days at 75, 65, 55 and 45% over 365/12 day months.',
    ],
    IDN: [
      monthsAt(6, 0.6 * Math.min(1, 5000000 / wage('IDN', 2024))),
      '2025 rule, insured wage limited to five million rupiah using 2024 pay.',
    ],
    IRN: [
      monthsAt(36, 0.55),
      'Single worker insured over 20 years, 1990 text. The effect of the minimum is unknown.',
    ],
    LAO: [monthsAt(12, 0.6), 'Historical 2013 law, at least 145 insured months.'],
    OMN: [monthsAt(6, 0.6), '2023 law, 24 months of wages above the binding floor.'],
    PHL: [
      monthsAt(2, 0.5 * Math.min(1, 35000 / wage('PHL', 2025))),
      '2025 earnings below the 35,000 peso credit ceiling, after at least 36 contributions.',
    ],
    RUS: [
      [...monthsAt(3, 12792 / ru), ...monthsAt(3, 5000 / ru)],
      '2023 ceilings against 2021 pay.',
    ],
    THA: [calendarMonths([180, (0.6 * 15000) / th]), '2025 wage and ceiling, paid for 180 days.'],
    TUN: [
      monthsAt(12, minimum('TUN', 2019) / wage('TUN', 2019)),
      '2019 minimum divided by 2019 earnings, after economic dismissal.',
    ],
    UKR: [
      monthsAt(3, minimum('UKR', 2022) / wage('UKR', 2022)),
      '2022 martial law example. The minimum wage cap binds for a 90-day claim, counted as three months.',
    ],
    UZB: [
      [0.75, 0.5, 0.5],
      '2025 case. First month 75%, then two at 50%, both under 3,813,000 at 2022 earnings.',
    ],
    VNM: [
      monthsAt(12, Math.min(0.6, (5 * minimum('VNM', 2024)) / wage('VNM', 2024))),
      '2026 case after 12 years, 2024 earnings and five times the minimum wage.',
    ],
    ZAF: [
      calendarMonths([238, 0.292 + 0.308 / (1 + za / (0.4 * 17712))], [127, 0.2]),
      '2020 earnings in the curve at a 2021 ceiling of 17,712. Weight the first 238 days and remaining 127 by overlap with 365/12 day months.',
    ],
  };
}
