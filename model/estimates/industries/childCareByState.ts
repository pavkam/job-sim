/** Of all that is paid for child care, the part that the state pays. Preschool in schools is not in it. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const childCareByState = {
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
