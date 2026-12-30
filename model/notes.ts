/** What holds for a fact in many countries. Written by scripts/world/convert.mjs. */
export const companyDebt = 'No figure for this country in the IMF Global Debt Database';
export const companyDebt2 =
  'No figure for this country in the IMF Global Debt Database, nor bank credit from the World Bank';
export const sectorHouseholdShare =
  'No input-output table for this country. The countries that publish one are mostly European and rich: shares of farms, small shops and services selling to households are probably higher in poorer countries';
export const sectorHouseholdShare2 =
  'Of all that the businesses of this country sell, at home and abroad. Only what households themselves pay: care and schooling paid by the state or by insurers counts as government spending';
export const sectorHouseholdShare3 =
  'Of all that the businesses of this country sell, at home and abroad. Only what households themselves pay: care and schooling paid by the state or by insurers counts as government spending. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on';
export const sectorHouseholdShare4 = 'Only what households pay themselves';
export const sectorHouseholdShare5 =
  'Only what households pay themselves. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on';
export const sectorHouseholdShare6 =
  'Only what households pay themselves; care and schooling paid by the state do not count';
export const sectorHouseholdShare7 =
  'Only what households pay themselves; care and schooling paid by the state do not count. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on';
export const sectorHouseholdShare8 =
  'The OECD groups this kind of business with another: both get the group figure. Only what households pay themselves';
export const sectorInputs = 'Domestic goods and services only';
export const sectorInputs2 =
  'Domestic goods and services only. Eurostat puts two of our kinds of business in one code: I evenly, M69_70 evenly';
export const sectorInputs3 =
  'Domestic products only. Where the table groups several of our kinds of business in one code, its flow is shared by the number of ISIC divisions each takes';
export const sectorInputs4 =
  'Where the OECD groups several of our kinds of business in one code, its flow is shared by the number of ISIC divisions each takes';
export const profitOwnedAbroad =
  'All income above pay, as the engine counts profits, includes the self-employed and owner-occupied homes.';
export const profitOwnedAbroad2 =
  'No balance of payments split or no measured labour share for this country';
export const profitOwnedAbroad3 =
  'The balance of payments has no split of income paid abroad for this country';
export const profitReceivedAbroad =
  'Portfolio equity income is not reported, so only direct investment counts.';
export const profitReceivedAbroad2 = 'The IMF has no income from abroad for this place.';
export const profitReceivedAbroad3 =
  'The IMF has no split of the income this country receives from abroad.';
export const spendingRatioByBand =
  'No survey by income band read and no income level known: the median of all measured countries';
export const spendingRatioByBand2 =
  'No survey by income band read for a low income country; the upper-middle income median stands in';
export const spendingRatioByBand3 =
  'No survey by income band read for a lower-middle income country; the upper-middle income median stands in';
export const spendingRatioByBand4 = 'No survey by income band read for this country';
export const spendingRatioByBand5 =
  "Share of this band's spending that goes to this kind of business, against all households";
export const taxRevenue =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const taxRevenue2 = 'In the coverage the IMF uses for this country: the central government';
export const taxRevenue3 = 'In the coverage the IMF uses for this country: the whole state';
export const taxRevenue4 =
  'In the coverage the IMF uses for this country: the whole state. The OECD counts more taxes than the IMF counts revenue, so they count different parts of the state: the IMF figures are used';
export const taxByType =
  'Estimated, not measured; scaled to the total tax of the country, which may itself be estimated';
export const taxByType2 =
  'The IMF does not split income taxes between people and companies for this country: they are here';
export const exports =
  'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.';
export const exports2 =
  'Estimated, not measured; donors have values from different years, reference year 2025. Scaled with the other guessed parts of GDP so that all parts add up to 100% (they added up to 96%): guessed parts times 1.023, guessed imports divided by it';
export const governmentConsumption =
  'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.';
export const governmentConsumption2 =
  'Estimated, not measured; donors have values from different years, reference year 2025. Scaled with the other guessed parts of GDP so that all parts add up to 100% (they added up to 96%): guessed parts times 1.023, guessed imports divided by it';
export const householdConsumption =
  'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.';
export const householdConsumption2 =
  'Estimated, not measured; donors have values from different years, reference year 2025. Scaled with the other guessed parts of GDP so that all parts add up to 100% (they added up to 96%): guessed parts times 1.023, guessed imports divided by it';
export const imports =
  'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.';
export const imports2 =
  'Estimated, not measured; donors have values from different years, reference year 2025. Scaled with the other guessed parts of GDP so that all parts add up to 100% (they added up to 96%): guessed parts times 1.023, guessed imports divided by it';
export const imports3 =
  'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review, data/checks/economy_review_sna.csv)';
export const investment =
  'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.';
export const investment2 =
  'Estimated, not measured; donors have values from different years, reference year 2025. Scaled with the other guessed parts of GDP so that all parts add up to 100% (they added up to 96%): guessed parts times 1.023, guessed imports divided by it';
export const taxShareByBand =
  'Divided over the two tenths of the fifth in proportion to their income. Income and wealth taxes only: taxes on goods and social contributions are not included';
export const taxShareByBand2 =
  'Income and wealth taxes only. Estimated: the country has no measured figure';
export const wealthShareByBand =
  'Estimated: the country has no measured figure. Wealth is usually more concentrated than the median of the rich countries that publish it shows in poorer countries';
export const wealthShareByBand2 =
  'The OECD publishes the shares of the bottom 40% and the top 10% of households; the split into tenths in between is ours';
export const incomeSourceByBand = 'Estimated: the OECD has no figure for this country';
export const incomeSourceByBand2 = 'Figure of the fifth of households this tenth belongs to. ';
export const incomeSourceByBand3 =
  'Figure of the fifth of households this tenth belongs to. Benefits include pensions. ';
export const incomeSourceByBand4 =
  'Figure of the fifth of households this tenth belongs to. Capital includes the rent owners are taken to pay themselves.';
export const savingRateByBand =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const savingRateByBand2 =
  'The OECD gives fifths of the population: both tenths of a fifth get its rate. Negative means spending more than income, paid from savings or loans';
export const consumptionShareByBand =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const consumptionShareByBand2 =
  "The fifth's share of all household consumption, divided over its two tenths in proportion to their income";
export const consumptionShareByBand3 =
  'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending';
export const foreignAssetsShareGdp =
  'A financial centre: much of this belongs to companies and funds that only pass money through.';
export const foreignAssetsShareGdp2 =
  'Gold included. The IMF has no foreign position for this country';
export const loansInForeignCurrencyByBorrower =
  "Every currency but the country's own, the euro included";
export const loansInForeignCurrencyByBorrower2 = 'Every currency but the euro';
export const loansInForeignCurrencyByBorrower3 =
  'The share in all loans of the banks, those to people and abroad included. We use it for companies';
export const shortDebtAbroadShareGdp =
  'Debt that was made for a year or less. Long debt that ends within the year comes on top, so this is the least';
export const bankLoansTo =
  'What banks in this country, also branches of foreign banks, lent to or keep with anyone there.';
export const owesBanksAbroad =
  'Loans and deposits that banks in 46 countries have given to banks, companies, households and the state here.';
export const benefitReplacement =
  'Calculated by the OECD tax-benefit model from the rules in force';
export const benefitReplacement2 =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const benefitMonths =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const benefitMonths2 = 'Every month the OECD gives, from 1 to 60';
export const benefitSteps = 'Holds to month 60, the last in the table';
export const budgetRuleLimit = 'A reference value. A country above it gets a procedure and a date';
export const budgetRuleLimit2 =
  'A reference value: a country above it must bring its debt down, not at once';
export const budgetRuleLimit3 = 'Debt at home and abroad';
export const budgetRuleLimit4 =
  'How much a country in the procedure must cut its deficit a year, leaving the business cycle out. From 2025 to 2027 the Commission may count the rise of interest';
export const budgetRuleLimit5 =
  'How much debt must fall a year, on average over the plan, when it is above 90% of GDP';
export const budgetRuleLimit6 =
  'How much debt must fall a year, on average over the plan, when it is between 60 and 90% of GDP';
export const budgetRuleLimit7 =
  'The reference balance, which evens out what comes in from oil over the years. For the Central African Republic the balance with grants';
export const budgetRuleLimit8 = 'To be met by 2035';
export const budgetRuleState = 'It has rules on balance, debt. We have not read their numbers';
export const budgetRuleState2 = 'It has rules on balance. We have not read their numbers';
export const budgetRuleState3 =
  'It has rules on revenue, balance, debt. We have not read their numbers';
export const budgetRuleState4 =
  'It has rules on spending, balance, debt. We have not read their numbers';
export const budgetRuleState5 = 'It has rules on spending, balance. We have not read their numbers';
export const budgetRuleState6 =
  'Its limits are in budget_rule_limit, budget_rule_years or spending_growth_limit';
export const budgetRuleYears =
  'Four years and three more, for a country that commits to reforms and investment';
export const budgetRuleYears2 = 'Years to bring debt onto a path down';
export const unemploymentSpending =
  'Estimated, not measured: nobody is known to get unemployment benefits here';
export const unemploymentSpending2 =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const netMetalExportsGdp =
  'Exports of ores and metals 0.0% of GDP, imports 0.2%. Positive: the country loses when the price falls.';
export const netMetalExportsGdp2 =
  'Exports of ores and metals 0.0% of GDP, imports 0.3%. Positive: the country loses when the price falls.';
export const netMetalExportsGdp3 =
  'Exports of ores and metals 0.1% of GDP, imports 0.3%. Positive: the country loses when the price falls.';
export const resourceRentsShareGdp =
  "The World Bank's estimate of what oil, gas, coal, minerals and forests earn above their cost";
export const consumptionImportShare =
  'Neither FIGARO nor the OECD trade tables cover this country. Small countries buy more from abroad than the middle of their group, so this is likely on the low side.';
export const consumptionImportShare2 =
  'The foreign share of all that is bought in the country, by the state and for investment too: no table of households alone. Likely on the low side for households.';
export const sectorStateShare =
  'FIGARO gives this kind of business together with another; both get the figure of the group. Non-profits serving households count with the state, as sector_household_share counts only what households pay themselves.';
export const sectorStateShare2 =
  'Non-profits serving households count with the state, as sector_household_share counts only what households pay themselves.';
export const sectorInvestmentShare =
  'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, -0.0% of output here.';
export const sectorInvestmentShare2 =
  'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 0.0% of output here.';
export const sectorInvestmentShare3 =
  'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 0.1% of output here.';
export const sectorInvestmentShare4 =
  'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 0.2% of output here.';
export const sectorInvestmentShare5 = 'Without changes in inventories, -0.0% of output here.';
export const sectorInvestmentShare6 = 'Without changes in inventories, -0.1% of output here.';
export const sectorInvestmentShare7 = 'Without changes in inventories, -0.2% of output here.';
export const sectorInvestmentShare8 = 'Without changes in inventories, -0.3% of output here.';
export const sectorInvestmentShare9 = 'Without changes in inventories, -0.4% of output here.';
export const sectorInvestmentShare10 = 'Without changes in inventories, -0.5% of output here.';
export const sectorInvestmentShare11 = 'Without changes in inventories, -0.6% of output here.';
export const sectorInvestmentShare12 = 'Without changes in inventories, -0.7% of output here.';
export const sectorInvestmentShare13 = 'Without changes in inventories, -0.8% of output here.';
export const sectorInvestmentShare14 = 'Without changes in inventories, -0.9% of output here.';
export const sectorInvestmentShare15 = 'Without changes in inventories, -1.0% of output here.';
export const sectorInvestmentShare16 = 'Without changes in inventories, 0.0% of output here.';
export const sectorInvestmentShare17 = 'Without changes in inventories, 0.1% of output here.';
export const sectorInvestmentShare18 = 'Without changes in inventories, 0.2% of output here.';
export const sectorInvestmentShare19 = 'Without changes in inventories, 0.3% of output here.';
export const sectorInvestmentShare20 = 'Without changes in inventories, 0.4% of output here.';
export const sectorInvestmentShare21 = 'Without changes in inventories, 0.5% of output here.';
export const sectorInvestmentShare22 = 'Without changes in inventories, 0.6% of output here.';
export const sectorInvestmentShare23 = 'Without changes in inventories, 0.7% of output here.';
export const sectorInvestmentShare24 = 'Without changes in inventories, 0.8% of output here.';
export const sectorInvestmentShare25 = 'Without changes in inventories, 0.9% of output here.';
export const sectorInvestmentShare26 = 'Without changes in inventories, 1.0% of output here.';
export const sectorInvestmentShare27 = 'Without changes in inventories, 1.1% of output here.';
export const sectorInvestmentShare28 = 'Without changes in inventories, 1.2% of output here.';
export const sectorInvestmentShare29 = 'Without changes in inventories, 1.5% of output here.';
export const sectorInvestmentShare30 = 'Without changes in inventories, 1.6% of output here.';
export const sectorInvestmentShare31 = 'Without changes in inventories, 1.7% of output here.';
export const sectorInvestmentShare32 = 'Without changes in inventories, 1.8% of output here.';
export const sectorInvestmentShare33 = 'Without changes in inventories, 1.9% of output here.';
export const sectorInvestmentShare34 = 'Without changes in inventories, 2.1% of output here.';
export const sectorInvestmentShare35 = 'Without changes in inventories, 2.9% of output here.';
export const publicDebtHeldBy =
  'Insurers, pension and investment funds do not report to the IMF here. They are among the others.';
export const publicDebtHeldBy2 =
  'Not published. The middle value of 14 countries (Low income or Lower-middle income), scaled so that all holders add up to 1.';
export const publicDebtHeldBy3 =
  'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.';
export const publicDebtHeldBy4 =
  'Not published. The middle value of 4 countries (Americas, Upper-middle income), scaled so that all holders add up to 1.';
export const publicDebtHeldBy5 =
  'Not published. The middle value of 4 countries (Asia and the Pacific, High income).';
export const publicDebtHeldBy6 = 'Not published. The middle value of 43 countries (High income).';
export const publicDebtHeldBy7 =
  'Not published. The middle value of 5 countries (Asia and the Pacific, Lower-middle income), scaled so that all holders add up to 1.';
export const publicDebtHeldBy8 =
  'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.';
export const publicDebtHeldBy9 = 'The record public_debt_held_abroad, 2026.';
export const publicDebtHeldBy10 = 'What is left of the debt.';
export const publicDebtHeldBy11 =
  'What is left of the debt. Insurers, pension and investment funds are in it.';
export const publicDebtHeldBy12 =
  'What it says that the state owes it, as the IMF has it, over the debt.';
export const publicDebtHeldBy13 =
  'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.';
export const debtMaturity =
  'Central government securities in most economies, weighted by amount (Bloomberg Finance L.P. and IMF staff). Loans and other debt are left out.';
export const debtMaturity2 =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const debtMaturity3 =
  'Government securities (Bloomberg Finance L.P.). Loans and other debt are left out.';
export const householdDebtServiceRatio =
  'Households: interest and principal paid as a share of income, quarter 2026-Q2';
export const companyDebtServiceRatio =
  'Companies outside finance: interest and principal paid as a share of income, quarter 2026-Q2';
export const ownsCompaniesIn =
  'Below zero: the companies there lent more to their owners than the stake is worth.';
export const ownsCompaniesIn2 =
  'Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.';
