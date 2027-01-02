/** What is known of a country, in sections. What the engine reads is required. What only some publish may be left out. */
import type { Known } from './number';
import type {
  By,
  Age,
  Belief,
  Group,
  Tenth,
  Industry,
  Buyer,
  Occupation,
  IscoGroup,
  IsicSection,
  IncomeKind,
  Spending,
  Asset,
  Code,
  Holder,
  Good,
  CurrencyCode,
  Claim,
  Cohort,
  Fifth,
  HomeTenure,
  RentRule,
  ForecastYear,
  TaxStep,
  Tenure,
  Measure,
  Agreement,
  Arrangement,
  MoneyAim,
  MoneyLeaving,
  LawfulAim,
  Decider,
  Lever,
  FarmWorker,
  HouseholdKind,
  Sex,
  CompanySize,
  WorkplaceSize,
  Answer,
  BenefitMonth,
  Schooling,
  Borrower,
  Anchor,
  RuleLevel,
  BudgetRule,
  Steer,
  GrowthRule,
  FundPart,
  Edge,
} from './names';

export interface Population {
  /** Everyone living there. */
  readonly size: Known<'people'>;
  /** Share of the people, by age. */
  readonly ages?: Known<'share', By<Age>>;
  /** Children born alive in a year, per person. */
  readonly births?: Known<'share'>;
  /** Boys born for each girl born. */
  readonly boysPerGirl?: Known<'ratio'>;
  /** Girls who die before their first birthday, of girls born alive. */
  readonly girlsLostInFirstYear?: Known<'share'>;
  /** Boys who die before their first birthday, of boys born alive. */
  readonly boysLostInFirstYear?: Known<'share'>;
  /** Years a newborn can expect to live. */
  readonly yearsOfLife?: Known<'years'>;
  /** The age that half of all adults are younger than. */
  readonly middleAgeOfAdults?: Known<'years'>;
  /** Years that somebody of that age still has to live. */
  readonly yearsLeftAtMiddleAge?: Known<'years'>;
  /** Deaths in a year among people aged 15 to 64. */
  readonly deathsOfWorkingAge: Known<'per 100,000'>;
  /** Suicides in a year. */
  readonly suicides?: Known<'per 100,000'>;
  /** Share of people by religion. */
  readonly beliefs?: Known<'share', Partial<By<Belief>>>;
  /** Share of the people born abroad who live here that were born in this country. */
  readonly cameFrom?: Known<'share', Partial<By<Code>>>;
  /** People who arrive less people who leave in a normal year, as a share of the population. */
  readonly netMigration?: Known<'a year'>;
}

export interface Work {
  /** People working or looking for work. */
  readonly force?: Known<'people'>;
  /** People working. */
  readonly employed?: Known<'people'>;
  /** Unemployed as a share of the workforce. */
  readonly unemployed?: Known<'share'>;
  /** Share of the unemployed who have looked for a year or more. */
  readonly outForAYear?: Known<'share'>;
  /** Chance that someone out of work finds a job within a month. */
  readonly findWorkInAMonth: Known<'share'>;
  /** Months that a place stays empty until somebody starts there. */
  readonly placeStaysEmpty?: Known<'months'>;
  /** Workforce as a share of people aged 15 and over. */
  readonly takePart?: Known<'share'>;
  /** Share of workers employed by the state. */
  readonly forTheState?: Known<'share'>;
  /** Share of workers who work for themselves. */
  readonly selfEmployed?: Known<'share'>;
  /** Share of workers in informal work. */
  readonly informal?: Known<'share'>;
  /** Share of workers outside farming in informal work. */
  readonly informalOutsideFarms?: Known<'share'>;
  /** Average yearly pay before tax. */
  readonly averagePay?: Known<'dollars a year'>;
  /** How ready a country is for AI (IMF AI Preparedness Index), 0 to 1. */
  readonly readyForAi?: Known<'index'>;
  /** Share of all workers in this labour group. */
  readonly groups?: Known<'share', By<Group>>;
  /** Average pay in this group divided by average pay of all workers. */
  readonly payOfGroups?: Known<'ratio', By<Group>>;
  /** Worry about jobs: how many percentage points more people expect unemployment to rise over the next year than expect it to fall. */
  readonly worry?: Known<'share'>;
  /** Pay of the middle person at work, against average pay. */
  readonly payMedian?: Known<'ratio'>;
  /** Pay at which the best paid tenth begins, against average pay. */
  readonly bestPaidTenthFrom?: Known<'ratio'>;
  /** How far pay spreads within one occupation: the standard deviation of its logarithm. */
  readonly paySpreadWithin?: Known<'ratio'>;
  /** Share of all pay that goes to this tenth of people at work, from the lowest paid to the best paid. */
  readonly payOfTenths?: Known<'share', Partial<By<Tenth>>>;
  /** Share of the workforce from abroad, domestic workers included. */
  readonly fromAbroad?: Known<'share'>;
  /** Share of all people at work who were born abroad. */
  readonly bornAbroad?: Known<'share'>;
  /** Share of all people at work who are not citizens of the country. */
  readonly withoutCitizenship?: Known<'share'>;
  /** Share of the workers of this group who were born abroad. */
  readonly bornAbroadByGroup?: Known<'share', Partial<By<Group>>>;
  /** Share of the workers of this group who are not citizens of the country. */
  readonly withoutCitizenshipByGroup?: Known<'share', Partial<By<Group>>>;
  /** Share of workers from abroad whose permit is tied to one employer and ends with the job. */
  readonly onWorkPermits?: Known<'share'>;
  /** Share of mining workers who dig by hand or in small mines. */
  readonly artisanalMining?: Known<'share'>;
  /** Share of the workers without citizenship whose right to stay depends on their job. */
  readonly tiedToTheirJob?: Known<'share'>;
  /** Months of job search or protection for eligible permit holders under the stated rule. */
  readonly mustLeaveWithin?: Known<'months'>;
  /** Average age of the workers who are not citizens of the country. */
  readonly ageWithoutCitizenship?: Known<'years'>;
  /** Legal minimum wage over the pay of the employee in the middle; 0 where no law sets one. */
  readonly lowestPay?: Known<'ratio'>;
  /** A full-time week over the average week of all employees. */
  readonly fullTimeHours?: Known<'ratio'>;
  /** Share of employees whose pay an agreement of unions and employers sets. */
  readonly agreementsCover?: Known<'share'>;
  /** People at work outside farming and the state, by how many work in the same company or place. */
  readonly workplaces?: Known<'share', Partial<By<WorkplaceSize>>>;
  /** Average pay in the countries that the people from abroad come from, by how many come from each. Not read yet. */
  readonly payWhereTheyCameFrom?: Known<'dollars a year', Partial<By<Measure>>>;
  /** Share of those who want work and have it, in the countries that the people from abroad come from. Not read yet. */
  readonly workWhereTheyCameFrom?: Known<'share'>;
  /** Years that employees have been in their job so far, on average. */
  readonly yearsInTheJob?: Known<'years'>;
}

