import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const stateOwesIn: readonly Check[] = [
  check(
    'total',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The parts add up to all the debt.',
  ).of({
    'ALB ARG ARM BGD BIH BRA BRB CAN CHE CIV COD COL CRI DEU DOM FJI GBR GEO GTM HND HRV IDN ISL ISR KAZ KEN KGZ LBN LCA LKA MAR MDA MDG MEX MKD MNG MUS NGA NIC PAK PER PNG PRY RUS RWA SEN SLB SUR SVN THA TJK TON TUR UGA URY USA ZAF ZMB':
      every(2),
    AUT: 'USD other',
    'BEL CYP EST FIN FRA HUN LUX': 'EUR',
    'BGR DNK GRC NOR POL': every(3),
    CZE: every(4),
    'ESP ITA NLD SVK': 'USD',
    'ROU SWE': 'EUR USD other',
  }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Public sector debt statistics of the World Bank, {a}Q{b}.',
    from.wbPublicDebtCurrency,
  ).with(['value', 'off', 'year', 'a', 'b'], {
    AUT: { EUR: [0.99875, 0, 2025, 2025, 4] },
    ESP: { EUR: [0.99988, 0, 2026, 2026, 2] },
    HUN: { own: [0.70239, -3.4, 2026, 2026, 2] },
    IRL: { EUR: [1, 0, 2026, 2026, 2] },
    ITA: { EUR: [0.99963, 0, 2026, 2026, 2] },
    LTU: { EUR: [1, 0, 2026, 2026, 2] },
    MLT: { EUR: [1, 0, 2026, 2026, 2] },
    NLD: { EUR: [0.98013, 2, 2026, 2026, 2] },
    PRT: { EUR: [1, 0, 2026, 2026, 2] },
    SVK: { EUR: [0.98458, 1.6, 2026, 2026, 2] },
    SWE: { own: [0.96412, 0.3, 2026, 2026, 2] },
  }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'Public sector debt statistics of the World Bank, 2026Q2.',
    from.wbPublicDebtCurrency,
  ).with(['value', 'off', 'year'], {
    LVA: { EUR: [0.93896, 6.5, 2026] },
    ROU: { own: [0.52284, -9.8, 2026] },
  }),
];