export const ownsCompaniesIn3 = 'Many companies there only pass the money on to other countries.';
export const ownsCompaniesIn4 =
  'Many companies there only pass the money on to other countries. Many of the owners there are companies that belong to people elsewhere.';
export const ownsCompaniesIn5 =
  'Many of the owners there are companies that belong to people elsewhere.';
export const ownsCompaniesIn6 =
  'The country does not tell the IMF its direct investment abroad as a whole, so there is no total to compare with.';
export const earlyExitRetireShare =
  '11% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare2 =
  '12% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare3 =
  '13% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare4 =
  '14% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare5 =
  '15% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare6 =
  '16% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare7 =
  '17% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare8 =
  '18% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare9 =
  '19% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare10 =
  '20% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare11 =
  '21% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare12 =
  '22% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare13 =
  '23% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare14 =
  '24% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare15 =
  '25% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitRetireShare16 =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const earlyExitDisabledShare =
  '11% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare2 =
  '12% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare3 =
  '13% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare4 =
  '14% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare5 =
  '15% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare6 =
  '16% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare7 =
  '17% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare8 =
  '18% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare9 =
  '19% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare10 =
  '20% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare11 =
  '21% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare12 =
  '22% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare13 =
  '23% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare14 =
  '24% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare15 =
  '25% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).';
export const earlyExitDisabledShare16 =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const earlyExitRetireYears =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const earlyExitRetireYears2 =
  'Mean years from leaving until the usual pension age of 59.8 (estimated); those 65 or older at the layoff count with none';
export const earlyExitRetireYears3 =
  'Mean years from leaving until the usual pension age of 64.4 (estimated); those 65 or older at the layoff count with none';
export const earlyExitRetireYears4 =
  'Mean years from leaving until the usual pension age of 64.8 (estimated); those 65 or older at the layoff count with none';
export const earlyExitRetireYears5 =
  'Mean years from leaving until the usual pension age of 65.0 (OECD); those 65 or older at the layoff count with none';
export const earlyExitRetireYears6 =
  'Mean years from leaving until the usual pension age of 67.0 (OECD); those 65 or older at the layoff count with none';
export const earlyExitDisabledYears =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const earlyExitDisabledYears2 =
  'Mean years from leaving until the usual pension age of 59.8 (estimated); those 65 or older at the layoff count with none';
export const earlyExitDisabledYears3 =
  'Mean years from leaving until the usual pension age of 64.4 (estimated); those 65 or older at the layoff count with none';
export const earlyExitDisabledYears4 =
  'Mean years from leaving until the usual pension age of 64.8 (estimated); those 65 or older at the layoff count with none';
export const earlyExitDisabledYears5 =
  'Mean years from leaving until the usual pension age of 65.0 (OECD); those 65 or older at the layoff count with none';
export const earlyExitDisabledYears6 =
  'Mean years from leaving until the usual pension age of 67.0 (OECD); those 65 or older at the layoff count with none';
export const pensionAge = 'Not in the OECD table';
export const pensionAge2 =
  'The current age at which someone who began work at 22 gets a full pension: men 65, women 65';
export const pensionAge3 =
  'The current age at which someone who began work at 22 gets a full pension: men 67, women 67';
export const pensionCoverage =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const pensionCoverage2 =
  'Share of people above the pension age who receive an old-age pension';
export const disabilityCoverage =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const disabilityCoverage2 =
  'Share of people with severe disabilities who receive a disability benefit';
export const pensionReplacement =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const pensionReplacement2 =
  'The pension of a man on the average wage who worked a full career from 22 and retires at the normal age, as a share of his last gross pay. Someone who leaves early after a layoff usually gets less.';
export const labourShare = 'Based on national data, harmonised by ILO';
export const labourShare2 =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const labourShare3 =
  'Imputed by ILO from other countries and years, not national data: high uncertainty';
export const governmentSpending =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const governmentSpending2 = 'IMF staff estimate: after the latest year the country reported';
export const welfareSpending =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const healthSpending =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const policeSpending =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const prisonSpending =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const governmentBalance =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const governmentBalance2 = 'IMF staff estimate: after the latest year the country reported';
export const publicDebt =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const publicDebt2 = 'IMF staff estimate: after the latest year the country reported';
export const interestRateDebt =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const gini =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const gini2 =
  'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be';
export const gini3 = 'Survey measures income';
export const incomeShareByBand =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const incomeShareByBand2 =
  'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be';
export const incomeShareByBand3 = 'Survey measures income';
export const benefitCoverage =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const benefitCoverage2 =
  'Zero means no unemployment benefit scheme or none paying out, as reported to ILO';
export const benefitCoverage3 =
  'Zero means no unemployment benefit scheme or none paying out, as reported to ILO. ILO also has 2020 (0.0%), a pandemic year, not used';
export const mortgageDebt =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const mortgageDebt2 =
  'Mortgage share of 76% is the median of 20 euro-area countries: this country publishes no split';
export const consumerDebt =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const consumerDebt2 =
  'Mortgage share of 76% is the median of 20 euro-area countries: this country publishes no split';
export const badLoans =
  'Estimated, not measured; donors have values from different years, reference year 2025';
export const actualRentShare =
  'Rents at the market price and reduced ones. Rents that owners would pay to themselves are left out.';
export const foreignDebtInCurrency =
  'Debt that the state, banks and companies owe abroad. Stakes in companies are not in it.';
export const foreignDebtInCurrency2 =
  'Debt that the state, banks and companies owe abroad. Stakes in companies are not in it. This is its own money.';
export const stateForeignDebtInCurrency =
  'Long-term debt abroad of the state and public companies, and what the state guarantees.';
export const stateForeignDebtInCurrency2 =
  'Long-term debt abroad of the state and public companies, and what the state guarantees. 1% is in yen. Debt in its own money, if any, is in here: the source has no line for it.';
export const stateForeignDebtInCurrency3 =
  'Long-term debt abroad of the state and public companies, and what the state guarantees. 2% is in yen. Debt in its own money, if any, is in here: the source has no line for it.';
export const stateForeignDebtInCurrency4 =
  'Long-term debt abroad of the state and public companies, and what the state guarantees. 3% is in yen. Debt in its own money, if any, is in here: the source has no line for it.';
export const stateForeignDebtInCurrency5 =
  'Long-term debt abroad of the state and public companies, and what the state guarantees. 4% is in yen. Debt in its own money, if any, is in here: the source has no line for it.';
export const stateForeignDebtInCurrency6 =
  'Long-term debt abroad of the state and public companies, and what the state guarantees. Debt in its own money, if any, is in here: the source has no line for it.';
export const stateForeignDebtInCurrency7 =
  'Long-term debt abroad of the state and public companies, and what the state guarantees. This is its own money.';
export const investmentIncomeReceivedShareGdp =
  'A financial centre: much of this belongs to companies and funds that only pass money through.';
export const investmentIncomeReceivedShareGdp2 =
  'Below zero, as losses or loans the other way round are taken off.';
export const investmentIncomePaidShareGdp =
  'A financial centre: much of this belongs to companies and funds that only pass money through.';
export const foreignLiabilitiesShareGdp =
  'A financial centre: much of this belongs to companies and funds that only pass money through.';
export const homeLandShare =
  'Land is all land of households, so a little farmland and garden is in it.';
export const homeLandShare2 =
  'The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).';
export const homeRentYield =
  'Land is all land of households, so a little farmland and garden is in it.';
export const homeRentYield2 =
  'The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).';
export const homeTaxShare =
  'Over all homes, also those that companies and towns let. Land is all land of households, so a little farmland and garden is in it.';
export const homeTaxShare2 =
  'The country reports only the tax of all owners, firms too. We gave homes 41% of it, the middle share of 16 countries that report both. Land is all land of households, so a little farmland and garden is in it.';
export const homesSoldShare =
  'Nothing was found for this country. We took the middle value of 14 countries (Europe and Central Asia, High income).';
export const homesSoldShare2 =
  'Nothing was found for this country. We took the middle value of 14 countries (High income).';
export const homesSoldShare3 = 'Only homes that households bought.';
export const homeTaxGdp =
  'The country reports only the tax of all owners, firms too. We gave homes 49% of it, the middle share of 36 countries that report both.';
export const homeTaxRenewal =
  'Nothing was found for this country. We took the middle value of 16 countries (Europe and Central Asia, High income).';
export const homeTaxRenewal2 = 'The law may have changed since 2014.';
export const householdBuysShare =
  'FIGARO gives this kind of business together with another. What is bought is split by what each adds to GDP, and both get the same share from abroad.';
export const householdImportShare =
  'FIGARO gives this kind of business together with another. What is bought is split by what each adds to GDP, and both get the same share from abroad.';
export const benefitRightAfterJobLoss =
  'Nobody out of work gets unemployment benefits here, so nobody who loses a job does';
export const benefitRightAfterJobLoss2 =
  'Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high';
export const benefitRightAfterJobLoss3 =
  'The duration of benefits is itself estimated. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high';
export const inflationTargetSince = 'The aim of the euro area holds here since then';
export const inflationExpectedByYear = "The IMF's own projection, October 2026";
export const inflationTarget = 'The target of the euro area (HICP), which this country shares';
export const exportsBilledIn = 'Trade in goods.';
export const exportsBilledIn2 = 'Trade in goods. Its own money is the euro.';
export const exportsBilledIn3 =
  'Trade in goods. Its own money is the euro. The Chinese yuan has 1%, inside other.';
export const exportsBilledIn4 =
  'Trade in goods. No figure for this country was found: this is what is usual in similar ones.';
export const exportsBilledIn5 = 'Trade in goods. The Chinese yuan has 1%, inside other.';
export const exportsBilledIn6 = 'Trade in goods. The Chinese yuan has 2%, inside other.';
export const exportsBilledIn7 =
  'Trade in goods. The share of its own money is not reported and sits inside other.';
export const importsBilledIn = 'Trade in goods.';
export const importsBilledIn2 = 'Trade in goods. Its own money is the euro.';
export const importsBilledIn3 =
  'Trade in goods. Its own money is the euro. The Chinese yuan has 1%, inside other.';
export const importsBilledIn4 =
  'Trade in goods. No figure for this country was found: this is what is usual in similar ones.';
export const importsBilledIn5 = 'Trade in goods. The Chinese yuan has 1%, inside other.';
export const importsBilledIn6 =
  'Trade in goods. The share of its own money is not reported and sits inside other.';
export const machineImportShare =
  'Not in FIGARO: the median of the high-income FIGARO countries; this country is High income';
export const machineImportShare2 =
  'Not in FIGARO: the median of the middle-income FIGARO countries; this country is Low income';
export const machineImportShare3 =
  'Not in FIGARO: the median of the middle-income FIGARO countries; this country is Lower middle income';
export const machineImportShare4 =
  'Not in FIGARO: the median of the middle-income FIGARO countries; this country is Upper middle income';
export const machineExportShare =
  'FIGARO has it only in the rest of the world; split by the exports in the tables of the OECD';
export const machineExportShare2 =
  'Its exports of software and computer services, computers and electronics, and machinery, over those of all countries';
export const currencyArrangement = "Preliminary, by the table's note 1";
export const inflationThisYear = 'From December to December: 2.8%';
export const inflationThisYear2 = 'From December to December: 3.2%';
export const inflationThisYear3 = 'From December to December: 3.6%';
export const inflationThisYear4 = 'From December to December: 3.8%';
export const inflationThisYear5 = 'From December to December: 4.0%';
export const inflationThisYear6 = 'From December to December: 4.2%';
export const inflationThisYear7 = 'From December to December: 4.4%';
export const inflationThisYear8 = 'From December to December: 4.8%';
export const inflationThisYear9 = 'From December to December: 5.8%';
export const managedAgainst = 'Marked by note 5 of the table';
export const managedAgainst2 = 'Marked by note 6 of the table';
export const managedAgainst3 = 'The table marks no currency that it follows';
export const policyRate =
  'One central bank sets it for the eight countries of the union: "le principal taux auquel la Banque Centrale prête ses ressources aux banques demeure fixé à 3,00%".';
export const policyRate2 =
  'One central bank sets it for the six countries of the union. Read in the press, as the site of the bank could not be reached.';
export const policyRate3 =
  'People here pay with the US dollar, so this is the rate of the bank that issues it.';
export const policyRate4 =
  'The money is held to the US dollar and we found no published rate of its own bank, so we took the rate of the anchor.';
export const policyRate5 =
  'The rate at which the central bank lends to banks. The IMF has no other rate of this bank.';
export const policySteers = 'Table, note 2: no stated anchor, it watches various indicators';
export const policySteers2 = 'The table calls it a monetary aggregate target';
export const sectorExportShare =
  'This country, or this kind of business in it, is not in the OECD TiVA tables';
export const sectorExportShare2 =
  'TiVA does not split this group: the kinds of business in it share one figure';
export const miningFuelShare = 'What mining there is digs stone, sand or salt.';
export const monetaryRegime = "Preliminary, by the table's note 1";
export const moneyHeldDown =
  'The euro. In 2011 the European Central Bank bought euros for yen, for 700 million euros. Its rate was near zero from 2013 to 2022';
export const policyRateAbroad =
  'This place is counted with the money of USA, so nobody on that money is in the mean.';
export const policyRateAbroad2 =
  'This place is counted with the money of the euro area, so nobody on that money is in the mean.';
export const anchorCurrency =
  'In 34 months one unit of the anchor cost 1 of its own money, never more than 0.00% away from that.';
export const homeTenureShare = 'Reduced rents are not told apart.';
export const homeTenureShare2 = 'Share of households.';
export const homeTenureShare3 =
  'Share of households. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.';
export const actualRentShareByIncome =
  'Cut to all that this fifth spends on rent, with the rent that owners save.';
export const homeTenureByIncome =
  'Share of the households in this fifth of income, the first being the poorest.';
export const homeTenureByIncome2 =
  'Share of the households in this fifth of income, the first being the poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.';
export const rentContractMonths = 'In the words of the OECD: "12 months".';
export const rentContractMonths2 = 'In the words of the OECD: "3 years".';
export const sectorValueAdded =
  'Eurostat publishes this kind of business together with another (hotels with restaurants, law with head offices and consulting): the group is split by employment';
export const sectorValueAdded2 =
  'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)';
export const sectorValueAdded3 =
  'The OECD publishes a group that holds this and another kind of business: the group is split by employment';
export const sectorValueAdded4 =
  'The UN takes over what the country reports and estimates what is missing.';
export const sectorValueAdded5 =
  'The country reports finance and insurance as 5.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded6 =
  'The country reports health and social work as 2.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded7 =
  'The country reports hotels and restaurants as 1.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded8 =
  'The country reports hotels and restaurants as 1.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded9 =
  'The country reports hotels and restaurants as 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded10 =
  'The country reports other services as 0.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded11 =
  'The country reports other services as 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded12 =
  'The country reports other services as 1.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded13 =
  'The country reports other services as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded14 =
  'The country reports professional services as 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
export const sectorValueAdded15 =
  'The source shows no value added for this kind of business, which cannot be true for a whole economy. Scaled with the other kinds of business so that all of them add up to 0.90 of GDP, the median of the countries with their own figures';
export const sectorValueAdded16 =
  'TiVA gives G as one group; split by the number of people who work in each part.';
export const sectorValueAdded17 =
  'TiVA gives I as one group; split by the number of people who work in each part.';
export const sectorValueAdded18 =
  'TiVA gives K as one group; split by the number of people who work in each part.';
export const sectorValueAdded19 =
  'TiVA gives M as one group; split by the number of people who work in each part.';