export interface JobLoss {
  /** Benefits as a share of earlier pay. */
  readonly benefit: Known<'share'>;
  /** Last month paying at least 90% of the second month's benefit. */
  readonly benefitMonths: Known<'months'>;
  /** Last month with a payment, even at a lower rate, in a complete schedule. */
  readonly benefitPaidMonths?: Known<'months'>;
  /** Share of the unemployed who receive unemployment benefits. */
  readonly benefitReaches: Known<'share'>;
  /** How long support for those who lose their job lasts at most. */
  readonly supportMonthsByLaw?: Known<'months'>;
  /** Months of pay for each year of service when a job ends, as usual. */
  readonly severanceMonthsPerYear?: Known<'months'>;
  /** Basic income support after unemployment benefits end, as a share of average pay after tax. */
  readonly assistance?: Known<'share'>;
  /** Share of people without work and without unemployment benefits who get basic income support. */
  readonly assistanceReaches?: Known<'share'>;
  /** Share estimated to receive unemployment benefits just after losing a job. */
  readonly haveARight?: Known<'share'>;
  /** Years of service before a worker gets severance pay. */
  readonly severanceAfterYears?: Known<'years'>;
  /** The most that support for those who lose their job pays in all. */
  readonly supportCap?: Known<'dollars'>;
  /** Above this pay a worker who loses the job gets no support. */
  readonly supportIncomeCap?: Known<'dollars a year'>;
  /** Unemployment benefits as a share of earlier pay, from each month in which that share changes. */
  readonly benefitSteps?: Known<'share', Partial<By<BenefitMonth>>>;
  /** Of people at work, how many would have nothing to live on one month after their pay stopped. */
  readonly noChoiceAfterMonth?: Known<'share', Partial<By<Schooling>>>;
  /** Of people at work, how many would have nothing to live on three months after their pay stopped. */
  readonly noChoiceAfterThreeMonths?: Known<'share', Partial<By<Schooling>>>;
  /** Of people at work, how many would have nothing to live on half a year after their pay stopped. */
  readonly noChoiceAfterHalfAYear?: Known<'share', Partial<By<Schooling>>>;
  /** Of people at work, how many would have nothing to live on a year after their pay stopped. */
  readonly noChoiceAfterAYear?: Known<'share', Partial<By<Schooling>>>;
  /** Of people at work, how many would have nothing to live on two years after their pay stopped. */
  readonly noChoiceAfterTwoYears?: Known<'share', Partial<By<Schooling>>>;
  /** Of people at work, how many live where nobody else earns. */
  readonly nobodyElseEarns?: Known<'share', Partial<By<Schooling>>>;
  /** Months between being told and the end of the job in a layoff, as the law asks. */
  readonly notice?: Known<'months', Partial<By<Tenure>>>;
  /** Months of pay that the law gives a worker in a layoff. */
  readonly severance?: Known<'months', Partial<By<Tenure>>>;
  /** Share of all employees whose job has an end date. */
  readonly temporary?: Known<'share'>;
  /** Share of all workers of this group whose job has an end date. */
  readonly temporaryByGroup?: Known<'share', Partial<By<Group>>>;
  /** Months that a job with an end date lasts, from its first day to its last. */
  readonly temporaryLasts?: Known<'months'>;
  /** Longest time that a company may cut hours in a slump while the state pays a part, by law. */
  readonly shortTimeMonths?: Known<'months'>;
  /** What a worker on shorter hours gets for an hour without work, as a share of its pay. */
  readonly shortTimePay?: Known<'share'>;
  /** Part of that which the company pays, as a share of the pay for an hour. */
  readonly shortTimeCompanyPays?: Known<'share'>;
  /** Contributions that the company owes for an hour without work, as a share of the pay for it. */
  readonly shortTimeContributions?: Known<'share'>;
  /** Share of workers where the law on shorter hours holds. Without a number it holds for all. */
  readonly shortTimeReaches?: Known<'share'>;
}

export interface LeavingWork {
  /** The age at which someone who began work at 22 gets a full pension today. */
  readonly pensionAge?: Known<'years'>;
  /** The pension of someone on the average wage after a full career, as a share of their pay. */
  readonly pension: Known<'share'>;
  /** Share of people above the pension age who get an old-age pension. */
  readonly pensionReaches: Known<'share'>;
  /** Share of people with severe disabilities who get a disability benefit. */
  readonly disabilityReaches: Known<'share'>;
  /** Of those who lose a job, the share who retire, from the age of the workers. */
  readonly retireEarly: Known<'share'>;
  /** Of those who retire after losing a job, the mean years until the usual pension age, from the age of the workers. */
  readonly retireEarlyYears: Known<'years'>;
  /** Of those who lose a job, the share who become too ill or disabled to work, from the age of the workers. */
  readonly leaveIll: Known<'share'>;
  /** Of those who leave work as disabled after losing a job, the mean years until the usual pension age. */
  readonly leaveIllYears: Known<'years'>;
  /** What workers and employers pay into pensions, as a share of pay. */
  readonly payInRate?: Known<'share'>;
  /** Share of the employed who pay into a pension. */
  readonly payIn?: Known<'share'>;
}

