/** What the state gets of all that mines and wells make, through taxes, fees, its own share and its companies. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listEitiSummary = guesses(
  'share',
  from.eitiSummary,
  'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: {year} 0.3%/1.6%, 2018 0.4%/1.9%, 2017 0.2%/1.4%, 2016 0.2%/1.4%, 2015 0.2%/1.1%',
  { error: noneKnown, method: method.miningStateShare },
);
const listImfMcdreo = guesses(
  'share',
  from.imfMcdreo,
  'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: {year} 11.4%/18.3%, 2024 14.1%/20.6%, 2023 13.4%/23.5%, 2022 14.3%/29.2%, 2021 9.8%/23.6%',
  { error: noneKnown, method: method.miningStateShareImf },
);
const listOurFill = guesses(
  'share',
  from.ourFill,
  'The middle of 35 countries in which oil, gas and coal earn less than 5% of GDP',
  { error: noneKnown, method: method.miningStateShareFill },
);

const shared = listOurFill.of(0.641, 2024, {
  at: 'The middle of 27 countries in which oil, gas and coal earn at least 5% of GDP',
});

export const miningIsTheStates = {
  AFG: listEitiSummary.of(0.174, 2019),
  AGO: listEitiSummary.of(0.556, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 14.2%/21.8%, 2021 11.6%/25.1%',
  }),
  ALB: listEitiSummary.of(0.258, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 1.0%/2.2%, 2021 0.6%/2.2%, 2020 0.4%/2.1%, 2019 0.7%/2.8%, 2018 2.3%/2.6%',
  }),
  ARE: listImfMcdreo.of(0.571, 2025),
  ARG: listEitiSummary.of(0.18, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 0.7%/3.1%, 2020 0.6%/3.2%, 2018 0.6%/4.0%',
  }),
  ARM: listEitiSummary.of(0.398, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 1.6%/3.9%, 2021 2.1%/5.5%, 2020 1.3%/3.9%, 2019 1.3%/3.3%, 2018 1.3%/2.8%',
  }),
  AUS: estimated(
    share(0.185),
    method.miningStateShare,
    from.australiaMiningTaxes.at(
      'Royalties 26.9 and company tax 36.9 billion dollars in the year to June 2024, over GDP; mining 12.4% of GDP',
      2024,
      'Worked out for the association of mining companies from figures of the tax office. Oil and gas are not in it.',
    ),
  ),
  AUT: listOurFill.of(0.225, 2024),
  AZE: listImfMcdreo.of(0.641, 2025, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2025 17.2%/25.6%, 2024 18.6%/29.0%, 2023 23.7%/33.2%, 2022 18.8%/44.9%, 2021 20.3%/35.0%',
  }),
  BDI: listOurFill.of(0.225, 2024),
  BEL: listOurFill.of(0.225, 2024),
  BEN: listOurFill.of(0.225, 2024),
  BFA: listEitiSummary.of(0.172, 2020, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2020 2.4%/15.7%, 2018 1.4%/10.9%, 2017 1.8%/10.6%, 2016 1.8%/9.2%, 2015 1.6%/8.6%',
  }),
  BGD: listOurFill.of(0.225, 2024),
  BGR: listOurFill.of(0.225, 2024),
  BHR: listImfMcdreo.of(0.778, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 10.4%/14.2%, 2023 11.9%/15.3%, 2022 14.0%/17.5%, 2021 11.7%/15.1%',
  }),
  BHS: listOurFill.of(0.225, 2024),
  BIH: listOurFill.of(0.225, 2024),
  BLR: listOurFill.of(0.225, 2024),
  BLZ: listOurFill.of(0.225, 2024),
  BOL: listOurFill.of(0.225, 2024),
  BRA: listOurFill.of(0.225, 2024),
  BRB: listOurFill.of(0.225, 2024),
  BRN: shared,
  BTN: listOurFill.of(0.225, 2024),
  BWA: listOurFill.of(0.225, 2024),
  CAN: estimated(
    share(0.112),
    method.miningStateShare,
    from.canadaEnergyFacts.at(
      'Government energy revenue, 2019 to 2023: 20 billion dollars a year from oil and gas extraction, over what mining, oil and gas made, 178 billion a year',
      2023,
      'What ores and coal pay is not in it, so it is a little too low.',
    ),
  ),
  CHE: listOurFill.of(0.225, 2024),
  CHL: estimated(
    share(0.132),
    method.miningStateShare,
    from.dipresIfp2024q4.at(
      'Results of 2024: taxes of the ten large private mines 3,447,179 and copper of Codelco 1,345,085 million pesos, of 67,283,221 million or 21.9% of GDP; mining 11.8% of GDP',
      2024,
      'Taxes of smaller mines and the fees for lithium are not in it.',
    ),
  ),
  CHN: listOurFill.of(0.225, 2024),
  CIV: listEitiSummary.of(0.291, 2019, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2019 1.1%/3.3%, 2018 0.6%/2.5%, 2017 0.9%/3.2%, 2016 0.7%/3.2%, 2015 1.0%/3.3%',
  }),
  CMR: listEitiSummary.of(0.861, 2018, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2018 3.4%/3.9%, 2017 2.1%/3.4%, 2016 2.4%/3.5%, 2015 3.4%/3.9%, 2014 4.3%/4.5%',
  }),
  COD: listEitiSummary.of(0.256, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 6.7%/26.1%, 2020 4.3%/16.8%, 2019 5.9%/16.4%, 2017 4.5%/18.7%, 2016 3.0%/16.5%',
  }),
  COG: listEitiSummary.of(0.785, 2017, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2017 18.3%/26.2%, 2016 12.9%/16.0%, 2015 16.8%/21.1%, 2014 29.3%/37.9%',
  }),
  COL: listEitiSummary.of(0.294, 2020, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2020 1.4%/4.1%, 2019 2.5%/5.5%, 2017 1.5%/5.2%, 2016 1.2%/4.7%, 2015 1.7%/5.9%',
  }),
  COM: listOurFill.of(0.225, 2024),
  CPV: shared,
  CRI: listOurFill.of(0.225, 2024),
  CUB: listOurFill.of(0.225, 2024),
  CYP: listOurFill.of(0.225, 2024),
  CZE: listOurFill.of(0.225, 2024),
  DEU: listOurFill.of(0.225, 2024),
  DJI: listOurFill.of(0.225, 2024),
  DNK: listOurFill.of(0.225, 2024),
  DOM: listEitiSummary.of(0.209, 2020, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2020 0.5%/2.4%, 2019 0.2%/1.8%, 2018 0.3%/1.8%, 2017 0.5%/1.9%, 2016 0.4%/2.0%',
  }),
  DZA: listImfMcdreo.of(1, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 12.9%/12.2%, 2023 20.5%/14.3%, 2022 19.3%/19.6%, 2021 11.2%/13.0%',
    note: 'The state gets 1.0 times what mining makes by the accounts. It can’t get more than all, so it stands at 100%.',
  }),
  ECU: listEitiSummary.of(0.437, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 5.0%/10.5%, 2021 3.7%/8.4%, 2020 1.3%/5.4%',
  }),
  EGY: listOurFill.of(0.225, 2024),
  ESP: listOurFill.of(0.225, 2024),
  EST: listOurFill.of(0.225, 2024),
  ETH: listOurFill.of(0.225, 2024),
  FIN: listOurFill.of(0.225, 2024),
  FJI: listOurFill.of(0.225, 2024),
  FRA: listOurFill.of(0.225, 2024),
  GAB: listEitiSummary.of(0.258, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 14.4%/43.6%, 2021 6.9%/37.2%',
  }),
  GBR: listEitiSummary.of(0.103, 2023, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2023 0.3%/0.8%, 2022 0.3%/0.7%, 2021 0.0%/0.6%, 2020 0.0%/0.7%, 2019 0.1%/0.7%',
  }),
  GEO: listOurFill.of(0.225, 2024),
  GHA: listEitiSummary.of(0.158, 2020, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2020 2.2%/10.6%, 2019 2.2%/13.3%, 2018 2.0%/12.7%, 2017 1.5%/10.0%, 2016 0.9%/7.7%',
  }),
  GIN: listEitiSummary.of(0.164, 2020, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2020 2.1%/27.9%, 2019 1.9%/14.5%, 2018 2.6%/16.1%, 2017 3.2%/16.6%, 2016 2.7%/13.8%',
  }),
  GMB: listOurFill.of(0.225, 2024),
  GNB: listOurFill.of(0.225, 2024),
  GRC: listOurFill.of(0.225, 2024),
  GTM: listEitiSummary.of(0.148, 2017, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2017 0.1%/0.7%, 2015 0.2%/1.2%, 2014 0.3%/0.7%',
  }),
  GUM: listOurFill.of(0.225, 2024),
  GUY: listEitiSummary.of(0.162, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 9.6%/61.6%, 2021 6.6%/40.6%, 2020 5.5%/27.1%, 2019 4.3%/15.0%, 2018 1.4%/12.8%',
  }),
  HKG: listOurFill.of(0.225, 2024),
  HND: listOurFill.of(0.225, 2024),
  HRV: listOurFill.of(0.225, 2024),
  HTI: listOurFill.of(0.225, 2024),
  HUN: listOurFill.of(0.225, 2024),
  IDN: listEitiSummary.of(0.286, 2016, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2016 1.8%/7.2%, 2015 2.2%/7.6%, 2014 4.1%/9.8%',
    note: 'Left out: 1 report(s) in which the state got far more than mining made.',
  }),
  IND: listOurFill.of(0.225, 2024),
  IRL: listOurFill.of(0.225, 2024),
  IRN: listImfMcdreo.of(0.308, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 5.5%/9.9%, 2023 2.8%/11.6%, 2022 3.8%/13.4%, 2021 3.1%/9.5%',
  }),
  IRQ: listImfMcdreo.of(0.925, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 36.6%/35.4%, 2023 38.4%/38.9%, 2022 44.7%/51.7%, 2021 34.4%/41.8%',
  }),
  ISL: listOurFill.of(0.225, 2024),
  ISR: listOurFill.of(0.225, 2024),
  ITA: listOurFill.of(0.225, 2024),
  JAM: listOurFill.of(0.225, 2024),
  JOR: listOurFill.of(0.225, 2024),
  JPN: listOurFill.of(0.225, 2024),
  KAZ: listImfMcdreo.of(0.464, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 5.3%/12.2%, 2023 6.4%/12.9%, 2022 8.5%/14.7%, 2021 4.9%/14.2%',
  }),
  KEN: listOurFill.of(0.225, 2024),
  KGZ: listEitiSummary.of(1, 2020, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2020 3.6%/1.1%, 2019 3.1%/1.7%, 2018 2.5%/1.0%, 2017 3.2%/1.0%, 2016 3.1%/0.6%',
    note: 'The state gets 3.3 times what mining makes by the accounts. It can’t get more than all, so it stands at 100%.',
  }),
  KHM: listOurFill.of(0.225, 2024),
  KOR: listOurFill.of(0.225, 2024),
  KWT: listImfMcdreo.of(1, 2023, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2023 70.7%/48.3%, 2022 64.8%/53.8%, 2021 52.3%/43.1%',
    note: 'The state gets 1.2 times what mining makes by the accounts. It can’t get more than all, so it stands at 100%.',
  }),
  LAO: listOurFill.of(0.225, 2024),
  LBN: listOurFill.of(0.225, 2024),
  LBR: listEitiSummary.of(0.14, 2023, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2023 2.1%/15.3%, 2022 1.9%/13.5%, 2019 1.3%/9.0%, 2018 1.1%/8.7%, 2017 0.8%/5.7%',
  }),
  LBY: listImfMcdreo.of(1, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 87.2%/40.4%, 2023 151.6%/40.0%, 2022 145.3%/40.3%, 2021 158.8%/41.0%',
    note: 'The state gets 3.7 times what mining makes by the accounts. It can’t get more than all, so it stands at 100%.',
  }),
  LCA: listOurFill.of(0.225, 2024),
  LKA: listOurFill.of(0.225, 2024),
  LSO: listOurFill.of(0.225, 2024),
  LTU: listOurFill.of(0.225, 2024),
  LUX: listOurFill.of(0.225, 2024),
  LVA: listOurFill.of(0.225, 2024),
  MAC: listOurFill.of(0.225, 2024),
  MAR: listOurFill.of(0.225, 2024),
  MDA: listOurFill.of(0.225, 2024),
  MDG: listEitiSummary.of(0.237, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 0.2%/0.8%, 2020 0.2%/0.6%, 2019 0.2%/1.1%, 2018 0.5%/1.2%, 2017 0.4%/1.0%',
  }),
  MDV: listOurFill.of(0.225, 2024),
  MEX: listEitiSummary.of(0.528, 2018, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2018 2.0%/3.8%, 2017 1.7%/3.8%, 2016 1.8%/3.2%',
  }),
  MKD: listOurFill.of(0.225, 2024),
  MLI: listEitiSummary.of(0.248, 2023, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2023 3.6%/14.2%, 2022 3.5%/14.0%, 2021 2.8%/12.9%, 2020 3.1%/14.6%, 2019 2.5%/10.2%',
  }),
  MLT: listOurFill.of(0.225, 2024),
  MMR: listEitiSummary.of(0.59, 2018, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2018 2.0%/6.0%, 2017 3.1%/5.7%, 2016 4.3%/5.9%, 2015 5.4%/6.9%, 2014 4.7%/8.0%',
  }),
  MNE: listOurFill.of(0.225, 2024),
  MNG: listEitiSummary.of(0.365, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 9.9%/23.0%, 2021 6.6%/24.7%, 2020 8.5%/23.3%, 2019 9.8%/25.3%, 2018 8.2%/25.7%',
  }),
  MOZ: listEitiSummary.of(0.145, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 2.1%/9.8%, 2020 1.3%/9.5%, 2019 1.6%/11.1%, 2018 1.7%/12.5%, 2017 4.5%/11.4%',
  }),
  MRT: listEitiSummary.of(0.225, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 4.0%/17.8%, 2021 5.0%/20.6%, 2020 3.1%/20.9%, 2019 3.3%/14.8%, 2018 5.2%/9.9%',
  }),
  MUS: listOurFill.of(0.225, 2024),
  MWI: listEitiSummary.of(0.395, 2023, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2023 0.4%/0.6%, 2022 0.4%/0.7%, 2020 0.2%/0.7%, 2019 0.3%/0.7%, 2018 0.3%/0.7%',
  }),
  MYS: listOurFill.of(0.225, 2024),
  NAM: listOurFill.of(0.225, 2024),
  NCL: listOurFill.of(0.225, 2024),
  NER: listEitiSummary.of(0.189, 2020, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2020 1.0%/5.2%, 2019 1.0%/5.2%, 2014 2.6%/9.9%',
  }),
  NGA: listEitiSummary.of(0.774, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 4.2%/4.2%, 2020 3.9%/5.0%, 2019 5.1%/6.0%, 2018 5.7%/10.6%, 2017 4.2%/9.1%',
  }),
  NIC: listOurFill.of(0.225, 2024),
  NLD: listEitiSummary.of(0.935, 2023, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2023 0.9%/0.6%, 2022 0.3%/0.8%, 2018 0.2%/0.5%, 2017 0.8%/0.5%',
  }),
  NOR: estimated(
    share(0.614),
    method.miningStateShare,
    from.norwayPetroleumRevenue.at(
      'The government’s revenues: NOK 776.8 billion in 2026, 113 more than in 2025, so 664 in 2025, over GDP of NOK 5518 billion; petroleum 19.6% of GDP (macroeconomic indicators, share of GDP, 2025)',
      2025,
      'Taxes, the state’s own share of the fields and dividends of Equinor. The state puts this into its fund.',
    ),
  ),
  NPL: listOurFill.of(0.225, 2024),
  NZL: listOurFill.of(0.225, 2024),
  OMN: listImfMcdreo.of(0.758, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 23.7%/35.0%, 2023 25.8%/36.9%, 2022 34.1%/40.2%, 2021 26.4%/32.2%',
  }),
  PAK: listOurFill.of(0.225, 2024),
  PAN: listOurFill.of(0.225, 2024),
  PER: listEitiSummary.of(0.186, 2020, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2020 1.6%/8.5%, 2019 1.5%/8.3%, 2018 2.2%/9.3%, 2017 1.7%/9.4%, 2016 1.3%/8.2%',
  }),
  PHL: listEitiSummary.of(0.336, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 0.3%/1.0%, 2020 0.3%/0.8%, 2019 0.3%/0.8%, 2018 0.3%/0.9%, 2017 0.2%/0.9%',
  }),
  PNG: listEitiSummary.of(0.219, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 6.9%/31.6%, 2021 3.7%/25.4%, 2020 2.4%/24.5%, 2019 13.3%/28.3%, 2018 10.4%/27.9%',
  }),
  POL: listOurFill.of(0.225, 2024),
  PRI: listOurFill.of(0.225, 2024),
  PRT: listOurFill.of(0.225, 2024),
  PRY: listOurFill.of(0.225, 2024),
  PSE: listOurFill.of(0.225, 2024),
  PYF: listOurFill.of(0.225, 2024),
  QAT: listImfMcdreo.of(0.658, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 21.6%/37.2%, 2023 26.8%/38.5%, 2022 29.5%/44.3%, 2021 23.9%/36.8%',
  }),
  ROU: listOurFill.of(0.225, 2024),
  RUS: estimated(
    share(0.723),
    method.miningStateShare,
    from.tassMinfin2025.at(
      'Oil and gas revenues of the federal budget, 8,477 billion rubles in 2025, 23.8% less than in 2024: 11125 in 2024, over GDP; mining 7.6% of GDP',
      2024,
      'The ministry’s figure as a news agency quotes it. What the regions get and what coal and ores pay is not in it.',
    ),
  ),
  RWA: listOurFill.of(0.225, 2024),
  SAU: listImfMcdreo.of(0.718, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 17.3%/19.8%, 2023 17.8%/22.9%, 2022 19.7%/30.2%, 2021 16.1%/24.4%',
  }),
  SDN: listOurFill.of(0.225, 2024),
  SEN: listEitiSummary.of(0.214, 2024, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2024 1.6%/7.7%, 2023 1.4%/4.5%, 2022 1.1%/5.1%, 2021 1.0%/4.6%, 2020 0.9%/4.2%',
  }),
  SGP: listOurFill.of(0.225, 2024),
  SLB: listEitiSummary.of(0.375, 2015, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2015 0.1%/3.5%, 2014 2.4%/3.4%',
  }),
  SLE: listEitiSummary.of(0.165, 2023, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2023 0.5%/10.1%, 2022 0.4%/5.5%, 2021 0.8%/4.1%, 2020 0.5%/2.8%, 2019 0.7%/3.7%',
  }),
  SLV: listOurFill.of(0.225, 2024),
  SOM: listOurFill.of(0.225, 2024),
  SRB: listOurFill.of(0.225, 2024),
  STP: listOurFill.of(0.225, 2024),
  SUR: listEitiSummary.of(0.714, 2024, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2024 2.3%/4.8%, 2020 4.0%/5.6%, 2019 2.5%/6.8%, 2018 5.5%/5.8%, 2017 6.8%/6.4%',
    note: 'Left out: 1 report(s) in which the state got far more than mining made.',
  }),
  SVK: listOurFill.of(0.225, 2024),
  SVN: listOurFill.of(0.225, 2024),
  SWE: listOurFill.of(0.225, 2024),
  SWZ: listOurFill.of(0.225, 2024),
  TCD: listEitiSummary.of(0.317, 2019, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2019 8.0%/15.7%, 2018 6.5%/17.4%, 2017 4.1%/12.9%, 2016 4.2%/22.7%, 2015 5.0%/25.8%',
  }),
  TGO: listEitiSummary.of(0.423, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 0.4%/0.8%, 2020 0.4%/0.7%, 2019 0.3%/0.8%, 2018 0.3%/1.1%, 2017 0.4%/1.0%',
  }),
  THA: listOurFill.of(0.225, 2024),
  TJK: listEitiSummary.of(0.627, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 2.7%/4.6%, 2020 1.8%/2.9%, 2019 2.1%/3.3%, 2018 2.5%/3.6%, 2017 2.9%/3.8%',
  }),
  TKM: listImfMcdreo.of(1, 2024, {
    at: 'Balance of the state (GGXOFB_GDP) less its balance without oil (GGXOFBXO_GDPXO, over GDP without mining), over mining, % of GDP: 2024 4.6%/1.5%, 2023 5.7%/1.5%, 2022 6.3%/1.7%, 2021 4.1%/1.5%',
    note: 'The state gets 3.4 times what mining makes by the accounts. It can’t get more than all, so it stands at 100%.',
  }),
  TLS: listEitiSummary.of(0.522, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 43.3%/47.3%, 2021 19.7%/56.4%, 2020 14.2%/27.1%',
    note: 'Left out: 1 report(s) in which the state got far more than mining made.',
  }),
  TON: listOurFill.of(0.225, 2024),
  TTO: listEitiSummary.of(0.541, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 15.3%/20.8%, 2021 5.6%/13.7%, 2020 4.7%/8.6%, 2019 8.2%/12.6%, 2018 4.6%/13.3%',
  }),
  TUN: listOurFill.of(0.225, 2024),
  TUR: listOurFill.of(0.225, 2024),
  TWN: listOurFill.of(0.225, 2024),
  TZA: listEitiSummary.of(0.098, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 1.3%/6.7%, 2019 0.5%/5.3%, 2018 0.6%/5.4%, 2017 0.5%/4.8%, 2016 0.5%/5.9%',
  }),
  UGA: listEitiSummary.of(0.1, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 0.1%/1.6%, 2020 0.2%/1.7%',
  }),
  UKR: listEitiSummary.of(0.787, 2021, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2021 3.8%/6.4%, 2020 4.2%/4.6%, 2019 3.9%/5.6%, 2018 5.0%/6.0%, 2017 4.7%/5.9%',
  }),
  URY: listOurFill.of(0.225, 2024),
  USA: estimated(
    share(0.098),
    method.miningStateShare,
    from.usaMiningRevenue.at(
      'Federal lands and waters 14.61 billion dollars (fiscal year 2025) and severance taxes of the states 21.9 billion (table 1, T53, 2024), over GDP; mining 1.3% of GDP',
      2024,
      'Company taxes of mining are not in it, so it is too low.',
    ),
  ),
  UZB: shared,
  VCT: listOurFill.of(0.225, 2024),
  VEN: shared,
  VNM: listOurFill.of(0.225, 2024),
  VUT: listOurFill.of(0.225, 2024),
  WSM: listOurFill.of(0.225, 2024),
  YEM: listOurFill.of(0.225, 2024),
  ZAF: listOurFill.of(0.225, 2024),
  ZMB: listEitiSummary.of(0.422, 2022, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2022 7.4%/12.9%, 2021 7.4%/17.5%, 2020 6.7%/15.3%, 2019 4.7%/14.2%, 2018 5.2%/14.9%',
  }),
  ZWE: listOurFill.of(0.225, 2024),
  SYC: listEitiSummary.of(0.214, 2015, {
    at: 'Summary data, government revenues from oil, gas and mining over GDP / mining over GDP: 2015 0.1%/0.5%',
  }),
} satisfies ByCountry;