export const sectorValueAdded20 =
  'TiVA gives Q as one group; split by the number of people who work in each part.';
export const sectorValueAdded21 =
  'TiVA tables are OECD estimates that bring national accounts and trade together.';
export const employmentBySector =
  'ILO modelled employment by ISIC section, split into kinds of business with the survey of this country.';
export const employmentBySector2 =
  'ILO modelled employment by ISIC section, split into kinds of business with the survey of this country. Zero here means too few people in the survey to count, not that nobody works in this kind of business.';
export const employmentBySector3 =
  'Sections split with medians of similar countries: section C: median of 12 surveyed countries (income+region); section G: median of 12 surveyed countries (income+region); section H: median of 12 surveyed countries (income+region); section I: median of 12 surveyed countries (income+region); section K: median of 12 surveyed countries (income+region); section M: median of 12 surveyed countries (income+region); section Q: median of 12 surveyed countries (income+region).';
export const employmentBySector4 =
  'Sections split with medians of similar countries: section C: median of 18 surveyed countries (income+region); section G: median of 18 surveyed countries (income+region); section H: median of 18 surveyed countries (income+region); section I: median of 18 surveyed countries (income+region); section K: median of 18 surveyed countries (income+region); section M: median of 18 surveyed countries (income+region); section Q: median of 18 surveyed countries (income+region).';
export const employmentBySector5 =
  'Sections split with medians of similar countries: section C: median of 48 surveyed countries (income); section G: median of 49 surveyed countries (income); section H: median of 49 surveyed countries (income); section I: median of 49 surveyed countries (income); section K: median of 49 surveyed countries (income); section M: median of 48 surveyed countries (income); section Q: median of 49 surveyed countries (income).';
export const employmentBySector6 =
  'Sections split with medians of similar countries: section C: median of 7 surveyed countries (income+region); section G: median of 8 surveyed countries (income+region); section H: median of 8 surveyed countries (income+region); section I: median of 8 surveyed countries (income+region); section K: median of 8 surveyed countries (income+region); section M: median of 7 surveyed countries (income+region); section Q: median of 8 surveyed countries (income+region).';
export const employmentBySector7 =
  'Sections split with medians of similar countries: section C: median of 9 surveyed countries (income+region); section G: median of 9 surveyed countries (income+region); section H: median of 9 surveyed countries (income+region); section I: median of 9 surveyed countries (income+region); section K: median of 9 surveyed countries (income+region); section M: median of 9 surveyed countries (income+region); section Q: median of 9 surveyed countries (income+region).';
export const employmentBySector8 =
  'The size of section C is the one we had from the ILO; how it divides inside comes from the OECD.';
export const employmentBySector9 =
  'The size of section H is the one we had from the ILO; how it divides inside comes from the OECD.';
export const capitalOutputRatio = 'Machines, buildings and roads, net of wear, as years of GDP';
export const depreciationRate =
  'Share of the capital stock that wears out in a year, from the mix of assets';
export const incomeTaxFrom = 'Steps between the rates paid at 67, 100, 133 and 167% of average pay';
export const incomeTaxFrom2 = 'The steps of the law, moved by what stays free of tax';
export const incomeTaxRate = 'Steps between the rates paid at 67, 100, 133 and 167% of average pay';
export const incomeTaxRate2 = 'The steps of the law, moved by what stays free of tax';
export const workerContributionFrom =
  'As the law writes it. A last step at 0 is a ceiling; without one there is none';
export const workerContributionFrom2 =
  'Steps between the rates paid at 67, 100, 133 and 167% of average pay, above that as the law goes on';
export const workerContributionRate =
  'As the law writes it. A last step at 0 is a ceiling; without one there is none';
export const workerContributionRate2 =
  'Steps between the rates paid at 67, 100, 133 and 167% of average pay, above that as the law goes on';
export const companyContributionFrom =
  'As the law writes it. A last step at 0 is a ceiling; without one there is none';
export const companyContributionFrom2 =
  'Steps between the rates paid at 67, 100, 133 and 167% of average pay, above that as the law goes on';
export const companyContributionRate =
  'As the law writes it. A last step at 0 is a ceiling; without one there is none';
export const companyContributionRate2 =
  'Steps between the rates paid at 67, 100, 133 and 167% of average pay, above that as the law goes on';
export const taxAveragePay = 'Full-time employees in the private economy';
export const trendGrowthReal = 'Middle of the last three years of the forecast: 1.6, 1.5, 1.5%';
export const trendGrowthReal2 = 'Middle of the last three years of the forecast: 2.5, 2.5, 2.5%';
export const trendGrowthReal3 = 'Middle of the last three years of the forecast: 3.0, 3.0, 3.0%';
export const trendGrowthReal4 = 'Middle of the last three years of the forecast: 3.5, 3.5, 3.5%';
export const trendGrowthReal5 = 'Middle of the last three years of the forecast: 5.0, 5.0, 5.0%';
export const trendGrowthPrices = 'Middle of the last three years of the forecast: 2.0, 2.0, 2.0%';
export const trendGrowthPrices2 = 'Middle of the last three years of the forecast: 2.5, 2.5, 2.5%';
export const trendGrowthPrices3 = 'Middle of the last three years of the forecast: 3.0, 3.0, 3.0%';
export const stateDebtInCurrency = 'All foreign money together: the source does not split it.';
export const stateDebtInCurrency2 =
  'All foreign money together: the source does not split it. Debt of the central government only.';
export const stateDebtInCurrency3 = 'Debt of the central government only.';
export const swfAssetsShareGdp =
  'The state has no such fund. It can hold money abroad in other ways, for pensions for example.';
export const stateForeignAssetsShareGdp =
  'End of 2024. loans and deposits 0.0, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.';
export const stateForeignAssetsShareGdp2 =
  'End of 2025. loans and deposits 0.0, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.';
export const exportsTo = "Goods only. Divided by the exporter's GDP of 2025 in US dollars";
export const worldPriceShareExports = 'No figure for this country was found.';
export const worldPriceShareImports = 'No figure for this country was found.';
export const worldPriceShareImports2 = 'Old: the country has not reported its trade since 2018.';
export const publicDebtHeldAbroad =
  "Share of the state's gross debt owed to people, banks, funds and governments abroad";
export const publicDebtHeldAbroad2 =
  "Share of the state's gross debt owed to people, banks, funds and governments abroad; central government only, the World Bank has no general government figure";
export const employment = 'Aged 15 and over. ILO modelled estimate.';
export const workforce = 'Aged 15 and over: working or looking for work. ILO modelled estimate.';
export const participationRate =
  'Workforce as a share of people aged 15 and over. ILO modelled estimate.';
export const unemploymentRate = 'Calculated from the two ILO modelled series.';
export const employmentByGroup =
  "Major groups from the ILO model; split inside them from this country's own survey of 2021.";
export const employmentByGroup2 =
  "Major groups from the ILO model; split inside them from this country's own survey of 2022.";
export const employmentByGroup3 =
  "Major groups from the ILO model; split inside them from this country's own survey of 2024.";
export const employmentByGroup4 =
  "Major groups from the ILO model; split inside them from this country's own survey of 2025.";
export const employmentByGroup5 =
  'major 2: median of 11 surveyed countries (income+region). major 3: median of 11 surveyed countries (income+region). major 5: median of 11 surveyed countries (income+region). major 7: median of 11 surveyed countries (income+region). major 8: median of 11 surveyed countries (income+region). major 96: farming = 1.014 x agriculture employment (median of 11, income+region); rest split services/trades by median';
export const employmentByGroup6 =
  'major 2: median of 16 surveyed countries (income+region). major 3: median of 16 surveyed countries (income+region). major 5: median of 16 surveyed countries (income+region). major 7: median of 16 surveyed countries (income+region). major 8: median of 16 surveyed countries (income+region). major 96: farming = 0.996 x agriculture employment (median of 16, income+region); rest split services/trades by median';
export const employmentByGroup7 =
  'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by median';
export const employmentByGroup8 =
  'major 2: median of 44 surveyed countries (income). major 3: median of 43 surveyed countries (income). major 5: median of 44 surveyed countries (income). major 7: median of 44 surveyed countries (income). major 8: median of 44 surveyed countries (income). major 96: farming = 1.030 x agriculture employment (median of 44, income); rest split services/trades by median';
export const employmentByGroup9 =
  'major 2: median of 8 surveyed countries (income+region). major 3: median of 8 surveyed countries (income+region). major 5: median of 8 surveyed countries (income+region). major 7: median of 8 surveyed countries (income+region). major 8: median of 8 surveyed countries (income+region). major 96: farming = 0.972 x agriculture employment (median of 8, income+region); rest split services/trades by median';
export const payByGroup =
  "No usable earnings by occupation for this country: median of surveyed countries with the same income level and region, rescaled to this country's mix of groups.";
export const payByGroup2 =
  'Pay of employees by ISCO major group, spread over our groups with their make-up. Employees only: self-employed incomes are not in it.';
export const averagePay =
  'Average earnings of employees in US dollars at the market rate of the survey year, before tax as reported by the survey.';
export const averagePay2 = 'No usable earnings survey for this country.';
export const averagePay3 =
  'The survey figure for this country is outside 0.5 to 1.0 times the labour cost per worker and was not used.';
export const groupBySector =
  'ISCO major groups in this kind of business, spread over our groups: farm labourers are placed first in farming, care workers in health, care, education and government, builders and drivers in building and transport, factory workers in factories and mines; what is left is spread in proportion. The survey cannot see occupations in two digits, so this ordering is our assumption.';
export const groupBySector2 =
  'No usable occupation-by-industry survey for this kind of business: median of similar surveyed countries that have people in it.';
export const employmentByOccupation =
  'Each labour group spread over its occupations with the survey of this country.';
export const employmentByOccupation2 =
  'Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.';
export const employmentByOccupation3 =
  'No complete occupation survey: at least one group spread with medians of similar countries.';
export const employmentByOccupation4 =
  "The country's own share of bus_pro is split by how its jobs divide in the United States.";
export const employmentByOccupation5 =
  "The country's own share of clerks_cust is split by how its jobs divide in the United States.";
export const employmentByOccupation6 =
  "The country's own share of drivers is split by how its jobs divide in the United States.";
export const employmentByOccupation7 =
  "The country's own share of fast_food is split by how its jobs divide in the United States.";
export const employmentByOccupation8 =
  "The country's own share of health_pro is split by how its jobs divide in the United States.";
export const employmentByOccupation9 =
  "The country's own share of ict_pro is split by how its jobs divide in the United States.";
export const employmentByOccupation10 =
  "The country's own share of legal_culture is split by how its jobs divide in the United States.";
export const employmentByOccupation11 =
  "The country's own share of sales is split by how its jobs divide in the United States.";
export const employmentByOccupation12 =
  "The country's own share of teachers is split by how its jobs divide in the United States.";
export const employmentByOccupation13 =
  'The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.';
export const aiPreparedness = 'The IMF gives no index for this country.';
export const lendingRateCompanies = 'Not published for this country';
export const lendingRateCompanies2 =
  'The mean rate on new loans as the central bank reports it, with loans to households and overdrafts: far above what most companies pay where consumer credit is dear, as in Brazil';
export const lendingRateCompanies3 =
  'The rate banks ask of private borrowers, usually the best ones, as each central bank reports it: a floor for what most companies pay';
export const lendingRateCompanies4 =
  'What companies pay a year on new bank loans in euro, all sizes and terms';
export const bankCapitalToRiskAssets =
  "Banks' regulatory capital against their assets weighted by risk, the ratio rules set a floor to";
export const bankCapitalToRiskAssets2 = 'Not published for this country';
export const bankCapitalToAssets =
  "Banks' capital and reserves against all their assets, not weighted by risk";
export const bankCapitalToAssets2 = 'Not published for this country';
export const bankLoansCompanies =
  'All loans of companies outside finance, times the part banks hold in the euro area';
export const bankLoansCompanies2 = 'Not published for this country';
export const bankLoansCompanies3 =
  'What companies outside finance owe to banks, without bonds and loans within groups';
export const companyCash =
  'Cash and deposits that companies outside finance hold, at home and abroad';
export const companyCash2 = 'Not published for this country';
export const dwellingsStock = 'Not published for this country';
export const dwellingsStock2 =
  'What all homes are worth after wear, without the land under them, in years of GDP';
export const dwellingsWear = 'Not published for this country';
export const dwellingsWear2 =
  'Share of the stock of homes that wears out in a year: what is built less what the stock grew';
export const constructionShareByBuyer = 'Estimated, not measured';
export const constructionShareByBuyer2 =
  'Estimated, not measured: no country of this income level was measured';
export const constructionShareByBuyer3 =
  'Estimated: Eurostat does not split investment in homes into new homes and improvements, so the split of the US and the UK is used';
export const constructionShareByBuyer4 =
  'Investment only: repairs and upkeep paid as running costs are not in it';
export const eatingOutCheapShareByBand =
  'Estimated, not measured: only the US and the UK split eating out by kind of place';
export const spendingShareByBand = 'Both tenths of a fifth take the value of the fifth';
export const spendingShareByBand2 = 'Estimated, not measured';
export const spendingShareByBand3 =
  'Estimated, not measured: no survey by income fifth was read for a country of this income level';
export const capitalPerValueAdded =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds';
export const capitalPerValueAdded2 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section C, shared by the kinds of business in it';
export const capitalPerValueAdded3 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section G, shared by the kinds of business in it';
export const capitalPerValueAdded4 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section H, shared by the kinds of business in it';
export const capitalPerValueAdded5 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section I, shared by the kinds of business in it';
export const capitalPerValueAdded6 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section K, shared by the kinds of business in it';
export const capitalPerValueAdded7 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section M, shared by the kinds of business in it';
export const capitalPerValueAdded8 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section Q, shared by the kinds of business in it';
export const capitalPerValueAdded9 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section C, shared by the kinds of business in it';
export const capitalPerValueAdded10 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section G, shared by the kinds of business in it';
export const capitalPerValueAdded11 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section H, shared by the kinds of business in it';
export const capitalPerValueAdded12 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section I, shared by the kinds of business in it';
export const capitalPerValueAdded13 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section K, shared by the kinds of business in it';
export const capitalPerValueAdded14 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section M, shared by the kinds of business in it';
export const capitalPerValueAdded15 =
  'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section Q, shared by the kinds of business in it';
export const businessCapitalToGdp = 'All fixed capital but homes, as years of GDP';
export const temporaryMonths =
  'Months that a job with an end date lasts, from its first day to its last';
export const payShareByGroup =
  'Share of all pay earned by the workers of this group (employees and an equal pay ratio for the self-employed).';
export const gdpShareByGroup =
  'Share of value added that comes from the workers of this group, profits counted in proportion to pay.';
export const farmWorkersByStatus = '1% had no clear status and are spread like the rest';
export const farmWorkersByStatus2 =
  'Employers are not told apart and stand among those on their own';
export const farmWorkersByStatus3 =
  'The newer survey of 2022 has too many people without a clear status, or is of another kind';
export const farmWorkersByStatus4 =
  'The newer survey of 2023 has too many people without a clear status, or is of another kind';
export const farmWorkersByStatus5 =
  'The newer survey of 2025 has too many people without a clear status, or is of another kind';
export const farmEatenShare =
  'The average over farm households, where a small farm counts as much as a large one. Of the whole harvest of the country a smaller part is eaten at home';