export interface Households {
  /** What the survey behind the tenths counts, where it isn't income: poorer countries ask what people spend. */
  readonly surveyCounts?: 'spending';
  /** Share of all income, by tenth of the people, and of the top 1%. */
  readonly income: Known<'share', By<Tenth>>;
  /** Inequality of income after tax and transfers: 0 if all are equal, 100 if one person has it all. */
  readonly inequality: Known<'share'>;
  /** Share of all wealth, by band. */
  readonly wealth?: Known<'share', By<Tenth>>;
  /** Share of all household spending, by band. */
  readonly spend: Known<'share', By<Tenth>>;
  /** Part of income that is not spent, by band. */
  readonly save: Known<'share', By<Tenth>>;
  /** Share of all taxes paid, by band. */
  readonly payTaxes?: Known<'share', By<Tenth>>;
  /** Months a typical household can live on its savings. */
  readonly savingsLast: Known<'months'>;
  /** Share of households that own their home. */
  readonly ownTheirHome?: Known<'share'>;
  /** What households owe on homes. */
  readonly mortgages: Known<'of GDP'>;
  /** What households owe otherwise. */
  readonly otherDebt: Known<'of GDP'>;
  /** Part of all that households owe to banks whose rate moves with the central bank’s, or that runs for up to a year. */
  readonly loansWithMovingRate?: Known<'share'>;
  /** Part of the loans of households with a rate that stays which gets a new rate within a year. */
  readonly loansSetAnew?: Known<'share'>;
  /** How much more people owe to banks than a year before. */
  readonly loansGrew?: Known<'share'>;
  /** Part of all home loans owed whose rate can move at once. */
  readonly homeLoansWithMovingRate?: Known<'share'>;
  /** Part of the home loans with a rate that stays which gets a new rate within a year. */
  readonly homeLoansSetAnew?: Known<'share'>;
  /** Part of all home loans owed whose rate the law or a program of the state sets. No number means that none was found. */
  readonly homeLoansRateByLaw?: Known<'share'>;
  /** Part of home loans tied to the statutory reference rate. */
  readonly homeLoansOnReference?: Known<'share'>;
  /** First calendar month of the statutory reference rate schedule. */
  readonly referenceStarts?: Known<'months'>;
  /** Share of the monthly market rate used as the basis of the reference rate. */
  readonly referenceBase?: Known<'share'>;
  /** Monthly base rate at which this step begins. */
  readonly referenceFrom?: Known<'share', Partial<By<TaxStep>>>;
  /** Fixed part of the divisor at this step of the reference rate. */
  readonly referenceConstant?: Known<'ratio', Partial<By<TaxStep>>>;
  /** Part of the monthly base rate added to the divisor at this step. */
  readonly referenceSlope?: Known<'ratio', Partial<By<TaxStep>>>;
  /** The same for all else that people owe. */
  readonly otherLoansRateByLaw?: Known<'share'>;
  /** Part of all else that people owe, at a rate that stays and that no law sets, which gets a new rate within a year. */
  readonly otherFreeLoansSetAnew?: Known<'share'>;
  /** Households with less in cash, deposits, shares and bonds than a month of their own income. */
  readonly shortOfMoney?: Known<'share'>;
  /** Part of all home loans that these households owe. */
  readonly shortOfMoneyOweHomeLoans?: Known<'share'>;
  /** Part of all other loans to households that they owe. */
  readonly shortOfMoneyOweOtherLoans?: Known<'share'>;
  /** Part of all income of households that goes to those short of money. */
  readonly shortOfMoneyIncome?: Known<'share'>;
  /** Part of all spending of households that is done by those short of money. */
  readonly shortOfMoneySpending?: Known<'share'>;
  /** Part of all that households own, before debts, that belongs to those short of money. */
  readonly shortOfMoneyOwns?: Known<'share'>;
  /** Of households that are not short of money, how many are short a year later. */
  readonly becomesShortOfMoney?: Known<'share'>;
  /** People whose household could not pay a bill of about a month at the poverty line from its own money. */
  readonly cannotPayAMonthOfBasics?: Known<'share'>;
  /** Share of mortgages in serious arrears. */
  readonly mortgagesUnpaid: Known<'share'>;
  /** Share of this band’s spending on eating out that goes to cheap places: fast food, take-away, snacks and canteens. */
  readonly eatOutCheaply: Known<'share', By<Tenth>>;
  /** Share of household income paid each year in interest and principal on debt. */
  readonly debtService?: Known<'share'>;
  /** What all households own, before debts. */
  readonly owns?: Known<'of GDP'>;
  /** Share of what households own, before debts, held in this kind of asset. */
  readonly holds?: Known<'share', Partial<By<Asset>>>;
  /** Share of households in this band that own shares, directly or through funds and pensions. */
  readonly ownShares?: Known<'share', Partial<By<Tenth>>>;
  /** Most months of rent a landlord may ask for ahead, by law. */
  readonly rentAdvance?: Known<'months'>;
  /** Share of residents who live in public flats. */
  readonly publicHousing?: Known<'share'>;
  /** Rent paid to landlords, as a share of all that households spend, both as the national accounts count them. */
  readonly rent: Known<'share'>;
  /** The same for each fifth of incomes, as surveys of budgets count it. It says how the rent falls on them. */
  readonly rentByIncome: Known<'share', By<Fifth>>;
  /** Who owns the home they live in, and who rents it at the market price or below, by fifth of incomes. */
  readonly homes: Known<'share', By<Fifth, Partial<By<HomeTenure>>>>;
  /** Share of tenants who moved into their home within a year. */
  readonly tenantsMove: Known<'share'>;
  /** What happens to the rent of a tenant who stays: the share of leases under each rule. */
  readonly runningRents: Known<'share', Partial<By<RentRule>>>;
  /** Usual shortest length of a contract, where contracts end. */
  readonly rentContract?: Known<'months'>;
  /** How many months of new and changed rents make up the usual rent of an area, where the law reads it. */
  readonly localRentsOver?: Known<'months'>;
  /** Most that the rent of a tenant who stays may rise within three years, by law. */
  readonly mostRentRise?: Known<'share'>;
  /** Societal poverty line of the World Bank for one person, in market dollars. */
  readonly povertyLine?: Known<'dollars a year'>;
  /** Share of people who live below that line. */
  readonly belowPovertyLine?: Known<'share'>;
  /** In which kind of household people of 25 to 54 live: alone, as a couple, with children or in a wider household. */
  readonly livesAs?: Known<'share', Partial<By<HouseholdKind>>>;
  /** How many women and how many men of 25 to 54 work, by the kind of household they live in. */
  readonly atWorkByHousehold?: Known<'share', Partial<By<Sex, Partial<By<HouseholdKind>>>>>;
  /** Of all who work, how many live with somebody else who works. For the household budget, not read yet. */
  readonly otherEarner?: Known<'share'>;
  /** People who use the internet. */
  readonly online?: Known<'share'>;
  /** People with electricity at home. */
  readonly electricity?: Known<'share'>;
}

