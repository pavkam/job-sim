/** Taxes and social contributions, by type. */
import { TAXES } from '../../kit/names';
import { joined, noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = ['other', 'consumption', 'income', 'profit', 'property', 'trade'] as const;
const listWbWdiTaxes = guesses(
  'of GDP',
  from.wbWdiTaxes,
  words(
    'World Development Indicators GC.TAX.YPKG.RV.ZS, GC.TAX.GSRV.RV.ZS, GC.TAX.INTT.RV.ZS and GC.TAX.OTHR.RV.ZS, 2017, for the proportions; the sum: IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 10.87% of GDP; this kind is ',
    { other: '0.1%', income: '13.3%', profit: '18.2%' },
    ' of the taxes, applied to tax_revenue',
  ),
  {
    error: noneKnown,
    note: 'The IMF gives the income taxes of people and companies here only together with other taxes. The World Bank has the sum of the income taxes for 2017, 99.6% of these. People pay 42.3% of income taxes in the middle one of 22 countries (Low income)',
    method: method.taxUnsplit,
  },
);
const listImfWorld = guesses(
  'of GDP',
  from.imfWorld,
  words(
    'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 23.52% of GDP; this kind is ',
    { other: '8.6%', consumption: '30.5%', profit: '30.3%', trade: '8.0%', rest: '0.0%' },
    ' of the taxes, applied to tax_revenue',
  ),
  {
    error: noneKnown,
    note: 'The IMF gives only the sum of all taxes besides social contributions here. We took what is usual: the middle one of 3 countries (Arab States, High income) for each kind',
    method: method.taxUnsplit,
  },
);
const listImfWorldStateTaxCoverage = guesses(
  'of GDP',
  from.imfWorld,
  'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 23.52% of GDP; this kind is 22.6% of the taxes, applied to tax_revenue',
  { error: noneKnown, method: method.stateTaxCoverage },
);
const listOecdTaxes = guesses(
  'of GDP',
  from.oecdTaxes,
  words(
    'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S1311, 2024, in money of the country; this kind is ',
    { income: '22.6%', profit: '31.6%' },
    ' of the taxes, applied to tax_revenue',
  ),
  {
    error: noneKnown,
    note: 'The OECD gives only the sum of the income taxes of people and companies here, 54.2% of all taxes. People pay 41.7% of such taxes in the middle one of 6 countries (Africa, Upper-middle income)',
    method: method.taxUnsplit,
  },
);
const listOurFill = guesses(
  'of GDP',
  from.ourFill,
  'Median share of the total tax in 11 countries: Asia and the Pacific, High income',
  { error: noneKnown, note: note.taxByType, method: method.fillMedian },
);

const asiaAndThePacificHighIncome = listOurFill.of(
  row(TAXES)([0.0120164, 0.0715731, 0.0566735, 0.0498868, 0.0217792, 4.58955e-9, 0.00553706]),
  2025,
);

export const brings = {
  AFG: listWbWdiTaxes.of({ other: 0.000144925, income: 0.0156771, profit: 0.0214112 }, 2025),
  ARE: joined(
    listImfWorld.of(row(columns)([0.0186296, 0.0664652, 0, 0.0658823, 0, 0.0175259]), 2025),
    listImfWorldStateTaxCoverage.of({ social: 0.049249 }, 2025),
  ),
  BRN: listImfWorldStateTaxCoverage.of({ social: 0.0000862829 }, 2025, {
    at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 6.07% of GDP; this kind is 0.2% of the taxes, applied to tax_revenue',
  }),
  BWA: listOecdTaxes.of({ income: 0.0303651, profit: 0.0425363 }, 2025),
  COM: listImfWorld.of({ other: 0.00165683, income: 0.00840369, profit: 0.00907056 }, 2025, {
    at: words(
      'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 8.86% of GDP; this kind is ',
      { other: '1.5%', income: '7.6%', profit: '8.2%' },
      ' of the taxes, applied to tax_revenue',
    ),
    note: 'The IMF gives the income taxes of people and companies here only together with other taxes. Income taxes are 91.3% of these in the middle one of 23 countries (Africa, Lower-middle income). People pay 48.1% of income taxes in the middle one of 23 countries (Africa, Lower-middle income)',
  }),
  CUB: listOecdTaxes.of({ consumption: 0.0613894, trade: 0.00634546 }, 2024, {
    at: 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13 general government, % of GDP, revenue code T_5000, the duties being 9.4% of it, the median of 15 countries: Americas, Upper-middle income',
    note: 'The OECD publishes only the sum of customs duties and other taxes on goods for this country. We shared it as similar countries do',
  }),
  GUM: asiaAndThePacificHighIncome,
  HTI: listImfWorld.of({ other: 0.00217488, income: 0.00165741, profit: 0.00513168 }, 2025, {
    at: words(
      'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 5.00% of GDP; this kind is ',
      { other: '10.1%', income: '7.7%', profit: '23.9%' },
      ' of the taxes, applied to tax_revenue',
    ),
    note: 'The IMF gives the income taxes of people and companies here only together with other taxes. Income taxes are 75.7% of these in the middle one of 3 countries (Americas, Lower-middle income). People pay 24.4% of income taxes in the middle one of 3 countries (Americas, Lower-middle income)',
  }),
  KWT: listImfWorld.of(row(columns)([0.00261995, 0.00934727, 0, 0.00926529, 0, 0.00246474]), 2025, {
    at: words(
      'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 1.71% of GDP; this kind is ',
      { other: '9.2%', consumption: '32.8%', profit: '32.5%', trade: '8.6%', rest: '0.0%' },
      ' of the taxes, applied to tax_revenue',
    ),
  }),
  LBY: listImfWorld.of({ other: 0.000862036, income: 0.00417666, profit: 0.0058508 }, 2025, {
    at: words(
      'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 1.22% of GDP; this kind is ',
      { other: '6.9%', income: '33.6%', profit: '47.1%' },
      ' of the taxes, applied to tax_revenue',
    ),
    note: 'The IMF gives the income taxes of people and companies here only together with other taxes. Income taxes are 92.1% of these in the middle one of 6 countries (Africa, Upper-middle income). People pay 41.7% of income taxes in the middle one of 6 countries (Africa, Upper-middle income)',
  }),
  MMR: listWbWdiTaxes.of({ other: 0.000389052, income: 0.00534473, profit: 0.00883734 }, 2025, {
    at: words(
      'World Development Indicators GC.TAX.YPKG.RV.ZS, GC.TAX.GSRV.RV.ZS, GC.TAX.INTT.RV.ZS and GC.TAX.OTHR.RV.ZS, 2019, for the proportions; the sum: IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 5.67% of GDP; this kind is ',
      { other: '0.5%', income: '6.9%', profit: '11.5%' },
      ' of the taxes, applied to tax_revenue',
    ),
    note: 'The IMF gives the income taxes of people and companies here only together with other taxes. The World Bank has the sum of the income taxes for 2019, 97.3% of these. People pay 37.7% of income taxes in the middle one of 10 countries (Asia and the Pacific, Lower-middle income)',
  }),
  NCL: asiaAndThePacificHighIncome,
  PAK: listOecdTaxes.of({ income: 0.0239393, profit: 0.0395828 }, 2025, {
    at: words(
      'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, in money of the country; this kind is ',
      { income: '15.6%', profit: '25.8%' },
      ' of the taxes, applied to tax_revenue',
    ),
    note: 'The OECD gives only the sum of the income taxes of people and companies here, 41.4% of all taxes. People pay 37.7% of such taxes in the middle one of 10 countries (Asia and the Pacific, Lower-middle income)',
  }),
  PRI: listOurFill.of(
    row(TAXES)([0.00544455, 0.0922418, 0.0325374, 0.03093, 0.0147168, 0.0129777, 0.0168558]),
    2025,
    { at: 'Median share of the total tax in 13 countries: Americas, High income' },
  ),
  PSE: listOurFill.of(
    row(TAXES)([0.00582441, 0.0798979, 0.020744, 0.0272576, 0.00111196, 0, 0.0165541]),
    2025,
    { at: 'Median share of the total tax in 46 countries: Lower-middle income' },
  ),
  PYF: asiaAndThePacificHighIncome,
  TKM: listImfWorldStateTaxCoverage.of({ social: 0.0252592 }, 2025, {
    at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 14.44% of GDP; this kind is 17.8% of the taxes, applied to tax_revenue',
  }),
  VEN: listImfWorld.of({ other: 0.00290067, income: 0.0106175, profit: 0.0415556 }, 2025, {
    at: words(
      'IMF WoRLD, sector S13, 2017: taxes G11 + social security contributions G121, 6.66% of GDP; this kind is ',
      { other: '2.2%', income: '8.2%', profit: '32.1%' },
      ' of the taxes, applied to tax_revenue',
    ),
    note: 'The IMF gives the income taxes of people and companies here only together with other taxes. In 2015, the last year at the OECD, income taxes were 94.7% of these. It divided only 16.6% of them. Of the rest people pay 24.4%, as in the middle one of 3 countries (Americas, Lower-middle income)',
  }),
  ZWE: listImfWorldStateTaxCoverage.of({ social: 0.00020523 }, 2025, {
    at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 11.59% of GDP; this kind is 0.2% of the taxes, applied to tax_revenue',
  }),
  AND: listWbWdiTaxes.of({ other: 0.00000305055, income: 0.0539746, profit: 0.0235769 }, 2025, {
    at: words(
      'World Development Indicators GC.TAX.YPKG.RV.ZS, GC.TAX.GSRV.RV.ZS, GC.TAX.INTT.RV.ZS and GC.TAX.OTHR.RV.ZS, 2024, for the proportions; the sum: IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 26.26% of GDP; this kind is ',
      { other: '0.0%', income: '19.4%', profit: '8.5%' },
      ' of the taxes, applied to tax_revenue',
    ),
    note: 'The IMF gives the income taxes of people and companies here only together with other taxes. The World Bank has the sum of the income taxes for 2024, 100.0% of these. People pay 69.6% of income taxes in the middle one of 33 countries (Europe and Central Asia, High income)',
  }),
  FSM: joined(
    listWbWdiTaxes.of(
      row(columns)([0.0015587, 0.0272924, 0.0276552, 0.0600732, 0, 0.036074]),
      2025,
      {
        at: words(
          'World Development Indicators GC.TAX.YPKG.RV.ZS, GC.TAX.GSRV.RV.ZS, GC.TAX.INTT.RV.ZS and GC.TAX.OTHR.RV.ZS, 2020, for the proportions; the sum: IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 21.27% of GDP; this kind is ',
          {
            other: '0.8%',
            consumption: '13.8%',
            income: '14.0%',
            profit: '30.5%',
            property: '0.0%',
            trade: '18.3%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: 'The IMF gives only the sum of all taxes besides social contributions here. We took the proportions of 2020 at the World Bank. It gives one sum for the income taxes, and people pay 31.5% of these in the middle one of 15 countries (Asia and the Pacific, Upper-middle income)',
      },
    ),
    listImfWorldStateTaxCoverage.of({ social: 0.0446166 }, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 21.27% of GDP; this kind is 22.6% of the taxes, applied to tax_revenue',
    }),
  ),
  NRU: listOecdTaxes.of({ income: 0.0337231, profit: 0.0367695 }, 2025, {
    at: words(
      'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, in money of the country; this kind is ',
      { income: '25.7%', profit: '28.0%' },
      ' of the taxes, applied to tax_revenue',
    ),
    note: 'The OECD gives only the sum of the income taxes of people and companies here, 53.6% of all taxes. People pay 47.8% of such taxes in the middle one of 10 countries (Asia and the Pacific, High income)',
  }),
  SMR: joined(
    listWbWdiTaxes.of(
      row(columns)([0.00505345, 0.0409044, 0.0329508, 0.0143934, 0, 0.000647176]),
      2025,
      {
        at: words(
          'World Development Indicators GC.TAX.YPKG.RV.ZS, GC.TAX.GSRV.RV.ZS, GC.TAX.INTT.RV.ZS and GC.TAX.OTHR.RV.ZS, 2024, for the proportions; the sum: IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 17.62% of GDP; this kind is ',
          {
            other: '5.4%',
            consumption: '43.5%',
            income: '35.0%',
            profit: '15.3%',
            property: '0.0%',
            trade: '0.7%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
        note: 'The IMF gives only the sum of all taxes besides social contributions here. We took the proportions of 2024 at the World Bank. It gives one sum for the income taxes, and people pay 69.6% of these in the middle one of 33 countries (Europe and Central Asia, High income)',
      },
    ),
    listImfWorldStateTaxCoverage.of({ social: 0.000150524 }, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions estimated as 0% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 17.62% of GDP; this kind is 0.2% of the taxes, applied to tax_revenue',
    }),
  ),
} satisfies ByCountry;