export const farmCapitalPerWorker =
  'Machines, buildings, herds and planted trees, without the land. The FAO marks the figure for the capital as unclear';
export const farmFamilyOutputShare =
  'Farms of one person and of people together, by legal form, without companies. A family that made its farm a company is not in it';
export const payByOccupation =
  'No OECD figure for this country: pay of the occupation relative to its group in countries that have one, applied to the pay of the group here.';
export const payByOccupation2 =
  'Pay of employed doctors divided by the average wage of the country (OECD).';
export const payByOccupation3 =
  'Pay of hospital nurses divided by the average wage of the country (OECD).';
export const payByOccupation4 =
  "The country's pay for the group care (1.05 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation5 =
  "The country's pay for the group care (1.08 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation6 =
  "The country's pay for the group care (1.10 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation7 =
  "The country's pay for the group care (1.14 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation8 =
  "The country's pay for the group care (1.19 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation9 =
  "The country's pay for the group care (1.30 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation10 =
  "The country's pay for the group care (1.47 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation11 =
  "The country's pay for the group factory (0.74 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation12 =
  "The country's pay for the group factory (0.81 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation13 =
  "The country's pay for the group factory (0.85 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation14 =
  "The country's pay for the group factory (0.89 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation15 =
  "The country's pay for the group factory (0.90 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation16 =
  "The country's pay for the group factory (0.91 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation17 =
  "The country's pay for the group factory (0.93 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation18 =
  "The country's pay for the group factory (0.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation19 =
  "The country's pay for the group factory (0.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation20 =
  "The country's pay for the group factory (1.02 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation21 =
  "The country's pay for the group factory (1.16 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation22 =
  "The country's pay for the group farming (0.42 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation23 =
  "The country's pay for the group farming (0.59 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation24 =
  "The country's pay for the group farming (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation25 =
  "The country's pay for the group farming (0.66 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation26 =
  "The country's pay for the group farming (0.68 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation27 =
  "The country's pay for the group farming (0.69 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation28 =
  "The country's pay for the group farming (0.70 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation29 =
  "The country's pay for the group farming (0.71 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation30 =
  "The country's pay for the group farming (0.72 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation31 =
  "The country's pay for the group farming (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation32 =
  "The country's pay for the group farming (0.74 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation33 =
  "The country's pay for the group farming (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation34 =
  "The country's pay for the group farming (0.77 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation35 =
  "The country's pay for the group farming (0.78 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation36 =
  "The country's pay for the group farming (1.00 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation37 =
  "The country's pay for the group knowledge (1.16 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation38 =
  "The country's pay for the group knowledge (1.18 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation39 =
  "The country's pay for the group office (0.84 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation40 =
  "The country's pay for the group office (0.85 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation41 =
  "The country's pay for the group office (0.88 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation42 =
  "The country's pay for the group office (0.90 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation43 =
  "The country's pay for the group office (0.92 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation44 =
  "The country's pay for the group office (0.96 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation45 =
  "The country's pay for the group office (1.17 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation46 =
  "The country's pay for the group services (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation47 =
  "The country's pay for the group services (0.65 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation48 =
  "The country's pay for the group services (0.67 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation49 =
  "The country's pay for the group services (0.68 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation50 =
  "The country's pay for the group services (0.70 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation51 =
  "The country's pay for the group services (0.72 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation52 =
  "The country's pay for the group services (0.74 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation53 =
  "The country's pay for the group services (0.76 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation54 =
  "The country's pay for the group services (0.81 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation55 =
  "The country's pay for the group services (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation56 =
  "The country's pay for the group trades (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation57 =
  "The country's pay for the group trades (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation58 =
  "The country's pay for the group trades (0.76 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation59 =
  "The country's pay for the group trades (0.80 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation60 =
  "The country's pay for the group trades (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation61 =
  "The country's pay for the group trades (0.83 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation62 =
  "The country's pay for the group trades (0.84 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation63 =
  "The country's pay for the group trades (0.85 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation64 =
  "The country's pay for the group trades (0.91 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const payByOccupation65 =
  "The country's pay for the group trades (0.96 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.";
export const householdKind = 'People aged 25 to 54, at work or not';
export const atWorkByHouseholdKind = 'Aged 25 to 54';
export const otherEarnerShare =
  'Filled. The middle one of 11 places of the same income level in Americas. No rule reads it yet';
export const otherEarnerShare2 =
  'Filled. The middle one of 15 places of the same income level in Americas. No rule reads it yet';
export const otherEarnerShare3 =
  'Filled. The middle one of 16 places of the same income level in Africa. No rule reads it yet';
export const otherEarnerShare4 =
  'Filled. The middle one of 19 places of the same income level in Africa. No rule reads it yet';
export const otherEarnerShare5 =
  'Filled. The middle one of 25 places of the same income level in Europe and Central Asia. No rule reads it yet';
export const otherEarnerShare6 =
  'Filled. The middle one of 41 places of the same income level. No rule reads it yet';
export const otherEarnerShare7 =
  'Filled. The middle one of 8 places of the same income level in Europe and Central Asia. No rule reads it yet';
export const otherEarnerShare8 =
  'For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work';
export const incomeSourceByGroup =
  "Sources of income of the income band whose level equals the group's pay (0.42 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup2 =
  "Sources of income of the income band whose level equals the group's pay (0.47 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup3 =
  "Sources of income of the income band whose level equals the group's pay (0.49 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup4 =
  "Sources of income of the income band whose level equals the group's pay (0.55 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup5 =
  "Sources of income of the income band whose level equals the group's pay (0.57 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup6 =
  "Sources of income of the income band whose level equals the group's pay (0.58 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup7 =
  "Sources of income of the income band whose level equals the group's pay (0.61 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup8 =
  "Sources of income of the income band whose level equals the group's pay (0.62 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup9 =
  "Sources of income of the income band whose level equals the group's pay (0.63 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup10 =
  "Sources of income of the income band whose level equals the group's pay (0.64 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup11 =
  "Sources of income of the income band whose level equals the group's pay (0.65 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup12 =
  "Sources of income of the income band whose level equals the group's pay (0.66 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup13 =
  "Sources of income of the income band whose level equals the group's pay (0.67 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup14 =
  "Sources of income of the income band whose level equals the group's pay (0.68 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup15 =
  "Sources of income of the income band whose level equals the group's pay (0.69 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup16 =
  "Sources of income of the income band whose level equals the group's pay (0.70 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup17 =
  "Sources of income of the income band whose level equals the group's pay (0.71 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup18 =
  "Sources of income of the income band whose level equals the group's pay (0.72 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup19 =
  "Sources of income of the income band whose level equals the group's pay (0.73 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup20 =
  "Sources of income of the income band whose level equals the group's pay (0.74 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup21 =
  "Sources of income of the income band whose level equals the group's pay (0.75 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup22 =
  "Sources of income of the income band whose level equals the group's pay (0.76 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup23 =
  "Sources of income of the income band whose level equals the group's pay (0.77 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup24 =
  "Sources of income of the income band whose level equals the group's pay (0.78 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup25 =
  "Sources of income of the income band whose level equals the group's pay (0.79 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup26 =
  "Sources of income of the income band whose level equals the group's pay (0.80 times the average). Band figures: OECD distributional accounts.";
export const incomeSourceByGroup27 =
  "Sources of income of the income band whose level equals the group's pay (0.80 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup28 =
  "Sources of income of the income band whose level equals the group's pay (0.81 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup29 =
  "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup30 =
  "Sources of income of the income band whose level equals the group's pay (0.83 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup31 =
  "Sources of income of the income band whose level equals the group's pay (0.84 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup32 =
  "Sources of income of the income band whose level equals the group's pay (0.85 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup33 =
  "Sources of income of the income band whose level equals the group's pay (0.86 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup34 =
  "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup35 =
  "Sources of income of the income band whose level equals the group's pay (0.88 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup36 =
  "Sources of income of the income band whose level equals the group's pay (0.89 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup37 =
  "Sources of income of the income band whose level equals the group's pay (0.90 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup38 =
  "Sources of income of the income band whose level equals the group's pay (0.91 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup39 =
  "Sources of income of the income band whose level equals the group's pay (0.92 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup40 =
  "Sources of income of the income band whose level equals the group's pay (0.93 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup41 =
  "Sources of income of the income band whose level equals the group's pay (0.94 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup42 =
  "Sources of income of the income band whose level equals the group's pay (0.95 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup43 =
  "Sources of income of the income band whose level equals the group's pay (0.96 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup44 =
  "Sources of income of the income band whose level equals the group's pay (0.97 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup45 =
  "Sources of income of the income band whose level equals the group's pay (0.98 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup46 =
  "Sources of income of the income band whose level equals the group's pay (0.99 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup47 =
  "Sources of income of the income band whose level equals the group's pay (1.00 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup48 =
  "Sources of income of the income band whose level equals the group's pay (1.01 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup49 =
  "Sources of income of the income band whose level equals the group's pay (1.02 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup50 =
  "Sources of income of the income band whose level equals the group's pay (1.03 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup51 =
  "Sources of income of the income band whose level equals the group's pay (1.04 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup52 =
  "Sources of income of the income band whose level equals the group's pay (1.05 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup53 =
  "Sources of income of the income band whose level equals the group's pay (1.06 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup54 =
  "Sources of income of the income band whose level equals the group's pay (1.07 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup55 =
  "Sources of income of the income band whose level equals the group's pay (1.08 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup56 =
  "Sources of income of the income band whose level equals the group's pay (1.09 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup57 =
  "Sources of income of the income band whose level equals the group's pay (1.10 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup58 =
  "Sources of income of the income band whose level equals the group's pay (1.11 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup59 =
  "Sources of income of the income band whose level equals the group's pay (1.12 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup60 =
  "Sources of income of the income band whose level equals the group's pay (1.13 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup61 =
  "Sources of income of the income band whose level equals the group's pay (1.14 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup62 =
  "Sources of income of the income band whose level equals the group's pay (1.15 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup63 =
  "Sources of income of the income band whose level equals the group's pay (1.16 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup64 =
  "Sources of income of the income band whose level equals the group's pay (1.17 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup65 =
  "Sources of income of the income band whose level equals the group's pay (1.18 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup66 =
  "Sources of income of the income band whose level equals the group's pay (1.19 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup67 =
  "Sources of income of the income band whose level equals the group's pay (1.20 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup68 =
  "Sources of income of the income band whose level equals the group's pay (1.21 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup69 =
  "Sources of income of the income band whose level equals the group's pay (1.22 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup70 =
  "Sources of income of the income band whose level equals the group's pay (1.23 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup71 =
  "Sources of income of the income band whose level equals the group's pay (1.24 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup72 =
  "Sources of income of the income band whose level equals the group's pay (1.25 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup73 =
  "Sources of income of the income band whose level equals the group's pay (1.26 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup74 =
  "Sources of income of the income band whose level equals the group's pay (1.27 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup75 =
  "Sources of income of the income band whose level equals the group's pay (1.29 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup76 =
  "Sources of income of the income band whose level equals the group's pay (1.30 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup77 =
  "Sources of income of the income band whose level equals the group's pay (1.31 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup78 =
  "Sources of income of the income band whose level equals the group's pay (1.33 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup79 =
  "Sources of income of the income band whose level equals the group's pay (1.34 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup80 =
  "Sources of income of the income band whose level equals the group's pay (1.35 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup81 =
  "Sources of income of the income band whose level equals the group's pay (1.36 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup82 =
  "Sources of income of the income band whose level equals the group's pay (1.38 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup83 =
  "Sources of income of the income band whose level equals the group's pay (1.39 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup84 =
  "Sources of income of the income band whose level equals the group's pay (1.40 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup85 =
  "Sources of income of the income band whose level equals the group's pay (1.42 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup86 =
  "Sources of income of the income band whose level equals the group's pay (1.45 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup87 =
  "Sources of income of the income band whose level equals the group's pay (1.47 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup88 =
  "Sources of income of the income band whose level equals the group's pay (1.48 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup89 =
  "Sources of income of the income band whose level equals the group's pay (1.49 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup90 =
  "Sources of income of the income band whose level equals the group's pay (1.50 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup91 =
  "Sources of income of the income band whose level equals the group's pay (1.51 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup92 =
  "Sources of income of the income band whose level equals the group's pay (1.53 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup93 =
  "Sources of income of the income band whose level equals the group's pay (1.59 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup94 =
  "Sources of income of the income band whose level equals the group's pay (1.65 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup95 =
  "Sources of income of the income band whose level equals the group's pay (1.67 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup96 =
  "Sources of income of the income band whose level equals the group's pay (1.73 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup97 =
  "Sources of income of the income band whose level equals the group's pay (1.74 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup98 =
  "Sources of income of the income band whose level equals the group's pay (1.81 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup99 =
  "Sources of income of the income band whose level equals the group's pay (1.85 times the average). Band figures: estimated for this country.";
export const incomeSourceByGroup100 =
  "Sources of income of the income band whose level equals the group's pay (2.36 times the average). Band figures: estimated for this country.";
export const informalShareNonfarm =
  'Informal work outside farming, as a share of all work outside farming, from national labour-force surveys';
export const noticeMonths = 'Months between being told and the end of the job, as the law asks';
export const noticeMonths2 =
  'Notice before a layoff after five years in the job, as the law had it in 2019';
export const noticeMonths3 =
  'Notice before a layoff after one year in the job, as the law had it in 2019';
export const noticeMonths4 =
  'Notice before a layoff after ten years in the job, as the law had it in 2019';
export const severanceMonths = 'Months of pay that the law gives a worker in a layoff';
export const severanceMonths2 =
  'Severance pay in a layoff after five years in the job, as the law had it in 2019';
export const severanceMonths3 =
  'Severance pay in a layoff after one year in the job, as the law had it in 2019';
export const severanceMonths4 =
  'Severance pay in a layoff after ten years in the job, as the law had it in 2019';
export const jobTenureYears = 'Years that employees have been with their employer, on average';
export const jobFindingRate =
  'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (19%). Typical error about 2.4 percentage points.';
export const jobFindingRate2 =
  'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (22%). Typical error about 2.4 percentage points.';
export const jobFindingRate3 =
  'Chance per month, derived from the quarterly share of unemployed who are employed three months later';
export const jobFindingRate4 =
  'No unemployment data for this country, so the monthly chance of finding a job is the median of similar countries (their values are published or estimated from their published long-term unemployment).';