export interface State {
  /** All taxes and social contributions. */
  readonly income: Known<'of GDP'>;
  /** All spending of the state. */
  readonly spends: Known<'of GDP'>;
  /** Social protection spending, health excluded. */
  readonly onWelfare: Known<'of GDP'>;
  /** Spending on unemployment benefits. */
  readonly onUnemployment: Known<'of GDP'>;
  /** Public spending on health. */
  readonly onHealth: Known<'of GDP'>;
  /** Spending on police. */
  readonly onPolice: Known<'of GDP'>;
  /** Spending on prisons. */
  readonly onPrisons: Known<'of GDP'>;
  /** What the state takes in minus what it spends. */
  readonly balance: Known<'of GDP'>;
  /** Debt of the state. */
  readonly debt: Known<'of GDP'>;
  /** Share of the state's debt owed to people, banks, funds and governments abroad. */
  readonly debtHeldAbroad?: Known<'share'>;
  /** Average yearly interest the state pays on its debt. */
  readonly interestPaid: Known<'share'>;
  /** Average time until the state's debt falls due, in years: government securities, weighted by amount. */
  readonly yearsUntilRepaid: Known<'years'>;
  /** Remaining term of at most a year for the whole opening stock of general government debt. */
  readonly dueWithinYear?: Known<'share'>;
  /** Share of its debt whose interest follows the rate of the day, without debt tied to prices. No number means that none was found. */
  readonly owesAtRateOfTheDay?: Known<'share'>;
  /** Yearly interest the market asks on the state's 10-year bonds: what new long-term debt costs. */
  readonly rateOnNewDebt?: Known<'share'>;
  /** Share who trust their government. */
  readonly trusted: Known<'share'>;
  /** What the state's savings and stabilisation funds are worth, at market value, against GDP. */
  readonly fund?: Known<'of GDP'>;
  /** Share of the state's funds invested abroad. */
  readonly fundAbroad?: Known<'share'>;
  /** Share of the state's funds held in company shares. */
  readonly fundInShares?: Known<'share'>;
  /** Share of the fund a year that its rule lets the budget take. */
  readonly fundSpends?: Known<'share'>;
  /** Share of the state's income that comes from returns on its reserves. */
  readonly fundPays?: Known<'share'>;
  /** Share of the state's income that comes from oil, gas and mining. */
  readonly fromResources?: Known<'share'>;
  /** Households that get regular money from the state. */
  readonly cashTransfers?: Known<'count'>;
  /** Bonds, shares, loans and deposits abroad that belong to the state, against GDP. */
  readonly assetsAbroad?: Known<'of GDP'>;
  /** To whom the state owes its debt: abroad, the central bank, banks, funds and others. They add up to 1. */
  readonly stateOwesTo?: Known<'share', Partial<By<Holder>>>;
  /** What the state spends on roads, schools, other buildings and machines. */
  readonly invests: Known<'of GDP'>;
  /** Share of all its debt, at home and abroad, that is in each currency. */
  readonly stateOwesIn?: Known<'share', Partial<By<CurrencyCode>>>;
  /** What we know of a rule on the budget: 1 for the answer. No answer means that we could not tell. */
  readonly budgetRule?: Known<'share', Partial<By<Answer>>>;
  /** A number in the rule that limits debt or deficit, of the country itself or of its union. */
  readonly ruleLimits?: Known<'of GDP', Partial<By<RuleLevel, Partial<By<BudgetRule>>>>>;
  /** How many years a country has to bring its debt down. */
  readonly ruleYears?: Known<'years', Partial<By<RuleLevel, Partial<By<BudgetRule>>>>>;
  /** How much the spending of the state may grow in a year, without the rise of prices. */
  readonly spendingMayGrow?: Known<'share', Partial<By<GrowthRule>>>;
  /** Which income of the state goes into its fund, by the fund's rule: 1 at the rule that holds. */
  readonly fundTakesIn?: Known<'share', Partial<By<FundPart>>>;
  /** When the budget may take money out of the state's fund: 1 at the rule that holds. */
  readonly fundGivesOut?: Known<'share', Partial<By<FundPart>>>;
  /** What the budget takes out of the fund in a year for each dollar of oil income that goes in. */
  readonly fundGivesPerIncome?: Known<'ratio'>;
  /** Most that the state may owe its own fund, as a share of the fund. */
  readonly fundLendsUpTo?: Known<'share'>;
  /** Share of what the fund is expected to earn in the long run that the budget may take. */
  readonly fundMayGive?: Known<'share'>;
}

export interface Economy {
  /** Everything produced in a year, at current prices and market exchange rates. */
  readonly gdp?: Known<'dollars a year'>;
  /** The same in international dollars, which corrects for price levels. */
  readonly gdpAtHomePrices?: Known<'dollars a year'>;
  /** Real growth of GDP in the latest year. */
  readonly growth?: Known<'share'>;
  /** How much the economy grows in a normal year, without the rise of prices. */
  readonly usualGrowth?: Known<'share'>;
  /** How much the prices of everything the country makes rise in a normal year. */
  readonly usualRiseOfPrices?: Known<'share'>;
  /** Rise of consumer prices in the latest year. */
  readonly inflation?: Known<'share'>;
  /** How fast prices are expected to rise each year, on average, over the next six years. */
  readonly inflationExpected?: Known<'share'>;
  /** How fast prices are expected to rise in each of the next years. */
  readonly inflationByYear?: Known<'share', Partial<By<ForecastYear>>>;
  /** What households spend. */
  readonly householdsBuy: Known<'of GDP'>;
  /** What is invested in buildings, machines and knowledge. */
  readonly investment: Known<'of GDP'>;
  /** What the state spends on running its services. */
  readonly stateBuys: Known<'of GDP'>;
  /** Sold abroad. */
  readonly exports: Known<'of GDP'>;
  /** Bought abroad. */
  readonly imports: Known<'of GDP'>;
  /** Part of GDP that goes to workers, the self-employed included. */
  readonly goesToWorkers: Known<'of GDP'>;
  /** Machines, buildings and roads, net of wear, as years of GDP. */
  readonly capitalPerGdp?: Known<'ratio'>;
  /** Share of the capital stock that wears out in a year. */
  readonly wearOfCapital?: Known<'share'>;
  /** Machines, buildings, roads and software that wear out in a year, homes left out, as a part of GDP. */
  readonly wearsOutWithoutHomes?: Known<'of GDP'>;
  /** What all homes are worth after wear, without land, as a share of GDP. */
  readonly homes: Known<'of GDP'>;
  /** Share of the stock of homes that wears out in a year. */
  readonly wearOfHomes: Known<'share'>;
  /** What oil, gas, coal, minerals and forests earn above their cost. */
  readonly resourceRents?: Known<'of GDP'>;
  /** Months until a country makes as much again as before a slump, on average over its own past. */
  readonly slumpsLast?: Known<'months'>;
  /** How much of what mines and wells make is oil, gas and coal. The rest is ores, stone and sand. */
  readonly miningIsFuel?: Known<'share'>;
  /** What the state gets of all that mines and wells make, through taxes, fees, its own share and its companies. */
  readonly miningIsTheStates?: Known<'share'>;
}

