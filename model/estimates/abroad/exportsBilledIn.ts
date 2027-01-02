/** Share of the goods sold abroad that is billed in this currency. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses('share', from.invoicing2025, 'median of 15 countries: Lower-middle income', {
  error: noneKnown,
  note: note.exportsBilledIn4,
  method: method.billedFill,
});

const lowIncome = list.of({ other: 0.005146, EUR: 0.007601, own: 0.0005878, USD: 0.9867 }, 2023, {
  at: 'median of 8 countries: Low income',
});
const highIncome = list.of({ other: 0.07665, EUR: 0.0657, own: 0.0911, USD: 0.7665 }, 2023, {
  at: 'median of 21 countries: High income',
});
const americasHighIncome = list.of(
  { other: 0.05826, EUR: 0.02309, own: 0.1062, USD: 0.8125 },
  2023,
  { at: 'median of 6 countries: Americas, High income' },
);
const africaLowerMiddleIncome = list.of(
  { other: 0.008755, EUR: 0.03964, own: 0.03618, USD: 0.9154 },
  2023,
  { at: 'median of 11 countries: Africa, Lower-middle income' },
);
const upperMiddleIncome = list.of(
  { other: 0.0188, EUR: 0.03188, own: 0.008726, USD: 0.9406 },
  2023,
  { at: 'median of 30 countries: Upper-middle income' },
);
const americasUpperMiddleIncome = list.of(
  { other: 0.003537, EUR: 0.007032, own: 0.0008495, USD: 0.9886 },
  2023,
  { at: 'median of 7 countries: Americas, Upper-middle income' },
);
const africaLowIncome = list.of(
  { other: 0.005146, EUR: 0.007601, own: 0.0005878, USD: 0.9867 },
  2023,
  { at: 'median of 8 countries: Africa, Low income' },
);
const asiaAndThePacificHighIncome = list.of(
  { other: 0.07236, EUR: 0.02147, own: 0.08246, USD: 0.8237 },
  2023,
  { at: 'median of 7 countries: Asia and the Pacific, High income' },
);
const asiaAndThePacificUpperMiddleIncome = list.of(
  { other: 0.08596, EUR: 0.006471, own: 0.09781, USD: 0.8098 },
  2023,
  { at: 'median of 8 countries: Asia and the Pacific, Upper-middle income' },
);
const americasHighIncome2 = list.of({ other: 0.05826, EUR: 0.02309, USD: 0.9186 }, 2023, {
  at: 'median of 6 countries: Americas, High income',
  note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
});

export const exportsBilledIn = {
  AFG: lowIncome,
  ARE: highIncome,
  BOL: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  BRB: americasHighIncome,
  BTN: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  CHN: estimated(
    share({ other: 0.06937, EUR: 0.005221, own: 0.272, USD: 0.6534 }),
    method.billedChina,
    from.pbocRmb2025.at(
      'Soochow Securities, section 2.3, page 9, and China Daily Asia, 7 January 2026, page 1. One share of cross-border goods payments in 2024.',
      2024,
      'Estimated invoice currencies for exports. The two reports give one combined share of payments in yuan for exports and imports. We apply that share to both directions. The currency on an invoice can differ from the one used to pay it. We divide the rest using the exports of similar countries in the Global Currencies Database (CC BY-NC-SA 4.0).',
    ),
  ),
  COM: africaLowerMiddleIncome,
  CPV: upperMiddleIncome,
  CUB: americasUpperMiddleIncome,
  DJI: africaLowerMiddleIncome,
  DOM: americasUpperMiddleIncome,
  EGY: africaLowerMiddleIncome,
  ETH: africaLowIncome,
  GAB: upperMiddleIncome,
  GIN: africaLowerMiddleIncome,
  GTM: americasUpperMiddleIncome,
  GUM: list.of({ other: 0.07236, EUR: 0.02147, USD: 0.9062 }, 2023, {
    at: 'median of 7 countries: Asia and the Pacific, High income',
    note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
  }),
  GUY: americasHighIncome,
  HKG: asiaAndThePacificHighIncome,
  HND: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  HTI: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  IRN: asiaAndThePacificUpperMiddleIncome,
  IRQ: upperMiddleIncome,
  JAM: americasUpperMiddleIncome,
  KWT: highIncome,
  LAO: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  LBN: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  LBY: upperMiddleIncome,
  LCA: americasUpperMiddleIncome,
  LKA: asiaAndThePacificUpperMiddleIncome,
  LSO: africaLowerMiddleIncome,
  MEX: americasUpperMiddleIncome,
  MMR: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  MRT: africaLowerMiddleIncome,
  NCL: asiaAndThePacificHighIncome,
  NGA: africaLowerMiddleIncome,
  NIC: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  OMN: highIncome,
  PAN: americasHighIncome2,
  PRI: americasHighIncome2,
  PSE: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  PYF: asiaAndThePacificHighIncome,
  QAT: highIncome,
  SAU: highIncome,
  SDN: africaLowIncome,
  SGP: asiaAndThePacificHighIncome,
  SLV: list.of({ other: 0.003537, EUR: 0.007032, USD: 0.9894 }, 2023, {
    at: 'median of 7 countries: Americas, Upper-middle income',
    note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
  }),
  SOM: africaLowIncome,
  TCD: africaLowIncome,
  TJK: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  TKM: list.of({ other: 0.01052, EUR: 0.4737, own: 0.004712, USD: 0.5111 }, 2023, {
    at: 'median of 12 countries: Europe and Central Asia, Upper-middle income',
  }),
  TTO: americasHighIncome,
  UGA: africaLowIncome,
  VCT: americasUpperMiddleIncome,
  VEN: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  VNM: asiaAndThePacificUpperMiddleIncome,
  VUT: list.of({ other: 0.01476, EUR: 0.04271, own: 0.009784, USD: 0.9327 }, 2023),
  YEM: lowIncome,
} satisfies ByCountry;