export const sectorSelfEmployedShare = 'Published only for a wider group: C';
export const sectorSelfEmployedShare2 = 'Published only for a wider group: G';
export const sectorSelfEmployedShare3 = 'Published only for a wider group: H';
export const sectorSelfEmployedShare4 = 'Published only for a wider group: I';
export const sectorSelfEmployedShare5 = 'Published only for a wider group: K';
export const sectorSelfEmployedShare6 = 'Published only for a wider group: M';
export const sectorSelfEmployedShare7 = 'Published only for a wider group: Q';
export const sectorPayShare = 'Published only for a wider group: B+C+D+E';
export const sectorPayShare2 = 'Published only for a wider group: C';
export const sectorPayShare3 = 'Published only for a wider group: G';
export const sectorPayShare4 = 'Published only for a wider group: H';
export const sectorPayShare5 = 'Published only for a wider group: I';
export const sectorPayShare6 = 'Published only for a wider group: K';
export const sectorPayShare7 = 'Published only for a wider group: M';
export const sectorPayShare8 = 'Published only for a wider group: M+N';
export const sectorPayShare9 = 'Published only for a wider group: M69_70';
export const sectorPayShare10 = 'Published only for a wider group: M69_M70';
export const sectorPayShare11 = 'Published only for a wider group: M69_M70 M71 M72 M73 M74_M75';
export const sectorPayShare12 = 'Published only for a wider group: Q';
export const sectorPayShare13 = 'Published only for a wider group: R+S+T';
export const temporaryShare = 'Share of all employees whose job has an end date';
export const foreignBornWorkerShare = 'Estimated, not measured';
export const foreignBornWorkerShare2 = 'Share of all people at work who are born abroad';
export const foreignBornShareByGroup = 'Estimated, not measured';
export const foreignBornShareByGroup2 = 'Share of the workers of this group who are born abroad';
export const noncitizenWorkerShare = 'Estimated, not measured';
export const noncitizenWorkerShare2 = 'Share of all people at work who are without citizenship';
export const noncitizenShareByGroup = 'Estimated, not measured';
export const noncitizenShareByGroup2 =
  'Share of the workers of this group who are without citizenship';
export const migrantOrigin = 'Share of the people born abroad who live here that were born in ABW';
export const migrantOrigin2 = 'Share of the people born abroad who live here that were born in AFG';
export const migrantOrigin3 = 'Share of the people born abroad who live here that were born in AGO';
export const migrantOrigin4 = 'Share of the people born abroad who live here that were born in ALB';
export const migrantOrigin5 = 'Share of the people born abroad who live here that were born in ARE';
export const migrantOrigin6 = 'Share of the people born abroad who live here that were born in ARG';
export const migrantOrigin7 = 'Share of the people born abroad who live here that were born in ARM';
export const migrantOrigin8 = 'Share of the people born abroad who live here that were born in ATG';
export const migrantOrigin9 = 'Share of the people born abroad who live here that were born in AUS';
export const migrantOrigin10 =
  'Share of the people born abroad who live here that were born in AUT';
export const migrantOrigin11 =
  'Share of the people born abroad who live here that were born in AZE';
export const migrantOrigin12 =
  'Share of the people born abroad who live here that were born in BDI';
export const migrantOrigin13 =
  'Share of the people born abroad who live here that were born in BEL';
export const migrantOrigin14 =
  'Share of the people born abroad who live here that were born in BEN';
export const migrantOrigin15 =
  'Share of the people born abroad who live here that were born in BFA';
export const migrantOrigin16 =
  'Share of the people born abroad who live here that were born in BGD';
export const migrantOrigin17 =
  'Share of the people born abroad who live here that were born in BGR';
export const migrantOrigin18 =
  'Share of the people born abroad who live here that were born in BHS';
export const migrantOrigin19 =
  'Share of the people born abroad who live here that were born in BIH';
export const migrantOrigin20 =
  'Share of the people born abroad who live here that were born in BLR';
export const migrantOrigin21 =
  'Share of the people born abroad who live here that were born in BLZ';
export const migrantOrigin22 =
  'Share of the people born abroad who live here that were born in BOL';
export const migrantOrigin23 =
  'Share of the people born abroad who live here that were born in BRA';
export const migrantOrigin24 =
  'Share of the people born abroad who live here that were born in BRB';
export const migrantOrigin25 =
  'Share of the people born abroad who live here that were born in BWA';
export const migrantOrigin26 =
  'Share of the people born abroad who live here that were born in CAF';
export const migrantOrigin27 =
  'Share of the people born abroad who live here that were born in CAN';
export const migrantOrigin28 =
  'Share of the people born abroad who live here that were born in CHE';
export const migrantOrigin29 =
  'Share of the people born abroad who live here that were born in CHL';
export const migrantOrigin30 =
  'Share of the people born abroad who live here that were born in CHN';
export const migrantOrigin31 =
  'Share of the people born abroad who live here that were born in CIV';
export const migrantOrigin32 =
  'Share of the people born abroad who live here that were born in CMR';
export const migrantOrigin33 =
  'Share of the people born abroad who live here that were born in COD';
export const migrantOrigin34 =
  'Share of the people born abroad who live here that were born in COG';
export const migrantOrigin35 =
  'Share of the people born abroad who live here that were born in COL';
export const migrantOrigin36 =
  'Share of the people born abroad who live here that were born in COM';
export const migrantOrigin37 =
  'Share of the people born abroad who live here that were born in CPV';
export const migrantOrigin38 =
  'Share of the people born abroad who live here that were born in CRI';
export const migrantOrigin39 =
  'Share of the people born abroad who live here that were born in CUB';
export const migrantOrigin40 =
  'Share of the people born abroad who live here that were born in CUW';
export const migrantOrigin41 =
  'Share of the people born abroad who live here that were born in CYP';
export const migrantOrigin42 =
  'Share of the people born abroad who live here that were born in CZE';
export const migrantOrigin43 =
  'Share of the people born abroad who live here that were born in DEU';
export const migrantOrigin44 =
  'Share of the people born abroad who live here that were born in DMA';
export const migrantOrigin45 =
  'Share of the people born abroad who live here that were born in DNK';
export const migrantOrigin46 =
  'Share of the people born abroad who live here that were born in DOM';
export const migrantOrigin47 =
  'Share of the people born abroad who live here that were born in DZA';
export const migrantOrigin48 =
  'Share of the people born abroad who live here that were born in ECU';
export const migrantOrigin49 =
  'Share of the people born abroad who live here that were born in EGY';
export const migrantOrigin50 =
  'Share of the people born abroad who live here that were born in ERI';
export const migrantOrigin51 =
  'Share of the people born abroad who live here that were born in ESP';
export const migrantOrigin52 =
  'Share of the people born abroad who live here that were born in EST';
export const migrantOrigin53 =
  'Share of the people born abroad who live here that were born in ETH';
export const migrantOrigin54 =
  'Share of the people born abroad who live here that were born in FIN';
export const migrantOrigin55 =
  'Share of the people born abroad who live here that were born in FJI';
export const migrantOrigin56 =
  'Share of the people born abroad who live here that were born in FRA';
export const migrantOrigin57 =
  'Share of the people born abroad who live here that were born in GAB';
export const migrantOrigin58 =
  'Share of the people born abroad who live here that were born in GBR';
export const migrantOrigin59 =
  'Share of the people born abroad who live here that were born in GEO';
export const migrantOrigin60 =
  'Share of the people born abroad who live here that were born in GHA';
export const migrantOrigin61 =
  'Share of the people born abroad who live here that were born in GIN';
export const migrantOrigin62 =
  'Share of the people born abroad who live here that were born in GLP';
export const migrantOrigin63 =
  'Share of the people born abroad who live here that were born in GMB';
export const migrantOrigin64 =
  'Share of the people born abroad who live here that were born in GNB';
export const migrantOrigin65 =
  'Share of the people born abroad who live here that were born in GNQ';
export const migrantOrigin66 =
  'Share of the people born abroad who live here that were born in GRC';
export const migrantOrigin67 =
  'Share of the people born abroad who live here that were born in GRD';
export const migrantOrigin68 =
  'Share of the people born abroad who live here that were born in GTM';
export const migrantOrigin69 =
  'Share of the people born abroad who live here that were born in GUY';
export const migrantOrigin70 =
  'Share of the people born abroad who live here that were born in HKG';
export const migrantOrigin71 =
  'Share of the people born abroad who live here that were born in HND';
export const migrantOrigin72 =
  'Share of the people born abroad who live here that were born in HRV';
export const migrantOrigin73 =
  'Share of the people born abroad who live here that were born in HTI';
export const migrantOrigin74 =
  'Share of the people born abroad who live here that were born in HUN';
export const migrantOrigin75 =
  'Share of the people born abroad who live here that were born in IDN';
export const migrantOrigin76 =
  'Share of the people born abroad who live here that were born in IND';
export const migrantOrigin77 =
  'Share of the people born abroad who live here that were born in IRL';
export const migrantOrigin78 =
  'Share of the people born abroad who live here that were born in IRN';
export const migrantOrigin79 =
  'Share of the people born abroad who live here that were born in IRQ';
export const migrantOrigin80 =
  'Share of the people born abroad who live here that were born in ISL';
export const migrantOrigin81 =
  'Share of the people born abroad who live here that were born in ISR';
export const migrantOrigin82 =
  'Share of the people born abroad who live here that were born in ITA';
export const migrantOrigin83 =
  'Share of the people born abroad who live here that were born in JAM';
export const migrantOrigin84 =
  'Share of the people born abroad who live here that were born in JOR';
export const migrantOrigin85 =
  'Share of the people born abroad who live here that were born in JPN';
export const migrantOrigin86 =
  'Share of the people born abroad who live here that were born in KAZ';
export const migrantOrigin87 =
  'Share of the people born abroad who live here that were born in KEN';
export const migrantOrigin88 =
  'Share of the people born abroad who live here that were born in KGZ';
export const migrantOrigin89 =
  'Share of the people born abroad who live here that were born in KHM';
export const migrantOrigin90 =
  'Share of the people born abroad who live here that were born in KIR';
export const migrantOrigin91 =
  'Share of the people born abroad who live here that were born in KNA';
export const migrantOrigin92 =
  'Share of the people born abroad who live here that were born in KOR';
export const migrantOrigin93 =
  'Share of the people born abroad who live here that were born in KWT';
export const migrantOrigin94 =
  'Share of the people born abroad who live here that were born in LAO';
export const migrantOrigin95 =
  'Share of the people born abroad who live here that were born in LBN';
export const migrantOrigin96 =
  'Share of the people born abroad who live here that were born in LBR';
export const migrantOrigin97 =
  'Share of the people born abroad who live here that were born in LBY';
export const migrantOrigin98 =
  'Share of the people born abroad who live here that were born in LCA';
export const migrantOrigin99 =
  'Share of the people born abroad who live here that were born in LKA';
export const migrantOrigin100 =
  'Share of the people born abroad who live here that were born in LSO';
export const migrantOrigin101 =
  'Share of the people born abroad who live here that were born in LTU';
export const migrantOrigin102 =
  'Share of the people born abroad who live here that were born in LUX';
export const migrantOrigin103 =
  'Share of the people born abroad who live here that were born in LVA';
export const migrantOrigin104 =
  'Share of the people born abroad who live here that were born in MAR';
export const migrantOrigin105 =
  'Share of the people born abroad who live here that were born in MDA';
export const migrantOrigin106 =
  'Share of the people born abroad who live here that were born in MDG';
export const migrantOrigin107 =
  'Share of the people born abroad who live here that were born in MEX';
export const migrantOrigin108 =
  'Share of the people born abroad who live here that were born in MKD';
export const migrantOrigin109 =
  'Share of the people born abroad who live here that were born in MLI';
export const migrantOrigin110 =
  'Share of the people born abroad who live here that were born in MMR';
export const migrantOrigin111 =
  'Share of the people born abroad who live here that were born in MNE';
export const migrantOrigin112 =
  'Share of the people born abroad who live here that were born in MNG';
export const migrantOrigin113 =
  'Share of the people born abroad who live here that were born in MOZ';
export const migrantOrigin114 =
  'Share of the people born abroad who live here that were born in MRT';
export const migrantOrigin115 =
  'Share of the people born abroad who live here that were born in MSR';
export const migrantOrigin116 =
  'Share of the people born abroad who live here that were born in MTQ';
export const migrantOrigin117 =
  'Share of the people born abroad who live here that were born in MUS';
export const migrantOrigin118 =
  'Share of the people born abroad who live here that were born in MWI';
export const migrantOrigin119 =
  'Share of the people born abroad who live here that were born in MYS';
export const migrantOrigin120 =
  'Share of the people born abroad who live here that were born in NAM';
export const migrantOrigin121 =
  'Share of the people born abroad who live here that were born in NER';
export const migrantOrigin122 =
  'Share of the people born abroad who live here that were born in NGA';
export const migrantOrigin123 =
  'Share of the people born abroad who live here that were born in NIC';
export const migrantOrigin124 =
  'Share of the people born abroad who live here that were born in NLD';
export const migrantOrigin125 =
  'Share of the people born abroad who live here that were born in NOR';
export const migrantOrigin126 =
  'Share of the people born abroad who live here that were born in NPL';
export const migrantOrigin127 =
  'Share of the people born abroad who live here that were born in NZL';
export const migrantOrigin128 =
  'Share of the people born abroad who live here that were born in PAK';
export const migrantOrigin129 =
  'Share of the people born abroad who live here that were born in PAN';
export const migrantOrigin130 =
  'Share of the people born abroad who live here that were born in PER';
export const migrantOrigin131 =
  'Share of the people born abroad who live here that were born in PHL';
export const migrantOrigin132 =
  'Share of the people born abroad who live here that were born in PNG';
export const migrantOrigin133 =
  'Share of the people born abroad who live here that were born in POL';
export const migrantOrigin134 =
  'Share of the people born abroad who live here that were born in PRI';
export const migrantOrigin135 =
  'Share of the people born abroad who live here that were born in PRK';
export const migrantOrigin136 =
  'Share of the people born abroad who live here that were born in PRT';
export const migrantOrigin137 =
  'Share of the people born abroad who live here that were born in PRY';
export const migrantOrigin138 =
  'Share of the people born abroad who live here that were born in PSE';
export const migrantOrigin139 =
  'Share of the people born abroad who live here that were born in ROU';
export const migrantOrigin140 =
  'Share of the people born abroad who live here that were born in RUS';
export const migrantOrigin141 =
  'Share of the people born abroad who live here that were born in RWA';
export const migrantOrigin142 =
  'Share of the people born abroad who live here that were born in SAU';
export const migrantOrigin143 =
  'Share of the people born abroad who live here that were born in SDN';
export const migrantOrigin144 =
  'Share of the people born abroad who live here that were born in SEN';
export const migrantOrigin145 =
  'Share of the people born abroad who live here that were born in SGP';
export const migrantOrigin146 =
  'Share of the people born abroad who live here that were born in SLB';
export const migrantOrigin147 =
  'Share of the people born abroad who live here that were born in SLE';
export const migrantOrigin148 =
  'Share of the people born abroad who live here that were born in SLV';
export const migrantOrigin149 =
  'Share of the people born abroad who live here that were born in SOM';
export const migrantOrigin150 =
  'Share of the people born abroad who live here that were born in SRB';
export const migrantOrigin151 =
  'Share of the people born abroad who live here that were born in SSD';
export const migrantOrigin152 =
  'Share of the people born abroad who live here that were born in STP';
export const migrantOrigin153 =
  'Share of the people born abroad who live here that were born in SUR';
export const migrantOrigin154 =
  'Share of the people born abroad who live here that were born in SVK';
export const migrantOrigin155 =
  'Share of the people born abroad who live here that were born in SVN';
export const migrantOrigin156 =
  'Share of the people born abroad who live here that were born in SWE';
export const migrantOrigin157 =
  'Share of the people born abroad who live here that were born in SXM';
export const migrantOrigin158 =
  'Share of the people born abroad who live here that were born in SYR';
export const migrantOrigin159 =
  'Share of the people born abroad who live here that were born in TCD';
export const migrantOrigin160 =
  'Share of the people born abroad who live here that were born in TGO';
export const migrantOrigin161 =
  'Share of the people born abroad who live here that were born in THA';
export const migrantOrigin162 =
  'Share of the people born abroad who live here that were born in TJK';
