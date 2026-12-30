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

const lowIncome = list.of({ USD: 0.9867, EUR: 0.007601, own: 0.0005878, other: 0.005146 }, 2023, {
  at: 'median of 8 countries: Low income',
});
const highIncome = list.of({ USD: 0.7665, EUR: 0.0657, own: 0.0911, other: 0.07665 }, 2023, {
  at: 'median of 21 countries: High income',
});
const americasHighIncome = list.of(
  { USD: 0.8125, EUR: 0.02309, own: 0.1062, other: 0.05826 },
  2023,
  { at: 'median of 6 countries: Americas, High income' },
);
const africaLowerMiddleIncome = list.of(
  { USD: 0.9154, EUR: 0.03964, own: 0.03618, other: 0.008755 },
  2023,
  { at: 'median of 11 countries: Africa, Lower-middle income' },
);
const upperMiddleIncome = list.of(
  { USD: 0.9406, EUR: 0.03188, own: 0.008726, other: 0.0188 },
  2023,
  { at: 'median of 30 countries: Upper-middle income' },
);
const americasUpperMiddleIncome = list.of(
  { USD: 0.9886, EUR: 0.007032, own: 0.0008495, other: 0.003537 },
  2023,
  { at: 'median of 7 countries: Americas, Upper-middle income' },
);
const africaLowIncome = list.of(
  { USD: 0.9867, EUR: 0.007601, own: 0.0005878, other: 0.005146 },
  2023,
  { at: 'median of 8 countries: Africa, Low income' },
);
const asiaAndThePacificHighIncome = list.of(
  { USD: 0.8237, EUR: 0.02147, own: 0.08246, other: 0.07236 },
  2023,
  { at: 'median of 7 countries: Asia and the Pacific, High income' },
);
const asiaAndThePacificUpperMiddleIncome = list.of(
  { USD: 0.8098, EUR: 0.006471, own: 0.09781, other: 0.08596 },
  2023,
  { at: 'median of 8 countries: Asia and the Pacific, Upper-middle income' },
);
const americasHighIncome2 = list.of({ USD: 0.9186, EUR: 0.02309, other: 0.05826 }, 2023, {
  at: 'median of 6 countries: Americas, High income',
  note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
});

export const exportsBilledIn = {
  AFG: lowIncome,
  ARE: highIncome,
  BOL: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  BRB: americasHighIncome,
  BTN: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  CHN: estimated(
    share({ USD: 0.6534, EUR: 0.005221, own: 0.272, other: 0.06937 }),
    method.billedChina,
    from.pbocRmb2025.at(
      'Part one, section I, Trade in goods: 27.2% of the settlement in 2024',
      2024,
      'Very unsure. China publishes only how much of its trade in goods is paid in yuan, 27.2% in 2024, exports and imports together. How the rest is shared among dollars, euros and others is taken from similar countries.',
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
  GUM: list.of({ USD: 0.9062, EUR: 0.02147, other: 0.07236 }, 2023, {
    at: 'median of 7 countries: Asia and the Pacific, High income',
    note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
  }),
  GUY: americasHighIncome,
  HKG: asiaAndThePacificHighIncome,
  HND: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  HTI: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  IRN: asiaAndThePacificUpperMiddleIncome,
  IRQ: upperMiddleIncome,
  JAM: americasUpperMiddleIncome,
  KWT: highIncome,
  LAO: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  LBN: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  LBY: upperMiddleIncome,
  LCA: americasUpperMiddleIncome,
  LKA: asiaAndThePacificUpperMiddleIncome,
  LSO: africaLowerMiddleIncome,
  MEX: americasUpperMiddleIncome,
  MMR: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  MRT: africaLowerMiddleIncome,
  NCL: asiaAndThePacificHighIncome,
  NGA: africaLowerMiddleIncome,
  NIC: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  OMN: highIncome,
  PAN: americasHighIncome2,
  PRI: americasHighIncome2,
  PSE: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  PYF: asiaAndThePacificHighIncome,
  QAT: highIncome,
  SAU: highIncome,
  SDN: africaLowIncome,
  SGP: asiaAndThePacificHighIncome,
  SLV: list.of({ USD: 0.9894, EUR: 0.007032, other: 0.003537 }, 2023, {
    at: 'median of 7 countries: Americas, Upper-middle income',
    note: 'Trade in goods. No figure for this country was found: this is what is usual in similar ones. Its own money is the US dollar.',
  }),
  SOM: africaLowIncome,
  TCD: africaLowIncome,
  TJK: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  TKM: list.of({ USD: 0.5111, EUR: 0.4737, own: 0.004712, other: 0.01052 }, 2023, {
    at: 'median of 12 countries: Europe and Central Asia, Upper-middle income',
  }),
  TTO: americasHighIncome,
  UGA: africaLowIncome,
  VCT: americasUpperMiddleIncome,
  VEN: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  VNM: asiaAndThePacificUpperMiddleIncome,
  VUT: list.of({ USD: 0.9327, EUR: 0.04271, own: 0.009784, other: 0.01476 }, 2023),
  YEM: lowIncome,
} satisfies ByCountry;
