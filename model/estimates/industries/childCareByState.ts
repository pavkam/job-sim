/** Of all that is paid for child care, the part that the state pays. Preschool in schools is not in it. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdFamilyPf31,
  'Chart PF3.1.A, {country}, Childcare: 0.1320% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 1.73 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 41.0% of GDP',
  {
    error: noneKnown,
    note: 'The state 0.13% of GDP, households 0.07%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 92%',
    method: method.childCareEurope,
  },
);

export const childCareByState = {
  BEL: list.of(0.65, 2021),
  DEU: list.of(0.567, 2021, {
    at: 'Chart PF3.1.A, Germany, Childcare: 0.1997% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 3.69 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 41.4% of GDP',
    note: 'The state 0.20% of GDP, households 0.15%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 84%',
  }),
  DNK: list.of(0.528, 2021, {
    at: 'Chart PF3.1.A, Denmark, Childcare: 0.7378% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 17.12 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 38.5% of GDP',
    note: 'The state 0.74% of GDP, households 0.66%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 65%',
  }),
  FIN: list.of(0.725, 2021, {
    at: 'Chart PF3.1.A, Finland, Childcare: 0.6728% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 6.4 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 39.8% of GDP',
    note: 'The state 0.67% of GDP, households 0.26%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 83%',
  }),
  FRA: list.of(0.867, 2021, {
    at: 'Chart PF3.1.A, France, Childcare: 0.5722% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 2.03 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 43.2% of GDP',
    note: 'The state 0.57% of GDP, households 0.09%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 93%',
  }),
  HUN: list.of(0.775, 2021, {
    at: 'Chart PF3.1.A, Hungary, Childcare: 0.1369% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 1 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 39.8% of GDP',
    note: 'The state 0.14% of GDP, households 0.04%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 94%',
  }),
  ISL: list.of(0.962, 2021, {
    at: 'Chart PF3.1.A, Iceland, Childcare: 1.0430% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 0.96 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 42.8% of GDP',
    note: 'The state 1.04% of GDP, households 0.04%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 98%',
  }),
  ITA: list.of(0.375, 2021, {
    at: 'Chart PF3.1.A, Italy, Childcare: 0.0804% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 2.8 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 47.8% of GDP',
    note: 'The state 0.08% of GDP, households 0.13%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 79%',
  }),
  LTU: list.of(0.847, 2021, {
    at: 'Chart PF3.1.A, Lithuania, Childcare: 0.1682% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 0.59 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 51.3% of GDP',
    note: 'The state 0.17% of GDP, households 0.03%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 97%',
  }),
  LVA: list.of(0.794, 2021, {
    at: 'Chart PF3.1.A, Latvia, Childcare: 0.1429% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 0.75 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 49.3% of GDP',
    note: 'The state 0.14% of GDP, households 0.04%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 96%',
  }),
  NLD: list.of(0.618, 2021, {
    at: 'Chart PF3.1.A, Netherlands, Childcare: 0.4087% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 7.39 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 34.1% of GDP',
    note: 'The state 0.41% of GDP, households 0.25%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 76%',
  }),
  SVK: list.of(0.656, 2021, {
    at: 'Chart PF3.1.A, Slovak Republic, Childcare: 0.1038% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 1.21 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 45.0% of GDP',
    note: 'The state 0.10% of GDP, households 0.05%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 92%',
  }),
  SWE: list.of(0.802, 2021, {
    at: 'Chart PF3.1.A, Sweden, Childcare: 0.9434% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), 6.04 of 1,000, times consumption without imputed rents in nama_10_co3_p3, 38.5% of GDP',
    note: 'The state 0.94% of GDP, households 0.23%. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be 87%',
  }),
  USA: estimated(
    share(0.233),
    method.childCare,
    from.oecdFamilyPf31.at(
      'Chart PF3.1.A, United States, Childcare: 0.0596% of GDP. GDP from bea_nipa_annual (A191RC). Child care sold from census_sas_2022 (6244, 2021) and NS2100NONEMP (census_nonemployer)',
      2021,
      "14.2 of 60.9 billion dollars. The rest comes from parents and others. Help that comes as lower taxes isn't in it, and money of single states may be missing. With Head Start, which the OECD counts as preschool, it would be about 40.7%. 2021 was a year of the pandemic",
    ),
  ),
} satisfies ByCountry;