export const migrantOrigin163 =
  'Share of the people born abroad who live here that were born in TKM';
export const migrantOrigin164 =
  'Share of the people born abroad who live here that were born in TON';
export const migrantOrigin165 =
  'Share of the people born abroad who live here that were born in TTO';
export const migrantOrigin166 =
  'Share of the people born abroad who live here that were born in TUN';
export const migrantOrigin167 =
  'Share of the people born abroad who live here that were born in TUR';
export const migrantOrigin168 =
  'Share of the people born abroad who live here that were born in TUV';
export const migrantOrigin169 =
  'Share of the people born abroad who live here that were born in TZA';
export const migrantOrigin170 =
  'Share of the people born abroad who live here that were born in UGA';
export const migrantOrigin171 =
  'Share of the people born abroad who live here that were born in UKR';
export const migrantOrigin172 =
  'Share of the people born abroad who live here that were born in URY';
export const migrantOrigin173 =
  'Share of the people born abroad who live here that were born in USA';
export const migrantOrigin174 =
  'Share of the people born abroad who live here that were born in UZB';
export const migrantOrigin175 =
  'Share of the people born abroad who live here that were born in VCT';
export const migrantOrigin176 =
  'Share of the people born abroad who live here that were born in VEN';
export const migrantOrigin177 =
  'Share of the people born abroad who live here that were born in VGB';
export const migrantOrigin178 =
  'Share of the people born abroad who live here that were born in VIR';
export const migrantOrigin179 =
  'Share of the people born abroad who live here that were born in VNM';
export const migrantOrigin180 =
  'Share of the people born abroad who live here that were born in VUT';
export const migrantOrigin181 =
  'Share of the people born abroad who live here that were born in WSM';
export const migrantOrigin182 =
  'Share of the people born abroad who live here that were born in YEM';
export const migrantOrigin183 =
  'Share of the people born abroad who live here that were born in ZAF';
export const migrantOrigin184 =
  'Share of the people born abroad who live here that were born in ZMB';
export const migrantOrigin185 =
  'Share of the people born abroad who live here that were born in ZWE';
export const netMigrationRate =
  'People who arrive less people who leave in a year, over the population, a mean over years. UN World Population Prospects estimates';
export const informalShare =
  'Informal employment rate from national labour-force surveys; definitions differ somewhat between countries.';
export const informalShare2 =
  'No published value for this country since 2012; median of all rich countries, because the few rich countries of the same region say little about this one.';
export const informalShare3 =
  'No published value for this country since 2012; median of countries with the same income level and region.';
export const publicSectorShare =
  'No published value for this country since 2012; median of countries with the same income level and region.';
export const publicSectorShare2 =
  'No published value for this country since 2012; median of countries with the same income level.';
export const publicSectorShare3 =
  'Public sector employment divided by total employment, national labour-force survey.';
export const longTermUnemployedShare =
  'No published value for this country since 2012; median of countries with the same income level and region.';
export const longTermUnemployedShare2 =
  'No published value for this country since 2012; median of countries with the same income level.';
export const longTermUnemployedShare3 =
  'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey.';
export const longTermUnemployedShare4 =
  'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 1% of them.';
export const longTermUnemployedShare5 =
  'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 2% of them.';
export const longTermUnemployedShare6 =
  'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 3% of them.';
export const longTermUnemployedShare7 =
  'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 4% of them.';
export const longTermUnemployedShare8 =
  'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for 7% of them.';
export const longTermUnemployedShare9 =
  'Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey. The duration is unknown for under 1% of them.';
export const selfEmployedShare = 'Employers and own-account workers as a share of all workers.';
export const jobTiedStayShare =
  'All, by the rule of the law. Investors and holders of long permits, who may stay, are few and not counted here';
export const jobTiedStayShare2 =
  'More permits than the survey finds workers: the share is at most all, and the survey misses people';
export const jobTiedStayShare3 =
  'The others are mostly from the EU or have settled and may stay without a job';
export const mustLeaveMonths =
  'The least that EU law allows: three months without a job, six after two years with the permit. A country may allow longer; its own law was not read';
export const noncitizenMeanAge = 'Mean age of the workers without citizenship. All workers: 40.9';
export const noncitizenMeanAge2 =
  'No ages by citizenship are published here: the mean age of all workers stands in';
export const minimumWageToMiddlePay =
  'Minimum wage over the pay of the middle employee, part-time ones among them';
export const minimumWageToMiddlePay2 =
  'Minimum wage over the pay of the middle employee, part-time ones among them. Above 1: more than half of all employees earn less than the minimum, so it does not hold for them';
export const minimumWageToMiddlePay3 = 'Minimum wage over the pay of the middle full-time employee';
export const minimumWageToMiddlePay4 =
  'No legal minimum wage for the whole country. Agreements of unions and employers set the lowest pay';
export const minimumWageToMiddlePay5 =
  'No legal minimum wage in 2015. The ILO has no amount for it in later years either';
export const agreementCoverage =
  'Share of employees whose pay an agreement of unions and employers sets';
export const payShareByBand =
  'Share of all earnings from work, of employees and the self-employed together.';
export const payShareByBand2 =
  'The ILO has no survey of this country and fills it from similar ones: rough. Share of all earnings from work, of employees and the self-employed together.';
export const payMedian = 'Employees, before tax.';
export const payMedian2 = 'Worked out from modelled tenths that hold the self-employed too.';
export const payTopTenthFrom = 'Employees, before tax.';
export const payTopTenthFrom2 = 'Worked out from modelled tenths that hold the self-employed too.';
export const belowPovertyLine =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2016, and the World Bank carries it on to 2025.';
export const belowPovertyLine2 =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2017, and the World Bank carries it on to 2025.';
export const belowPovertyLine3 =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2018, and the World Bank carries it on to 2025.';
export const belowPovertyLine4 =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2019, and the World Bank carries it on to 2025.';
export const belowPovertyLine5 =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2020, and the World Bank carries it on to 2025.';
export const belowPovertyLine6 =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2021, and the World Bank carries it on to 2025.';
export const belowPovertyLine7 =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2022, and the World Bank carries it on to 2025.';
export const belowPovertyLine8 =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2023, and the World Bank carries it on to 2025.';
export const belowPovertyLine9 =
  'Share of all people whose household has less than the line for each of its members. The newest survey is of 2024, and the World Bank carries it on to 2025.';
export const belowPovertyLine10 =
  'Share of all people whose household has less than the line for each of its members. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough.';
export const shortTimeMonths = 'We haven’t read the law there';
export const shortTimePay = 'As the unemployment benefit';
export const shortTimeCompanyContributions = 'The source names no contributions for these hours';
export const slumpMonths =
  'Months until a country makes as much again as before a slump, on average over its own past';
export const employmentByIsco = 'ILO publishes ISCO major groups 6 and 9 together.';
export const consumptionShareByGroup =
  'Share of all household spending made by workers of this group, assuming they spend like households of equal income.';
export const investmentShareByGroup =
  'No source splits investment by worker group; it is spread like the group share of GDP.';
export const stateInvestmentShareGdp =
  'All investment less private investment; companies that the state owns may be counted with the state here';
export const stateInvestmentShareGdp2 =
  'All that general government invests: buildings, roads, machines, software and arms';
export const stateInvestmentShareGdp3 = 'No figure of its own';
export const temporaryShareByGroup =
  'Share of all workers of this group, the self-employed among them, whose job has an end date';
export const electricityAccess =
  'Share of people with electricity at home. Workplaces can have it where homes do not';
export const internetUse = 'Share of people who used the internet in the last three months';
export const peopleByWorkplaceSize =
  'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state';
export const peopleByWorkplaceSize2 =
  'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state. 6% did not know the size and are left out';
export const peopleByWorkplaceSize3 =
  'Everyone who works in a company, by the size of the whole company. Without farms and the state';
export const peopleByWorkplaceSize4 =
  'The survey has places with 1 to 4, 5 to 49 and 50 or more. We split the middle one as in the middle country of 77';
export const stockMarketCapShareGdp = 'Newest year published is 2018';
export const governmentBondYield10y =
  "Yearly average of the market yield on the state's bonds of about 10 years, the rate it would pay on new long-term debt";
export const equityPricePerProfit =
  'No figure, or fewer than ten listed companies. Companies that are not listed may be worth less for each dollar of profit';
export const businessCrimeCost =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).';
export const businessCrimeCost2 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, lower middle income).';
export const businessCrimeCost3 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, upper middle income).';
export const businessCrimeCost4 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, high income).';
export const businessCrimeCost5 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, upper middle income).';
export const businessCrimeCost6 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).';
export const businessCrimeCost7 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, lower middle income).';
export const businessCrimeCost8 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, upper middle income).';
export const businessCrimeCost9 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, high income).';
export const businessCrimeCost10 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, lower middle income).';
export const businessCrimeCost11 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, upper middle income).';
export const businessCrimeCost12 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, low income).';
export const businessCrimeCost13 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, lower middle income).';
export const businessCrimeCost14 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, upper middle income).';
export const businessCrimeCost15 =
  'Only shops: theft by customers and staff, supplier fraud and errors. Crime against other firms is not counted, so this is a low figure';
export const homicideRate =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, low income).';
export const homicideRate2 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, lower middle income).';
export const homicideRate3 =
  'UNODC data as published by the World Bank; recorded intentional homicides';
export const insuredTheftLosses =
  "No insurers' figure here: Germany's share, made larger or smaller by how common recorded theft is compared with Germany";
export const insuredTheftLosses2 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).';
export const insuredTheftLosses3 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, lower middle income).';
export const insuredTheftLosses4 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, upper middle income).';
export const insuredTheftLosses5 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, high income).';
export const insuredTheftLosses6 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, upper middle income).';
export const insuredTheftLosses7 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).';
export const insuredTheftLosses8 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, lower middle income).';
export const insuredTheftLosses9 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, upper middle income).';
export const insuredTheftLosses10 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, high income).';
export const insuredTheftLosses11 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, lower middle income).';
export const insuredTheftLosses12 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, upper middle income).';
export const insuredTheftLosses13 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, low income).';
export const insuredTheftLosses14 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, lower middle income).';
export const insuredTheftLosses15 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, upper middle income).';
export const lifeExpectancy =
  'UN World Population Prospects estimate, as published by the World Bank';
export const mortgageDefaultRate =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).';
export const mortgageDefaultRate2 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, high income).';
export const mortgageDefaultRate3 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).';
export const mortgageDefaultRate4 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, low income).';
export const mortgageDefaultRate5 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, lower middle income).';
export const mortgageDefaultRate6 =
  'No published mortgage figure here: the share of all bank loans gone bad, scaled by how mortgages compare with all loans in Europe';
export const mortgageDefaultRate7 =
  'Non-performing mortgages (90 days or more overdue, or unlikely to be paid) as a share of all mortgages, at the largest banks reporting to the EBA';
export const officeLoans =
  'Loans on offices, shops and other commercial property by the banks of this country, including what they lend abroad';
export const officeLoans2 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).';
export const officeLoans3 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, high income).';
export const officeLoans4 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).';
export const officeLoans5 =
  'No published figure here: bank lending to companies and households, times the share of commercial property in it at European banks';
export const officeVacancy =
  'The European average of the large office cities Savills follows, given to each European country; single cities range from under 3% to 17.5% (Dublin)';
export const officeVacancy2 =
  'We found no free figure for this country. This is the average of the large European office cities that Savills follows, and it says nothing about this country itself';
export const policeOfficers = 'Police officers per 100,000 people, as reported to Eurostat';
export const savingsMonths =
  'How long people say their household could cover expenses if it lost its main income, by savings, borrowing, selling things or help from family';
export const savingsMonths2 =
  'Months of typical spending that the middle person could pay from liquid savings (cash, deposits, shares, bonds)';
export const savingsMonths3 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).';
export const savingsMonths4 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, lower middle income).';
export const savingsMonths5 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, upper middle income).';
export const savingsMonths6 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, high income).';
export const savingsMonths7 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).';
export const savingsMonths8 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, upper middle income).';
export const savingsMonths9 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, high income).';
export const savingsMonths10 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, low income).';
export const suicideRate =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).';
export const suicideRate2 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, high income).';
export const suicideRate3 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).';
export const suicideRate4 =
  'WHO Global Health Estimate as published by the World Bank, crude rate (not age-standardised)';
export const theftRate =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).';
export const theftRate2 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, lower middle income).';
export const theftRate3 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, upper middle income).';
export const theftRate4 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, high income).';
export const theftRate5 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, upper middle income).';
export const theftRate6 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).';
export const theftRate7 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, lower middle income).';
export const theftRate8 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, upper middle income).';
export const theftRate9 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, high income).';
export const theftRate10 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, lower middle income).';
export const theftRate11 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, upper middle income).';
export const theftRate12 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, low income).';
export const theftRate13 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, lower middle income).';
export const theftRate14 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, upper middle income).';
export const theftRate15 =
  'Offences recorded by the police. Recording differs a lot between countries.';
export const trustInGovernment =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).';
export const trustInGovernment2 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, lower middle income).';
export const trustInGovernment3 =
  'No published figure for this country. Estimated from similar countries (East Asia & Pacific, upper middle income).';
export const trustInGovernment4 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, high income).';
export const trustInGovernment5 =
  'No published figure for this country. Estimated from similar countries (Europe & Central Asia, upper middle income).';
export const trustInGovernment6 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).';
export const trustInGovernment7 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, lower middle income).';
export const trustInGovernment8 =
  'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, upper middle income).';
export const trustInGovernment9 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, high income).';
export const trustInGovernment10 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, lower middle income).';
export const trustInGovernment11 =
  'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, upper middle income).';
export const trustInGovernment12 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, low income).';
export const trustInGovernment13 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, lower middle income).';
export const trustInGovernment14 =
  'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, upper middle income).';
export const trustInGovernment15 =
  'Share who say they trust the national government highly or moderately highly (OECD Trust Survey)';
export const workingAgeDeathRate = 'Ages 15 to 60, not 15 to 64; men and women weighted equally';
export const infantMortalityGirls =
  'Girls who die before their first birthday, of girls born alive. UN estimates (IGME) that the World Bank republishes';
export const infantMortalityBoys =
  'Boys who die before their first birthday, of boys born alive. UN estimates (IGME) that the World Bank republishes';
export const birthRate =
  'Children born alive in a year, per person. UN population estimates that the World Bank republishes';
export const sexRatioAtBirth =
  'Boys born for each girl born. UN population estimates that the World Bank republishes';
export const assistanceReplacement =
  'Net income out of work, from minimum income and housing help, over net pay in work';
export const assistanceReplacement2 =
  'No OECD figure: the middle amount of the five poorest countries that OECD models';
export const assistanceReplacement3 =
  'Social assistance reaches under 5% of vulnerable people here: taken as no scheme';
export const assistanceCoverage =
  'No ILO figure for this country: the middle reach of the countries that have a scheme';
export const assistanceCoverage2 = 'No basic income support for a single adult of working age';
export const assistanceCoverage3 =
  'Reach of social assistance times how many of the eligible claim it. Who does not qualify (a partner earns, savings) is not taken out, so this is a high figure';
