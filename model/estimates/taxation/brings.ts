/** Taxes and social contributions, by type. */
import { TAXES } from '../../kit/names';
import { estimated, noneKnown, ofGdp } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listImfWorld = guesses(
  'of GDP',
  from.imfWorld,
  'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 23.52% of GDP; this kind is 22.6% of the taxes, applied to tax_revenue',
  { error: noneKnown, method: method.stateTaxCoverage },
);
const listOurFill = guesses(
  'of GDP',
  from.ourFill,
  'Median share of the total tax in 11 countries: Asia and the Pacific, High income',
  { error: noneKnown, note: note.taxByType, method: method.fillMedian },
);

const asiaAndThePacificHighIncome = listOurFill.of(
  row(TAXES)([0.0120164, 0.0566735, 4.58955e-9, 0.0498868, 0.0715731, 0.0217792, 0.00553706]),
  2025,
);

export const brings = {
  ARE: listImfWorld.of({ social: 0.049249 }, 2025),
  BRN: listImfWorld.of({ social: 0.0000862829 }, 2025, {
    at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 6.07% of GDP; this kind is 0.2% of the taxes, applied to tax_revenue',
  }),
  CUB: estimated(
    ofGdp({ consumption: 0.0613894, trade: 0.00634546 }),
    method.taxUnsplit,
    from.oecdTaxes.at(
      'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13 general government, % of GDP, revenue code T_5000, the duties being 9.4% of it, the median of 15 countries: Americas, Upper-middle income',
      2024,
      'The OECD publishes only the sum of customs duties and other taxes on goods for this country. We shared it as similar countries do',
    ),
  ),
  CYP: listImfWorld.of({ social: 0.0691102 }, 2025, {
    at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 32.68% of GDP; this kind is 22.6% of the taxes, applied to tax_revenue',
  }),
  GUM: asiaAndThePacificHighIncome,
  NCL: asiaAndThePacificHighIncome,
  PRI: listOurFill.of(
    row(TAXES)([0.00544455, 0.0325374, 0.0129777, 0.03093, 0.0922418, 0.0147168, 0.0168558]),
    2025,
    { at: 'Median share of the total tax in 13 countries: Americas, High income' },
  ),
  PSE: listOurFill.of(
    row(TAXES)([0.00582441, 0.020744, 0, 0.0272576, 0.0798979, 0.00111196, 0.0165541]),
    2025,
    { at: 'Median share of the total tax in 46 countries: Lower-middle income' },
  ),
  PYF: asiaAndThePacificHighIncome,
  TKM: listImfWorld.of({ social: 0.0252592 }, 2025, {
    at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 14.44% of GDP; this kind is 17.8% of the taxes, applied to tax_revenue',
  }),
  ZWE: listImfWorld.of({ social: 0.00020523 }, 2025, {
    at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 11.59% of GDP; this kind is 0.2% of the taxes, applied to tax_revenue',
  }),
  FSM: listImfWorld.of({ social: 0.0446166 }, 2025, {
    at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 21.27% of GDP; this kind is 22.6% of the taxes, applied to tax_revenue',
  }),
  SMR: listImfWorld.of({ social: 0.000150524 }, 2025, {
    at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 17.62% of GDP; this kind is 0.2% of the taxes, applied to tax_revenue',
  }),
} satisfies ByCountry;
