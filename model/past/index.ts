/** What happened in past crises, by indicator. It only tests the engine. */
import type { Check } from '../kit/check';
import type { Then } from '../kit/past';
import * as assistanceCoverage from './assistanceCoverage';
import * as assistanceReplacement from './assistanceReplacement';
import * as averagePay from './averagePay';
import * as badLoans from './badLoans';
import * as benefitCoverage from './benefitCoverage';
import * as benefitMonths from './benefitMonths';
import * as benefitReplacement from './benefitReplacement';
import * as constructionShareByBuyer from './constructionShareByBuyer';
import * as crisisExports from './crisisExports';
import * as crisisHomesBuilt from './crisisHomesBuilt';
import * as crisisPay from './crisisPay';
import * as crisisProfits from './crisisProfits';
import * as crisisStateBuys from './crisisStateBuys';
import * as employment from './employment';
import * as employmentByIsco from './employmentByIsco';
import * as employmentBySector from './employmentBySector';
import * as exports from './exports';
import * as gdp from './gdp';
import * as gini from './gini';
import * as governmentSpending from './governmentSpending';
import * as homicideRate from './homicideRate';
import * as housePrices from './housePrices';
import * as householdConsumption from './householdConsumption';
import * as imports from './imports';
import * as inflation from './inflation';
import * as informalShare from './informalShare';
import * as investment from './investment';
import * as labourShare from './labourShare';
import * as longTermUnemployedShare from './longTermUnemployedShare';
import * as noticeMonths from './noticeMonths';
import * as participationRate from './participationRate';
import * as policyRate from './policyRate';
import * as publicDebt from './publicDebt';
import * as realRent from './realRent';
import * as sectorValueAdded from './sectorValueAdded';
import * as severanceMonths from './severanceMonths';
import * as shortTimeCompanyContributions from './shortTimeCompanyContributions';
import * as shortTimeCompanyPay from './shortTimeCompanyPay';
import * as shortTimeMonths from './shortTimeMonths';
import * as shortTimePay from './shortTimePay';
import * as slumpMonths from './slumpMonths';
import * as suicideRate from './suicideRate';
import * as taxRevenue from './taxRevenue';
import * as temporaryMonths from './temporaryMonths';
import * as temporaryShare from './temporaryShare';
import * as theftRate from './theftRate';
import * as unemploymentRate from './unemploymentRate';
import * as unemploymentRateNational from './unemploymentRateNational';
import * as unemploymentSpending from './unemploymentSpending';
import * as workforce from './workforce';

export interface PastFact {
  readonly numbers: readonly Then[];
  /** Their cells are years: `2008`, or `2008.y1` in a table. */
  readonly checks: readonly Check[];
}
export const PAST: Readonly<Record<string, PastFact>> = {
  workforce: workforce,
  employment: employment,
  unemployment_rate: unemploymentRate,
  participation_rate: participationRate,
  informal_share: informalShare,
  average_pay: averagePay,
  notice_months: noticeMonths,
  severance_months: severanceMonths,
  government_spending: governmentSpending,
  public_debt: publicDebt,
  tax_revenue: taxRevenue,
  gdp: gdp,
  household_consumption: householdConsumption,
  slump_months: slumpMonths,
  bad_loans: badLoans,
  inflation: inflation,
  policy_rate: policyRate,
  employment_by_sector: employmentBySector,
  sector_value_added: sectorValueAdded,
  crisis_exports: crisisExports,
  crisis_state_buys: crisisStateBuys,
  crisis_homes_built: crisisHomesBuilt,
  crisis_pay: crisisPay,
  crisis_profits: crisisProfits,
  temporary_share: temporaryShare,
  temporary_months: temporaryMonths,
  short_time_months: shortTimeMonths,
  short_time_pay: shortTimePay,
  short_time_company_pay: shortTimeCompanyPay,
  short_time_company_contributions: shortTimeCompanyContributions,
  construction_share_by_buyer: constructionShareByBuyer,
  suicide_rate: suicideRate,
  long_term_unemployed_share: longTermUnemployedShare,
  benefit_coverage: benefitCoverage,
  benefit_replacement: benefitReplacement,
  benefit_months: benefitMonths,
  assistance_replacement: assistanceReplacement,
  assistance_coverage: assistanceCoverage,
  gini: gini,
  unemployment_spending: unemploymentSpending,
  investment: investment,
  exports: exports,
  imports: imports,
  labour_share: labourShare,
  homicide_rate: homicideRate,
  theft_rate: theftRate,
  employment_by_isco: employmentByIsco,
  real_rent: realRent,
  unemployment_rate_national: unemploymentRateNational,
  house_prices: housePrices,
};