export const inTradeAgreement = 'ASEAN - Australia - New Zealand: free trade in goods.';
export const inTradeAgreement2 = 'ASEAN - China: free trade in goods.';
export const inTradeAgreement3 = 'ASEAN - Hong Kong, China: free trade in goods.';
export const inTradeAgreement4 = 'ASEAN - India: free trade in goods.';
export const inTradeAgreement5 = 'ASEAN - Japan: free trade in goods.';
export const inTradeAgreement6 = 'ASEAN - Korea, Republic of: free trade in goods.';
export const inTradeAgreement7 = 'ASEAN Free Trade Area (AFTA): free trade in goods.';
export const inTradeAgreement8 =
  'African Continental Free Trade Area (AfCFTA): free trade in goods.';
export const inTradeAgreement9 =
  'Asia Pacific Trade Agreement (APTA): lower customs on some goods.';
export const inTradeAgreement10 =
  'Caribbean Community and Common Market (CARICOM): a customs union.';
export const inTradeAgreement11 = 'Central American Common Market (CACM): a customs union.';
export const inTradeAgreement12 =
  'Central European Free Trade Agreement (CEFTA) 2006: free trade in goods.';
export const inTradeAgreement13 =
  'Common Market for Eastern and Southern Africa (COMESA): a customs union.';
export const inTradeAgreement14 =
  'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP): free trade in goods.';
export const inTradeAgreement15 =
  'Dominican Republic - Central America - United States Free Trade Agreement (CAFTA-DR): free trade in goods.';
export const inTradeAgreement16 = 'Dominican Republic - Central America: free trade in goods.';
export const inTradeAgreement17 = 'EAEU - Iran: free trade in goods.';
export const inTradeAgreement18 = 'EAEU - Serbia: free trade in goods.';
export const inTradeAgreement19 = 'EAEU - Viet Nam: free trade in goods.';
export const inTradeAgreement20 = 'EFTA - Albania: free trade in goods.';
export const inTradeAgreement21 = 'EFTA - Bosnia and Herzegovina: free trade in goods.';
export const inTradeAgreement22 = 'EFTA - Canada: free trade in goods.';
export const inTradeAgreement23 =
  'EFTA - Central America (Costa Rica and Panama): free trade in goods.';
export const inTradeAgreement24 = 'EFTA - Chile: free trade in goods.';
export const inTradeAgreement25 = 'EFTA - Colombia: free trade in goods.';
export const inTradeAgreement26 = 'EFTA - Ecuador: free trade in goods.';
export const inTradeAgreement27 = 'EFTA - Egypt: free trade in goods.';
export const inTradeAgreement28 = 'EFTA - GCC: free trade in goods.';
export const inTradeAgreement29 = 'EFTA - Georgia: free trade in goods.';
export const inTradeAgreement30 = 'EFTA - Hong Kong, China: free trade in goods.';
export const inTradeAgreement31 = 'EFTA - India: free trade in goods.';
export const inTradeAgreement32 = 'EFTA - Indonesia: free trade in goods.';
export const inTradeAgreement33 = 'EFTA - Israel: free trade in goods.';
export const inTradeAgreement34 = 'EFTA - Jordan: free trade in goods.';
export const inTradeAgreement35 = 'EFTA - Korea, Republic of: free trade in goods.';
export const inTradeAgreement36 = 'EFTA - Kosovo: free trade in goods.';
export const inTradeAgreement37 = 'EFTA - Lebanon: free trade in goods.';
export const inTradeAgreement38 = 'EFTA - Mexico: free trade in goods.';
export const inTradeAgreement39 = 'EFTA - Moldova, Republic of: free trade in goods.';
export const inTradeAgreement40 = 'EFTA - Montenegro: free trade in goods.';
export const inTradeAgreement41 = 'EFTA - Morocco: free trade in goods.';
export const inTradeAgreement42 = 'EFTA - North Macedonia: free trade in goods.';
export const inTradeAgreement43 = 'EFTA - Palestine: free trade in goods.';
export const inTradeAgreement44 = 'EFTA - Peru: free trade in goods.';
export const inTradeAgreement45 = 'EFTA - Philippines: free trade in goods.';
export const inTradeAgreement46 = 'EFTA - SACU: free trade in goods.';
export const inTradeAgreement47 = 'EFTA - Serbia: free trade in goods.';
export const inTradeAgreement48 = 'EFTA - Singapore: free trade in goods.';
export const inTradeAgreement49 = 'EFTA - Tunisia: free trade in goods.';
export const inTradeAgreement50 = 'EFTA - Türkiye: free trade in goods.';
export const inTradeAgreement51 = 'EFTA - Ukraine: free trade in goods.';
export const inTradeAgreement52 = 'EU - Albania: free trade in goods.';
export const inTradeAgreement53 = 'EU - Algeria: free trade in goods.';
export const inTradeAgreement54 = 'EU - Andorra: a customs union.';
export const inTradeAgreement55 = 'EU - Bosnia and Herzegovina: free trade in goods.';
export const inTradeAgreement56 = 'EU - CARIFORUM States: free trade in goods.';
export const inTradeAgreement57 = 'EU - Cameroon: free trade in goods.';
export const inTradeAgreement58 = 'EU - Canada: free trade in goods.';
export const inTradeAgreement59 = 'EU - Central America: free trade in goods.';
export const inTradeAgreement60 = 'EU - Chile: free trade in goods.';
export const inTradeAgreement61 = 'EU - Colombia, Ecuador and Peru: free trade in goods.';
export const inTradeAgreement62 = "EU - Côte d'Ivoire: free trade in goods.";
export const inTradeAgreement63 = 'EU - Eastern and Southern Africa States: free trade in goods.';
export const inTradeAgreement64 = 'EU - Egypt: free trade in goods.';
export const inTradeAgreement65 = 'EU - Faroe Islands: free trade in goods.';
export const inTradeAgreement66 = 'EU - Georgia: free trade in goods.';
export const inTradeAgreement67 = 'EU - Ghana: free trade in goods.';
export const inTradeAgreement68 = 'EU - Iceland: free trade in goods.';
export const inTradeAgreement69 = 'EU - Israel: free trade in goods.';
export const inTradeAgreement70 = 'EU - Japan: free trade in goods.';
export const inTradeAgreement71 = 'EU - Jordan: free trade in goods.';
export const inTradeAgreement72 = 'EU - Kenya: free trade in goods.';
export const inTradeAgreement73 = 'EU - Korea, Republic of: free trade in goods.';
export const inTradeAgreement74 = 'EU - Lebanon: free trade in goods.';
export const inTradeAgreement75 =
  'EU - MERCOSUR: free trade in goods. Applied for the time being, until every member state has agreed. Most customs fall in steps over years, so little has changed yet. Not yet in the list of the World Trade Organization.';
export const inTradeAgreement76 = 'EU - Mexico: free trade in goods.';
export const inTradeAgreement77 = 'EU - Moldova, Republic of: free trade in goods.';
export const inTradeAgreement78 = 'EU - Montenegro: free trade in goods.';
export const inTradeAgreement79 = 'EU - Morocco: free trade in goods.';
export const inTradeAgreement80 = 'EU - New Zealand: free trade in goods.';
export const inTradeAgreement81 = 'EU - North Macedonia: free trade in goods.';
export const inTradeAgreement82 = 'EU - Norway: free trade in goods.';
export const inTradeAgreement83 =
  'EU - Overseas Countries and Territories (OCT): free trade in goods.';
export const inTradeAgreement84 = 'EU - Pacific States: free trade in goods.';
export const inTradeAgreement85 = 'EU - Palestine: free trade in goods.';
export const inTradeAgreement86 = 'EU - SADC: free trade in goods.';
export const inTradeAgreement87 = 'EU - San Marino: a customs union.';
export const inTradeAgreement88 = 'EU - Serbia: free trade in goods.';
export const inTradeAgreement89 = 'EU - Singapore: free trade in goods.';
export const inTradeAgreement90 = 'EU - South Africa: free trade in goods.';
export const inTradeAgreement91 = 'EU - Switzerland - Liechtenstein: free trade in goods.';
export const inTradeAgreement92 = 'EU - Syrian Arab Republic: free trade in goods.';
export const inTradeAgreement93 = 'EU - Tunisia: free trade in goods.';
export const inTradeAgreement94 = 'EU - Türkiye: a customs union.';
export const inTradeAgreement95 = 'EU - Ukraine: free trade in goods.';
export const inTradeAgreement96 = 'EU - United Kingdom: free trade in goods.';
export const inTradeAgreement97 = 'EU - Viet Nam: free trade in goods.';
export const inTradeAgreement98 = 'EU Treaty: a customs union.';
export const inTradeAgreement99 = 'East African Community (EAC): a customs union.';
export const inTradeAgreement100 =
  'Economic Community of West African States (ECOWAS): a customs union.';
export const inTradeAgreement101 =
  'Economic and Monetary Community of Central Africa (CEMAC): a customs union.';
export const inTradeAgreement102 = 'Eurasian Economic Union (EAEU): a customs union.';
export const inTradeAgreement103 = 'GCC - Singapore: free trade in goods.';
export const inTradeAgreement104 =
  'Global System of Trade Preferences among Developing Countries (GSTP): lower customs on some goods.';
export const inTradeAgreement105 = 'Gulf Cooperation Council (GCC): a customs union.';
export const inTradeAgreement106 = 'Korea, Republic of - Central America: free trade in goods.';
export const inTradeAgreement107 =
  'Latin American Integration Association (LAIA): lower customs on some goods.';
export const inTradeAgreement108 = 'MERCOSUR - Egypt: free trade in goods.';
export const inTradeAgreement109 = 'MERCOSUR - India: lower customs on some goods.';
export const inTradeAgreement110 = 'MERCOSUR - Israel: free trade in goods.';
export const inTradeAgreement111 = 'MERCOSUR - SACU: lower customs on some goods.';
export const inTradeAgreement112 = 'Mexico - Central America: free trade in goods.';
export const inTradeAgreement113 =
  'Pacific Agreement on Closer Economic Relations Plus (PACER Plus): free trade in goods.';
export const inTradeAgreement114 =
  'Pacific Island Countries Trade Agreement (PICTA): free trade in goods.';
export const inTradeAgreement115 = 'Pan-Arab Free Trade Area (PAFTA): free trade in goods.';
export const inTradeAgreement116 =
  'Protocol on Trade Negotiations (PTN): lower customs on some goods.';
export const inTradeAgreement117 = 'South Asian Free Trade Agreement (SAFTA): free trade in goods.';
export const inTradeAgreement118 =
  'South Asian Preferential Trade Arrangement (SAPTA): lower customs on some goods.';
export const inTradeAgreement119 = 'Southern African Customs Union (SACU): a customs union.';
export const inTradeAgreement120 =
  'Southern African Development Community (SADC): free trade in goods.';
export const inTradeAgreement121 =
  'Treaty on a Free Trade Area between members of the Commonwealth of Independent States (CIS): free trade in goods.';
export const inTradeAgreement122 = 'United Kingdom - CARIFORUM States: free trade in goods.';
export const inTradeAgreement123 = 'United Kingdom - Central America: free trade in goods.';
export const inTradeAgreement124 = 'United Kingdom - Pacific States: free trade in goods.';
export const inTradeAgreement125 = 'United Kingdom - SACU and Mozambique: free trade in goods.';
export const inTradeAgreement126 =
  'West African Economic and Monetary Union (WAEMU): a customs union.';
export const customsRatePaid = 'Goods from there are 0.2% of all imports in 2023.';
export const customsRatePaid2 = 'Goods from there are 0.3% of all imports in 2021.';
export const customsRatePaid3 = 'Goods from there are 0.3% of all imports in 2023.';
export const customsRatePaid4 = 'Goods from there are 0.4% of all imports in 2021.';
export const customsRatePaid5 = 'Goods from there are 0.4% of all imports in 2022.';
export const customsRatePaid6 = 'Goods from there are 0.4% of all imports in 2023.';
export const customsRatePaid7 =
  'Goods from there are 0.4% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid8 = 'Goods from there are 0.5% of all imports in 2021.';
export const customsRatePaid9 = 'Goods from there are 0.5% of all imports in 2022.';
export const customsRatePaid10 = 'Goods from there are 0.5% of all imports in 2023.';
export const customsRatePaid11 =
  'Goods from there are 0.5% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid12 = 'Goods from there are 0.6% of all imports in 2021.';
export const customsRatePaid13 = 'Goods from there are 0.6% of all imports in 2022.';
export const customsRatePaid14 = 'Goods from there are 0.6% of all imports in 2023.';
export const customsRatePaid15 =
  'Goods from there are 0.6% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid16 = 'Goods from there are 0.7% of all imports in 2021.';
export const customsRatePaid17 = 'Goods from there are 0.7% of all imports in 2022.';
export const customsRatePaid18 = 'Goods from there are 0.7% of all imports in 2023.';
export const customsRatePaid19 =
  'Goods from there are 0.7% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid20 = 'Goods from there are 0.8% of all imports in 2021.';
export const customsRatePaid21 = 'Goods from there are 0.8% of all imports in 2022.';
export const customsRatePaid22 = 'Goods from there are 0.8% of all imports in 2023.';
export const customsRatePaid23 =
  'Goods from there are 0.8% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid24 = 'Goods from there are 0.9% of all imports in 2021.';
export const customsRatePaid25 = 'Goods from there are 0.9% of all imports in 2022.';
export const customsRatePaid26 = 'Goods from there are 0.9% of all imports in 2023.';
export const customsRatePaid27 =
  'Goods from there are 0.9% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid28 = 'Goods from there are 1.0% of all imports in 2022.';
export const customsRatePaid29 = 'Goods from there are 1.0% of all imports in 2023.';
export const customsRatePaid30 =
  'Goods from there are 1.0% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid31 = 'Goods from there are 1.1% of all imports in 2021.';
export const customsRatePaid32 = 'Goods from there are 1.1% of all imports in 2023.';
export const customsRatePaid33 =
  'Goods from there are 1.1% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid34 = 'Goods from there are 1.2% of all imports in 2021.';
export const customsRatePaid35 = 'Goods from there are 1.2% of all imports in 2022.';
export const customsRatePaid36 = 'Goods from there are 1.2% of all imports in 2023.';
export const customsRatePaid37 =
  'Goods from there are 1.2% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid38 = 'Goods from there are 1.3% of all imports in 2021.';
export const customsRatePaid39 = 'Goods from there are 1.3% of all imports in 2023.';
export const customsRatePaid40 =
  'Goods from there are 1.3% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid41 = 'Goods from there are 1.4% of all imports in 2023.';
export const customsRatePaid42 = 'Goods from there are 1.5% of all imports in 2023.';
export const customsRatePaid43 = 'Goods from there are 1.6% of all imports in 2021.';
export const customsRatePaid44 = 'Goods from there are 1.6% of all imports in 2023.';
export const customsRatePaid45 = 'Goods from there are 1.7% of all imports in 2021.';
export const customsRatePaid46 = 'Goods from there are 1.7% of all imports in 2022.';
export const customsRatePaid47 = 'Goods from there are 1.7% of all imports in 2023.';
export const customsRatePaid48 = 'Goods from there are 1.8% of all imports in 2023.';
export const customsRatePaid49 = 'Goods from there are 1.9% of all imports in 2023.';
export const customsRatePaid50 = 'Goods from there are 10.7% of all imports in 2023.';
export const customsRatePaid51 = 'Goods from there are 10.8% of all imports in 2023.';
export const customsRatePaid52 = 'Goods from there are 11.3% of all imports in 2023.';
export const customsRatePaid53 = 'Goods from there are 11.6% of all imports in 2023.';
export const customsRatePaid54 = 'Goods from there are 2.0% of all imports in 2023.';
export const customsRatePaid55 = 'Goods from there are 2.1% of all imports in 2022.';
export const customsRatePaid56 = 'Goods from there are 2.1% of all imports in 2023.';
export const customsRatePaid57 =
  'Goods from there are 2.1% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid58 = 'Goods from there are 2.2% of all imports in 2023.';
