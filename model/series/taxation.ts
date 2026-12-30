/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures } from '../kit/series';
import * as method from '../methods';
import * as from from '../sources';

export const brings = {
  oecdTaxes: measures(
    'of GDP',
    from.oecdTaxes,
    words(
      'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 25.45% of GDP; this kind is ',
      {
        income: '39.9%',
        social: '23.7%',
        profit: '8.9%',
        consumption: '15.1%',
        property: '11.1%',
        trade: '1.1%',
        other: '0.1%',
      },
      ' of the taxes, applied to tax_revenue',
    ),
    { error: noneKnown, method: method.stateTaxCoverage },
  ),
  imfWorld: measures(
    'of GDP',
    from.imfWorld,
    words(
      'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 10.87% of GDP; this kind is ',
      { consumption: '27.8%', trade: '40.6%', other: '31.7%', rest: '0.0%' },
      ' of the taxes, applied to tax_revenue',
    ),
    { error: noneKnown, method: method.stateTaxCoverage },
  ),
};