export interface Companies {
  /** Loans and bonds of companies outside finance, as a share of GDP. */
  readonly debt?: Known<'of GDP'>;
  /** What companies outside finance owe to banks, as a share of GDP. */
  readonly bankLoans: Known<'of GDP'>;
  /** Of corporate loan and bond liabilities on a single balance sheet. */
  readonly loansFromMonetaryInstitutions?: Known<'share'>;
  readonly borrowingFromAbroad?: Known<'share'>;
  /** Part of all that companies owe to banks whose rate moves with the central bank’s, or that runs for up to a year. */
  readonly bankLoansWithMovingRate?: Known<'share'>;
  /** Part of the loans of companies with a rate that stays which gets a new rate within a year. */
  readonly bankLoansSetAnew?: Known<'share'>;
  /** Part of the loans of companies whose rate the law or a program of the state sets. No number means that none was found. */
  readonly bankLoansRateByLaw?: Known<'share'>;
  /** Part of the loans of companies, at a rate that stays and that no law sets, which gets a new rate within a year. */
  readonly bankFreeLoansSetAnew?: Known<'share'>;
  /** Part of what companies owe to banks that small and medium-sized ones owe. Each country says for itself what that is. Not read yet. */
  readonly bankLoansOfSmall?: Known<'share'>;
  /** What companies pay a year on new bank loans. */
  readonly loanRate: Known<'share'>;
  /** Cash and deposits of companies outside finance, as a share of GDP. */
  readonly cash: Known<'of GDP'>;
  /** Share of the profits of companies here that belongs to owners abroad. */
  readonly profitsOwnedAbroad: Known<'share'>;
  /** Profits that owners here get from companies abroad, as a share of GDP. */
  readonly profitsFromAbroad: Known<'of GDP'>;
  /** Share of the software, computers and machinery a country uses that is made abroad. */
  readonly machinesFromAbroad?: Known<'share'>;
  /** Value of the shares of companies listed at home. */
  readonly marketValue?: Known<'of GDP'>;
  /** How many years of profits a listed company costs: share price over profit per share. */
  readonly pricePerProfit?: Known<'ratio'>;
  /** What a safe loan for ten years pays a year above rising prices, the same everywhere. */
  readonly safeReturn?: Known<'share'>;
  /** What owners of companies ask a year on top of a safe return. */
  readonly ownersAskForRisk?: Known<'share'>;
  /** What lenders ask a company in the middle a year on top of a safe return. */
  readonly lendersAskForRisk?: Known<'share'>;
  /** What theft and other crime costs companies. */
  readonly lostToCrime: Known<'of GDP'>;
  /** What insurers pay for theft. */
  readonly theftInsured: Known<'of GDP'>;
  /** All fixed capital but homes, as years of GDP. */
  readonly capital?: Known<'ratio'>;
  /** Part of companies outside finance that is paid for with loans and bonds, the rest with shares. */
  readonly borrowed?: Known<'share'>;
  /** The tax on company profits in the law, of the state, regions and towns together. */
  readonly profitTax?: Known<'share'>;
  /** How much more a new investment must earn before tax because of tax, as a share of what it earns after tax. */
  readonly newCapitalTax?: Known<'ratio'>;
  /** Share of company income paid each year in interest and principal on debt. */
  readonly debtService?: Known<'share'>;
  /** Whether a company loses the right to set an old loss against later profit after some years, 1 for the answer. For the tax on profits, not read yet. */
  readonly lossesEnd?: Known<'share', Partial<By<Answer>>>;
  /** Up to what share of the profit of a year a company may set old losses against it. Not read yet. */
  readonly lossesCount?: Known<'share'>;
  /** For how many years a company may set an old loss against later profit, where there is an end. Not read yet. */
  readonly lossesLast?: Known<'years'>;
  /** Businesses of this kind that close for good in a normal year, people who work alone included, as a year's share of all that were active in that year. Sold, merged or split up is not closed. Not read yet. */
  readonly businessesClose?: Known<'share', Partial<By<Industry>>>;
  /** Businesses of this kind that open in a normal year, people who work alone included, as a year's share of all that were active in that year. Not read yet. */
  readonly businessesOpen?: Known<'share', Partial<By<Industry>>>;
  /** Of new businesses of this kind, people who work alone included, those still open one year later. Not read yet. */
  readonly businessesLeftAfter1?: Known<'share', Partial<By<Industry>>>;
  /** Of new businesses of this kind, people who work alone included, those still open three years later. Not read yet. */
  readonly businessesLeftAfter3?: Known<'share', Partial<By<Industry>>>;
  /** Of new businesses of this kind, people who work alone included, those still open five years later. Not read yet. */
  readonly businessesLeftAfter5?: Known<'share', Partial<By<Industry>>>;
  /** Businesses with employees of this kind that close or let the last employee go in a normal year, as a year's share of all that were active in that year. Sold, merged or split up is not closed. Not read yet. */
  readonly employersClose?: Known<'share', Partial<By<Industry>>>;
  /** Companies with employees that close in a normal year, by size of staff, as a share of all of that size. Not read yet. */
  readonly employersCloseBySize?: Known<'share', Partial<By<CompanySize>>>;
  /** Of the staff of all companies of this size, the part that works in one that closes in a normal year. Not read yet. */
  readonly staffInClosingBySize?: Known<'share', Partial<By<CompanySize>>>;
  /** Businesses of this kind that take on their first employee in a normal year, as a year's share of all that were active in that year. Not read yet. */
  readonly employersOpen?: Known<'share', Partial<By<Industry>>>;
  /** Of businesses of this kind with a first employee, those that still have one a year later. Not read yet. */
  readonly employersLeftAfter1?: Known<'share', Partial<By<Industry>>>;
  /** Of businesses of this kind with a first employee, those that still have one three years later. Not read yet. */
  readonly employersLeftAfter3?: Known<'share', Partial<By<Industry>>>;
  /** Of businesses of this kind with a first employee, those that still have one five years later. Not read yet. */
  readonly employersLeftAfter5?: Known<'share', Partial<By<Industry>>>;
  /** Single shops, offices and factories of this kind that close in a normal year, also when the company goes on, as a year's share of all that were active in that year. Not read yet. */
  readonly placesClose?: Known<'share', Partial<By<Industry>>>;
  /** Single shops, offices and factories of this kind that open in a normal year, also of a company that is there already, as a year's share of all that were active in that year. Not read yet. */
  readonly placesOpen?: Known<'share', Partial<By<Industry>>>;
  /** Of companies with employees of this kind that had stopped, the share whose owner named too little cash or sales. Several reasons were allowed. Not read yet. */
  readonly closedForLackOfSales?: Known<'share', Partial<By<Industry>>>;
  /** Of companies with employees of this kind that had stopped, the share whose owner had retired. Several reasons were allowed. Not read yet. */
  readonly closedOwnerRetired?: Known<'share', Partial<By<Industry>>>;
  /** Of companies with employees of this kind that had stopped for their owner, the share that was sold. Several reasons were allowed. Not read yet. */
  readonly closedSold?: Known<'share', Partial<By<Industry>>>;
  /** Of companies with employees of this kind that had stopped, the share whose owner named another reason than those on the list. Several reasons were allowed. Not read yet. */
  readonly closedOtherReason?: Known<'share', Partial<By<Industry>>>;
  /** Part of the closings of companies with employees of this kind that is about money, not about the owner. Sold is not closed. Not read yet. */
  readonly closingsForMoney?: Known<'share', Partial<By<Industry>>>;
  /** Of small companies with employees of this kind, the share whose cash covers less than a month of all their costs. Not read yet. */
  readonly cashUnderMonth?: Known<'share', Partial<By<Industry>>>;
  /** Of small companies with employees of this kind, the share whose cash covers three months or more of all their costs. Not read yet. */
  readonly cashOverQuarter?: Known<'share', Partial<By<Industry>>>;
  /** How many months of all its costs the cash of the middle small company of this kind covers. Not read yet. */
  readonly cashMonths?: Known<'months', Partial<By<Industry>>>;
  /** For how many years a business with staff of this kind is bound to its rooms when it signs a lease. Less than the whole lease where the law lets it leave sooner for free. Not read yet. */
  readonly leaseYears?: Known<'years', Partial<By<Industry>>>;
  /** How many years are left on the lease of a business with staff of this kind, on average. Not read yet. */
  readonly leaseYearsLeft?: Known<'years', Partial<By<Industry>>>;
  /** Of the businesses of this kind without employees, the share that takes in less than 25,000 dollars a year. Not read yet. */
  readonly ownBusinessSmall?: Known<'share', Partial<By<Industry>>>;
  /** What the middle business of this kind without employees takes in a year, before any costs. Not read yet. */
  readonly ownBusinessTakings?: Known<'dollars a year', Partial<By<Industry>>>;
  /** Money with which the middle business of this kind without employees was started. Not read yet. */
  readonly ownBusinessStartMoney?: Known<'dollars', Partial<By<Industry>>>;
  /** Months of work before a new business sells something for the first time. */
  readonly ownBusinessStartWork?: Known<'months'>;
  /** Money with which the middle business of this kind that has employees was started. Not read yet. */
  readonly employerStartMoney?: Known<'dollars', Partial<By<Industry>>>;
  /** How many people work in one place of this kind: one shop, one workshop, one school. Not read yet. */
  readonly peoplePerPlace?: Known<'people', Partial<By<Industry>>>;
  /** Of the employees of this kind, the share who work in a place with fewer than 20. Not read yet. */
  readonly jobsInSmallPlaces?: Known<'share', Partial<By<Industry>>>;
  /** The share of companies of this kind that end a year with a loss or with nothing. Not read yet. */
  readonly withoutProfit?: Known<'share', Partial<By<Industry>>>;
  /** What companies of this kind pay for the goods they sell or use up, as a part of their sales. Not read yet. */
  readonly costGoods?: Known<'share', Partial<By<Industry>>>;
  /** What companies of this kind pay their people, owners on the payroll included, as a part of their sales. Not read yet. */
  readonly costPay?: Known<'share', Partial<By<Industry>>>;
  /** What companies of this kind pay in rent, as a part of their sales. Not read yet. */
  readonly costRent?: Known<'share', Partial<By<Industry>>>;
  /** What companies of this kind pay in interest, as a part of their sales. Not read yet. */
  readonly costInterest?: Known<'share', Partial<By<Industry>>>;
  /** What machines and buildings of this kind lose in worth in a year, as a part of the sales. Not read yet. */
  readonly costWear?: Known<'share', Partial<By<Industry>>>;
  /** What companies of this kind have left after all costs, as a part of their sales. Not read yet. */
  readonly profitLeft?: Known<'share', Partial<By<Industry>>>;
}