export const customsRatePaid59 =
  'Goods from there are 2.2% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid60 = 'Goods from there are 2.3% of all imports in 2023.';
export const customsRatePaid61 = 'Goods from there are 2.4% of all imports in 2023.';
export const customsRatePaid62 = 'Goods from there are 2.5% of all imports in 2023.';
export const customsRatePaid63 =
  'Goods from there are 2.5% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid64 = 'Goods from there are 2.6% of all imports in 2023.';
export const customsRatePaid65 = 'Goods from there are 2.7% of all imports in 2023.';
export const customsRatePaid66 =
  'Goods from there are 2.7% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid67 = 'Goods from there are 2.8% of all imports in 2023.';
export const customsRatePaid68 = 'Goods from there are 2.9% of all imports in 2023.';
export const customsRatePaid69 =
  'Goods from there are 2.9% of all imports in 2023. The source knows no lower rate of this country for anybody, so its agreements may be missing in it.';
export const customsRatePaid70 = 'Goods from there are 3.0% of all imports in 2023.';
export const customsRatePaid71 = 'Goods from there are 3.1% of all imports in 2023.';
export const customsRatePaid72 = 'Goods from there are 3.2% of all imports in 2023.';
export const customsRatePaid73 = 'Goods from there are 3.3% of all imports in 2023.';
export const customsRatePaid74 = 'Goods from there are 3.4% of all imports in 2023.';
export const customsRatePaid75 = 'Goods from there are 3.5% of all imports in 2023.';
export const customsRatePaid76 = 'Goods from there are 3.6% of all imports in 2023.';
export const customsRatePaid77 = 'Goods from there are 3.7% of all imports in 2023.';
export const customsRatePaid78 = 'Goods from there are 3.8% of all imports in 2023.';
export const customsRatePaid79 = 'Goods from there are 3.9% of all imports in 2023.';
export const customsRatePaid80 = 'Goods from there are 4.0% of all imports in 2023.';
export const customsRatePaid81 = 'Goods from there are 4.1% of all imports in 2023.';
export const customsRatePaid82 = 'Goods from there are 4.2% of all imports in 2023.';
export const customsRatePaid83 = 'Goods from there are 4.3% of all imports in 2023.';
export const customsRatePaid84 = 'Goods from there are 4.4% of all imports in 2023.';
export const customsRatePaid85 = 'Goods from there are 4.5% of all imports in 2023.';
export const customsRatePaid86 = 'Goods from there are 4.6% of all imports in 2023.';
export const customsRatePaid87 = 'Goods from there are 4.7% of all imports in 2023.';
export const customsRatePaid88 = 'Goods from there are 4.8% of all imports in 2023.';
export const customsRatePaid89 = 'Goods from there are 4.9% of all imports in 2023.';
export const customsRatePaid90 = 'Goods from there are 5.0% of all imports in 2023.';
export const customsRatePaid91 = 'Goods from there are 5.1% of all imports in 2023.';
export const customsRatePaid92 = 'Goods from there are 5.2% of all imports in 2023.';
export const customsRatePaid93 = 'Goods from there are 5.3% of all imports in 2023.';
export const customsRatePaid94 = 'Goods from there are 5.4% of all imports in 2023.';
export const customsRatePaid95 = 'Goods from there are 5.5% of all imports in 2023.';
export const customsRatePaid96 = 'Goods from there are 5.6% of all imports in 2023.';
export const customsRatePaid97 = 'Goods from there are 5.7% of all imports in 2023.';
export const customsRatePaid98 = 'Goods from there are 5.8% of all imports in 2023.';
export const customsRatePaid99 = 'Goods from there are 5.9% of all imports in 2023.';
export const customsRatePaid100 = 'Goods from there are 6.1% of all imports in 2023.';
export const customsRatePaid101 = 'Goods from there are 6.2% of all imports in 2023.';
export const customsRatePaid102 = 'Goods from there are 6.3% of all imports in 2023.';
export const customsRatePaid103 = 'Goods from there are 6.4% of all imports in 2023.';
export const customsRatePaid104 = 'Goods from there are 6.5% of all imports in 2023.';
export const customsRatePaid105 = 'Goods from there are 6.6% of all imports in 2023.';
export const customsRatePaid106 = 'Goods from there are 6.7% of all imports in 2023.';
export const customsRatePaid107 = 'Goods from there are 6.8% of all imports in 2023.';
export const customsRatePaid108 = 'Goods from there are 7.0% of all imports in 2023.';
export const customsRatePaid109 = 'Goods from there are 7.1% of all imports in 2023.';
export const customsRatePaid110 = 'Goods from there are 7.2% of all imports in 2023.';
export const customsRatePaid111 = 'Goods from there are 7.3% of all imports in 2023.';
export const customsRatePaid112 = 'Goods from there are 7.4% of all imports in 2023.';
export const customsRatePaid113 = 'Goods from there are 7.6% of all imports in 2023.';
export const customsRatePaid114 = 'Goods from there are 8.3% of all imports in 2023.';
export const customsRatePaid115 = 'Goods from there are 8.7% of all imports in 2023.';
export const customsRatePaid116 = 'Goods from there are 8.8% of all imports in 2023.';
export const customsRatePaid117 = 'Goods from there are 9.0% of all imports in 2023.';
export const customsRatePaid118 = 'Goods from there are 9.4% of all imports in 2023.';
export const customsRateFull = 'Goods from there are 0.2% of all imports in 2023.';
export const customsRateFull2 = 'Goods from there are 0.3% of all imports in 2021.';
export const customsRateFull3 = 'Goods from there are 0.3% of all imports in 2023.';
export const customsRateFull4 = 'Goods from there are 0.4% of all imports in 2021.';
export const customsRateFull5 = 'Goods from there are 0.4% of all imports in 2022.';
export const customsRateFull6 = 'Goods from there are 0.4% of all imports in 2023.';
export const customsRateFull7 = 'Goods from there are 0.5% of all imports in 2021.';
export const customsRateFull8 = 'Goods from there are 0.5% of all imports in 2022.';
export const customsRateFull9 = 'Goods from there are 0.5% of all imports in 2023.';
export const customsRateFull10 = 'Goods from there are 0.6% of all imports in 2021.';
export const customsRateFull11 = 'Goods from there are 0.6% of all imports in 2022.';
export const customsRateFull12 = 'Goods from there are 0.6% of all imports in 2023.';
export const customsRateFull13 = 'Goods from there are 0.7% of all imports in 2021.';
export const customsRateFull14 = 'Goods from there are 0.7% of all imports in 2022.';
export const customsRateFull15 = 'Goods from there are 0.7% of all imports in 2023.';
export const customsRateFull16 = 'Goods from there are 0.8% of all imports in 2021.';
export const customsRateFull17 = 'Goods from there are 0.8% of all imports in 2022.';
export const customsRateFull18 = 'Goods from there are 0.8% of all imports in 2023.';
export const customsRateFull19 = 'Goods from there are 0.9% of all imports in 2021.';
export const customsRateFull20 = 'Goods from there are 0.9% of all imports in 2022.';
export const customsRateFull21 = 'Goods from there are 0.9% of all imports in 2023.';
export const customsRateFull22 = 'Goods from there are 1.0% of all imports in 2022.';
export const customsRateFull23 = 'Goods from there are 1.0% of all imports in 2023.';
export const customsRateFull24 = 'Goods from there are 1.1% of all imports in 2021.';
export const customsRateFull25 = 'Goods from there are 1.1% of all imports in 2023.';
export const customsRateFull26 = 'Goods from there are 1.2% of all imports in 2021.';
export const customsRateFull27 = 'Goods from there are 1.2% of all imports in 2022.';
export const customsRateFull28 = 'Goods from there are 1.2% of all imports in 2023.';
export const customsRateFull29 = 'Goods from there are 1.3% of all imports in 2021.';
export const customsRateFull30 = 'Goods from there are 1.3% of all imports in 2023.';
export const customsRateFull31 = 'Goods from there are 1.4% of all imports in 2021.';
export const customsRateFull32 = 'Goods from there are 1.4% of all imports in 2023.';
export const customsRateFull33 = 'Goods from there are 1.5% of all imports in 2023.';
export const customsRateFull34 = 'Goods from there are 1.6% of all imports in 2021.';
export const customsRateFull35 = 'Goods from there are 1.6% of all imports in 2023.';
export const customsRateFull36 = 'Goods from there are 1.7% of all imports in 2021.';
export const customsRateFull37 = 'Goods from there are 1.7% of all imports in 2022.';
export const customsRateFull38 = 'Goods from there are 1.7% of all imports in 2023.';
export const customsRateFull39 = 'Goods from there are 1.8% of all imports in 2023.';
export const customsRateFull40 = 'Goods from there are 1.9% of all imports in 2023.';
export const customsRateFull41 = 'Goods from there are 10.7% of all imports in 2023.';
export const customsRateFull42 = 'Goods from there are 10.8% of all imports in 2023.';
export const customsRateFull43 = 'Goods from there are 11.3% of all imports in 2023.';
export const customsRateFull44 = 'Goods from there are 11.6% of all imports in 2023.';
export const customsRateFull45 = 'Goods from there are 11.9% of all imports in 2023.';
export const customsRateFull46 = 'Goods from there are 2.0% of all imports in 2022.';
export const customsRateFull47 = 'Goods from there are 2.0% of all imports in 2023.';
export const customsRateFull48 = 'Goods from there are 2.1% of all imports in 2022.';
export const customsRateFull49 = 'Goods from there are 2.1% of all imports in 2023.';
export const customsRateFull50 = 'Goods from there are 2.2% of all imports in 2021.';
export const customsRateFull51 = 'Goods from there are 2.2% of all imports in 2023.';
export const customsRateFull52 = 'Goods from there are 2.3% of all imports in 2023.';
export const customsRateFull53 = 'Goods from there are 2.4% of all imports in 2023.';
export const customsRateFull54 = 'Goods from there are 2.5% of all imports in 2023.';
export const customsRateFull55 = 'Goods from there are 2.6% of all imports in 2023.';
export const customsRateFull56 = 'Goods from there are 2.7% of all imports in 2023.';
export const customsRateFull57 = 'Goods from there are 2.8% of all imports in 2023.';
export const customsRateFull58 = 'Goods from there are 2.9% of all imports in 2023.';
export const customsRateFull59 = 'Goods from there are 3.0% of all imports in 2023.';
export const customsRateFull60 = 'Goods from there are 3.1% of all imports in 2023.';
export const customsRateFull61 = 'Goods from there are 3.2% of all imports in 2023.';
export const customsRateFull62 = 'Goods from there are 3.3% of all imports in 2023.';
export const customsRateFull63 = 'Goods from there are 3.4% of all imports in 2023.';
export const customsRateFull64 = 'Goods from there are 3.5% of all imports in 2023.';
export const customsRateFull65 = 'Goods from there are 3.6% of all imports in 2023.';
export const customsRateFull66 = 'Goods from there are 3.7% of all imports in 2023.';
export const customsRateFull67 = 'Goods from there are 3.8% of all imports in 2023.';
export const customsRateFull68 = 'Goods from there are 3.9% of all imports in 2023.';
export const customsRateFull69 = 'Goods from there are 4.0% of all imports in 2023.';
export const customsRateFull70 = 'Goods from there are 4.1% of all imports in 2023.';
export const customsRateFull71 = 'Goods from there are 4.2% of all imports in 2023.';
export const customsRateFull72 = 'Goods from there are 4.3% of all imports in 2023.';
export const customsRateFull73 = 'Goods from there are 4.4% of all imports in 2023.';
export const customsRateFull74 = 'Goods from there are 4.5% of all imports in 2023.';
export const customsRateFull75 = 'Goods from there are 4.6% of all imports in 2023.';
export const customsRateFull76 = 'Goods from there are 4.7% of all imports in 2023.';
export const customsRateFull77 = 'Goods from there are 4.8% of all imports in 2023.';
export const customsRateFull78 = 'Goods from there are 4.9% of all imports in 2023.';
export const customsRateFull79 = 'Goods from there are 5.0% of all imports in 2023.';
export const customsRateFull80 = 'Goods from there are 5.1% of all imports in 2023.';
export const customsRateFull81 = 'Goods from there are 5.2% of all imports in 2023.';
export const customsRateFull82 = 'Goods from there are 5.3% of all imports in 2023.';
export const customsRateFull83 = 'Goods from there are 5.4% of all imports in 2023.';
export const customsRateFull84 = 'Goods from there are 5.5% of all imports in 2023.';
export const customsRateFull85 = 'Goods from there are 5.6% of all imports in 2023.';
export const customsRateFull86 = 'Goods from there are 5.7% of all imports in 2023.';
export const customsRateFull87 = 'Goods from there are 5.8% of all imports in 2023.';
export const customsRateFull88 = 'Goods from there are 5.9% of all imports in 2023.';
export const customsRateFull89 = 'Goods from there are 6.0% of all imports in 2023.';
export const customsRateFull90 = 'Goods from there are 6.1% of all imports in 2023.';
export const customsRateFull91 = 'Goods from there are 6.2% of all imports in 2023.';
export const customsRateFull92 = 'Goods from there are 6.3% of all imports in 2023.';
export const customsRateFull93 = 'Goods from there are 6.4% of all imports in 2023.';
export const customsRateFull94 = 'Goods from there are 6.5% of all imports in 2023.';
export const customsRateFull95 = 'Goods from there are 6.6% of all imports in 2023.';
export const customsRateFull96 = 'Goods from there are 6.7% of all imports in 2023.';
export const customsRateFull97 = 'Goods from there are 6.8% of all imports in 2023.';
export const customsRateFull98 = 'Goods from there are 6.9% of all imports in 2023.';
export const customsRateFull99 = 'Goods from there are 7.0% of all imports in 2023.';
export const customsRateFull100 = 'Goods from there are 7.1% of all imports in 2023.';
export const customsRateFull101 = 'Goods from there are 7.2% of all imports in 2023.';
export const customsRateFull102 = 'Goods from there are 7.3% of all imports in 2023.';
export const customsRateFull103 = 'Goods from there are 7.4% of all imports in 2023.';
export const customsRateFull104 = 'Goods from there are 7.6% of all imports in 2023.';
export const customsRateFull105 = 'Goods from there are 8.0% of all imports in 2023.';
export const customsRateFull106 = 'Goods from there are 8.3% of all imports in 2023.';
export const customsRateFull107 = 'Goods from there are 8.7% of all imports in 2023.';
export const customsRateFull108 = 'Goods from there are 8.8% of all imports in 2023.';
export const customsRateFull109 = 'Goods from there are 9.0% of all imports in 2023.';
export const customsRateFull110 = 'Goods from there are 9.1% of all imports in 2023.';
export const customsRateFull111 = 'Goods from there are 9.4% of all imports in 2023.';
export const wealthByAsset =
  'Dwellings and all land of households, including a little land that is not under homes';
export const wealthByAsset2 =
  'Dwellings only: the value of the land under them is not published for this country, so housing is understated';
export const wealthByAsset3 =
  'Investment fund shares are counted here although some funds hold bonds';
