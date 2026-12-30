/** What lenders ask a company in the middle a year on top of a safe return. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.damodaranCountryRisk,
  'Damodaran, Country Default Spreads and Risk Premiums, January 5, {year}, column Adj. Default Spread, row {country}, 6.4%, plus 1.1% for a company rated Baa2/BBB',
  { error: noneKnown, note: note.lendersAskForRisk, method: method.lendersAskRisk },
);

const africaLowIncome = list.of(0.0812, 2026, {
  at: 'Median of 16 countries: Africa, Low income, 7.0%, plus 1.1% for a company rated Baa2/BBB',
});
const asiaAndThePacificLowerMiddleIncome = list.of(0.0578, 2026, {
  at: 'Median of 9 countries: Asia and the Pacific, Lower-middle income, 4.7%, plus 1.1% for a company rated Baa2/BBB',
});
const africaLowerMiddleIncome = list.of(0.0748, 2026, {
  at: 'Median of 19 countries: Africa, Lower-middle income, 6.4%, plus 1.1% for a company rated Baa2/BBB',
});
const asiaAndThePacificHighIncome = list.of(0.0162, 2026, {
  at: 'Median of 9 countries: Asia and the Pacific, High income, 0.5%, plus 1.1% for a company rated Baa2/BBB',
});
const americasUpperMiddleIncome = list.of(0.0392, 2026, {
  at: 'Median of 16 countries: Americas, Upper-middle income, 2.8%, plus 1.1% for a company rated Baa2/BBB',
});
const americasHighIncome = list.of(0.0247, 2026, {
  at: 'Median of 15 countries: Americas, High income, 1.4%, plus 1.1% for a company rated Baa2/BBB',
});
const europeAndCentralAsiaUpperMiddleIncome = list.of(0.0417, 2026, {
  at: 'Median of 13 countries: Europe and Central Asia, Upper-middle income, 3.1%, plus 1.1% for a company rated Baa2/BBB',
});
const asiaAndThePacificUpperMiddleIncome = list.of(0.043, 2026, {
  at: 'Median of 12 countries: Asia and the Pacific, Upper-middle income, 3.2%, plus 1.1% for a company rated Baa2/BBB',
});
const shared = list.of(0.0367, 2026, {
  at: 'Median of 173 countries: all countries, 2.6%, plus 1.1% for a company rated Baa2/BBB',
});
const europeAndCentralAsiaHighIncome = list.of(0.0177, 2026, {
  at: 'Median of 36 countries: Europe and Central Asia, High income, 0.7%, plus 1.1% for a company rated Baa2/BBB',
});

export const lendersAskForRisk = {
  USA: list.of(0.0134, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row United States, 0.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  AFG: list.of(0.0876, 2026, {
    at: 'Median of 19 countries: Low income, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  AGO: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Angola, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ALB: list.of(0.0417, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Albania, 3.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ARE: list.of(0.0153, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row United Arab Emirates, 0.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ARG: list.of(0.0748, 2026),
  ARM: list.of(0.0417, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Armenia, 3.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  AUS: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Australia, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  AUT: list.of(0.0134, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Austria, 0.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  AZE: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Azerbaijan, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BDI: africaLowIncome,
  BEL: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Belgium, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BEN: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Benin, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BFA: list.of(0.0748, 2026),
  BGD: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Bangladesh, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BGR: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Bulgaria, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BHR: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Bahrain, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BHS: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Bahamas, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BIH: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Bosnia and Herzegovina, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BLR: list.of(0.186, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Belarus, 17.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BLZ: list.of(0.0748, 2026),
  BOL: list.of(0.113, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Bolivia, 10.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BRA: list.of(0.0324, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Brazil, 2.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BRB: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Barbados, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BRN: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Brunei, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  BTN: asiaAndThePacificLowerMiddleIncome,
  BWA: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Botswana, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CAN: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Canada, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CHE: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Switzerland, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CHL: list.of(0.0183, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Chile, 0.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CHN: list.of(0.0171, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row China, 0.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CIV: list.of(0.0367, 2026, {
    at: "Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Côte d'Ivoire, 2.6%, plus 1.1% for a company rated Baa2/BBB",
  }),
  CMR: list.of(0.0748, 2026),
  COD: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Congo (Democratic Republic of), 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  COG: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Congo (Republic of), 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  COL: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Colombia, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  COM: africaLowerMiddleIncome,
  CPV: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Cape Verde, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CRI: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Costa Rica, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CUB: list.of(0.113, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Cuba, 10.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CYP: list.of(0.0213, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Cyprus, 1.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CZE: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Czech Republic, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  DEU: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Germany, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  DJI: africaLowerMiddleIncome,
  DNK: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Denmark, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  DOM: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Dominican Republic, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  DZA: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Algeria, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ECU: list.of(0.0961, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Ecuador, 8.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  EGY: list.of(0.0748, 2026),
  ESP: list.of(0.0213, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Spain, 1.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  EST: list.of(0.0171, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Estonia, 0.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ETH: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Ethiopia, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  FIN: list.of(0.0134, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Finland, 0.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  FJI: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Fiji, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  FRA: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row France, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GAB: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Gabon, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GBR: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row United Kingdom, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GEO: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Georgia, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GHA: list.of(0.0748, 2026),
  GIN: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Guinea, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GMB: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Gambia, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GNB: list.of(0.0748, 2026),
  GRC: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Greece, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GTM: list.of(0.0324, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Guatemala, 2.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GUM: asiaAndThePacificHighIncome,
  GUY: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Guyana, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  HKG: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Hong Kong, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  HND: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Honduras, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  HRV: list.of(0.0213, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Croatia, 1.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  HTI: list.of(0.0961, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Haiti, 8.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  HUN: list.of(0.0273, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Hungary, 1.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  IDN: list.of(0.0273, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Indonesia, 1.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  IND: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row India, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  IRL: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Ireland, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  IRN: list.of(0.0748, 2026),
  IRQ: list.of(0.0748, 2026),
  ISL: list.of(0.0171, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Iceland, 0.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ISR: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Israel, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ITA: list.of(0.0273, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Italy, 1.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  JAM: list.of(0.0417, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Jamaica, 3.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  JOR: list.of(0.0417, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Jordan, 3.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  JPN: list.of(0.0171, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Japan, 0.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  KAZ: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Kazakhstan, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  KEN: list.of(0.0748, 2026),
  KGZ: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Kyrgyzstan, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  KHM: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Cambodia, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  KOR: list.of(0.0153, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Korea, 0.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  KWT: list.of(0.0171, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Kuwait, 0.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  LAO: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Laos, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  LBN: list.of(0.186, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Lebanon, 17.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  LBR: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Liberia, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  LBY: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Libya, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  LCA: americasUpperMiddleIncome,
  LKA: list.of(0.113, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Sri Lanka, 10.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  LSO: africaLowerMiddleIncome,
  LTU: list.of(0.0183, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Lithuania, 0.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  LUX: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Luxembourg, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  LVA: list.of(0.0213, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Latvia, 1.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MAC: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Macao, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MAR: list.of(0.0324, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Morocco, 2.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MDA: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Moldova, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MDG: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Madagascar, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MDV: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Maldives, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MEX: list.of(0.0273, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Mexico, 1.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MKD: list.of(0.0417, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Macedonia, 3.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MLI: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Mali, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MLT: list.of(0.0183, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Malta, 0.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MMR: list.of(0.113, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Myanmar, 10.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MNE: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Montenegro, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MNG: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Mongolia, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MOZ: list.of(0.0961, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Mozambique, 8.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MRT: africaLowerMiddleIncome,
  MUS: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Mauritius, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MWI: list.of(0.0961, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Malawi, 8.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MYS: list.of(0.0213, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Malaysia, 1.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NAM: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Namibia, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NCL: asiaAndThePacificHighIncome,
  NER: list.of(0.0961, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Niger, 8.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NGA: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Nigeria, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NIC: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Nicaragua, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NLD: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Netherlands, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NOR: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Norway, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NPL: list.of(0.0417, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Nepal, 3.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NZL: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row New Zealand, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  OMN: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Oman, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  PAK: list.of(0.0748, 2026),
  PAN: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Panama, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  PER: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Peru, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  PHL: list.of(0.0273, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Philippines, 1.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  PNG: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Papua New Guinea, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  POL: list.of(0.0183, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Poland, 0.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  PRI: americasHighIncome,
  PRT: list.of(0.0213, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Portugal, 1.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  PRY: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Paraguay, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  PSE: list.of(0.0663, 2026, {
    at: 'Median of 37 countries: Lower-middle income, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  PYF: asiaAndThePacificHighIncome,
  QAT: list.of(0.0153, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Qatar, 0.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ROU: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Romania, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  RUS: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Russia, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  RWA: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Rwanda, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SAU: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Saudi Arabia, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SDN: list.of(0.186, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Sudan, 17.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SEN: list.of(0.0748, 2026),
  SGP: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Singapore, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SLB: list.of(0.0748, 2026),
  SLE: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Sierra Leone, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SLV: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row El Salvador, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SOM: list.of(0.0961, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Somalia, 8.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SRB: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Serbia, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  STP: africaLowerMiddleIncome,
  SUR: list.of(0.0748, 2026),
  SVK: list.of(0.0213, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Slovakia, 1.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SVN: list.of(0.0213, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Slovenia, 1.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SWE: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Sweden, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SWZ: list.of(0.0578, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Swaziland, 4.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  TCD: africaLowIncome,
  TGO: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Togo, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  THA: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Thailand, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  TJK: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Tajikistan, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TLS: asiaAndThePacificLowerMiddleIncome,
  TON: asiaAndThePacificUpperMiddleIncome,
  TTO: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Trinidad and Tobago, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  TUN: list.of(0.0748, 2026),
  TUR: list.of(0.0417, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Turkey (updated February 2026), 3.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  TWN: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Taiwan, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  TZA: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Tanzania, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  UGA: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Uganda, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  UKR: list.of(0.113, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Ukraine, 10.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  URY: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Uruguay, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  UZB: list.of(0.0417, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Uzbekistan, 3.1%, plus 1.1% for a company rated Baa2/BBB',
  }),
  VCT: list.of(0.0663, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row St. Vincent & the Grenadines, 5.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  VEN: list.of(0.186, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Venezuela, 17.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  VNM: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Vietnam, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  VUT: asiaAndThePacificLowerMiddleIncome,
  WSM: asiaAndThePacificUpperMiddleIncome,
  YEM: list.of(0.113, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Yemen, Republic, 10.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ZAF: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row South Africa, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ZMB: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Zambia, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ZWE: list.of(0.0876, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Zimbabwe, 7.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ABW: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Aruba, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  AIA: americasUpperMiddleIncome,
  ALA: shared,
  AND: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Andorra (Principality of), 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  ASM: asiaAndThePacificHighIncome,
  ATF: shared,
  ATG: americasHighIncome,
  BLM: shared,
  BMU: list.of(0.0183, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Bermuda, 0.7%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CAF: africaLowIncome,
  COK: list.of(0.0494, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Cook Islands, 3.8%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CUW: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Curacao, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  CYM: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Cayman Islands, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  DMA: americasUpperMiddleIncome,
  ERI: africaLowIncome,
  ESH: africaLowerMiddleIncome,
  FLK: americasHighIncome,
  FRO: europeAndCentralAsiaHighIncome,
  FSM: asiaAndThePacificUpperMiddleIncome,
  GGY: europeAndCentralAsiaHighIncome,
  GNQ: list.of(0.0367, 2026, {
    at: 'Median of 7 countries: Africa, Upper-middle income, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  GRD: americasUpperMiddleIncome,
  GRL: americasHighIncome,
  HMD: shared,
  IMN: list.of(0.0162, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Isle of Man, 0.5%, plus 1.1% for a company rated Baa2/BBB',
  }),
  IOT: shared,
  JEY: europeAndCentralAsiaHighIncome,
  KIR: asiaAndThePacificLowerMiddleIncome,
  KNA: americasHighIncome,
  LIE: list.of(0.0111, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Liechtenstein, 0.0%, plus 1.1% for a company rated Baa2/BBB',
  }),
  MAF: shared,
  MCO: europeAndCentralAsiaHighIncome,
  MHL: asiaAndThePacificUpperMiddleIncome,
  MNP: asiaAndThePacificHighIncome,
  MSR: list.of(0.0298, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Montserrat, 1.9%, plus 1.1% for a company rated Baa2/BBB',
  }),
  NFK: asiaAndThePacificHighIncome,
  NIU: asiaAndThePacificHighIncome,
  NRU: asiaAndThePacificHighIncome,
  PCN: shared,
  PLW: asiaAndThePacificHighIncome,
  PRK: list.of(0.113, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Korea, D.P.R., 10.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SGS: shared,
  SHN: africaLowerMiddleIncome,
  SMR: europeAndCentralAsiaHighIncome,
  SPM: americasHighIncome,
  SSD: africaLowIncome,
  SXM: list.of(0.0367, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row St. Maarten, 2.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SYC: list.of(0.0171, 2026, {
    at: 'Median of 66 countries: High income, 0.6%, plus 1.1% for a company rated Baa2/BBB',
  }),
  SYR: list.of(0.113, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Syria, 10.2%, plus 1.1% for a company rated Baa2/BBB',
  }),
  TCA: list.of(0.0247, 2026, {
    at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Adj. Default Spread, row Turks and Caicos Islands, 1.4%, plus 1.1% for a company rated Baa2/BBB',
  }),
  TUV: asiaAndThePacificUpperMiddleIncome,
  VAT: shared,
  VGB: americasHighIncome,
  VIR: americasHighIncome,
  WLF: asiaAndThePacificHighIncome,
  XKX: europeAndCentralAsiaUpperMiddleIncome,
} satisfies ByCountry;