export interface Banks {
  /** Banks' capital against all their assets. */
  readonly capital: Known<'share'>;
  /** Banks' capital against their assets weighted by risk. */
  readonly capitalForRisk: Known<'share'>;
  /** Share of bank loans that are not being repaid. */
  readonly badLoans: Known<'share'>;
  /** Bank loans on offices and shops. */
  readonly officeLoans: Known<'of GDP'>;
  /** Share of office space that stands empty. */
  readonly officesEmpty: Known<'share'>;
  /** What banks pay a year on all the money that people and companies keep in them. */
  readonly paysSavers?: Known<'share'>;
  /** How many points the rate on all money in banks moves in a year for each point that the central bank moves its own. */
  readonly paysSaversFollowsTheRate?: Known<'ratio'>;
  /** What banks pay a year on money that is put away for a fixed time. */
  readonly paysTimeSavers?: Known<'share'>;
  /** How many points the rate on money put away for a fixed time moves in a year for each point that the central bank moves its own. */
  readonly paysTimeSaversFollowsTheRate?: Known<'ratio'>;
  /** Part of the bank money of people and companies that isn’t in accounts they can pay from at once. */
  readonly moneyKeptForTime?: Known<'share'>;
  /** Loans to people and companies. */
  readonly credit?: Known<'of GDP'>;
  /** Loans and deposits that banks abroad have given to banks, companies, households and the state here, end of year. */
  readonly countryOwesBanksAbroad?: Known<'dollars'>;
  /** Loans of banks in foreign money, as a share of all loans to the same borrowers. */
  readonly loansInForeignMoney?: Known<'share', Partial<By<Borrower>>>;
  /** What the country owes abroad and must pay back within a year. */
  readonly countryOwesAbroadWithinAYear?: Known<'of GDP'>;
}

export interface Abroad {
  /** Share of what households buy that is made abroad, also inside goods made at home. */
  readonly inWhatHouseholdsBuy?: Known<'share'>;
  /** Oil, gas and coal sold abroad, less what is bought from abroad. */
  readonly fuel?: Known<'of GDP'>;
  /** Ores and metals sold abroad, less what is bought from abroad. */
  readonly metals?: Known<'of GDP'>;
  /** Food sold abroad, less what is bought from abroad. */
  readonly food?: Known<'of GDP'>;
  /** What visitors from abroad spend in the country. */
  readonly visitorsSpend?: Known<'of GDP'>;
  /** What the country's people spend on travel abroad. */
  readonly travellersSpend?: Known<'of GDP'>;
  /** Money that people working abroad send home. */
  readonly sentHome?: Known<'of GDP'>;
  /** Money that people working here send to other countries. */
  readonly sentAway?: Known<'of GDP'>;
  /** Share of the goods sold abroad that are this good. */
  readonly goods?: Known<'share', Partial<By<Good>>>;
  /** Share of the gold dug by hand or in small mines. */
  readonly artisanalGold?: Known<'share'>;
  /** Share of the goods sold abroad that is billed in this currency. */
  readonly exportsBilledIn?: Known<'share', Partial<By<CurrencyCode>>>;
  /** Share of the goods bought abroad that is billed in this currency. */
  readonly importsBilledIn?: Known<'share', Partial<By<CurrencyCode>>>;
  /** Share of all that is sold abroad, services too, that has one price in the whole world. */
  readonly soldAtWorldPrice?: Known<'share', Partial<By<Good>>>;
  /** Share of all that is bought abroad, services too, that has one price in the whole world. */
  readonly boughtAtWorldPrice?: Known<'share', Partial<By<Good>>>;
  /** What the country owns abroad at the end of the year, by kind. */
  readonly countryOwnsAbroad?: Known<'of GDP', Partial<By<Claim>>>;
  /** What the rest of the world owns in the country at the end of the year, by kind. */
  readonly countryOwesAbroad?: Known<'of GDP', Partial<By<Claim>>>;
  /** Interest, dividends and profits that the country earned abroad in the year, by kind. */
  readonly earns?: Known<'of GDP', Partial<By<Claim>>>;
  /** Interest, dividends and profits that the country paid to the rest of the world in the year, by kind. */
  readonly pays?: Known<'of GDP', Partial<By<Claim>>>;
  /** The mean rate of the central banks of other moneys, by what their countries trade. */
  readonly rateOfOtherBanks?: Known<'share'>;
  /** Share of all software, computers and machinery sold abroad in the world that comes from this country. */
  readonly sellsMachines?: Known<'share'>;
  /** Share of all debt owed abroad, by the state, banks and companies, that is in this currency. */
  readonly countryDebtAbroadIn?: Known<'share', Partial<By<CurrencyCode>>>;
  /** Share of the state's long-term debt abroad that is in this currency. */
  readonly stateDebtAbroadIn?: Known<'share', Partial<By<CurrencyCode>>>;
  /** What the country owns abroad, by the money it is worth in. */
  readonly countryOwnsAbroadIn?: Known<'share', Partial<By<CurrencyCode>>>;
  /** What the country owes abroad, by the money it is owed in. For the euro and the dollar no part is called own. */
  readonly countryOwesAbroadIn?: Known<'share', Partial<By<CurrencyCode>>>;
  /** Year in which this agreement on trade in goods began for the country. */
  readonly agreements?: Known<'calendar year', Partial<By<Agreement>>>;
}

