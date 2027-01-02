/** Share of the goods bought abroad that is billed in this currency. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses('share', from.invoicing2025, 'median of 14 countries: Lower-middle income', {
  error: noneKnown,
  note: note.importsBilledIn4,
  method: method.billedFill,
});

const lowIncome = list.of({ other: 0.06317, EUR: 0.06194, own: 0.0004003, USD: 0.8745 }, 2023, {
  at: 'median of 7 countries: Low income',
});
const highIncome = list.of({ other: 0.09172, EUR: 0.08731, own: 0.08393, USD: 0.737 }, 2023, {
  at: 'median of 22 countries: High income',
});
const americasHighIncome = list.of(
  { other: 0.01841, EUR: 0.03336, own: 0.04608, USD: 0.9021 },
  2023,
  { at: 'median of 6 countries: Americas, High income' },
);
const americasUpperMiddleIncome = list.of(
  { other: 0.0188, EUR: 0.05754, own: 0.01019, USD: 0.9135 },
  2023,
  { at: 'median of 6 countries: Americas, Upper-middle income' },
);
const africaLowerMiddleIncome = list.of(
  { other: 0.05722, EUR: 0.09905, own: 0.02013, USD: 0.8236 },
  2023,
  { at: 'median of 10 countries: Africa, Lower-middle income' },
);
const upperMiddleIncome = list.of({ other: 0.08228, EUR: 0.1034, own: 0.0219, USD: 0.7924 }, 2023, {
  at: 'median of 29 countries: Upper-middle income',
});
const africaLowIncome = list.of(
  { other: 0.06317, EUR: 0.06194, own: 0.0004003, USD: 0.8745 },
  2023,
  { at: 'median of 7 countries: Africa, Low income' },
);
const asiaAndThePacificHighIncome = list.of(
  { other: 0.0809, EUR: 0.05565, own: 0.1971, USD: 0.6663 },
  2023,
  { at: 'median of 7 countries: Asia and the Pacific, High income' },
);
const asiaAndThePacificUpperMiddleIncome = list.of(
  { other: 0.1209, EUR: 0.03911, own: 0.03088, USD: 0.8091 },
  2023,
  { at: 'median of 9 countries: Asia and the Pacific, Upper-middle income' },
);
const americasHighIncome2 = list.of({ other: 0.01841, EUR: 0.03336, USD: 0.9482 }, 2023, {
  at: 'median of 6 countries: Americas, High income',
  note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
});

export const importsBilledIn = {
  AFG: lowIncome,
  ARE: highIncome,
  BOL: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  BRB: americasHighIncome,
  BTN: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  CAN: americasHighIncome,
  CHN: estimated(
    share({ other: 0.09086, EUR: 0.02938, own: 0.272, USD: 0.6078 }),
    method.billedChina,
    from.pbocRmb2025.at(
      'Soochow Securities, section 2.3, page 9, and China Daily Asia, 7 January 2026, page 1. One share of cross-border goods payments in 2024.',
      2024,
      'Estimated invoice currencies for imports. The two reports give one combined share of payments in yuan for exports and imports. We apply that share to both directions. The currency on an invoice can differ from the one used to pay it. We divide the rest using the imports of similar countries in the Global Currencies Database (CC BY-NC-SA 4.0).',
    ),
  ),
  COL: americasUpperMiddleIncome,
  COM: africaLowerMiddleIncome,
  CPV: upperMiddleIncome,
  CUB: americasUpperMiddleIncome,
  DJI: africaLowerMiddleIncome,
  DOM: americasUpperMiddleIncome,
  EGY: africaLowerMiddleIncome,
  ETH: africaLowIncome,
  GAB: upperMiddleIncome,
  GIN: africaLowerMiddleIncome,
  GMB: africaLowIncome,
  GTM: americasUpperMiddleIncome,
  GUM: list.of({ other: 0.0809, EUR: 0.05565, USD: 0.8634 }, 2023, {
    at: 'median of 7 countries: Asia and the Pacific, High income',
    note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
  }),
  HKG: asiaAndThePacificHighIncome,
  HND: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  HTI: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  IRN: asiaAndThePacificUpperMiddleIncome,
  IRQ: upperMiddleIncome,
  JAM: americasUpperMiddleIncome,
  LAO: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  LBN: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  LBY: upperMiddleIncome,
  LCA: americasUpperMiddleIncome,
  LKA: asiaAndThePacificUpperMiddleIncome,
  LSO: africaLowerMiddleIncome,
  MEX: americasUpperMiddleIncome,
  MMR: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  MRT: africaLowerMiddleIncome,
  NCL: asiaAndThePacificHighIncome,
  NGA: africaLowerMiddleIncome,
  NIC: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  OMN: highIncome,
  PAN: americasHighIncome2,
  PRI: americasHighIncome2,
  PSE: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  PYF: asiaAndThePacificHighIncome,
  QAT: highIncome,
  SDN: africaLowIncome,
  SGP: asiaAndThePacificHighIncome,
  SLV: list.of({ other: 0.0188, EUR: 0.05754, USD: 0.9237 }, 2023, {
    at: 'median of 6 countries: Americas, Upper-middle income',
    note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
  }),
  SOM: africaLowIncome,
  TCD: africaLowIncome,
  TJK: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  TKM: list.of({ other: 0.03014, EUR: 0.4444, own: 0.007493, USD: 0.5179 }, 2023, {
    at: 'median of 12 countries: Europe and Central Asia, Upper-middle income',
  }),
  TTO: americasHighIncome,
  VCT: americasUpperMiddleIncome,
  VEN: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  VNM: asiaAndThePacificUpperMiddleIncome,
  VUT: list.of({ other: 0.09239, EUR: 0.08989, own: 0.01296, USD: 0.8048 }, 2023),
  YEM: lowIncome,
  ZAF: upperMiddleIncome,
} satisfies ByCountry;
