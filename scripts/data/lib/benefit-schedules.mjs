// A continuous spell for an eligible, involuntarily dismissed worker. Each entry is
// the share in one month of entitlement, before deducting taxes or a waiting period.
import assert from 'node:assert/strict';

export const fourPlaces = x => Number(x.toFixed(4));
export const monthsAt = (count, rate) => Array(count).fill(rate);
const sum = numbers => numbers.reduce((a, b) => a + b, 0);

// Integrate over day boundaries before rounding the shares. A partly paid final
// month belongs in the schedule even when it misses the comparison threshold.
export function calendarMonths(...periods) {
  const days = 365 / 12;
  let start = 0;
  const byMonth = [];
  for (const [length, rate] of periods) {
    const end = start + length;
    for (let m = Math.floor(start / days); m * days < end; m++) {
      const covered = Math.min(end, (m + 1) * days) - Math.max(start, m * days);
      byMonth[m] = (byMonth[m] ?? 0) + (rate * covered) / days;
    }
    start = end;
  }
  return byMonth;
}

export function describeSchedule(rates) {
  assert(rates.length >= 2 && rates.length <= 60 && rates.every(r => r > 0 && r <= 1));
  const second = rates[1];
  const rounded = [...rates.map(fourPlaces), 0];
  return {
    second: fourPlaces(second),
    threshold: rates.findLastIndex(r => r >= 0.9 * second) + 1,
    paid: rates.length,
    steps: rounded.flatMap((r, i) => (r === rounded[i - 1] ? [] : [[i + 1, r]])),
  };
}

// A fully insured first claim. The 115-rial minimum cannot exceed usual earnings.
export function omanRates(wages) {
  const previous = wages.slice(-24);
  assert(previous.length === 24 && previous.every(x => Number.isFinite(x) && x >= 0));
  const mean = sum(previous) / 24;
  assert(mean > 0);
  const rate = part => Math.min(mean, Math.max(115, part * mean)) / mean;
  return [...monthsAt(6, rate(0.6)), ...monthsAt(3, rate(0.5)), ...monthsAt(3, rate(0.4))];
}

// Section 33 employees. Use the contribution ceiling of each earning month,
// never a retroactive increase. A zero is a month without a contribution.
export function thaiRates(priorWages, claimMonth, pay) {
  assert(Number.isInteger(claimMonth) && claimMonth >= 1 && claimMonth <= 12 && pay > 0);
  const wages = priorWages.slice(-15);
  assert(wages.every(w => Number.isFinite(w) && w >= 0));
  if (wages.filter(w => w > 0).length < 6) {
    return [];
  }
  const insured = wages.map((w, i) =>
    Math.min(w, claimMonth - (wages.length - i) >= 1 ? 17500 : 15000),
  );
  const daily = sum(insured.sort((a, b) => b - a).slice(0, 3)) / 90;
  return calendarMonths([180, (0.6 * daily * 30) / pay]);
}

// A regular first claim after at least 26 weeks of work. The district coefficient
// raises the two maxima and minimum. Earnings here already include local pay.
export function russianRates(pay, district = 1) {
  assert(pay > 0 && Number.isFinite(pay) && Number.isFinite(district) && district >= 1);
  const part = (share, cap) =>
    Math.max(1863 * district, Math.min(share * pay, cap * district)) / pay;
  return [...monthsAt(3, part(0.75, 15886)), ...monthsAt(3, part(0.6, 6209))];
}

export const refreshedLaws = {
  OMN: {
    source: 'oman_spf_2026',
    rates: omanRates(monthsAt(24, 325)),
    locator:
      'ILO and Social Protection Fund, June 2026, p. 72, notes 58 and 59. From January 2026 the three rates apply to the mean of the last 24 months. Social Protection Law arts. 115 and 119 for the earlier six months.',
    note: 'Omani national laid off by the employer, first claim after at least 12 insured months in 36. The monthly minimum of 115 rials cannot exceed usual pay. Even at 325 rials (2024 ILO minimum) the floor never binds. Six months pay 60%, three pay 50% and three pay 40%.',
  },
  THA: {
    source: 'thai_sso_2026',
    rates: thaiRates(monthsAt(15, 15853), 7, 15853),
    locator:
      'SSO, unemployment, p. 18. July 2026 layoff at 15,853 baht a month (NSO Q2 Labour Force Survey, Table 18, whole kingdom). Section 57 uses the three highest insured months in the preceding 15 divided by 90.',
    note: 'Six contributions in 15 months. The ceiling rose from 15,000 to 17,500 baht in January 2026. All three highest months qualify at the new base. 60% of the daily base for 180 days, expressed in 30-day pays and averaged over months of 365 / 12 days.',
  },
  RUS: {
    source: 'mintrud_2026',
    rates: russianRates(103014),
    locator:
      'Ministry of Labour, regular claims from 1 February 2026, first and second three-month periods. Rosstat wages and earnings, August 2026, 103,014 roubles a month.',
    note: 'Under 50, employed at least 26 weeks in the prior year. At national average pay the maxima of 15,886 and 6,209 roubles bind at 75% and 60%. The minimum is 1,863. The national example uses a district coefficient of one. Regional coefficients raise both limits.',
  },
};