export interface Crime {
  /** Homicides in a year. */
  readonly murders?: Known<'per 100,000'>;
  /** Recorded thefts, burglaries and robberies in a year. */
  readonly thefts: Known<'per 100,000'>;
  /** Police officers. */
  readonly police?: Known<'per 100,000'>;
}

export interface Industries {
  /** What this kind of business adds to GDP. */
  readonly valueAdded: Known<'of GDP', By<Industry>>;
  /** Of what it adds, the part that it pays its employees. */
  readonly paysEmployees: Known<'ratio', By<Industry>>;
  /** Of the people in it, those who work for themselves. */
  readonly workForThemselves: Known<'share', By<Industry>>;
  /** Months that a place in it stays empty until somebody starts there. */
  readonly placeStaysEmpty?: Known<'months', Partial<By<Industry>>>;
  /** Of the people in it, those in large companies: 250 people or more, in the United States 500. Not read yet. */
  readonly peopleInLarge?: Known<'share', Partial<By<Industry>>>;
  /** Of all its sales, those of companies with 250 people or more. Not read yet. */
  readonly salesOfLarge?: Known<'share', Partial<By<Industry>>>;
  /** Of the places of companies with 500 people or more, those that shut for good in a normal year. Not read yet. */
  readonly placesOfLargeClose?: Known<'share', Partial<By<Industry>>>;
  /** Of the people in places of companies with 500 people or more, those in one that shuts for good in a normal year. Not read yet. */
  readonly peopleInClosingLargePlaces?: Known<'share', Partial<By<Industry>>>;
  /** Share of all workers in this kind of business. */
  readonly workers?: Known<'share', By<Industry>>;
  /** Bought from the second sector for each dollar the first one sells. */
  readonly buysFrom: Known<'share', By<Industry, By<Industry>>>;
  /** Share of its sales that go to households. */
  readonly soldToHouseholds: Known<'share', By<Industry>>;
  /** Share of its sales that the state buys. */
  readonly soldToTheState?: Known<'share', By<Industry>>;
  /** Share of all spending on this kind of business that the state pays, with its public insurance. Not read yet. */
  readonly stateOrItsInsurancePays?: Known<'share', Partial<By<Industry>>>;
  /** Part of the people working in social care who look after children. Preschool in schools is education. */
  readonly childCareJobs?: Known<'share'>;
  /** Part of those who look after children who work alone, for themselves and without employees. */
  readonly childCareAlone?: Known<'share'>;
  /** Part of what social care sells that is child care. */
  readonly childCareSales?: Known<'share'>;
  /** Part of all that is paid for child care that the state pays. The rest comes from parents and others. */
  readonly childCareByState?: Known<'share'>;
  /** Share of its sales that are bought as investment. */
  readonly soldAsInvestment?: Known<'share', By<Industry>>;
  /** Share of its sales that go abroad. */
  readonly soldAbroad: Known<'share', By<Industry>>;
  /** Share of the workers of this kind of business who belong to this group. */
  readonly groups?: Known<'share', Partial<By<Industry, Partial<By<Group>>>>>;
  /** Share of all building that each kind of buyer pays for: new homes, repairs and improvements of homes, businesses, or the state. */
  readonly buildsFor: Known<'share', By<Buyer>>;
  /** Machines, buildings other than homes, roads and software of a kind of business, as years of what it adds. */
  readonly capital?: Known<'ratio', Partial<By<Industry>>>;
  /** Share of what households buy that this kind of business makes, at home or abroad. */
  readonly householdsBuy?: Known<'share', Partial<By<Industry>>>;
  /** Share of what households buy from this kind of business that is made abroad. */
  readonly householdsBuyAbroad?: Known<'share', Partial<By<Industry>>>;
  /** Part of what it sells that pays for work AI or robots could do. Worked out for the world as a whole only. */
  readonly payForWhatMachinesCanDo?: Known<'share', By<Industry>>;
  /** Part of what it sells that pays for land, energy and materials. Worked out for the world as a whole only. */
  readonly payForWhatIsScarce?: Known<'share', By<Industry>>;
}

export interface Jobs {
  /** Share of all workers in this occupation. */
  readonly workers?: Known<'share', Partial<By<Occupation>>>;
  /** Average pay in this occupation divided by average pay of all workers. */
  readonly pay?: Known<'ratio', Partial<By<Occupation>>>;
  /** Hours that employees in this occupation work in a week, over the hours of all employees. */
  readonly hours?: Known<'ratio', Partial<By<Occupation>>>;
  /** Years of training for this work that the law asks for, at least. 0: closed by a certificate or an exam, and no length is known. No number: not known to be closed. Not read yet. */
  readonly trainingByLaw?: Known<'years', Partial<By<Occupation>>>;
  /** 1: somebody looked, and no law of the country closes this work. No number: closed, or nobody has looked. */
  readonly openByLaw?: Known<'share', Partial<By<Occupation>>>;
  /** Workers by occupation code of the international classification ISCO-08. */
  readonly byIsco?: Known<'people', By<Exclude<IscoGroup, '0' | '6' | '9'>>>;
  /** Share of the employees in this kind of work whose job is informal, by the main groups of ISCO-08. */
  readonly informalByIsco?: Known<'share', Partial<By<IscoGroup>>>;
  /** Share of the people at work in this industry whom the state employs, by section of ISIC rev. 4. Not read yet. */
  readonly stateByIsic?: Known<'share', Partial<By<IsicSection>>>;
  /** Workers by industry code of the international classification ISIC rev. 4. */
  readonly byIsic?: Known<'people', By<IsicSection>>;
  /** Share of all pay earned by this group. */
  readonly payShare?: Known<'share', By<Group>>;
  /** Share of GDP that comes from this group. */
  readonly gdpShare?: Known<'share', By<Group>>;
  /** Share of household spending made by this group. */
  readonly spendingShare?: Known<'share', By<Group>>;
  /** Share of investment that belongs to this group. */
  readonly investmentShare?: Known<'share', By<Group>>;
  /** Where income comes from, by kind of work. */
  readonly incomeFrom?: Known<'share', Partial<By<Group, Partial<By<IncomeKind>>>>>;
}

export interface Baskets {
  /** Share of this band’s spending that goes to one kind of spending: food for home, eating out, travel, leisure, paid care, housing, energy at home, home repairs, everyday goods, goods that can wait or everything else. */
  readonly spending: Known<'share', By<Tenth, By<Spending>>>;
  /** Share of this band’s spending that goes to this kind of business, divided by the same share for all households. */
  readonly byIndustry?: Known<'ratio', By<Tenth, By<Industry>>>;
  /** Where income comes from, by tenth of the people. */
  readonly incomeFrom?: Known<'share', Partial<By<Tenth, Partial<By<IncomeKind>>>>>;
}

