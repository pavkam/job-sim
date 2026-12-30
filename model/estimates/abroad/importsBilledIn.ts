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

const lowIncome = list.of({ USD: 0.8745, EUR: 0.06194, own: 0.0004003, other: 0.06317 }, 2023, {
  at: 'median of 7 countries: Low income',
});
const highIncome = list.of({ USD: 0.737, EUR: 0.08731, own: 0.08393, other: 0.09172 }, 2023, {
  at: 'median of 22 countries: High income',
});
const americasHighIncome = list.of(
  { USD: 0.9021, EUR: 0.03336, own: 0.04608, other: 0.01841 },
  2023,
  { at: 'median of 6 countries: Americas, High income' },
);
const americasUpperMiddleIncome = list.of(
  { USD: 0.9135, EUR: 0.05754, own: 0.01019, other: 0.0188 },
  2023,
  { at: 'median of 6 countries: Americas, Upper-middle income' },
);
const africaLowerMiddleIncome = list.of(
  { USD: 0.8236, EUR: 0.09905, own: 0.02013, other: 0.05722 },
  2023,
  { at: 'median of 10 countries: Africa, Lower-middle income' },
);
const upperMiddleIncome = list.of({ USD: 0.7924, EUR: 0.1034, own: 0.0219, other: 0.08228 }, 2023, {
  at: 'median of 29 countries: Upper-middle income',
});
const africaLowIncome = list.of(
  { USD: 0.8745, EUR: 0.06194, own: 0.0004003, other: 0.06317 },
  2023,
  { at: 'median of 7 countries: Africa, Low income' },
);
const asiaAndThePacificHighIncome = list.of(
  { USD: 0.6663, EUR: 0.05565, own: 0.1971, other: 0.0809 },
  2023,
  { at: 'median of 7 countries: Asia and the Pacific, High income' },
);
const asiaAndThePacificUpperMiddleIncome = list.of(
  { USD: 0.8091, EUR: 0.03911, own: 0.03088, other: 0.1209 },
  2023,
  { at: 'median of 9 countries: Asia and the Pacific, Upper-middle income' },
);
const americasHighIncome2 = list.of({ USD: 0.9482, EUR: 0.03336, other: 0.01841 }, 2023, {
  at: 'median of 6 countries: Americas, High income',
  note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
});

export const importsBilledIn = {
  AFG: lowIncome,
  ARE: highIncome,
  BOL: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  BRB: americasHighIncome,
  BTN: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  CAN: americasHighIncome,
  CHN: estimated(
    share({ USD: 0.6078, EUR: 0.02938, own: 0.272, other: 0.09086 }),
    method.billedChina,
    from.pbocRmb2025.at(
      'Part one, section I, Trade in goods: 27.2% of the settlement in 2024',
      2024,
      'Very unsure. China publishes only how much of its trade in goods is paid in yuan, 27.2% in 2024, exports and imports together. How the rest is shared among dollars, euros and others is taken from similar countries.',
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
  GUM: list.of({ USD: 0.8634, EUR: 0.05565, other: 0.0809 }, 2023, {
    at: 'median of 7 countries: Asia and the Pacific, High income',
    note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
  }),
  HKG: asiaAndThePacificHighIncome,
  HND: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  HTI: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  IRN: asiaAndThePacificUpperMiddleIncome,
  IRQ: upperMiddleIncome,
  JAM: americasUpperMiddleIncome,
  LAO: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  LBN: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  LBY: upperMiddleIncome,
  LCA: americasUpperMiddleIncome,
  LKA: asiaAndThePacificUpperMiddleIncome,
  LSO: africaLowerMiddleIncome,
  MEX: americasUpperMiddleIncome,
  MMR: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  MRT: africaLowerMiddleIncome,
  NCL: asiaAndThePacificHighIncome,
  NGA: africaLowerMiddleIncome,
  NIC: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  OMN: highIncome,
  PAN: americasHighIncome2,
  PRI: americasHighIncome2,
  PSE: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  PYF: asiaAndThePacificHighIncome,
  QAT: highIncome,
  SDN: africaLowIncome,
  SGP: asiaAndThePacificHighIncome,
  SLV: list.of({ USD: 0.9237, EUR: 0.05754, other: 0.0188 }, 2023, {
    at: 'median of 6 countries: Americas, Upper-middle income',
    note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
  }),
  SOM: africaLowIncome,
  TCD: africaLowIncome,
  TJK: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  TKM: list.of({ USD: 0.5179, EUR: 0.4444, own: 0.007493, other: 0.03014 }, 2023, {
    at: 'median of 12 countries: Europe and Central Asia, Upper-middle income',
  }),
  TTO: americasHighIncome,
  VCT: americasUpperMiddleIncome,
  VEN: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  VNM: asiaAndThePacificUpperMiddleIncome,
  VUT: list.of({ USD: 0.8048, EUR: 0.08989, own: 0.01296, other: 0.09239 }, 2023),
  YEM: lowIncome,
  ZAF: upperMiddleIncome,
} satisfies ByCountry;
