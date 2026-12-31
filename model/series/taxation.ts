/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures } from '../kit/series';
import * as method from '../methods';
import * as from from '../sources';

export const brings = {
  imfWorld: measures(
    'of GDP',
    from.imfWorld,
    words(
      'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 10.87% of GDP; this kind is ',
      { other: '31.7%', consumption: '27.8%', trade: '40.6%', rest: '0.0%' },
      ' of the taxes, applied to tax_revenue',
    ),
    { error: noneKnown, method: method.stateTaxCoverage },
  ),
  oecdTaxes: measures(
    'of GDP',
    from.oecdTaxes,
    words(
      'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 7.66% of GDP; this kind is ',
      {
        other: '0.3%',
        consumption: '21.0%',
        income: '15.3%',
        profit: '56.2%',
        property: '0.9%',
        social: '0.0%',
        trade: '6.1%',
      },
      ' of the taxes, applied to tax_revenue',
    ),
    { error: noneKnown, method: method.stateTaxCoverage },
  ),
};