export interface Cohorts {
  /** How often people in this cohort lose their job in a mass layoff, compared with all workers. */
  readonly displaced?: Known<'ratio', Partial<By<Cohort>>>;
  /** Share of people in this cohort with a university degree. */
  readonly degree?: Known<'share', Partial<By<Cohort>>>;
  /** Age of the middle person in this cohort. */
  readonly medianAge?: Known<'years', Partial<By<Cohort>>>;
  /** Share of people in this cohort who own their home. */
  readonly ownTheirHome?: Known<'share', Partial<By<Cohort>>>;
  /** Months of income that people in this cohort have saved in money they can reach. */
  readonly savingsLast?: Known<'months', Partial<By<Cohort>>>;
  /** Share of people in this cohort who pay off a home loan. */
  readonly mortgages?: Known<'share', Partial<By<Cohort>>>;
  /** Share of people in this cohort who own shares, directly or through funds. */
  readonly ownShares?: Known<'share', Partial<By<Cohort>>>;
}

/** Each step takes its rate of what somebody earns above its beginning, for one person without children. */
export interface TaxLaw {
  /** Average pay of a full-time employee. The beginnings of the steps are measured in it. */
  readonly fullTimePay: Known<'dollars a year'>;
  /** From which pay on a step of income tax holds. */
  readonly incomeTaxFrom: Known<'ratio', Partial<By<TaxStep>>>;
  /** What income tax takes of each further unit of pay. */
  readonly incomeTaxTakes: Known<'share', Partial<By<TaxStep>>>;
  /** From which pay on a step of the worker's contributions holds. */
  readonly workerPaysFrom: Known<'ratio', Partial<By<TaxStep>>>;
  /** What the worker's contributions take of each further unit of pay. */
  readonly workerPays: Known<'share', Partial<By<TaxStep>>>;
  /** From which pay on a step of the company's contributions holds. */
  readonly companyPaysFrom: Known<'ratio', Partial<By<TaxStep>>>;
  /** What the company pays on top of each further unit of pay. */
  readonly companyPays: Known<'share', Partial<By<TaxStep>>>;
}

/** What homes cost, how they are paid for, and who lives in them how. */
export interface Homes {
  /** Share of households that own their home outright, own it with a mortgage, rent at the market price, rent at a reduced price, or other. */
  readonly tenure?: Known<'share', Partial<By<HomeTenure>>>;
  /** 1 where rents in running contracts rise regularly by law, contract or an index, else 0. */
  readonly regularRises?: Known<'share'>;
  /** Share of what homes are worth that is the land under them. */
  readonly land?: Known<'share'>;
  /** A year's rent, paid or saved by living in one's own home, as a share of what homes are worth with their land. */
  readonly rentYield?: Known<'share'>;
  /** The yearly tax on homes as a share of what they are worth with their land. */
  readonly tax?: Known<'share'>;
  /** A year's repairs of homes as a share of what they are worth with their land. */
  readonly upkeep?: Known<'share'>;
  /** The yearly tax on homes. */
  readonly taxOfGdp?: Known<'of GDP'>;
  /** Share of all homes that are sold in a year. */
  readonly sold?: Known<'share'>;
  /** How many years a usual new home loan runs. */
  readonly loanYears?: Known<'years'>;
  /** What a usual new home loan is, as a share of the price of the home. */
  readonly loanToPrice?: Known<'share'>;
  /** Share of the homes sold in a year that are bought without a loan. */
  readonly boughtWithCash?: Known<'share'>;
  /** Months from the claim in court until a home is taken back because the loan was not paid, for the middle case. The time before the claim and up to the sale is not in it. */
  readonly saleTakes?: Known<'months'>;
  /** New home loans whose rate can change within a year. */
  readonly loansWithMovingRate?: Known<'share'>;
}

/** Who works on farms, with what and for whom. */
export interface Farms {
  /** Machines, buildings, herds and planted trees behind each person who works in farming, forestry and fishing. */
  readonly capitalPerWorker?: Known<'dollars'>;
  /** People at work on farms, in forests and in fishing, by whether they are hired, hire others, work on their own or help their family. */
  readonly workers?: Known<'share', Partial<By<FarmWorker>>>;
  /** How much of all farm output comes from farms of people and families. Every country draws the line in its own way. */
  readonly familiesMake?: Known<'share'>;
  /** How much of its crop a farm household uses itself: the average over households, not a part of the harvest. */
  readonly eatenAtHome?: Known<'share'>;
}

/** How the country’s money is steered, beside its currency. */
export interface Money {
  /** How freely the exchange rate moves, by what it really did: 1 for its kind. */
  readonly arrangement?: Known<'share', Partial<By<Arrangement>>>;
  /** Which currency the central bank steers its own against, in fact: 1 for it, none where the IMF names none. */
  readonly steeredAgainst?: Known<'share', Partial<By<Anchor>>>;
  /** What a central bank without an inflation target or a fixed exchange rate steers: 1 for it. */
  readonly bankSteers?: Known<'share', Partial<By<Steer>>>;
  /** How many points the rate on loans moves within a year for each point that the central bank moves its own. */
  readonly loansFollowTheRate?: Known<'ratio'>;
  /** Rise of consumer prices that the IMF expects for the current year. */
  readonly inflationThisYear?: Known<'share'>;
  /** Since which year the central bank has stated an aim for inflation. For the tests with past crises. */
  readonly targetSince?: Known<'calendar year'>;
  /** What the central bank says that it does about the exchange rate, or what a law or treaty makes it do: 1 for its kind. */
  readonly aim?: Known<'share', Partial<By<MoneyAim>>>;
  /** Whether people and companies may take money out of the country: 1 for the answer. No answer means that we have not read it. */
  readonly mayLeave?: Known<'share', Partial<By<MoneyLeaving>>>;
  /** Which part each currency has in the mix that the central bank holds its money to, as the bank publishes it. */
  readonly mixWeights?: Known<'share', Partial<By<CurrencyCode>>>;
  /** The rise in prices that a government names in its yearly plan where the central bank has no target of its own. */
  readonly priceGoal?: Known<'share'>;
  /** The rise in prices that the central bank itself says it aims for, where the IMF lists it as a bank without a target. */
  readonly ownTarget?: Known<'share'>;
  /** What the law or the central bank itself names as its aim: 1 for its kind. */
  readonly lawfulAim?: Known<'share', Partial<By<LawfulAim>>>;
  /** Who has the last word on what the central bank does, by its law: 1 for the answer. */
  readonly decidedBy?: Known<'share', Partial<By<Decider>>>;
  /** What the central bank moves to reach its aim: 1 for the answer. */
  readonly bankMoves?: Known<'share', Partial<By<Lever>>>;
  /** Whether the central bank kept its money from rising by buying foreign money while its own rate was near zero: 1 for the answer. No answer means that we could not tell. */
  readonly heldDown?: Known<'share', Partial<By<Answer>>>;
  /** From which year to which year it did so. */
  readonly heldDownIn?: Known<'calendar year', Partial<By<Edge>>>;
  /** How much foreign money it bought in that time, for each year. */
  readonly heldDownBought?: Known<'of GDP'>;
  /** In which currencies all central banks together keep their reserves. Only the world has it. */
  readonly reservesIn?: Known<'share', Partial<By<CurrencyCode>>>;
}
