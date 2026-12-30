/** How numbers of ours were made, once each. */
import type { Method } from './kit/number';

export const loansForeignMoney: Method = {
  title: 'Loans in foreign money',
  explanation:
    "Loans of banks to borrowers in the country, in any money but its own, over all their loans to the same borrowers.\n\nWhen the currency falls, these debts grow in the borrower's own money while the income stays as it is.",
};
export const loansForeignMoneyFilled: Method = {
  title: 'Loans in foreign money, filled in for companies',
  explanation:
    "For countries outside the ECB's statistics nobody publishes who borrowed. The IMF has the share of foreign money in all loans of the banks. We take it for companies, since in the 28 countries where we know who borrowed, people have at most 6% of their loans in foreign money.\n\nThe true share of companies can be higher: in Romania and Poland it is, because loans to people are in the IMF's number and are almost all in the country's own money.\n\nThe IMF's share counts loans to borrowers abroad too. So we leave out a country whose lending abroad is more than twice its loans in foreign money: there the number tells us about foreigners. We also leave out countries that use another country's money, those that report exactly 0, and those whose lending abroad we don't know.\n\nFor people we fill in nothing.",
};
export const homeLoansMoving: Method = {
  title: 'New home loans whose rate moves',
  explanation:
    'Of the home loans made in the last twelve months, the share whose rate can change within a year. We take the mean of the months.\n\nIt says how fast a rise of the rate reaches those who bought a home lately. Loans made earlier can have other terms.',
};
export const reservesWb: Method = {
  title: "The central bank's reserves",
  explanation:
    'Foreign money and gold that the central bank holds, over GDP of the same year. Taken from the World Bank where the IMF has no list of what a country owns abroad.',
};
export const shortDebtAbroad: Method = {
  title: 'Debt abroad that falls due within a year',
  explanation:
    "What the state, banks and companies owe abroad and must pay back within a year, over GDP. If lenders abroad stop renewing it, this is what the country must find in foreign money.\n\nIt counts debt that was made for a year or less. Longer debt that happens to end this year isn't in it. Where a country reports nothing there is no number, which doesn't mean that it owes nothing.",
};
export const benefitLaws: Method = {
  title: 'What the law pays those who lose their job',
  explanation:
    'We read the law, or the page of the office that pays. Many laws pay more or longer to some than to others, so we always take the same person, the one of the OECD table: single, without children, with average pay, insured for 20 to 25 years, younger than 50, laid off by the employer and claiming for the first time. The note says what somebody gets after five years, where that is less.\n\nWhere a limit decides\nMany laws name a share of the pay and a highest sum. Where the pay of the average employee is above the limit, we divide the highest sum by that pay. Such a rate is ours and marked as estimated, because pay and limit are often of different years.\n\nBefore or after deductions\nThe laws count the pay before taxes and contributions, the OECD what is left after them. Our shares are therefore rather low beside those of the OECD.\n\nMonths\nBenefits that change from week to week are turned into the mean of each month. As with the OECD, the days one waits for the first payment are left out. The rate is that of the second month. The number of months counts those that still pay at least 90% of it.',
};
export const benefitStepsOecd: Method = {
  title: 'Unemployment benefits month by month',
  explanation:
    'The OECD works out from the rules of each country what is left of the pay after tax in each month without work, up to month 60. We write down each month in which that share changes. It is for a single person without children who earned the average wage. Social assistance is left out, because it is a fact of its own.',
};
export const budgetRules: Method = {
  title: "What limits a state's budget",
  explanation:
    "We read the law, or an official report on it, and write down its numbers as shares of GDP or as years. The words stand in each record.\n\nA country can have a rule of its own and one of a union of countries. We keep both, because which one binds first can change.\n\nFour answers are kept apart. A rule with a number that we read. A rule without a number for debt or deficit. A rule on the IMF's list of 2021 whose number we have not read. And no answer: the country is not on that list, which does not prove that it has no rule.\n\nA rule on paper is not a rule that is kept. Many of these limits are passed today.",
};
export const cohortDisplacedPerYear: Method = {
  title: 'How often a cohort loses jobs in layoffs, against all workers',
  explanation:
    'Every two years the US Current Population Survey asks everyone aged 20 or more whether they lost a job in the last three years because their workplace closed, there was not enough work or their position was abolished. We count those people by the occupation of the job they lost, using the survey weights, and divide by the number of people working in that occupation in the same month, then by three for one year. Four surveys (2020 to 2026) are pooled. The number shown is that rate divided by the rate of all workers, so 2 means twice as often as the average worker.',
};
export const cohortFromCps: Method = {
  title: 'A cohort counted in the US monthly labour survey',
  explanation:
    'People at work in the January surveys of 2020, 2022, 2024 and 2026 are sorted into cohorts by the occupation of their main job. The Census occupation code is turned into the standard US code (SOC 2018), then into the international one (ISCO-08) with the crosswalks of the US Bureau of Labor Statistics, then into our occupations and cohorts. A code that fits several occupations is shared equally. The share or median is weighted with the survey weights.',
};
export const cohortFromScfClass: Method = {
  title: 'Savings, home loans and shares, from three broad classes of work',
  explanation:
    'The Federal Reserve survey of family finances publishes the occupation of the head of the family in only three classes: managerial or professional; technical, sales or services; and other work with the hands. We take families whose head works for someone else and is 25 to 64, and work out the figure for each class. Each cohort gets the figure of the class most of its people belong to, so all cohorts of a class show the same number. This is an estimate: inside a class, software developers and teachers surely differ, but the public data cannot show it.',
};
export const netCommodityExports: Method = {
  title: 'What a country sells abroad of fuel, ores or food, less what it buys',
  explanation:
    "The World Bank publishes how much of a country's goods sold abroad are fuel, ores and metals or food, and the same for what it buys. We multiply each share by the value of goods sold and bought and divide the difference by GDP. A country that sells more than it buys loses when the price falls; one that buys more gains.",
};
export const commodityPriceIncome: Method = {
  title: 'What a fall in world prices of fuel, ores and food does to a country',
  explanation:
    'When the world makes less than it would have, oil, gas and coal get cheaper by about 8 times as much in percent, ores and metals by about 5 times and food by about 1.5 times. A country gains or loses that change in price on what it sells abroad less what it buys, at the amounts it still trades. What it sells less is already counted with its exports, so only the price is added here.\n\nThe state\nWhere the state lives from oil, gas or mining, its income from them falls at least as much as the price.',
};
export const lossLawSilent: Method = {
  title: 'What the law leaves unsaid',
  explanation:
    'The law names a number of years but no share of the profit, or it carries a loss on to later years without naming a last one. We read that as no limit. It is our reading of the text, not a sentence in it.',
};
export const companyDebtFill: Method = {
  title: 'Company debt for countries without a figure',
  explanation:
    'Where the IMF Global Debt Database has no figure, we start from what banks lend to people and companies in that country (World Bank) and take the part that goes to companies as in the measured countries of the same income level (median ratio of company debt to bank credit). Where the World Bank has no bank credit either, we take the median company debt of that income level. Company debt also includes bonds, which poorer countries seldom issue, so this is a rough guess.',
};
export const daysToMonths: Method = {
  title: 'Days of pay as months',
  explanation:
    'A law that gives a number of days of pay for each year worked is turned into months by dividing by 30: fifteen days are half a month.',
};
export const fgtsFine: Method = {
  title: 'Severance from the FGTS fine',
  explanation:
    "In Brazil the employer pays 8% of pay into a fund account every month, the 13th-month pay included, and on dismissal without just cause pays 40% of everything paid in. Per year worked that is 40% of 8% of 13 months of pay, about 0.42 months, before interest. The account itself also goes to the worker, but it is the worker's savings, not a payment on dismissal.",
};
export const homeOwnedSum: Method = {
  title: 'Owned homes, paid and still being paid',
  explanation:
    'The share of homes owned by those who live in them: the homes already paid for plus the homes still being paid for, as the statistics office counts them.',
};
export const profitOwnedAbroad: Method = {
  title: 'Share of company profits that belongs to owners abroad',
  explanation:
    'The balance of payments records the profits that foreign owners earn in a country: dividends and the earnings they leave in their companies there, and dividends on shares held abroad. We add them up for 2021 to 2023 and divide by GDP, then by the part of GDP that is not pay, which is how the simulation counts profits. That part also holds the income of the self-employed and the rent owners would pay themselves, so the share of the profits of companies themselves that goes abroad is larger than this: where Eurostat publishes the operating surplus of companies, the note says how much.',
};
export const profitOwnedAbroadIncome: Method = {
  title: 'Profits owned abroad, from all income paid abroad',
  explanation:
    'Some countries publish only the total income they pay abroad, which also holds interest and the pay of workers from abroad. We take the part that is profit on shares in the countries that split it, the median of the same income level, and apply it to the total.',
};
export const profitOwnedAbroadFill: Method = {
  title: 'Profits owned abroad, for countries without the figures',
  explanation:
    'Where the balance of payments has no figures for income paid abroad, or the labour share is itself a guess, we take the median of the measured countries of the same income level.',
};
export const profitReceivedAbroad: Method = {
  title: 'Profits that come in from abroad',
  explanation:
    'The balance of payments counts what the people and companies of a country earn from companies abroad that they own: dividends and the profits those companies keep, from direct investment and from shares. We add 2021 to 2023 and divide by the GDP of the same years.\n\nWhat it means in a run\nA run of one country alone has nothing coming back from abroad, because the rest of the world goes on as before. A run of the whole world has: what owners abroad lose, owners elsewhere lose too, and this share says where it lands.',
};
export const profitReceivedAbroadIncome: Method = {
  title: 'Profits from abroad, from all income received',
  explanation:
    'Where the IMF has only the total income a country receives from abroad, we take the part of it that comes from owning companies in countries of the same income level, the middle one of them.',
};
export const profitReceivedAbroadFill: Method = {
  title: 'Profits from abroad, from similar countries',
  explanation:
    'Where the IMF has nothing, the middle value of measured countries of the same income level stands in, or of all measured countries where fewer than five share it.',
};
export const profitAbroadReference: Method = {
  title: 'Owners abroad in the countries that set the dividend share',
  explanation:
    'How much of the profits reaches households was measured by the dividends that households in 12 EU countries received. A part of the companies there already belonged to owners abroad, so their dividends were never in that number. Taking the share of owners abroad off again would count them twice. So we compare each country with those 12: one with fewer owners abroad gets a little more, one with more gets less.\n\nHow the 12 were weighed\nEach counts with its profits, its GDP times the part of it that is not paid as wages, in 2021 to 2023. A run of one country alone has nothing coming back from abroad; the run of the whole world has.',
};
export const foreignWorkerShareSau: Method = {
  title: 'Foreign workers as a share of all workers in Saudi Arabia',
  explanation:
    'The statistics authority counts workers in three registers: social insurance, the civil service and domestic workers. We take the non-Saudis among them as a share of everyone in the registers, in the same quarter. Soldiers, security staff and workers in no register are left out.',
};
export const sanedCapTotal: Method = {
  title: 'The most one claim of Saudi unemployment insurance pays',
  explanation:
    "The law caps each monthly payment: SAR 9000 for each of the first three months and SAR 7500 for each of the nine months after. We add the twelve caps and turn the sum into dollars at the World Bank's average rate of the year.",
};
export const oilShareRevenue: Method = {
  title: "Oil as a share of the state's income",
  explanation:
    "The central bank gives the share of the state's income that does not come from oil. The rest is oil.",
};
export const oilShareRevenueNga: Method = {
  title: "Oil as a share of the money that flows into Nigeria's federation account",
  explanation:
    "The central bank's quarterly reports give the gross money paid into the federation account and how much of it came from oil. We add the four quarters of 2025. The third-quarter report was not found, so its totals are worked back from the changes that the fourth-quarter report gives.",
};
export const goodsExportShareNga: Method = {
  title: 'Crude oil as a share of all goods Nigeria sold abroad',
  explanation:
    "The statistics bureau's foreign trade figures for 2025 split exports into crude oil and everything else. We divide crude oil by the two together.",
};
export const spendingRatioByBand: Method = {
  title: 'Who buys what: spending of each income band by kind of business',
  explanation:
    'Household surveys say how each income band splits its spending: food, rent, cars, restaurants, holidays and so on. We hand each kind of spending to the businesses that sell it (goods: 30% to shops, 10% to wholesale and 60% to whoever made them; restaurants to restaurants; rent to property, and so on; the table is in the script and is our judgement) and compare each band with all households. A ratio of 2 for hotels in the richest tenth means that tenth puts twice the share of its spending into hotels that the average household does. The European survey gives fifths, so both tenths of a fifth get the same ratio. In the US survey a few amounts are withheld for single tenths (Miscellaneous d4, Drugs d5, Cash contributions d9); for them we use the share of total spending of the nearest tenths. Spending on pensions, life insurance and gifts is left out; owners count the rent their home would fetch.',
};
export const spendingRatioFill: Method = {
  title: 'Who buys what, for countries without a survey',
  explanation:
    'Where we read no survey by income band, each ratio is the median of the measured countries of the same income level. Only European countries and the United States were measured, so poorer countries take the median of the upper-middle income ones (Montenegro, North Macedonia, Serbia, Turkey, Kosovo), and countries without an income level the median of all. In poorer countries the gap between rich and poor households is probably larger than this shows.',
};
export const stateTaxCoverage: Method = {
  title: 'Taxes in the same part of the state as its income',
  explanation:
    'The IMF counts the income and spending of the whole state in some countries and only of the central government in others. Taxes are taken for the same part: from the OECD where it publishes that part, else from the IMF. We divide them by the IMF revenue of the same part and year, which gives the share of the state income that is taxes, and apply that share to the state income we use (spending plus balance). So taxes are never more than the income, and the kinds keep their shares.',
};
export const agriShareCrises: Method = {
  title: 'Share of workers in farming',
  explanation:
    "The ILO's modelled number of people working in farming, forestry and fishing, divided by all people working, in the same year. A rise in a slump shows people going back to the land.",
};
export const policyRateYearEnd: Method = {
  title: 'Policy rate at the end of the year',
  explanation:
    'The European Central Bank publishes its rate only on the days it changes. We take the rate in force on 31 December: the minimum bid rate before October 2008 and the fixed rate after.',
};
export const currencyShares: Method = {
  title: 'Which money it is owed and owned in',
  explanation:
    "What a country owes or owns abroad comes in kinds: whole companies, shares, bonds, loans and deposits, reserves. The IMF has the amount of each. We give each kind its currencies and add them up.\n\nShares and companies that foreigners own count as the country's own money, since they are priced in it. When that money falls, the foreign owner loses and not the country. For bonds and loans we take the IMF's table by currency.",
};
export const currencySharesFilled: Method = {
  title: 'Which money it is owed and owned in, filled where nobody tells',
  explanation:
    "The same sum over the kinds. Where a country doesn't tell the IMF its currencies, we take the next best source, and the note of each record names it.\n\nWhat it owes\n\nThe World Bank has for 45 countries how much of the debt abroad is in the country's own money. For the rest we take the middle of countries with similar income. The part in foreign money is split as the debt abroad of the state is, else as in the middle of countries with similar income.\n\nWhat it owns\n\nShares and bonds go by the IMF's table by currency, or by the money of the country where they are. Companies go by the money of the country where they are. Loans and deposits go by the middle of countries with similar income, or of all countries that tell where none of that income does. Reserves get the world's mix, because most central banks keep theirs secret. Gold counts as other.",
};
export const debtCosts: Method = {
  title: 'What the state pays on new debt',
  explanation:
    'When the central bank keeps its rate a point higher, the rate on new 10-year government debt rises by less than a point: by about 0.44 in rich countries, half of it in the first year. We take this from two studies of rich countries that find much the same.\n\nMore debt, a higher rate\nEach point of public debt to GDP raises that rate by less than a hundredth of a point in rich countries: 0.83 hundredths. It is about half as much in a country that lends more abroad than it borrows and borrows from its own savers, as Japan does, as in one that borrows abroad.\n\nAt high debt\nAn older study finds no effect below about 65% of GDP and a steeper one above it: at 141%, the highest it saw, about 2 hundredths of a point for each further point, and up to 4 in another of its samples.\n\nWhat it leaves out\nThe studies are of rich countries. For poorer countries, and for those without a currency of their own, no study we opened gives a number, so these are only a starting point there. Old debt keeps its rate until it falls due.',
};
export const earlyExitAgeMix: Method = {
  title: 'Leaving work for good, by the age of the workers',
  explanation:
    "In the United States, of people who lost a job, almost nobody under 45 is retired a year to three years later, 6% of those who were 55 to 59, 22% of those 60 to 64 and 40% of those older. We weight these shares by how many of a country's workers are of each age. A country with older workers has more who leave for good. The routes are those of the United States; where the state opens early pensions to older people out of work, more leave.",
};
export const earlyExitPay: Method = {
  title: 'What those who leave work for good get from the state',
  explanation:
    'Of those who retire after losing their job, the share that the ILO counts as getting an old-age pension gets one. It pays the OECD replacement rate of the country: the pension of someone on the average wage after a full career, as a share of their pay. The OECD gives the rate of pay before tax; we apply it to pay after tax. Pensioners pay less tax than workers, so their pension after tax is the same or a little higher than that. Someone who leaves early usually gets a reduced pension, and our data has no reduced rate, so this is rather too much.\n\nOnly until the usual pension age\nAn early pension is an extra cost only until the pension age: then the person would have retired anyway. So it stops counting then (m_early_exit_years).\n\nThose who become too ill to work\nOf those who leave work as disabled, the share that gets a disability benefit gets the unemployment benefit of the country, until the pension age. That is our assumption: nobody in our data says how much a disability benefit pays.',
};
export const earlyExitYears: Method = {
  title: 'How long leaving early lasts',
  explanation:
    'Leaving work early lasts only until the usual pension age: whoever stops at 62 would have stopped at 65 anyway, and in a steady population a young person then takes the place. So we take, by the same age shares as for leaving, the mean number of years from the layoff to the usual pension age of the country. Those who were 65 or older at the layoff count with none. In the model a share of 1 in that many years leaves the group of those who left early each year: their pension or disability benefit stops being an extra cost. The pensioners do not look for work. The number of people is held fixed, so, as in the run without the layoffs, a younger person enters the workforce in place of each one who reaches the pension age; the job is gone, so that person looks for work. That is why unemployment rises a little while GDP barely moves.\n\nWhat it leaves out\nOne mean for all ages instead of each age band on its own; the pension age of today, although many countries raise it.',
};
export const pensionAgeFill: Method = {
  title: 'The usual pension age where the OECD gives none',
  explanation:
    'The OECD gives the age at which someone who began work at 22 gets a full pension for its members and some others. For other countries we take the middle value of the OECD countries of the same World Bank income level, or of all of them where fewer than three share it. In many poorer countries the age is lower, so this is a guess, marked as one.',
};
export const fillMedian: Method = {
  title: 'Gap filled with the median of similar countries',
  explanation:
    'Where no figure exists for a country, we took the middle value (median) of the countries that have their own figure and are in the same ILO region and the same World Bank income level. If fewer than four such countries have a figure we used all countries of the same income level, then the same income level together with the levels next to it (low with lower-middle, lower-middle with low and upper-middle, upper-middle with both, high with upper-middle), and only then all countries. A country whose figure is itself filled this way is never used, nor is the world as a whole. For an even number of countries the median is the mean of the two middle values. Shares that must add up (the ten income bands, the sources of income) are scaled so that they do. A guessed total of taxes is never more than all the state takes in (its spending plus its balance), and the kinds of tax are scaled down with it. Where some parts of GDP are published and others guessed, the guessed parts are scaled so that household and government consumption, investment and exports less imports make 100%: the guessed parts are multiplied and guessed imports divided by the same number, so none becomes zero, and only while that number stays between 0.5 and 1.5; otherwise the medians stay as they are. This is a guess, not a measurement: it says what is typical for similar countries.',
};
export const benefitMonths: Method = {
  title: 'Months an unemployment benefit pays about as much as at the start',
  explanation:
    'The OECD tax-benefit model gives the net replacement rate (benefit after tax as a share of earlier pay) for a single person without children who earned the average wage, for every month of unemployment from 1 to 60. We take the last month in which the rate is still at least 90% of the rate in month 2.',
};
export const taxTypes: Method = {
  title: 'Seven kinds of tax from the OECD revenue codes',
  explanation:
    'The OECD splits the taxes and social contributions of all levels of government into many codes. We keep income (personal income taxes, code 1100), profit (corporate income taxes, 1200), social (social security contributions, 2000), property (4000) and trade (customs and export duties, 5123 and 5124). Consumption is taxes on goods and services (5000) minus the trade duties. Other is payroll taxes (3000), other taxes (6000) and income taxes the country does not split by payer (1300). The seven add up to the total. We take the newest year in which the taxes of people and of companies stand apart: for Greece and Croatia that is 2024, because their figures for 2025 are not split yet.',
};
export const worldWeighted: Method = {
  title: 'World figure as the GDP-weighted mean of countries',
  explanation:
    'No publisher gives this figure for the whole world, so we averaged the country figures, each weighted by the size of its economy (GDP at market exchange rates). It is only done where the countries with a figure make up at least 60% of world GDP.',
};
export const quintileToDecile: Method = {
  title: 'Fifths of the population given to their two tenths',
  explanation:
    "The OECD publishes household figures for five equal groups of the population by income. The engine uses ten groups. Rates (saving rate, sources of income) are those of the fifth for both its tenths: saving rate is one minus consumption divided by disposable income of the fifth. Amounts (the fifth's part of all income tax paid and of all household spending) are divided over its two tenths in proportion to their income, so both pay the same rate and the fifth keeps exactly its published total. Rates rise inside a fifth too, so the richest tenth's part of the tax is rather too low and the ninth's too high. Where a country has no income shares by tenth, the fifth is halved.",
};
export const tradeMirror: Method = {
  title: 'Exports taken from what partners say they imported',
  explanation:
    'Some countries do not report their exports by partner to the IMF. For them we take, for each partner that does report, what that partner says it imported from the country. Partners report imports including insurance and freight, so the figure runs a few percent higher than what the exporter would report, and countries that do not report at all are missing.',
};
export const sectorSplit: Method = {
  title: 'Kinds of business inside an OECD group of industries',
  explanation:
    "The OECD publishes value added for eleven groups of industries (for example trade, transport and hotels together). The 28 kinds of business of this app are parts of these groups. Inside a group we divide the group's value added in proportion to how many people work in each kind of business, as if pay per worker were equal within the group. This understates capital-heavy kinds of business (for example pipelines against warehouses).",
};
export const sectorEstimate: Method = {
  title: 'Kinds of business for a country without OECD accounts',
  explanation:
    'For a country without OECD national accounts we start from how many people work in each group of industries (ILO) and multiply by how productive that group is compared with the average, taken as the median over the 56 countries with such accounts in the OECD table (among them some that are not OECD members), counting a country for a group only where more than 0.2% of its people at work are in that group. We then scale the groups so that agriculture, industry and services match the World Bank value-added shares of that country (or the UN main aggregates where the World Bank has none or only old ones), and divide inside each group by employment as in m_sector_split. It is a reasoned guess: the real mix can differ, most where oil, mining or tourism dominate.',
};
export const householdSplit: Method = {
  title: 'Household debt split into mortgage and other debt',
  explanation:
    'The IMF Global Debt Database gives total household debt (loans and debt securities) as a share of GDP for most countries. We multiply it by the share of loans for homes to get mortgage debt, and by one minus the share to get other (consumer) debt. The share comes from the OECD, which counts loans from every lender. Where it has none, it comes from the ECB, which counts loans from banks, or from an office of the country itself.\n\nThe other countries publish no split that we may read. A rich country gets the median share of rich countries like it, of the same region where three or more publish one. All others get the middle between the only two below high income that do: 13% in Turkey and 49% in Mexico. That is a weak guess.',
};
export const interestRate: Method = {
  title: 'Average interest rate on state debt',
  explanation:
    'The average yearly interest a state pays on what it owes: its interest bill divided by its debt. Two bills are published. The IMF gives the budget balance with and without interest, and the difference is the bill after the interest that the state itself receives. The World Bank gives what the central government pays out in interest. Where a state owns a lot (Canada, Finland, Korea, Saudi Arabia, Norway), the first says next to nothing about what new debt costs. So we divide both by the same total debt and take the higher rate. The record says which of the two it is. The second leaves out what regions and towns pay, so it can still be a little low.',
};
export const sectorSharedCode: Method = {
  title: 'Kinds of business that the source does not tell apart',
  explanation:
    'Some sources publish one figure for several of our kinds of business: for example wholesale with shops, hotels with restaurants, banks with insurance, or law firms with head offices and consultants. Which ones depends on the table: the OECD tables on trade in value added and on supply and use, the World Input-Output Database and Eurostat. Where only the group is published, we show the figure of the whole group for each of them. Where such a group is only a part of one of our kinds of business, it counts by how many divisions of the standard list of industries (ISIC) it brings.',
};
export const inputMedian: Method = {
  title: 'What kinds of business buy from each other, for countries without a table',
  explanation:
    'Few countries publish tables of what kinds of business buy from each other. For the others, and for the world, we take the median, pair by pair, of all countries that have one: from Eurostat, the OECD and the World Input-Output Database. Only goods and services made in the country are counted, in all three. It shows the usual pattern (factories buy from factories and from services, shops buy from wholesalers) but not the differences between economies, for example farms and mines buying more in poorer countries.',
};
export const naioSplit: Method = {
  title: 'What kinds of business buy from each other, where Eurostat puts two in one code',
  explanation:
    'Eurostat publishes how much each kind of business buys from each other kind, counting only goods and services made in the country. Two of its codes hold two of our kinds of business: hotels with restaurants, and law and accounting firms with head offices and consultants. Five countries also publish the parts, and there we use them. France publishes only what the parts sell, so we share the code by that. For the other countries we give half to each, because each is one division of the standard list of industries. So hotels and restaurants there show the same purchases, although in reality restaurants buy far more food.',
};
export const wealthDeciles: Method = {
  title: 'Wealth of each tenth of households',
  explanation:
    'The OECD publishes the share of all wealth held by the poorest 40% and by the richest 10% of households. The richest tenth is shown as published. For the nine other tenths we assume each holds a fixed multiple of the one below it, and pick that multiple so that the poorest four add up to the published 40% share and all nine add up to what the richest tenth leaves.',
};
export const taxProgressivity: Method = {
  title: 'Who pays the income tax, where it is not measured',
  explanation:
    'For some countries the OECD publishes how much income tax each tenth of households pays. For the others we take the tenth of households own share of income and multiply it by the median ratio (tax share divided by income share) of similar measured countries, chosen in the same steps as for m_fill_median, then scale the ten shares to add up to 1. It assumes the tax system is about as progressive as in similar countries.',
};
export const sutSplit: Method = {
  title: 'What kinds of business buy from each other, from supply and use tables',
  explanation:
    'Supply and use tables list, for each product, how much each industry uses. We divide what an industry buys from a kind of business by all that the industry produces. Only goods and services made in the country count, at the prices of the same year. Some product and industry codes group several of our kinds of business (for example wholesale and shops together). We share such a flow between our kinds of business by how many divisions of the standard list of industries (ISIC) each takes.',
};
export const worldWorkforce: Method = {
  title: 'World figure as the mean of countries, weighted by people at work',
  explanation:
    'No publisher gives this figure for the whole world, so we averaged the country figures, each weighted by the number of people at work (ILO modelled estimate), the same weights the simulation uses when it adds countries up. It is only done where the countries with a figure make up at least 60% of the world workforce. It says what a typical working person sees, not the share of world income.',
};
export const tradeScaled: Method = {
  title: 'Exports to each partner, scaled to total exports',
  explanation:
    'The customs reports give goods exported to each partner. For a few countries these add up to more than all exports of goods and services in the national accounts (different year or currency basis, re-exports). We scaled all partners down by the same factor so they add up to the national accounts total, which keeps the mix of partners but not the exact size.',
};
export const taxUnsplit: Method = {
  title: 'Kinds of tax that the OECD does not show apart',
  explanation:
    'Some countries publish only one figure for two kinds of tax: the income taxes of people and companies together (Botswana, Pakistan, Nauru, and nearly half of them in Ecuador), or customs duties together with other taxes on goods (Cuba). We shared that sum in the proportion that is typical (median) of similar countries which publish both. The countries are chosen as for every other gap: same region and income level first, then wider, at least four. For Ecuador the split part is published in dollars, so we took its share of the income taxes. Where the OECD lists no tax of a kind at all, we take what is left of the total, which is 0 or close to it. That can mean that there is no such tax or that it was not reported. These are guesses. The total of all taxes is measured.',
};
export const unemploymentSpending: Method = {
  title: 'What a state pays to the unemployed, where it is not published',
  explanation:
    'Where neither the IMF nor the OECD has a figure, we first look whether anybody gets unemployment benefits in the country. If nobody is known to get any, the spending is 0. If somebody does, we took the middle value (median) of similar countries that pay such benefits and report what they cost. Countries without benefits, or that report 0, never lend a figure. Similar countries are chosen as for every other gap: same region and income level first, then wider, at least four. This is a guess, not a measurement.',
};
export const taiwanSpending: Method = {
  title: 'What the state spends in Taiwan',
  explanation:
    'The IMF counts the budgets of Taiwan’s government at all levels but leaves out its social insurances (health, pensions, work accidents, unemployment). For other countries they are included, and Taiwan’s taxes include what people and companies pay into them. So we add these contributions to the spending and take it that the insurances pay out as much as they collect. In truth they may save a part or spend more.',
};
export const worldOfAccounts: Method = {
  title: 'The world as the sum of the countries',
  explanation:
    'The United Nations table lists countries and no total for the world. The world is the sum of all countries in it, for GDP and for each part, and each part is then taken over that GDP. It comes out within a third of a point of GDP of the total that the United Nations Statistics Division publishes itself.',
};
export const bankLoansOther: Method = {
  title: 'Bank loans to all other countries',
  explanation:
    "Loans to a country that are worth less than 0.1% of the lender's GDP are not shown on their own. This line is all loans abroad less those shown. It also holds what the lender's central bank keeps secret, because a single bank could be recognised.",
};
export const bankLoansSplit: Method = {
  title: 'Bank loans by country, where only loans and bonds together are published',
  explanation:
    'For this lender the figure by country counts loans and bonds together. Loans alone are published only for all countries at once. We take the share of loans in that total and apply it to every country. A country whose bonds are popular gets too much, and one that borrows only from banks too little.',
};
export const bankLoansRest: Method = {
  title: 'Bank loans of Japan and Saudi Arabia',
  explanation:
    'These two publish what their banks have abroad only with loans and bonds together. The source also gives the loans of all lenders at once. We take off the loans of every lender that publishes them. The rest belongs to these two, and we share it by all that their banks have abroad.\n\nThen each country gets the same share of it as of loans and bonds together. The total should be close. The split by country is rough, because banks in Japan hold many bonds of some countries and few of others.',
};
export const consumptionImportFigaro: Method = {
  title: 'How much of what households buy comes from abroad',
  explanation:
    "Eurostat's tables show who sells to whom, between all industries of 50 economies. From them we take what households buy from abroad as it is, what they buy on trips abroad, and the imported part of what they buy at home: a loaf of bread made here holds imported wheat, fuel and machines. That last part we follow back through all the industries that supplied each other.\n\nWhat visitors from abroad buy in the country is left out. Taxes on products are left out too, so it is a share at the prices the sellers get.",
};
export const consumptionImportTiva: Method = {
  title: 'How much of what is bought comes from abroad, OECD',
  explanation:
    "For countries that Eurostat's tables leave out, the OECD's trade tables say how much of the value of everything bought in the country was made abroad: by households, the state and for investment together. The state buys mostly services made at home, so for households alone the share is likely somewhat higher.",
};
export const sectorFinalUseFigaro: Method = {
  title: 'Who buys what each kind of business makes',
  explanation:
    "Eurostat's tables show what the state and non-profits buy for the public (schools, hospitals, offices) and what is bought to invest (buildings, machines, software), product by product. We divide each by all the country's businesses of that kind make.",
};
export const automatableCost: Method = {
  title: 'Cost that pays for work AI or robots could do',
  explanation:
    "What employees are paid for each euro this kind of business sells, in the EU input-output table of 2022, times the share of the tasks of its workers that AI or robots could do: their occupations' exposure to generative AI (ILO) and to robots, combined so that a task is never counted twice, weighted by the occupations of its workers in the EU labour force surveys. It is work that could be done by machines, not work that will be.",
};
export const scarceCost: Method = {
  title: 'Cost that pays for things nature or place limits',
  explanation:
    'What this kind of business pays, for each euro it sells, for farm, forest and fish products, mined goods, fuels, electricity and gas, water, and land and buildings, imports included, in the EU input-output table of 2022. For farming, mining and property its own operating surplus is added: it is mostly the rent of land and deposits. Better machines do not make these cheaper.',
};
export const foreignWorkerShare: Method = {
  title: 'Foreign workers as a share of all workers in Singapore',
  explanation:
    'The Ministry of Manpower counts foreign workers by their work pass and residents in a survey. We add the two and take the foreign part. The two counts are six months apart (December and June), and domestic workers are included.',
};
export const workPermitShare: Method = {
  title: 'Share of foreign workers on a work permit',
  explanation:
    'Work Permits are the passes tied to one employer, for lower-paid work and for domestic workers. We divide their number by all foreign workers in the same month.',
};
export const lcuToUsd: Method = {
  title: 'Local money turned into US dollars',
  explanation:
    "An amount set in the country's own money, divided by the average exchange rate of the same year from the World Bank.",
};
export const pensionActiveShare: Method = {
  title: 'Share of workers paying into the state pension',
  explanation:
    "Members who paid in for at least a year, as SSNIT gives them, over everyone at work in the ILO's modelled count. The two are counted differently, so read it as about one in seven.",
};
export const goodsExportShare: Method = {
  title: 'Share of one good in all goods sold abroad',
  explanation:
    'What the Bank of Ghana reports as earned from one good, over the earnings from all goods in the same year.',
};
export const cashTransferHouseholds: Method = {
  title: 'Share of households that get the LEAP cash transfer',
  explanation:
    'Households in LEAP at the end of 2022, over all households counted in the 2021 census. A year apart.',
};
export const privateCreditShareGdp: Method = {
  title: 'Bank loans to companies and people as a share of GDP',
  explanation:
    'Credit of banks to the private sector at the end of the year, over GDP. GDP is worked out from the public debt and its share of GDP in the same report.',
};
export const foreignWorkerShareTha: Method = {
  title: 'Documented foreign workers as a share of the labour force in Thailand',
  explanation:
    'The ILO note counts the migrant workers the Department of Employment has on record, under all schemes, and gives the labour force from ILOSTAT. We divide the first by the second. Workers without papers are left out, so the share is too low.',
};
export const benefitInsuranceOnly: Method = {
  title: 'Unemployment insurance only, not means-tested support',
  explanation:
    'The ILO counts everyone paid any unemployment benefit, means-tested support included, and divides by the unemployed counted in the labour force survey. Our model has basic support as a step of its own. So where the ILO figure counts support too and the insurance benefit ends after a time, we count only those paid the insurance benefit, from the national agency, and divide by the same survey count of the unemployed. Agency and survey do not count quite the same people, so this is a ratio rather than a share.',
};
export const benefitRightAfterJobLoss: Method = {
  title: 'Who gets unemployment benefits right after losing a job',
  explanation:
    'Many of the unemployed have no right to benefits any more, because they have been out of work too long, or never had one, because they never worked. Those who have just lost a job get benefits more often. Where nobody measures this, we take the share of all unemployed on benefits and divide it by the share who worked before and have been out of work for less time than the benefit lasts (ILO labour force surveys). The result lies between the share of all unemployed and 1. Where it comes out above 1, the counts do not fit together, and we use the highest measured value (Germany 0.83). Tested where it is measured, it runs 14% (USA) to 21% (Germany) high.',
};
export const benefitInflowShare: Method = {
  title: 'Insurance benefits for those who just lost a job, from monthly inflows',
  explanation:
    'The employment agency counts every month how many people became unemployed after work, and how many of them were taken on by the unemployment insurance. We add the twelve months of the year and divide the second sum by the first.',
};
export const pairsFloor: Method = {
  title: 'Small holdings added up',
  explanation:
    "To keep the tables light, a holding in a partner country that is worth less than 0.1% of the holder's GDP is not shown on its own: all of them are added up into one line called other. The total of each holder stays what the source says.",
};
export const debtHolders: Method = {
  title: 'To whom the state owes its debt',
  explanation:
    'One table of the statistical office, the debt office or the central bank lists who holds the debt of the state. We divide each holder by the whole, so the shares add up to 1.\n\nFunds are insurers, pension funds, investment funds and other finance. Others are households, companies and public bodies. In the euro area, what the European Central Bank itself holds counts as abroad.',
};
export const debtHoldersBooks: Method = {
  title: 'To whom the state owes its debt, from the books of the banks',
  explanation:
    'Where no table lists the holders, we ask the holders. The central bank, the banks and other finance report to the IMF what the state owes them. We divide each by the gross debt of the state. The part abroad comes from another table, on public debt or on debt owed abroad, and what is then left belongs to others: households, companies and public bodies.\n\nThe pieces come from different tables, and banks count at market value while the debt is counted at its nominal value. So the parts can be a few points off. Where they add up to more than 1.1, we leave the country out.',
};
export const debtHoldersHome: Method = {
  title: 'To whom the state owes its debt, bonds at home and debt abroad',
  explanation:
    'The central bank lists who holds the bonds of the state. It says little about loans from abroad. So we took the part owed abroad from the statistics of external debt, and divided the rest as the bonds held at home are divided.',
};
export const debtHoldersWorld: Method = {
  title: 'To whom the states of the world owe their debt',
  explanation:
    'Nobody publishes this for the whole world, so we took the mean of all countries. A state that owes more counts for more: the weight of a country is the debt of its state in dollars. So the United States, Japan and China decide most of it.',
};
export const debtHoldersFill: Method = {
  title: 'To whom the state owes its debt, where nobody publishes it',
  explanation:
    'This is a guess. We kept what is known: the part abroad, and what the central bank or the banks report to the IMF. For the rest we took the middle value of similar countries that publish it, and scaled it so that all holders add up to 1.\n\nSimilar means the same region and the same level of income, else the same level of income alone, else all. Countries that are themselves filled this way are never used. States differ much in this: a single country can be far from the middle.',
};
export const companiesOther: Method = {
  title: 'Companies owned in all other countries',
  explanation:
    "A stake in the companies of a partner that is worth less than 0.1% of the owner's GDP is not shown on its own. This line is the owner's total less the partners that are shown. It also holds what the owner's statistical office keeps secret, because a single company could be recognised.",
};
export const debtCurrency: Method = {
  title: 'In which money a country owes abroad',
  explanation:
    'When a country owes dollars and its own money falls, the debt grows in its own money, though nobody borrowed more. A debt in its own money stays as it is, and the lender abroad bears the loss.\n\nThe source gives the debt in each currency. We divide by the whole. Other is what is left after the dollar, the euro and the own money.',
};
export const foreignPosition: Method = {
  title: 'What a country owns and owes abroad',
  explanation:
    'Each country tells the IMF what its people, companies, banks and state own in other countries at the end of the year, and what the rest of the world owns in it, at market value where there is one. We divide it by what the country makes in a year.\n\nDirect investment is a company or a lasting stake in one. Shares and bonds are holdings without a say in the company. Loans include deposits in banks abroad and unpaid bills. Reserves are what the central bank keeps.',
};
export const foreignIncome: Method = {
  title: 'What a country earns and pays on it',
  explanation:
    'Interest, dividends and profits that came in from abroad in the year, or went out, by the kind of holding that earned them, divided by GDP. Profits that a company keeps count as paid to its owner and invested again. Set against what is owned, it gives the return.',
};
export const foreignReckoned: Method = {
  title: 'What Kuwait owns abroad, with its state fund',
  explanation:
    'Kuwait tells the IMF what it earns abroad, with the income of its state fund, the Kuwait Investment Authority. What the fund owns is not in what the country reports, since the law forbids to say how much it has. So in the books the country would earn more on its shares in a year than they are worth.\n\nWe turn it round. We take what Kuwait earned on shares and on bonds and divide it by the return that the middle one of all other places earned on the same kind. Loans, reserves and stakes in companies stay as published.\n\nThe result is about a fifth above the published property and the size of the fund taken together. The U.S. State Department gives that size only as "more than 1 trillion dollars", early in the year. If the fund earns more than the middle place on what it owns, our number is too high.',
};
export const fundRule: Method = {
  title: 'What the rules of a state fund say',
  explanation:
    "We read the law, the budget or the fund's own account of itself, and sorted what it says into a few kinds: which income goes in, and when money may come out. The words themselves stand in each record. A rule is what is written. States also change their rules when money is short, as Kuwait did in 2026.",
};
export const fundAbroadRead: Method = {
  title: 'How much of a fund is abroad, where only words tell',
  explanation:
    'The fund says in words where it invests, but gives no number for all of it. We turned the words into a share, and each record says in which direction it may be wrong.',
};
export const fundAbroadPart: Method = {
  title: 'How much of a fund is abroad',
  explanation:
    "What the fund's foreign part is worth, divided by all that it is worth. Both come from the same report.",
};
export const fundOutIn: Method = {
  title: 'How much of the oil income the budget takes out again',
  explanation:
    'What the fund paid to the budget in a year, divided by what oil and gas brought into the fund in that year. Below 1 the fund grows from oil. Above 1 the state spends more than oil brings in, and what the fund earns, or the fund itself, pays for it.',
};
export const homeWorth: Method = {
  title: 'Rent, tax and upkeep beside what homes are worth',
  explanation:
    'What homes are worth is taken from the national accounts: the homes themselves after wear, for the whole country, and the land under them. Few countries publish the land under homes alone, so we used all land of households beside the homes of households, and gave the same proportion to homes that companies and towns own. Rents are those that tenants pay and those that owners would pay for their own home, as statistics offices reckon them. So this is what a home earns in a year, before costs, not what a buyer pays today for a home that is let.',
};
export const homeLandMedian: Method = {
  title: 'Land under homes where nobody publishes it',
  explanation:
    'The country publishes what its homes are worth, but not the land. We took the middle value of similar countries that publish both. Land prices differ much from one country to the next, so this is rough.',
};
export const homeTaxSplit: Method = {
  title: 'Tax on homes where only the tax of all owners is known',
  explanation:
    'What homes are worth is taken from the national accounts: the homes themselves after wear, for the whole country, and the land under them. Few countries publish the land under homes alone, so we used all land of households beside the homes of households, and gave the same proportion to homes that companies and towns own. The country reports the yearly tax on land and buildings for all owners together, firms too. We gave homes the middle share of the countries that report both.',
};
export const homeUpkeep: Method = {
  title: 'What the upkeep of homes costs',
  explanation:
    'What homes are worth is taken from the national accounts: the homes themselves after wear, for the whole country, and the land under them. Few countries publish the land under homes alone, so we used all land of households beside the homes of households, and gave the same proportion to homes that companies and towns own. Upkeep is what people pay for repairs of the home they live in, and what owners who let or live in homes buy from builders. Offices and shops that are let are in the second part too, so it is a little high. Big works that make a home last longer are not here: statistics count them as new building.',
};
export const homeUpkeepMedian: Method = {
  title: 'What the upkeep of homes costs, partly guessed',
  explanation:
    'What people pay for repairs of the home they live in is published. What owners buy from builders is not for this country, so we took the middle value of similar countries that publish it, as a share of what homes are worth.',
};
export const homeLoanMiddle: Method = {
  title: 'The middle of a published range',
  explanation:
    'The source gives a range, or one number for each group of buyers or kind of home, and no average of all. We took the middle.',
};
export const homeLoanGroups: Method = {
  title: 'The average of two groups of buyers',
  explanation:
    'The source gives one average for people who buy their first home and one for those who buy again. We weighed each by its number of loans.',
};
export const homesSold: Method = {
  title: 'Homes sold in a year',
  explanation:
    'Homes that were sold in the year over all homes of the country at the census of 2021, empty ones too. Most sellers buy another home, so far fewer homes come free for good.',
};
export const homeSaleMonths: Method = {
  title: 'How long a forced sale takes',
  explanation:
    'The months from the start of the case until the bank has the home or its money. The case starts only after several missed payments, and how many is not in these numbers. So from the first missed payment it takes longer.',
};
export const homeTaxGdp: Method = {
  title: 'Tax on homes where only the tax of all owners is known',
  explanation:
    'The country reports the yearly tax on land and buildings for all owners together, firms too. We gave homes the middle share of the countries that report both.',
};
export const homeLendingMedian: Method = {
  title: 'Home loans and sales where nothing was found',
  explanation:
    'We took the middle value of similar countries: the same region and income level, or the same income level if fewer than four of those have a number. Laws and habits differ much between countries, so this is rough.',
};
export const householdBuys: Method = {
  title: 'From whom households buy',
  explanation:
    "Eurostat's tables show what the households of a country buy from each kind of business, at home and in every other country. We divide each by all they buy from businesses. The shop's own part of a price counts with the shops and the carrier's with transport, so food here is what the food maker gets.\n\nThe prices are without taxes on products. What visitors from abroad buy in the country is inside, and what people buy on trips abroad is not, as the tables don't say from which kind of business.",
};
export const householdImport: Method = {
  title: 'How much of it is made abroad',
  explanation:
    'Of what households buy from a kind of business, the part that is made in another country, from the same tables. A home-made product with foreign parts counts as home-made.',
};
export const targetMidpoint: Method = {
  title: 'The middle of a target range',
  explanation:
    'Some central banks name only a range for inflation, such as 1% to 3%, without a figure in its middle. We take the middle of the range as the target that inflation is compared with.',
};
export const billedOther: Method = {
  title: 'What trade is billed in',
  explanation:
    'The money on the bill decides who feels a change of the exchange rate. When a country sells in dollars and its own money falls, each sale brings in more of its own money, while buyers abroad see the same price. What it buys in dollars gets dearer at home at once.\n\nThe data set gives the shares of the dollar, the euro and the own money, from customs offices, central banks and statistical offices. What is left to 100% is other money. Where a country does not report the share of its own money, it sits in the rest, and the note says so.',
};
export const billedFill: Method = {
  title: 'What trade is billed in, from similar countries',
  explanation:
    'The money on the bill decides who feels a change of the exchange rate. When a country sells in dollars and its own money falls, each sale brings in more of its own money, while buyers abroad see the same price. What it buys in dollars gets dearer at home at once.\n\nFor this country no figure was found. We take the middle value of countries in the same region and with the same income level, at least four, else of all with that income level, and scale the shares so that they add up to 100%. Countries whose own money is the dollar or the euro are left out, as they bill far more in it. A country that uses the euro is filled from other euro countries. Where the dollar is the own money, the share that others bill in theirs is added to the dollar.',
};
export const billedChina: Method = {
  title: "What China's trade is billed in",
  explanation:
    'The money on the bill decides who feels a change of the exchange rate. When a country sells in dollars and its own money falls, each sale brings in more of its own money, while buyers abroad see the same price. What it buys in dollars gets dearer at home at once.\n\nChina does not publish the money on its bills, only the money in which trade in goods is paid: 27.2% in yuan in 2024, exports and imports together, says its central bank. Paid and billed are nearly the same thing, but not always. The rest is split among dollars, euros and others as in similar countries. China is never used to fill the gaps of others.',
};
export const miningExportShare: Method = {
  title: 'What part of oil, gas and ores goes abroad',
  explanation:
    'Trade records list every product that a country sells abroad. We add up what comes straight out of the ground: coal, crude oil, gas, ores, stone, salt, gold and rough gems. Then we divide by all that mining sells, at home and abroad. It is never more than 95%, as some is always used at home.\n\nWhat is not in it\nRefined fuel and smelted metal. Refineries and smelters make them, which are other kinds of business.\n\nHow far off it can be\nWe tried it on the 18 countries with much mining that the OECD follows: the middle one is 14 points off.',
};
export const miningExportShareFill: Method = {
  title: 'What part of oil, gas and ores goes abroad, where trade records hide it',
  explanation:
    'Some countries sell oil that shows in no trade record, for example under sanctions. Where the records show less than half of the exports that the national accounts have, we don’t use them. This is then a guess from the eight countries in which oil, gas, coal and ores earn the nearest to the same share of GDP: the middle value of what mining sells abroad there. In countries that we know, the middle one is 19 points off.',
};
export const miningFuelShare: Method = {
  title: 'How much of mining is oil, gas and coal',
  explanation:
    'The OECD has two groups of mines: those for oil, gas and coal, and those for ores, stone, sand and salt. We divide what the first adds to the economy by what both add.',
};
export const miningFuelShareRents: Method = {
  title: 'How much of mining is oil, gas and coal, where the OECD has no table',
  explanation:
    'The World Bank says what oil, gas, coal and ores each earn above what it costs to get them out. We take the part of the first three. It leaves out stone and sand, so it is a little high for oil countries. In the 79 countries with both figures the middle difference is 13 points. Where nothing of all this is found, what mining there is digs stone or sand, and the share is zero.',
};
export const miningStateShare: Method = {
  title: 'What the state gets of what mines and wells make',
  explanation:
    'We take what the state got from oil, gas and mining in a year: taxes, fees, its own share of the oil and dividends of its companies. We divide that by all that mining made in the same year, which is wages and profits together. Where there are several years we take the middle of the newest five, as taxes are often paid a year late.\n\nWhat it can’t say\nWhen the price falls, the state may lose more than this share, since taxes on profits fall faster than sales.',
};
export const miningStateShareImf: Method = {
  title: 'What the state gets of what oil and gas make',
  explanation:
    'The IMF gives two balances of the state for countries that live from oil: one with the oil money and one without it. What lies between them is the oil money. The balance without oil is given as a share of the economy without oil, so we first turn it into a share of the whole. Then we divide by what mining made in the same year, and take the middle of the newest five years.',
};
export const miningStateShareFill: Method = {
  title: 'What the state gets of what mines and wells make, where nobody says it',
  explanation:
    'A guess: the middle of the countries that we know, where mining is at least 1% of GDP. Where oil, gas and coal earn at least 5% of GDP, the state gets 64% of what is made (27 countries), elsewhere 22% (35 countries). States that live from oil often own the wells.\n\nHow far off it can be\nIn the countries that we know, the middle error of this guess is 12 points.',
};
export const policyRateAbroad: Method = {
  title: 'What the other central banks ask',
  explanation:
    'The mean of the rates that all other central banks set. A money counts for more if the countries that pay with it buy and sell more abroad.\n\nWho counts as one\nCountries that share a money, use the money of another or hold theirs to it count with the bank that sets its rate. So all of the euro area is one, and Saudi Arabia counts with the US dollar. The own money of a place is left out with everybody on it.\n\nWhat it leaves out\nPlaces whose rate we don’t know. They make up 5.1% of all trade.',
};
export const policyRateCurrency: Method = {
  title: "The rate where people use another country's money",
  explanation:
    'Some places have no money of their own and use the dollar, the euro or another currency. Their interest rate is set by the central bank that issues that money. So we give them the same rate, from the same source. It is not a guess.',
};
export const policyRateAnchor: Method = {
  title: 'The rate where the money is held to another one',
  explanation:
    'A bank that holds its money to another at a fixed price has to pay about the interest that the other pays. Else people would move their money out. Where we found no published rate of the bank itself, we took the rate of the money it follows. The true rate is often somewhat higher, as lenders want to be paid for the risk that the fixed price ends.',
};
export const anchorCurrency: Method = {
  title: 'Whose money it follows',
  explanation:
    "The International Monetary Fund's table says that the money of some places is held to another currency, but not to which one. We divided the price of a dollar in the one money by its price in the other, month by month. Where this number stays the same, the one follows the other.",
};
export const tenantsFilled: Method = {
  title: 'Tenants by fifth of income, filled',
  explanation:
    'For this country nobody publishes how many households rent in each fifth of income. We begin with the share of all households that rent. It comes from the last census that the country reported to the UN, for Brazil and India from surveys of their own. Where there is none, we take the middle census of countries at the same level of income.\n\nWho rents\nIn rich countries the poor rent more often than the rich. In poorer ones this hardly differs, since tenants there live mostly in cities, where people earn more. So a rich country gets the pattern of the middle one of 37 rich countries, and a poorer one that of Colombia, Mexico, Turkey. Three countries are few, so take the split between the fifths as rough.',
};
export const actualRentFilled: Method = {
  title: 'Rent that tenants pay, filled',
  explanation:
    'No survey that we know shows this for the country. The more households rent, the more of all spending is rent. So we take the share of tenants in each fifth, times what rent takes for each tenant in the middle one of 30 countries that publish both. We tried it on those 30, each time without the country itself: the middle error is 0.8 points of spending. Nearly all of them are rich, so elsewhere it can be further off.',
};
export const tenantsMovedFilled: Method = {
  title: 'Tenants who move in a year, filled',
  explanation:
    'Nobody publishes it for this country, so it gets the middle value of the 32 countries that do. Nearly all of them are in Europe.',
};
export const rentRuleFilled: Method = {
  title: 'What happens to a running rent, filled',
  explanation:
    'We found no source that says what happens to the rent of tenants who stay in this country. We let it follow prices, as most countries with a known rule do.',
};
export const rentRunningRule: Method = {
  title: 'What happens to the rent of a tenant who stays',
  explanation:
    'We read what the ministries told the OECD, or what the European Central Bank wrote, and put each country under the one rule that its words name for most leases. The number 1 stands for that rule. It is our reading, not a count of leases: other kinds of lease exist beside it. Where the source names no rule and leases run for a fixed time, we take it that the rent is set anew when the lease ends. Countries on which the sources are silent are left out.',
};
export const actualRentAccounts: Method = {
  title: 'What tenants pay, of all that households spend',
  explanation:
    'The rents that tenants really paid in a year, divided by all that households spent. Both come from the national accounts. These accounts also count a rent for people who live in their own home, as if they paid it to themselves. That one is left out, since no money moves.',
};
export const actualRentTotal: Method = {
  title: 'What tenants pay, where the national accounts don’t tell it apart',
  explanation:
    'Household surveys, or our estimate from the number of tenants, say what each fifth of households spends on rent. We put the five together, each with its part of all spending. National accounts count more spending than surveys do, so the same rent is a smaller part of it. In 33 countries that have both, the share in the accounts is 0.82 times that in the survey (middle country), so we multiply by that.\n\nHow far off it can be\nIn those countries the middle error is 0.7 points of spending. In 9 countries whose accounts tell the rents but where we have no survey, it is 0.5 points.',
};
export const tenantsMoved: Method = {
  title: 'Tenants who move in a year',
  explanation:
    'Europe asked once, in 2012, who had moved within five years. We ask which share a year gives that share after five years, if every year is alike. Some people move twice in five years and count once, so the true share is a little higher.',
};
export const realRent: Method = {
  title: 'Rents compared with all prices',
  explanation:
    'The index of rents over the index of all consumer prices, with 2008 as 100. It shows what the average tenant pays, also in old contracts, so it moves later and less than the rent of a home that is let today.',
};
export const tivaShare: Method = {
  title: 'Kinds of business from the OECD trade tables',
  explanation:
    'The OECD builds tables of what each kind of business adds to the economy, for 76 countries, to follow trade through them. We take its value added for 2022 and divide by GDP of the same year.',
};
export const tivaSplit: Method = {
  title: 'Kinds of business inside an OECD group',
  explanation:
    'The OECD tables keep some kinds of business together, for example shops with wholesale or hospitals with care homes. We split such a group by how many people work in each part.',
};
export const timShare: Method = {
  title: 'Jobs by kind of business from the OECD trade tables',
  explanation:
    'The OECD counts the people who work in each kind of business, employees and self-employed, for its tables of trade in jobs. We take the share of each kind in all of them, for 2022.',
};
export const timSplit: Method = {
  title: 'Jobs inside an OECD group',
  explanation:
    'Where the OECD keeps kinds of business together, we split the group with the shares its parts had in the figures we built from ILO surveys.',
};
export const sectorAccounts: Method = {
  title: 'Kinds of business inside a section of the country’s own accounts',
  explanation:
    'The country reports its value added by section, such as trade, finance or manufacturing. A section can hold more than one of our kinds of business: trade holds wholesale and shops, finance holds banks and insurers. The section keeps the size that the country reports.\n\nInside a section\nThe kinds of business share it by how many people work in each, times what a worker in that kind adds in the countries that tell them apart (the middle country). Where we have no count of the workers, the usual size of each kind counts instead.\n\nWhere a country gives only one sum for mining, electricity and water, mining is told by what oil, gas, coal and ores earn there, as the World Bank estimates it.',
};
export const sectorUn: Method = {
  title: 'Kinds of business from the seven branches of the UN',
  explanation:
    'This country does not report its sections. The UN publishes for every country how much farming, mining with electricity and water, manufacturing, building, trade with hotels and restaurants, transport with communication, and all other services add to GDP. Each branch keeps that size.\n\nInside a branch\nThe kinds of business share the branch by how many people work in each, times what a worker in that kind adds in the countries that tell them apart (the middle country). Where we have no count of the workers, the usual size of each kind counts instead.\n\nMining, electricity and water\nAn oil well adds a lot with few workers, so workers say little here. The World Bank estimates what oil, gas, coal and ores earn above their cost. Utilities take what this many workers usually add there. What is left of the branch is mining where the ground earns 1% of GDP or more, and power from rivers and the like where it earns less.\n\nWhat it can’t say\nSplits inside a branch are a reasoned guess. We tried it on the 78 countries that report each section themselves. The middle one is 0.5 points of GDP off in mining, 1.6 in banks and insurers and 2.4 in real estate. A place that lives from banks is further off.',
};
export const stateDebtCurrency: Method = {
  title: 'In which money the state owes its debt',
  explanation:
    'We divide what the state owes in one money by all its debt, at home and abroad. Own is the money that people use in the country. A member of the euro area owes in its own money when it owes in euros, but it cannot make that money by itself.',
};
export const swfShareGdp: Method = {
  title: 'How large the fund is next to the economy',
  explanation:
    "The fund's own value at market prices, from its own report or its government's, or as the US State Department reports it, divided by what the country produces in a year (GDP, from the IMF), both in the same currency. Where the fund reports during 2026, the IMF's GDP for 2026 is its own estimate.",
};
export const swfEquityShare: Method = {
  title: 'How much of the fund is in shares',
  explanation:
    'The shares the fund holds, listed and unlisted, divided by the whole fund. Property and wind and solar farms are not counted as shares.',
};
export const stateAbroad: Method = {
  title: 'What the state owns abroad',
  explanation:
    'Each country tells the IMF once a year what its residents own abroad and who among them owns it. We add up what belongs to the state: bonds, shares, and loans and deposits in other countries, at their value at the end of the year, and divide by GDP. It shows how far a state can live on savings abroad. Where the state has a fund abroad, the fund is in this number too, so the two must not be added: for Norway the fund alone is 386% of GDP and this number 423%.\n\nThe reserves of the central bank are counted apart. Some countries count their fund outside the state, as China does with its investment company, so a small number here does not prove that there is no fund.',
};
export const swfOutsideEstimate: Method = {
  title: 'The size of a fund that keeps it secret',
  explanation:
    'Some states do not say how large their fund is. We take the estimate that the US State Department quotes in its yearly report on the country, mostly from institutes that follow such funds, and divide it by GDP.\n\nNobody outside can check these figures. We take the true size to lie between half and one and a half times the estimate, which is our own judgement.',
};
export const monetaryRegimeTaiwan: Method = {
  title: "Taiwan's kind of money policy",
  explanation:
    'The IMF sorts the money policy of its members into kinds, and Taiwan is not a member. Its central bank sets its own policy rate: in December 2026 it raised it by 0.125 points, and it says it does so to keep prices and the financial system stable and, within that, to help the economy grow. That is the kind the IMF calls a central bank that sets its own rate, so we give Taiwan that kind. It has no published inflation target.',
};
export const worldPriceShare: Method = {
  title: 'Trade in goods with one world price',
  explanation:
    'Oil, copper or wheat cost about the same wherever they are sold. A country that sells them can’t ask for more, and its own costs don’t change the price. So we need to know how much of its trade is in such goods.\n\nWhat counts\nFuel is coal, oil, gas and electricity. Metals are ores, scrap, raw minerals and metals other than steel. Gold is not in it, so the figure is too low for countries that sell much gold, such as Mali or Ghana. Food also holds drinks, tobacco and oil seeds, and food that a factory has worked on, so a part of it does have a price of its own.\n\nHow it is worked out\nThe World Bank gives each group as a share of all goods traded. We multiply by trade in goods and divide by trade in goods and services. We take the mean of the last three years with figures, as prices jump from year to year. Where a country lives from oil and its latest records leave it out, we take the last years that show it.',
};
export const worldPriceShareFill: Method = {
  title: 'Trade in goods with one world price, where no figure is known',
  explanation:
    'This is a guess. The country reports no such figures, so it takes the middle value of similar countries that do: the same region and level of income, else the same level of income, else levels next to it, else all. Where oil, gas and coal earn at least 5% of GDP, exports follow countries where they earn between half and twice as much. A country that lives from one ore can be far from the middle.',
};
export const effectTies: Method = {
  title: 'Effects that are likely wrong together',
  explanation:
    'Each effect has a range: a low and a high. When the model tries many settings, it usually picks each effect on its own. But some effects come from the same study, the same crises or the same channel. If one of them is too high, the others are probably off in the same way, or the opposite way. So we tie them into groups.\n\nHow a group works\nEach group has one common cause. Each effect in it leans on that cause by its rho, a share between 0 and 1. Its direction says whether it moves towards its high or towards its low when the cause is up. Two effects in a group move together by the product of their rhos.\n\nWhere the numbers come from\nOne group follows from a formula. A few come from the same estimate. The rest are our judgement, because studies rarely publish how their estimates move together.',
};
export const farmStatus: Method = {
  title: 'Who works on the farms',
  explanation:
    "Of all who work on farms, in forests and in fishing, the shares who are hired, who hire others, who work on their own, and who help their family without pay.\n\nWho does the work tells two kinds of farm apart. A farm with hired hands pays wages and can lay people off. A farm household works with its own hands, and nobody there loses a job.\n\nWhere a survey couldn't tell the status of more than one worker in twenty, we take the latest one that could. Where there is none, those people are spread like the rest and the shares are marked as estimated.\n\nIndia\nThe labour office of the UN counts India's day labourers among those who work for themselves. We take India's own table, which has them apart. It puts employers and people on their own together, so we take the employers from the labour office.",
};
export const farmFamily: Method = {
  title: 'What family farms grow',
  explanation:
    "How much of the value of all farm output comes from farms that belong to people and families, not to companies.\n\nEvery country draws this line in its own way. In Europe we take all farms but those of companies. In the USA it is all but the farms where no family owns most of the business. In Brazil the law decides, and only small farms count. So the numbers can't be compared between these three.\n\nNo rule of the simulation reads this number. It is here to check the shares of who does the work.",
};
export const farmCapital: Method = {
  title: 'Capital behind each farm worker',
  explanation:
    "The FAO adds up what farms, forestry and fishing have put into machines, buildings, herds and planted trees, and takes off the wear. We divide it by the people who work there.\n\nThe land itself isn't in it. For most countries the FAO estimates the capital from what was invested over the years.",
};
export const fiscalReaction: Method = {
  title: 'How the state reacts to its own debt',
  explanation:
    "Each year the state saves a little more for every point its debt stands above the level it started with: taxes rise and spending falls, together adding about 0.034 of a point of GDP per point of debt. It moves there gradually, carrying over 0.57 of last year's balance. About half of the saving comes from taxes. This holds for every country with one rule: high-debt states cut most because their debt is high, not because they cross a line.",
};
export const remittancesOutShare: Method = {
  title: 'Remittances sent abroad as a share of GDP',
  explanation:
    "The World Bank publishes remittances paid in US dollars only. We divide them by the country's GDP in US dollars of the same year from the same database and take the newest year that has both.",
};
export const remittances2009: Method = {
  title: 'How remittances followed the slump of 2009',
  explanation:
    'In 2009 the real GDP of high-income countries, where most migrants work, fell by 3.4%. Remittances received by low- and middle-income countries fell by 3.1% in US dollars, from 267.9 to 259.5 billion. Dividing one by the other gives about 0.9: remittances fell almost one for one with the income of the countries they come from. This is one episode, in dollars against real income, so it is a rough guide.',
};
export const reserveOther: Method = {
  title: 'Reserves held in all other currencies',
  explanation:
    'The IMF publishes the shares of the Australian and Canadian dollar, the Swiss franc and a group of other currencies separately. We add them into one share, so that the six shares add up to the whole.',
};
export const debtAbroadShare: Method = {
  title: "Share of the state's debt held abroad",
  explanation:
    "We divide the debt the state owes to creditors abroad by all its gross debt, abroad and at home. From the World Bank we take general government, or central government where that is all there is, in the newest quarter that has both parts. For EU countries the World Bank lacks, we take Eurostat's debt held by the rest of the world over debt held by everyone.",
};
export const householdKind: Method = {
  title: 'In which kind of household people live',
  explanation:
    'Of all people aged 25 to 54, the shares who live alone, with a partner, with a partner and children, alone with children, or in a wider household, for example with parents or grown-up brothers and sisters.\n\nWe leave out surveys that show almost nobody alone or in a couple, since they did not ask who belongs to whom.',
};
export const otherEarner: Method = {
  title: 'Does somebody else at home earn?',
  explanation:
    'Of all who work, how many live with another person who works. When one of them loses the job, the household still has a wage.\n\nWe know how many women and how many men in each kind of household work, but not who lives with whom. So we take it that the one has nothing to do with the other. In a wider household we count one more grown-up. Who lives alone, or alone with children, has nobody else.\n\nThe number is rather too low, for two reasons: those who work often live with others who work, and a wider household can have more than two grown-ups.\n\nThe test\nFor couples with children Eurostat counts in how many one or both work. In 27 countries our guess is 1.6 points too low in the middle case, and at most 12 points.',
};
export const otherEarnerFilled: Method = {
  title: 'Does somebody else at home earn? Filled',
  explanation:
    'For this country we found no survey. We take the middle one of the places of the same income level in the same part of the world, or of the same income level anywhere where there are fewer than five.\n\nPlaces where more than half of the workers come from abroad, or of all people where nobody counts the workers, stay empty, such as Qatar and the Emirates: most of these workers live without their family.',
};
export const infantDeathsIncome: Method = {
  title: 'More babies die when income falls below its trend',
  explanation:
    "In 59 poorer countries, when GDP per head fell below its trend, more babies died in their first year, and girls far more than boys. We take the number of girls and of boys born in a year from the birth rate, the population and how many boys are born for each girl. For each 1% that GDP per head is below its trend, the study found 0.55 more deaths of every 1,000 girls and 0.21 more of every 1,000 boys.\n\nWhere fewer babies die than in the study\nThe surveys of the study were taken when about 8 of every 100 babies died before their first birthday. Today far fewer die in most of these countries. So we take the study's numbers in proportion: times the deaths of today over those of the study, never more than the study's numbers. The high end of the range keeps the study's numbers as they are.\n\nNo further than the study saw\nThe study's large falls of income averaged 5.9%. Beyond that we add no more deaths, which probably counts too few where income falls much further.\n\nWhat this is and is not\nIt is a link measured in surveys of mothers, not a trial, and it is for these 59 countries only. Births and deaths of babies are kept as they are today, although both are falling in most of these countries. Richer countries are left out: the study says nothing about them.",
};
export const weeksToMonths: Method = {
  title: 'From weeks to months',
  explanation:
    'The World Bank gives weeks of pay. A year has 52 weeks and 12 months, so a month is 52 / 12 weeks.\n\nWhat the table asks\nEvery country gets the same question, so that the answers can be compared: a cashier of 19 years in a food shop with 60 workers, in the largest city, who loses the job because the company needs fewer people. The answers come from local lawyers and officials.\n\nWhat it leaves out\nThe rules are those of 2019, the last year of this series. The numbers are the least that the law or a general agreement asks for. Many companies pay more, and people without a contract get nothing. In Bolivia, Oman, Tonga and Venezuela the law did not allow layoffs because a company needs fewer people, so they have no number here.',
};
export const unemploymentFromModelled: Method = {
  title: 'Unemployment rate from the two ILO modelled series',
  explanation:
    'The unemployment rate is one minus employment divided by the workforce, both aged 15 and over, both from the ILO modelled estimates of November 2026. Doing it this way keeps the rate consistent with the headcounts shown beside it.',
};
export const groupSplitOwn: Method = {
  title: 'Eight labour groups, country with its own occupation survey',
  explanation:
    "Step 1: Count by major group\nThe ILO publishes how many people work in each ISCO-08 major group (managers, professionals, technicians, clerks, service and sales, craft, machine operators, and a joint group of farm and elementary workers).\n\nStep 2: Split by the country's own survey\nInside each major group, the national labour-force survey (latest year since 2012 that covers at least 95% of workers) gives the more detailed two-digit occupations. Each two-digit occupation belongs to one of our eight groups (see data/taxonomy/occupations.csv), so the major-group headcount is spread over our groups by the survey shares.\n\nExample\nISCO major group 5 (service and sales) goes to Shops, food and hospitality (cooks, waiters, sellers) and to Care, health and teaching (care workers, police, fire fighters). Managers all become Executives, clerks all Office.\n\nStep 3: Shares\nShares are the group headcounts divided by total employment.\n\nWhy it is an estimate\nTwo sources are combined, and the survey year is not always 2025.",
};
export const groupSplitCluster: Method = {
  title: 'Eight labour groups, country without an occupation survey',
  explanation:
    "Same as the own-survey method, but the split inside each ISCO major group is the median of the splits of the surveyed countries in the same World Bank income level and ILO region (income level only, then all countries, when fewer than three are found). A survey that has nobody in a major group is left out there.\n\nFarm work\nThe ILO model joins farm workers (ISCO 6) with elementary workers (ISCO 9). For each surveyed country of the cluster we divide the share of farm workers in its survey by the share of agriculture (ISIC section A) in the ILO model. The median of these ratios, times the ILO model's agriculture headcount of this country, is its farming, capped at the joint group. The rest is divided between Shops, food and hospitality and Building, trades and transport by the cluster median.\n\nLimits\nNothing here is a measurement for this country.",
};
export const worldSum: Method = {
  title: 'World as the weighted sum of countries',
  explanation:
    "World group shares are the countries' group headcounts added up and divided by the added up employment. Countries without ILO modelled estimates are left out. The world headcounts of employment and workforce are the ILO published world totals (code X01).",
};
export const fillClusterMedian: Method = {
  title: 'Gap filled with the median of similar countries',
  explanation:
    'Where a country has no published value since 2012, or none that can be used (the note says why), we take the median of the published values of countries with the same World Bank income level and ILO region (income level alone, then all countries, when fewer than three are found).\n\nInformal work in rich countries\nFor informal work in rich countries we always take all rich countries, because the few in one region can be very unlike each other.\n\nLimits\nIt says nothing specific about this country and is shown as an estimate.',
};
export const longTermShare: Method = {
  title: 'Unemployed for a year or more',
  explanation:
    "National surveys ask the unemployed how long they have been without work. We divide those who say 12 months or more by all who gave a duration, so people whose duration is unknown don't count as short-term.\n\nWhich year\nWe take the latest year from 2012 to 2025, the year up to which we read all labour figures, in which the duration is known for at least half of the unemployed. A newer year is passed over when more than half is unknown, when the number for 12 months or more is missing, or when the parts add up to far more than the total. The note of the number then says which year and why.\n\nGaps\nWhere no year is left, the gap is filled from similar countries.",
};
export const sectorSplitOwn: Method = {
  title: 'Employment by kind of business, country with its own survey',
  explanation:
    "The ILO modelled estimates give employment in each ISIC section (A to U), and the country's own survey splits each section into our kinds of business.\n\nThe split\nMany of our 28 kinds of business are only part of a section (manufacturing has five, trade two, finance two and so on). The national labour-force survey, two-digit divisions, tells how each section divides into our kinds of business; the modelled section headcount is spread by those shares. Kinds of business that cover whole sections (farming, construction, education...) need no split.\n\nShares\nShares are the headcounts divided by total employment.",
};
export const sectorSplitCluster: Method = {
  title: 'Employment by kind of business, country without a usable survey',
  explanation:
    'Same as the own-survey method, but the split of each section into kinds of business is the median over surveyed countries of the same income level and region (income level alone, then all countries, when fewer than three are found).',
};
export const payByGroup: Method = {
  title: 'Pay of each labour group relative to all workers',
  explanation:
    'ILOSTAT publishes average monthly earnings of employees for each ISCO major group, and we average them over the pieces each of our groups is made of.\n\nHow the pieces are weighted\nOur groups are made of pieces of those major groups (for example care workers and shop workers are both in ISCO 5). For each group we average the earnings of the major groups it is made of, weighted by how many of its workers come from each (the split used for employment_by_group). Farm workers use skilled agricultural pay (ISCO 6), elementary pay (ISCO 9) where that is missing.\n\nThe ratio\nThe result is divided by the same calculation for all workers together, so 1 means average pay.\n\nLimits\nPay of employees only, not self-employed; inside a major group every part gets the same pay.',
};
export const payByGroupCluster: Method = {
  title: 'Pay ratios of a country without earnings by occupation',
  explanation:
    "The median pay ratio of each group in countries with the same World Bank income level and ILO region (income level only, then all countries, when fewer than three are found), rescaled so that the average over this country's own mix of groups is 1.",
};
export const averagePayFromCostRatio: Method = {
  title: 'Average yearly pay from the labour cost of a worker',
  explanation:
    "Where the ILO survey of employees' earnings is missing or looks partial (below half, or above the full labour cost per worker), pay is estimated in two steps.\n\nStep 1: Labour cost per worker\nLabour cost per worker = labour income share of GDP x GDP at market rates / all people working. This counts employers' contributions and the self-employed, so it is higher than pay.\n\nStep 2: From cost to pay\nIn countries where the survey earnings are between 0.5 and 1.0 times that cost, take the median ratio of pay to cost among countries with the same World Bank income level and ILO region (income level only, then all countries, when fewer than three). Pay = labour cost x that median ratio.",
};
export const groupBySector: Method = {
  title: 'Which labour groups work in each kind of business',
  explanation:
    "The national survey counts people by ISCO major group and by kind of business (ISIC division), and we divide each cell among our labour groups.\n\nWho goes where\nEach major group is made of parts that belong to different labour groups of ours (the country-wide split of employment_by_group tells how much). Farm, forest and fishing labourers are counted as farm workers, not as labourers in trades or services. Inside the survey cells we place them first in farming, care workers first in health, social care, education and government, trade workers and drivers first in building, transport and utilities, factory workers first in manufacturing and mining, shop and service workers first in shops, hotels, restaurants and personal services. Whatever is left is spread in proportion.\n\nLimits\nThe survey cannot see two-digit occupations, so this ordering is our assumption, not a measurement.\n\nSurveys that can't be used\nA table in which fewer than five of the ten major groups have people doesn't tell occupations apart, so an older survey is used: Bhutan's of 2025 puts nearly everybody into the armed forces, and we take 2024.",
};
export const groupBySectorCluster: Method = {
  title: 'Which labour groups work in each kind of business, country without a usable survey',
  explanation:
    "The median, over surveyed countries with the same World Bank income level and ILO region (income level only, then all countries, when fewer than three), of the share of each group in this kind of business, scaled to add to 1.\n\nWhich countries count\nOnly countries whose survey found people in this kind of business count: a survey that found nobody there says nothing about who works there. DR Congo's survey of 2012 puts everyone in transport into warehouses, so its transport and warehouses are filled this way too.",
};
export const occupationSplitOwn: Method = {
  title: "Occupations inside each labour group, from the country's own survey",
  explanation:
    'Each labour group is made of ISCO-08 two-digit occupations. The national survey says how many people work in each, so the group headcount (see employment_by_group) is spread over its occupations in the same proportions. Armed forces are left out. Shares are the occupation headcounts divided by total employment.',
};
export const occupationSplitCluster: Method = {
  title: 'Occupations inside each labour group, from similar countries',
  explanation:
    'Same as the own-survey method, but the within-group shares are the medians of surveyed countries of the same World Bank income level and ILO region (income level only, then all countries, when fewer than three), scaled to add to 1 within the group.',
};
export const exposureIscoMean: Method = {
  title: 'Exposure of an occupation to generative AI',
  explanation:
    'The ILO scored every task of every ISCO-08 four-digit occupation from 0 to 1 for how far generative AI could do it (a worker survey, expert input and an AI model).\n\nFrom tasks to our occupations\nThe score of an occupation is the mean of its task scores. Our occupations contain several four-digit occupations; their scores are averaged with equal weight, since no country publishes headcounts at that depth. 0 means no task can be done by AI, 1 all of them.\n\nWhat it is not\nThis is exposure to text, data and image work done by generative AI, not to robots, and exposure does not mean the job disappears: the ILO expects most exposed jobs to be changed, not removed.',
};
export const payShareByGroup: Method = {
  title: 'Share of all pay earned by each labour group',
  explanation:
    "Each group's share of workers (employment_by_group) times its pay relative to the average worker (pay_by_group), divided by the same sum over all groups.\n\nThe self-employed\nThe pay ratio comes from employee earnings, so the self-employed are counted at the pay of employees in their group.\n\nFarmers\nFarmers are the exception: most are own-account, so their ratio is capped at the value added per worker of agriculture relative to the whole economy, since they cannot earn more than their work produces. Where this cap bites, the farming share of pay is low and the share of the rest rises.",
};
export const gdpShareByGroup: Method = {
  title: 'Share of GDP that comes from each labour group',
  explanation:
    "For each kind of business the value added (share of GDP, sector_value_added) is handed to the labour groups that work there in proportion to their pay in that business: workers of the group in the business (group_by_sector) times the group's pay ratio (pay_by_group).\n\nFitting the table to the country\nBefore that, the table of who works in which business is fitted to the country's own numbers of people in each group (employment_by_group) and in each kind of business (employment_by_sector): its rows and columns are scaled in turn, 40 times, ending with the kinds of business. A business about which nothing is known starts with the mix of the whole country. Without it a country without a survey of its own would give managers the typical share of similar countries, even if it has few. A group that a survey doesn't find in a business stays out of it.\n\nFarmers\nSurveys also find farmers in other businesses, so their share could come out above what farming itself adds. As in the share of pay, farmers get at most the value added of agriculture, and the rest goes to the other groups in proportion. This matters most in the Democratic Republic of the Congo (9% instead of 54%) and in Laos (18% instead of 43%), where far more people call themselves farmers than work in farming.\n\nLimits\nProfits are therefore counted in proportion to pay, which probably understates the part of GDP that comes from managers and owners, and overstates it for low-paid groups. The shares are summed over businesses and scaled to 1 (value added of the listed businesses only, not taxes on products).",
};
export const oewsIscoMap: Method = {
  title: 'Pay and jobs of an occupation from US employer surveys',
  explanation:
    'The Bureau of Labor Statistics counts jobs and mean yearly pay for about 830 detailed US occupations (SOC 2018), which we carry to ISCO-08 and add up into our occupations.\n\nThe crosswalk\nIts official crosswalks turn each into ISCO-08 four-digit occupations (SOC 2018 to SOC 2010 to ISCO-08). A job that matches several ISCO occupations is split equally between them; a few grouped or new codes the crosswalk cannot reach take the ISCO codes of the occupations next to them.\n\nJobs and pay\nFor each of our occupations we add up the jobs and take the job-weighted mean pay of the ISCO occupations inside it. The pay ratio is that mean divided by the mean of all occupations.\n\nLimits\nThe survey counts employees of employers only, so self-employed people, farm owners and the military are missing or thin.',
};
export const payByOccupationUsSpread: Method = {
  title: 'Pay of an occupation where only the pay of its group is known',
  explanation:
    "Most countries publish earnings only for broad groups of occupations, so each occupation inside a group is estimated from how the occupations of that group compare in the United States.\n\nHow\nWe keep the country's own pay for each labour group. The Bureau of Labor Statistics publishes pay for hundreds of US occupations; the US relations are scaled so that the occupations of the group, weighted by the country's own jobs, average to exactly the country's group pay.\n\nLimits\nIt assumes that a nurse earns the same share of the care group's pay everywhere, which is probably least true in poor countries.",
};
export const detailSplitUs: Method = {
  title: 'Detailed jobs (nurses, lawyers, lorry drivers ...) where no country figure exists',
  explanation:
    "The share of a detailed job is the country's own share of the occupation it belongs to, times the share this job has inside that occupation in the United States (BLS OEWS jobs). It assumes the mix inside an occupation is the same everywhere, which is wrong for example for nurses against doctors in countries with few nurses.",
};
export const jobFindingFromLongTerm: Method = {
  title: 'Monthly chance of finding a job from how long people stay unemployed',
  explanation:
    'Where no source publishes how many unemployed people find a job each month, we use the share of the unemployed who have been without work for a year or more. Where that share is high, people find jobs slowly.\n\nThe fit\nFor the 35 countries with a published monthly rate we fitted a straight line between the logarithms of the two (correlation about -0.86) and used it for the others, limited to 0.5%-30% a month.\n\nLimits\nThe 35 are Europe, Turkey and the USA, so for poor countries with large informal work the estimate is an extrapolation and likely too low or too high in ways we cannot measure.',
};
export const consumptionShareByGroup: Method = {
  title: 'Share of household spending made by each labour group',
  explanation:
    "Each group's share of all pay is multiplied by how much of their income households at that pay level spend. Poorer groups spend more of what they earn, so their share of spending is a little above their share of pay.\n\nWhere the spending comes from\nIt is taken from the country's income bands: spending share divided by income share of the ten bands, read at the group's pay relative to the average.\n\nLimits\nGroups are not households: this treats a group's workers as if they lived in households of the same income, ignores savings of the rich beyond the band figures, and ignores income from other sources.\n\nFarm families\nFarm families live partly from other income, so where a spending survey measured consumption (World Bank PIP), the farming share is at least what the same number of poorest people spend in that survey; the rest is scaled down to fit.",
};
export const investmentShareByGroup: Method = {
  title: 'Share of investment that belongs to each labour group',
  explanation:
    "No source splits investment by kind of worker. We spread a country's investment like each group's share of GDP, meaning the work of the group is assumed to need new buildings, machines and software in proportion to the value it adds. This is an assumption, not a measurement; it ignores that some work needs far more capital than other work.",
};
export const detailPublishedCount: Method = {
  title: 'A detailed job from a published head count',
  explanation:
    'For doctors (World Bank, from WHO and OECD data) and primary and early-years teachers (World Bank, from UNESCO data) a count of people exists for most countries. The share is that count divided by all workers of the country (ILO modelled employment).\n\nTeachers\nPrimary and pre-primary teachers are counted apart, and we add the newest count of each. Where they are of two different years, the record names both and carries the newer one.\n\nWhat it replaces\nThe count replaces the estimate that spreads the occupation like the United States.\n\nLimits\nThe count is a density times population and covers licensed or practising doctors, which can include people who do not work as doctors.',
};
export const detailPublishedLowered: Method = {
  title: 'A published head count, lowered to fit',
  explanation:
    "We lowered the published count, so that it fits into the occupation above it, as the ILO counts it for the same country. A part can't be larger than the whole, but the count can be, for example because it includes people with a licence who do not work.\n\nHow much\nWhere the count, or doctors and nurses together, would be more than 90% of the occupation above, we lower it to 90%, doctors and nurses in the same proportion. The number is then our estimate.\n\nWhat we don't know\nWhich of the two sources is wrong, we don't know. The record names the published share and the lowered one.",
};
export const oewsArmed: Method = {
  title: 'Pay of the armed forces, from civilian technicians',
  explanation:
    "The US survey of employers leaves out the military, and we have no pay of soldiers to put in its place. The official crosswalk ties one civilian occupation, engineering technicians, also to the armed forces. We show their mean pay divided by the mean of all occupations. How far the pay of soldiers is from it, we don't know.",
};
export const detailPublishedNurses: Method = {
  title: 'Nurses from the published count of nursing and midwifery personnel (World Bank',
  explanation: ' from WHO and OECD data)',
};
export const incomeSourceByGroup: Method = {
  title: 'Where the income of each labour group comes from',
  explanation:
    'No source gives income by kind of work, so we read it from the income band of the country that matches the pay of each group. The bands show where income comes from (wages, self-employment, capital, benefits).\n\nHow\nFor each labour group we read the band whose income level matches the pay of the group (pay of the group against the average, income share of the band against an equal share). Between two bands the figures are blended and scaled to add to 1.\n\nLimits\nA group is not a household: the band is an average family at that level, which has other earners, pensioners and capital income.',
};
export const healthPayOecd: Method = {
  title: 'Pay of doctors and nurses from OECD Health Statistics',
  explanation:
    'The OECD publishes the yearly pay of employed general practitioners, specialist doctors and hospital nurses as a multiple of the average annual wage of the country. Doctors are the mean of general practitioners and specialists (or whichever is published); nurses are hospital nurses. The latest year since 2012 is used. The average wage is that of full-time employees, a little above the average pay of all workers, so the ratios are slightly low.',
};
export const healthPayRelation: Method = {
  title: 'Pay of doctors and nurses where the OECD has no figure',
  explanation:
    'In the countries where the OECD publishes pay for doctors or nurses, we divide it by the pay of all health professionals (the occupation they belong to). The median of this relation over countries of the same income level (or all, if fewer than three) is applied to the health professionals pay of the country. It assumes doctors and nurses stand to their group in the same way in countries of similar income.',
};
export const actualRentShare: Method = {
  title: 'Rent that tenants really pay',
  explanation:
    'Statisticians count a rent for people who live in their own home too, because they save it. Nobody pays that rent, so no landlord loses it. This is only the rent that tenants pay to somebody, divided by all that the households of this fifth spend, tenants and owners together.\n\nWhere it comes from\nThe household budget surveys: Eurostat for Europe, the Consumer Expenditure Survey in the US, the family surveys of Japan and Brazil.',
};
export const aiPreparednessFill: Method = {
  title: 'AI preparedness from similar countries',
  explanation:
    'The IMF gives no AI Preparedness Index for this country, so it takes the median of the countries with the same World Bank income level in the same ILO region (income level alone when fewer than three are found). It says nothing specific about this country.',
};
export const aiPreparednessWorld: Method = {
  title: 'AI preparedness of the whole world',
  explanation:
    'The world has no index of its own. This is the index at which the world as a whole starts with AI as far as all countries do together.\n\nHow it is made\nFor each country, its start against the US is worked out from its index (exp of the slope times its index less the US index). These starts are averaged, each country weighted by its workforce, and the average is turned back into an index. With the default slope the world starts at about a third of the US start. Countries without an IMF index count with their estimated one.',
};
export const lendingRateMean: Method = {
  title: 'Rate on new loans to companies',
  explanation:
    'The mean of the twelve months of 2025 of the rate euro-area banks charge companies on new loans, as the ECB publishes it for each country.',
};
export const bankLoansCompaniesEcb: Method = {
  title: 'Bank loans to companies against GDP',
  explanation:
    'What companies outside finance owe to banks at the end of 2025 (the United Kingdom: 2021), as the central bank or the office of statistics publishes it, divided by the GDP of the year.',
};
export const bankLoansCompaniesPart: Method = {
  title: 'Bank loans to companies, elsewhere in Europe',
  explanation:
    'All loans that companies outside finance owe, from the financial accounts, times the part of them that banks hold in the middle euro country. The rest is owed to other companies, to lenders abroad and to finance other than banks.',
};
export const bankLoansCompaniesCredit: Method = {
  title: 'Bank loans to companies, from all that banks lend',
  explanation:
    'The World Bank publishes how much banks lend to people and companies together. We take the part of it that companies owe in the middle one of the 29 countries that publish it: 43%. It runs from 18% to 76% there. All of them are European, so the guess is weaker elsewhere: in Brazil, whose own figure we quote, it would come out about one and a half times too high. Bonds and loans from abroad are not in it.',
};
export const companyCash: Method = {
  title: 'Cash of companies against GDP',
  explanation:
    'The currency and deposits that companies outside finance hold at the end of the year, divided by GDP of that year. It is the cash a company can spend before it must borrow or stop paying.',
};
export const dwellingsStock: Method = {
  title: 'Homes as years of GDP',
  explanation:
    'What all dwellings are worth after wear, without the land, divided by GDP of the same year, both in current prices.',
};
export const dwellingsWear: Method = {
  title: 'How fast homes wear out',
  explanation:
    'Each year, what was built in new homes and repairs less how much the stock of homes grew, as a share of the stock at the start of the year, all in prices of 2015; the mean of the years since 2011.',
};
export const banksFill: Method = {
  title: 'Countries without a figure',
  explanation:
    'The median of the countries in the same income group that have one. If fewer than three have one, the median of all.',
};
export const constructionShare: Method = {
  title: 'Who pays for building',
  explanation:
    "Builders work for four kinds of buyer: households that buy new homes, households that repair and improve the homes they have, businesses, and the state. Each buyer's share is its part of all building in a year.\n\nUnited States\nThe Census Bureau's value of construction put in place, added up over the twelve months. New homes are new single-family and multifamily homes, and improvements are the rest of private residential building. It leaves out maintenance and small repairs.\n\nUnited Kingdom\nONS construction output by sector, in current prices. It includes repair and maintenance.\n\nEurope\nEurostat investment in dwellings and in other buildings and structures. The state is the part built for public administration, education and health. Only investment is counted, so repairs paid as running costs are missing.",
};
export const constructionShareSplit: Method = {
  title: 'Who pays for building, where the source does not split it',
  explanation:
    'Europe\nEurostat does not split investment in dwellings into new homes and improvements. The split of the United States and the United Kingdom is used, the mean of their shares: 0.426 of building on homes is repairs and improvements.\n\nUnited Kingdom\nONS does not say who pays for infrastructure: roads, railways, water and power networks. Half goes to the state and half to business, since both build it.',
};
export const constructionShareFill: Method = {
  title: 'Who pays for building, for countries without a source',
  explanation:
    'Where no source was read, each share is the median of the measured countries of the same income level, and the four are scaled to add up to 1. Measured are the United States, the United Kingdom and 33 European countries. Poorer countries take the upper-middle median, so they surely get too small a share for the state and too large a share for homes.',
};
export const eatingOutCheap: Method = {
  title: 'Cheap places as a share of eating out',
  explanation:
    "Household surveys say how much each fifth of households spends at each kind of place to eat. The cheap part is fast food, take-away, snacks and canteens. The rest is restaurants with service at the table. Drinks are left out.\n\nHow it is made\nFor each fifth, cheap spending is divided by cheap and full-service spending together. The value is the mean of the last two survey years, so that one year's sample does not decide it. Both tenths of a fifth take the fifth's value.\n\nWhat it can't say\nThe US groups cafeterias and carry out with fast food, and the UK counts café meals as full service. So the two countries draw the line in slightly different places.",
};
export const eatingOutCheapFill: Method = {
  title: 'Cheap places as a share of eating out, for countries without a survey',
  explanation:
    'Only the United States and the United Kingdom publish eating out split by kind of place for each income group. Every other country takes the mean of the two for the same fifth. This is a stated rule, not a measurement. In both countries the poorest fifth spends a larger part of its eating out at cheap places than the richest fifth does, and the rule keeps that pattern. How far it holds in poorer countries, where eating out is more often street food, was not measured.',
};
export const spendingShareByBand: Method = {
  title: 'Shares of spending by kind and income group',
  explanation:
    "Household budget surveys say how each fifth of households, from the poorest to the richest, splits its spending. We group what they report into eleven kinds: food for home, eating out, travel and holidays, sport, culture and entertainment, paid care, housing, energy at home, repairs and upkeep of the home, everyday goods (clothes and shoes, medicines, drink and tobacco, cleaning goods, books), goods that can wait (cars, furniture, appliances, electronics, jewellery, sports equipment), and everything else.\n\nHow it is made\nEurope: Eurostat gives each fifth's spending on each group of goods and services, per thousand of its total, for 33 countries (the newest of 2020, 2015 and 2010). The groups of a kind are added up. Housing includes the rent that owners save by living in their own home.\n\nThe United States: the BLS survey of 2023 gives the money each fifth spends. Each kind is divided by all spending, leaving out insurance, pensions and gifts. Owners' housing here is what they pay (mortgage interest, taxes, repairs), not the rent they save, so their housing share is lower than in Europe. Paid care is household operations less other household expenses, that is child care and care of old people.\n\nBoth tenths of a fifth take the fifth's value. Everything else is the rest of the spending, so the eleven kinds add up to 1.\n\nUnited States\nThe BLS survey by fifth of income before taxes, 2023, from its published series. Spending is without insurance, pensions and gifts of money. Repairs and upkeep count only owners' homes, since what renters pay for upkeep is not shown apart.",
};
export const spendingShareFill: Method = {
  title: 'Shares of spending by kind, for countries without a survey',
  explanation:
    'Where no survey by income fifth was read, each share is the median of the measured countries of the same income level. The eleven medians are then scaled so that they add up to 1. Only European countries, the United States, Japan and Brazil were measured. Lower-middle and low income countries take the upper-middle median (Montenegro, North Macedonia, Serbia, Türkiye and Kosovo), so they surely get too small a share for food. The world takes the median of all measured countries.',
};
export const spendingShareSurveyEstimate: Method = {
  title: 'Shares of spending by kind, where a survey shows them only in part',
  explanation:
    'Japan and Brazil publish what households spend by income group, but in coarser groups than Europe.\n\nPaid care\nNeither survey shows paid care apart. It takes the median of the measured countries of the same income level, and the rest of the spending is that much smaller.\n\nBrazil\nThe survey gives seven classes of family income, not fifths. Each fifth of families takes the classes that fall in it, in order of income, weighted by their number of families. Families within a class are taken as alike, so the fifths are an estimate built from measured classes.\n\nJapan\nLeisure services include package tours and lodging, which are travel elsewhere. Owners count no housing cost, so the housing share is small. Cars are not shown apart from their running costs, so they stay in everything else, and televisions, computers and toys count as everyday goods: goods that can wait are too small for Japan.',
};
export const capitalPerValueAdded: Method = {
  title: 'Capital per value added, by kind of business',
  explanation:
    'All fixed assets of a NACE section, net of wear and at what it would cost to replace them, less the homes in it, divided by the value added of the section in the same year. Kinds of business that share a section get its ratio.\n\nWhy homes are left out\nHomes belong to households and to letting. Here capital is what businesses make things with.',
};
export const businessCapital: Method = {
  title: 'Capital of businesses and the state against GDP',
  explanation:
    'All fixed assets net of wear, less homes, at replacement cost, divided by GDP of the same year.',
};
export const capitalFill: Method = {
  title: 'Capital where it is not published',
  explanation:
    'The median of the measured countries in Europe and the OECD, for each kind of business. It is not scaled by the Penn World Table: across the measured countries its capital per GDP, which holds homes and is in prices of 2021, does not follow the capital of businesses at replacement cost (the measured ratio of the two runs from 0.16 to 0.81).',
};
export const contractLength: Method = {
  title: 'How long a job with an end date lasts',
  explanation:
    'Eurostat counts these jobs in groups, such as 6 to 11 months. We take the middle of each group. Less than a month counts as one month, and three years or more as four years.\n\nWhy not a plain average\nWe want to know how many of these jobs end in a month when nobody renews them. Of jobs that last two months, half end each month. Of jobs that last two years, one in 24 does. So we add up what ends in each group and turn it round. Short jobs count for more that way.\n\nWhat it can’t say\nMany people don’t know how long their job will last, in Spain about half, in Sweden and Norway a third. They are left out. Jobs that are renewed again and again count as short.',
};
export const crisisDemand: Method = {
  title: 'What was no longer bought in a crisis',
  explanation:
    'How much more or less of something was bought in a year than in the last year before the crisis, without price rises. We give it as a part of the GDP of that last year, so that all buyers can be compared.',
};
export const crisisIncome: Method = {
  title: 'What pay and profits did in a crisis',
  explanation: 'The sum of a year over the prices of GDP, against the last year before the crisis.',
};
export const crisisKinds: Method = {
  title: 'Kinds of business of an earlier year that are published together',
  explanation:
    'Two pairs of our kinds of business share one number in the accounts: hotels with restaurants, and law and accounting firms with other firms that give advice. So do new and repaired homes. We split the number of that year in the proportion of today.',
};
export const kindPayGroup: Method = {
  title: 'Kinds of business that are published only together',
  explanation:
    'Some accounts and surveys publish several of our kinds of business as one, for example hotels together with restaurants, or all factories. Then each of them gets the figure of the group. How they differ inside the group is not known from this source.',
};
export const kindPayWorld: Method = {
  title: 'The world: all countries together',
  explanation:
    'For pay we add up what this kind of business pays in every country and divide by all that it adds. For people who work for themselves we add up the people and divide by all who work in this kind of business. Countries with a guess count with their guess.',
};
export const highestOfSimilar: Method = {
  title: 'Where the law allowed no layoff for lack of work',
  explanation:
    'In a few countries a company was not allowed to let people go because it needs fewer of them, so the survey has no months of notice or severance pay. Letting go must then be dearer than where the law allows it and names a price. We take the highest figure among similar countries. What companies there really pay to part with people we do not know.',
};
export const payMedian: Method = {
  title: 'The middle pay against the average',
  explanation:
    'Line up all employees by their pay: the one in the middle has the median pay. We divide it by the average pay of the same survey and year. It is below one, because a few high salaries pull the average up. The self-employed are not in it.',
};
export const payTopTenth: Method = {
  title: 'Where the best paid tenth begins',
  explanation:
    'Pay follows the same pattern nearly everywhere: many people a little below the average and a few far above it. Its logarithm is close to a normal curve, so one number, its spread, describes all of it.\n\nWe take that spread from the median against the average, and read off the pay that one in ten employees exceeds. For 43 countries with such a survey the OECD publishes this pay against the median: half of them lie within 8% of ours.',
};
export const payMedianDecile: Method = {
  title: 'The middle pay from the pay of the best paid tenth',
  explanation:
    'No survey with both the median and the average was found. The OECD publishes how much more than the median the best paid tenth earns at least, for full-time employees.\n\nPay follows the same pattern nearly everywhere: many people a little below the average and a few far above it. Its logarithm is close to a normal curve, so one number, its spread, describes all of it. From the ratio of the OECD follows the spread, and from it the median against the average.',
};
export const payFromTenths: Method = {
  title: 'The middle pay and the best paid tenth from the shares of the tenths',
  explanation:
    'No survey of pay was found. The ILO estimates which share of all earnings from work goes to each tenth of people at work. A smooth curve through two neighbouring tenths gives the pay at the border between them: the fifth border is the median, the ninth is where the best paid tenth begins.\n\nThese tenths hold the self-employed too, so in poor countries they are wider than the pay of employees.',
};
export const paySpreadFill: Method = {
  title: 'The spread within an occupation, from similar countries',
  explanation:
    'In this country our figures for the average pay of each occupation already lie as far apart as all pay does by the survey, or nearly. That leaves no room for differences within an occupation, which exist everywhere. The fault is most likely in our pay by occupation, much of which is estimated.\n\nSo we take the middle value of the countries with the same income level, by the World Bank.',
};
export const paySpreadWithin: Method = {
  title: 'How far pay spreads within one occupation',
  explanation:
    'Two people in the same occupation do not earn the same. We know the average pay of each occupation and how many work in it. Pay follows the same pattern nearly everywhere: many people a little below the average and a few far above it. Its logarithm is close to a normal curve, so one number, its spread, describes all of it.\n\nWe give every occupation of a country the same spread around its own average, and choose it so that all occupations together have the Gini index of pay that the surveys publish. Where none is published, we take the Gini index that belongs to the median.',
};
export const povertyLine: Method = {
  title: 'The poverty line in dollars a year',
  explanation:
    "What counts as poor depends on where one lives. We use one rule for all countries, the World Bank's societal poverty line: 1.30 dollars a day plus half of what the person in the middle of the country lives on, and never less than 3 dollars a day. The dollars are international dollars of 2021, which buy the same everywhere.\n\nTo put it beside pay, we turn it into the country's own money with the price level of 2021, add how much prices have risen up to 2025 (IMF), and change it into US dollars at the average market rate of 2025.\n\nThe line is for one person, after taxes and with help from the state. Pay is before tax, and one pay often feeds several people: multiply the line by the number of people for each person at work (population over employment) to see what a worker must earn, on average, to keep a family out of poverty.",
};
export const povertyLineGdp: Method = {
  title: 'The poverty line where prices or the exchange rate cannot be used',
  explanation:
    "What counts as poor depends on where one lives. We use one rule for all countries, the World Bank's societal poverty line: 1.30 dollars a day plus half of what the person in the middle of the country lives on, and never less than 3 dollars a day. The dollars are international dollars of 2021, which buy the same everywhere.\n\nFor this country the rise of prices or the market exchange rate is missing, or still counts in the money from before a currency reform. So we turn the line into US dollars with the ratio of its GDP in dollars of today to its GDP in international dollars of 2021, which holds both at once but for all goods, not only what households buy.\n\nThe line is for one person, after taxes and with help from the state. Pay is before tax, and one pay often feeds several people: multiply the line by the number of people for each person at work (population over employment) to see what a worker must earn, on average, to keep a family out of poverty.",
};
export const robotExposureIsco: Method = {
  title: 'Exposure of an occupation to robots',
  explanation:
    "Anthropic rated every physical task of every US occupation in O*NET by where a robot shown today could do it: in a setting built for the machine, in a workplace kept in order for people, or anywhere. We add up the share of working time in tasks that a robot can do in any of these settings.\n\nTo our occupations\nThe European Commission's crosswalk links each US occupation to European ones, and those to ISCO-08 four-digit groups. Our occupations contain several such groups; their values are averaged with equal weight, as are the US occupations within a group, since no employment weights were used.",
};
export const robotExposureGroup: Method = {
  title: 'Robot exposure from similar work',
  explanation:
    'No US occupation matches this work. It takes the mean robot exposure of the measured occupations of its group, here the other farm work.',
};
export const jobsWorkplaceShare: Method = {
  title: 'Jobs where people work',
  explanation:
    'Some surveys count only the people who live in a country. Where many come from abroad to work, as in Singapore and Luxembourg, we count the jobs in the country instead: from the records of every work pass in Singapore, from the national accounts in Luxembourg. Each kind of business gets its jobs over all jobs.',
};
export const jobsWorkplaceSplit: Method = {
  title: 'Jobs where people work, split by the survey',
  explanation:
    'Where the count of jobs keeps kinds of business together, for example all factories in Singapore, we split the group as the survey does among the people who live there. In Singapore the foreign domestic workers, who work for households, are counted with households.',
};
export const shortTime: Method = {
  title: 'Shorter hours instead of layoffs, by law',
  explanation:
    'In many countries a company with too little to do may cut hours and keep its staff. The state then pays a part of the hours that nobody works. We read in each law how long this may last, what people get for such an hour and what the company still pays, as shares of the pay for an hour of work.\n\nWhat the company pays\nTwo things, kept apart because different people receive them: its part of what people get, and the contributions that it owes to the social insurances for idle hours. What the state gives back is taken off.\n\nBefore or after tax\nSome laws count pay before tax and tax what people get. Others count what is left after tax and tax nothing. Either way people keep about that share of what they usually have in the hand, so the app takes it from pay after tax.\n\nWhat is left out\nCompanies often add something by agreement with their staff. That isn’t law, so it isn’t in here. Where the law pays as much as when somebody is out of work, we take the unemployment benefit of that country.',
};
export const lawNotRead: Method = {
  title: 'Where we haven’t read the law on shorter hours',
  explanation:
    'We read the law, or a description of it, for 32 countries of Europe and seven others. For the rest we take it that a company can’t count on the state when it cuts hours. That is a guess: some of these countries may have such a law. In the simulation their companies then keep people only as long as that pays for the company itself.',
};
export const slumpMonths: Method = {
  title: 'How long a slump lasts in this country',
  explanation:
    'We follow what the country made each year since 1961. A slump begins when it makes less than in its best year before, and ends when it makes as much again. We divide the years in slumps by the number of slumps. A slump that isn’t over counts with its years so far.\n\nWhat it is for\nA company with too little to do has to guess how long that will last. We take it that it knows the past of its own country, and nothing about the future.\n\nWhat it can’t say\nYears are coarse: a slump of three months counts as a year or not at all. Wars and the end of a state count like any other slump.',
};
export const stateInvestment: Method = {
  title: 'What the state invests',
  explanation:
    'What general government invests in a year, from its own accounts, divided by the GDP of the same year. Where a country has no such accounts, it is all investment less what private owners invest.\n\nWhat the model does with it\nThe state builds and buys by its budget, not by what it sells. So the model takes the machines, software and arms of the state out of the investment that follows the sales of companies. Its buildings were apart already.',
};
export const worryMean12m: Method = {
  title: 'Worry about jobs over the last year',
  explanation:
    'The European Commission asks people each month whether unemployment will rise or fall over the next 12 months. The balance is those who say it will rise less those who say it will fall, of 100. We take the mean of the last 12 months, adjusted for the season, and divide by 100.',
};
export const machineImportShare: Method = {
  title: 'Share of machines and software bought from abroad',
  explanation:
    'Of all the software and computer services, computers and electronics, and machinery a country uses, in its businesses and in final use, the share made abroad. From the FIGARO tables of Eurostat, which follow each product from the country that makes it to the country that uses it.',
};
export const machineExportShare: Method = {
  title: 'Who makes the machines and software that others buy',
  explanation:
    'When a country buys software, computers or machines abroad, somebody there makes and sells them. From the FIGARO tables of Eurostat we add up what each country sells of these three to all other countries, and divide by what all countries sell to others. What a country makes for itself is not in it.\n\nThe numbers of all countries add up to one. Countries without a number are in neither table by name. The little they sell is counted with the others.',
};
export const machineExportSplit: Method = {
  title: 'Who makes the machines in the rest of the world',
  explanation:
    'FIGARO has 49 countries and puts all others together. Taiwan, Vietnam, Singapore and Malaysia are among those. We split what this rest sells by what each of its countries exports in the tables of the OECD. Trade between two countries of the rest is not in the total from FIGARO, so the rest is rather too small.',
};
export const machineImportFill: Method = {
  title: 'Machines from abroad where FIGARO has no table',
  explanation:
    'FIGARO covers 49 countries. For the others we take the middle value of the high-income FIGARO countries for a high-income country. FIGARO has one lower-middle-income country (India) and no low-income one, so all countries that are not high income get the middle value of the 12 middle-income FIGARO countries. Small countries buy more from abroad than large ones, so for a small poor country this is probably too low. It is a guess, marked as one.',
};
export const managedMoney: Method = {
  title: 'What a central bank steers',
  explanation:
    "The IMF looks at how each currency really moved, not at what the law says, and sorts countries by it. We take its table as it is.\n\nStabilised: the currency stayed within a narrow band for at least six months. Crawl-like: it followed a trend within a narrow band. Managed: neither, though the central bank acts. Floating: the market sets it, and the central bank steps in now and then.\n\nA note behind a country's name says which currency it follows in fact.",
};
export const loanRateFollows: Method = {
  title: 'How far loans follow the central bank',
  explanation:
    "We take the rate on loans and the central bank's rate of each month since 2014, and how much each changed over twelve months. The number says how many points the rate on loans moved for each point of the central bank.\n\nAt 1 banks pass everything on. Near 0 the central bank's rate changes little for people who borrow.\n\nIt is what happened, not a law of nature. Where loans follow after more than a year it comes out too low. Only countries whose central bank's rate moved by at least 2 points in that time have it.",
};
export const yieldFromQuarters: Method = {
  title: 'Yearly bond yield from the quarters published',
  explanation:
    'Where the OECD publishes no yearly average for the newest year, we take the mean of the quarterly averages it publishes for that year. When a quarter is missing, the note says so.',
};
export const yieldTurNewBorrowing: Method = {
  title: 'Türkiye: the cost of new state borrowing in place of a 10-year yield',
  explanation:
    'No source we could open publishes a 10-year bond yield for Türkiye. The Treasury publishes what its new borrowing in lira cost on average: 39.0% from January to October 2025, for borrowing that ran 33.9 months on average. We use that, marked estimated, because it is the rate the state pays on new debt, which is what the 10-year yield stands for here. Fixed-coupon lira borrowing cost 39.4%.',
};
export const migrantsByGroup: Method = {
  title: 'Workers from abroad in each kind of work',
  explanation:
    'Surveys of the labour force ask where people were born and whether they are citizens. The ILO publishes the answers by the ten large groups of occupations. Our kinds of work are cut differently, so for each country we take how many of its workers are in each smaller occupation that belongs to a kind of work, and give each the share from abroad of its large group.\n\nWhat it leaves out\nWithin a large group the share from abroad is taken as the same: among professionals it is not told apart for engineers and teachers. Where a country publishes no table of smaller occupations, the mix of all countries together is used.',
};
export const migrantsFill: Method = {
  title: 'Workers from abroad where no survey tells',
  explanation:
    'Where the ILO has no table, we start from what the UN counts for the country itself: the share of its people born abroad. People from abroad are more often of working age, so among workers the share is different; we take the middle value of that difference in the countries that have both, of the same income level where there are enough.\n\nKinds of work\nThe split over kinds of work follows similar countries: how much more often than others a worker there is from abroad in each kind of work, as odds. All odds are then moved by one common factor, so that the kinds of work together give back the share of all workers. Kuwait, Bahrain and Singapore count their workers without citizenship themselves; only the split is ours there. Saudi Arabia and Oman also publish occupations, which we use.\n\nWhat it leaves out\nWhere nearly all people from abroad come for a job and leave their families at home, the share among workers is higher than this says. For the Gulf states we therefore take only what they count themselves. The Emirates publish no such count that we could open, so they stay empty.',
};
export const migrantsPermits: Method = {
  title: 'Workers from abroad where the survey misses them',
  explanation:
    'Surveys of the labour force ask households. They miss many people who live in shared housing or came only lately. The state counts them another way: everybody from outside the EU needs a permit for work. In some countries there are more valid permits for work than the survey finds workers without citizenship, although that number also holds people from the EU, who need none. There we take the permits instead of the survey, and add the same missing people to the workers born abroad.\n\nKinds of work\nThe people in the survey stay in the kinds of work where it found them. The missing people are spread as workers without citizenship are in similar countries.\n\nWhat it leaves out\nWorkers from the EU, refugees, family members who work and people without papers come on top, so the share is more likely too low than too high. On the other side some permits belong to people who have left again.',
};
export const netMigrationRate: Method = {
  title: 'How many more people come than go, each year',
  explanation:
    'The UN estimates for each country how many more people arrive than leave in a year (World Population Prospects, as the World Bank publishes it). Single years swing with wars and crises, so we take the mean of 2015 to 2024 over the mean population. It is a net figure: a country where many come and many go shows little.',
};
export const migrantsHome: Method = {
  title: 'What people from abroad would have at home',
  explanation:
    'When people who came from abroad lose their job, they can stay and look for another or go home. For that we need to know what waits for them there.\n\nWe take the average pay and the share without a job in each country they were born in, and weigh them by how many come from there. Pay is counted twice: in dollars, and by what it buys at the prices there, in dollars as they buy in the USA. For the choice to go home the second one counts.\n\nWhat we fill\nFor about 45 countries, among them Syria, Eritrea and South Sudan, we have no pay or no share without a job. Their pay is what the country makes a head, times the middle ratio of pay to that in the countries of the same income level. The share without a job is the middle one of the same level.\n\nWhat it can not say\nMany did not come for the pay. In Turkey, Lebanon, Jordan and Uganda most people from abroad fled a war, and do not go back because a job is lost.\n\nBorn abroad is not the same as foreign. In Romania many of them are children of Romanians who came back from Italy or Spain, so the number there is high.\n\nIn poor countries few are counted as without a job, since nobody can afford it. The chance of a job looks better there than it is.',
};
export const inflationExpected: Method = {
  title: 'Inflation expected over the next six years',
  explanation:
    "How fast prices are expected to rise each year, on average, over the six years after the data. We take the IMF staff projections of consumer price inflation for 2026 to 2031 from the World Economic Outlook and average them the way prices add up. Where the IMF projects fewer years, we average those it gives. The state pays interest in money, while the model counts in today's prices, so this part of the interest only makes up for rising prices.",
};
export const monetaryRegime: Method = {
  title: 'Which kind of money policy a country has',
  explanation:
    'The IMF sorts every member by how its currency is held (from fixed to freely floating) and by what its central bank aims at. We read that table and give each country one of six kinds. It is dollarised where it has no money of its own. It is in a union where it shares a currency: the euro, the East Caribbean dollar or one of the two CFA francs. It is pegged where its currency is held to the US dollar, the euro or another currency. It uses a basket where its currency is steered against several (a fixed rate to several counts as pegged). It sets its own rate where the central bank targets inflation, or where the currency floats and nothing else is named, as in the United States and Switzerland. Everywhere else, where the central bank aims at the amount of money or names no anchor, it has none we can model. The anchor says to which currency a peg is held.',
};
export const unionGdpWeight: Method = {
  title: "A member's weight in its currency union",
  explanation:
    "A currency union has one central bank, which sets one rate for all its members. It looks at all of them together, so when only one member is hit, the rate moves by that member's weight. We take the weight as the member's GDP over the GDP of all members, in US dollars of the same year, from the World Bank.",
};
export const moneyHeldDown: Method = {
  title: 'Did the central bank keep its money from rising?',
  explanation:
    "A central bank can print its own money without end. So when its rate can hardly fall any further, it can still sell its money and buy that of others, and keep its own from rising. Some banks did, most didn't.\n\nWe say yes where the bank or the state itself said that it bought to stop the rise, and its own rate was at most half a percent all that time. We say no where the rate was that low for a year or longer and the bank bought less than one percent of GDP a year. Both limits are ours.\n\nWhere a bank bought more than that and we couldn't read why, or where the rate never was that low, there is no answer. Countries that tie their money to another, such as Denmark and Hong Kong, aren't here: they buy and sell to keep the tie.",
};
export const moneyHeldDownBought: Method = {
  title: 'How much it bought a year',
  explanation:
    "The foreign money that the central bank bought in the months in which it held its own money down, less what it sold, as a share of the country's GDP, for a year.\n\nMost countries publish it. For Switzerland we take the estimate of the IMF, which reads it from the reserves without the gains and losses in value.",
};
export const jobTiedStay: Method = {
  title: 'Who may stay only because of the job',
  explanation:
    'Many people from abroad may live in a country only as long as they work there. Others have settled, are from the EU or came with their family, and may stay without a job.\n\nEurope\nWe divide the valid permits for work by all workers without citizenship. People from the EU need no permit, so they are not among them. Where there are more permits than the survey finds workers, we take all.\n\nThe Gulf and Singapore\nThe law ties every worker from abroad to an employer, so we take all.\n\nThe United States\nWe take the adults among the temporary workers and their families. Husbands and wives without a job are still in it, so the share is rather too high.\n\nWhere we have not read the law, there is no number. That does not mean that everybody may stay.',
};
export const mustLeave: Method = {
  title: 'How long people from abroad may stay without a job',
  explanation:
    'The law gives a number of days after the job or the permit ends. We turn it into months of 30.4 days. In Singapore three kinds of permit have three limits, and we take the mean over all who hold one. In Kuwait we only know the longest time that the ministry may set.\n\nThis holds only for those who may stay because of their job. A country without a number is one whose law we have not read.',
};
export const mustLeaveEu: Method = {
  title: 'How long people with a permit for work may stay without a job in the EU',
  explanation:
    'A law of the EU says that a country may not take the permit away for three months without a job, or six when the person has had it for more than two years. We take the three months. Countries may allow longer, and we have not read their own laws. Denmark and Ireland are not bound by it.',
};
export const noncitizenAge: Method = {
  title: 'How old workers from abroad are',
  explanation:
    'Surveys give the ages of workers without citizenship in four wide bands. Within each band we take the mean age of all workers of the country, from bands of five years. Workers over 64 count as 68. Where no survey asks for citizenship, the mean age of all workers stands in.',
};
export const minimumToMiddle: Method = {
  title: 'The minimum wage against the pay in the middle',
  explanation:
    'The OECD publishes this for its members and some more, over the pay of full-time employees. Elsewhere we divide two tables of the ILO for the same year and the same money: the legal minimum for a month over the pay for a month of the employee in the middle.\n\nWhat to keep in mind\nThe ILO counts part-time employees too, so its middle pay is lower and the ratio higher than the one of the OECD would be. Many of these countries have several minimum wages, by region or kind of work, and the ILO gives one.\n\nWhat we left out\nCountries whose two amounts are in different money, whose minimum holds for some branches only, or whose ratio changed by more than a half from one survey to the next: 17 countries.',
};
export const capitalOutputRatio: Method = {
  title: 'How many years of output the capital stock is worth',
  explanation:
    "The Penn World Table values each country's machines, buildings, roads and other equipment, net of wear, and its GDP at the same prices. We divide one by the other.",
};
export const capitalScar: Method = {
  title: 'Fewer machines after a slump',
  explanation:
    "Each year a share of the capital stock wears out (depreciation_rate) and investment adds to it. When companies invest less in a slump, the stock ends up smaller and stays smaller for years after investment comes back. Output then falls by the stock's shortfall times the part of income that goes to capital, one minus labour_share.\n\nWhat else is already counted\nPeople who leave work for good (early_retirement and disabled_after_job_loss) and pay lost after a layoff (lasting_pay_loss) are the other lasting losses. Nothing is added for lower output per worker (productivity_scar is 0), because the best study we found sees none.",
};
export const jobFindingUsCps: Method = {
  title: 'Monthly job finding rate, United States',
  explanation:
    'Each month the survey counts how many people who were unemployed the month before now have a job. We divide that by the number unemployed the month before, and average the last twelve months.',
};
export const theftSum: Method = {
  title: 'Thefts, burglaries and robberies',
  explanation:
    'We add up the three kinds of property crime the police recorded in a year, each per 100,000 people.',
};
export const workingAgeDeathsFromAdultMortality: Method = {
  title: 'Yearly deaths among working-age people',
  explanation:
    'The UN gives the chance that a 15-year-old dies before 60. We take the average of men and women and spread that chance evenly over the 45 years, which gives the share who die in one year.',
};
export const savingsMonthsFindex: Method = {
  title: 'Months a household can get by, from the Findex survey',
  explanation:
    'Findex asks people how long their household could cover its expenses if it lost its main income: less than two weeks, about one month, about two months, or more than two months. We take the answer of the person in the middle, reading the four answers as 0 to half a month, half to one and a half, one and a half to two and a half, and two and a half to four months. This counts borrowing and help from family too, not only savings.',
};
export const savingsMonthsOecd: Method = {
  title: 'Months a household can live on its savings, from OECD wealth surveys',
  explanation:
    'The OECD publishes the share of people whose cash, deposits and securities would last less than 3 months, and less than 6 months, at the poverty line. We find where the person in the middle stands between those marks. The poverty line is half the middle income, so we halve the result to get months of typical spending.',
};
export const mortgageNplFromBankNpl: Method = {
  title: 'Mortgages in arrears, from all bad bank loans',
  explanation:
    'Where no mortgage figure is published, we take the share of all bank loans that have gone bad and scale it by how mortgages compare with all loans at European banks, where both are published. In Europe mortgages go bad less often than loans in general.',
};
export const officeLoansEba: Method = {
  title: 'Bank loans on commercial property, European banks',
  explanation:
    "The EBA publishes how much the large banks of each country lend on commercial property, such as offices and shops. We divide it by the country's yearly output. It counts what these banks lend abroad too, so financial centres look high.",
};
export const officeLoansFromBankCredit: Method = {
  title: 'Bank loans on commercial property, elsewhere',
  explanation:
    'Where nothing is published, we take what banks lend to companies and households as a share of yearly output and assume the same part of it is on commercial property as at the middle European bank system.',
};
export const officeVacancyNatural: Method = {
  title: 'Empty offices, what is normal',
  explanation:
    'Open figures on how many offices stand empty are rare, and the model starts from a country at rest. So we use the share that a market comes back to when nothing happens to it. A study of office markets in US cities in the 1980s found averages from 3.9% to 8.6%, depending on how it was worked out. We take the middle for every country but the United States. It says nothing about how empty offices are today, which after the move to home working is often much more.',
};
export const businessCrimeFromPolice: Method = {
  title: 'What theft costs firms, Germany',
  explanation:
    'The German police record the value of what is stolen. We add the theft from offices, factories and stores, from restaurants and hotels, from shops and from building sites, and divide by yearly output. Fraud, and theft that nobody reports, are not in it, so the full cost of crime to firms is higher.',
};
export const businessCrimeScaled: Method = {
  title: 'What theft costs firms, elsewhere',
  explanation:
    "We start from Germany's share and make it larger or smaller by how common recorded theft is compared with Germany, at most three times and at least a fifth. How much theft the police get to hear of differs between countries, so this is rough.",
};
export const insuredTheftFromPolice: Method = {
  title: 'What insurers pay for theft, Germany',
  explanation:
    'We add what the German police record as taken in break-ins into homes and as the value of stolen cars, and divide by yearly output. We have no open figure for what insurers pay, so we take this as what they pay. Not everything is insured and some cars are found again, so it is likely high.',
};
export const insuredTheftScaled: Method = {
  title: 'What insurers pay for theft, elsewhere',
  explanation:
    "We start from Germany's share and make it larger or smaller by how common recorded theft is compared with Germany, at most three times and at least a fifth.",
};
export const gapMedianPeers: Method = {
  title: 'Filling a gap from similar countries',
  explanation:
    'Where a country publishes no figure, we take the middle value of countries in the same World Bank region and income level. If fewer than three of those have one, we use all countries of the same income level, then all of the same region. The countries used are listed with the number.',
};
export const jobFindingQuarterToMonth: Method = {
  title: 'Monthly job finding rate from quarterly transitions',
  explanation:
    'Eurostat publishes the share of unemployed people who have a job three months later. We average the last four quarters and turn it into a chance per month, assuming the chance is the same in each of the three months.',
};
export const religionFactbookGroups: Method = {
  title: 'Religions from the Factbook in seven groups',
  explanation:
    'The CIA World Factbook lists the religions of each country in its own words, with a share of the people and the year of the count or estimate. We add its groups into the seven the app shows: Christian (all churches it names), Muslim, Buddhist, Hindu, Jewish, no religion, and other (all else, with unspecified and no answer).\n\nWhat we do not do\nWhere the Factbook names only some groups, the others have no figure, not zero, and we do not share out the rest. A group it gives as under 1% counts as half of that, and a range such as 81-90% as its middle. Where it gives subgroups inside a group, only the group counts.',
};
export const spendingBySector: Method = {
  title: 'What households cut first, by kind of business',
  explanation:
    'Households do not cut everything equally when they have less. We first find, for about twenty kinds of spending (food for home, restaurants, cars, rent, health and so on), how much each fell for each 1% fall of total household spending in real slumps: ten in Europe (EE 2007-2010 -18%, IE 2007-2012 -6.7%, EL 2008-2013 -24.5%, ES 2007-2013 -11.6%, IT 2007-2013 -7.4%, CY 2008-2013 -9.6%, LV 2007-2009 -21.4%, LT 2008-2010 -18.8%, PT 2010-2013 -8.7%, SI 2011-2013 -5.5%, RO 2008-2010 -11%, HR 2008-2014 -13.6%, HU 2006-2013 -9.9%, RS 2008-2014 -7.6%) and the United States in 2007-2009, measured against its trend of 2004-2007. For rich countries we take the middle of the European slumps and the US; for poorer ones the middle of four eastern European slumps (for the large kinds of spending only: food, alcohol and tobacco, clothes, furniture and appliances, health, cars, phone, education; for the others the rich figure stands in) together with a USDA comparison across 176 countries (2017 prices). Hotels leave out Europe, and restaurants the eastern slumps, where spending by foreign visitors held the figures up. The range for poorer countries reaches the rich figure, because a comparison across countries cannot show how a slump differs from slow growth. Then each of our kinds of business gets the mix of spending it sells to households: restaurants get restaurant spending, shops a share of all goods in proportion to what households spend on them (USDA budget shares), and so on. Where households buy hardly anything directly (mining, wholesale aside, law firms, government) the number is 1. The engine rescales the numbers so that total spending stays what it is, so only the differences matter. The mixes are our judgement; the slump figures are measured.',
};
export const taxStepsLaw: Method = {
  title: 'The steps of income tax, as the law writes them',
  explanation:
    'The law says from which income on which share is taxed. We divide those limits by average pay, so that countries can be compared, and add the usual local income tax where there is one.\n\nWhat stays free of tax depends on allowances and credits that every country writes in its own way. We put them into one amount, chosen so that a person with average pay pays exactly what the OECD publishes. As a test we compare the tax at 67, 133 and 167% of average pay: where one is more than 1.5% of pay off, we use another way.\n\nWhat to keep in mind\nThe steps hold for a person without a partner or children, who earns only pay. They are the rules of 2025. Average pay is the one of the OECD: full-time employees in the private economy.',
};
export const taxStepsPaid: Method = {
  title: 'Steps from what people really pay',
  explanation:
    'In some countries credits shrink as pay rises, or some pay is taxed at a lower rate. Then the bare steps of the law give a wrong tax.\n\nThe OECD publishes what is paid at 67, 100, 133 and 167% of average pay. Between two of these levels we take one rate: what is paid more, over what is earned more. Below the lowest level we take one rate, from the amount that the law leaves free. Nothing published tests that part. Above the highest level the steps of the law go on, moved by what was paid beside them, such as a regional tax.\n\nWhat to keep in mind\nThe steps hold for a person without a partner or children, who earns only pay. They are the rules of 2025. Average pay is the one of the OECD: full-time employees in the private economy.',
};
export const contributionSteps: Method = {
  title: 'Social contributions and their ceiling',
  explanation:
    'The law says which share of pay goes to pensions, health and unemployment insurance, and often up to which pay. We divide the limits by average pay. A last step with the rate 0 is the ceiling: no more is paid on pay above it.\n\nThe table gives some limits for a week, a month or a year without saying so. We take the one that gives back the rates that the OECD publishes at four levels of pay, to within 0.3% of pay. Where the table leaves out a small part, we raise or lower all rates by the same factor, by a tenth at most, and the record says so.\n\nWhat to keep in mind\nThe steps hold for a person without a partner or children, who earns only pay. They are the rules of 2025. Average pay is the one of the OECD: full-time employees in the private economy.',
};
export const taxAveragePay: Method = {
  title: 'The average pay behind the tax steps',
  explanation:
    'The limits of the tax steps are multiples of this pay. It is what the OECD counts as the pay of an average worker: full-time, in the private economy. We turn it into dollars at the average market rate of the year.\n\nIt is not the average pay of all employees, which counts part-time work and the state too. To use the steps for somebody, divide their pay by this one.',
};
export const trendGrowth: Method = {
  title: 'How fast an economy grows in a normal year',
  explanation:
    'The IMF forecasts each economy five years ahead. By then a slump or a boom of today has passed, so the last years show what it holds for normal. We take the middle one of the last three years, since a new gas field or mine can lift a single year.\n\nPrices are those of everything the country makes. Growth with prices is both together.\n\nWhat to keep in mind\nThis is a forecast of the IMF, made without a large shock from AI.',
};
export const assistancePoorestPeers: Method = {
  title: 'Basic income support outside the OECD model',
  explanation:
    'Outside the countries the OECD models, we take the middle amount of the five poorest countries it does model. Their schemes pay little or nothing to a single adult.',
};
export const assistanceNone: Method = {
  title: 'No basic income support',
  explanation:
    'Where social assistance reaches fewer than 5 in 100 vulnerable people, we treat the country as having no scheme for adults of working age.',
};
export const assistanceCoverageSplit: Method = {
  title: 'Basic income support where the ILO counts it as an unemployment benefit',
  explanation:
    'In some countries the ILO counts everyone out of work who gets money, from unemployment insurance or from means-tested support, as getting an unemployment benefit. We know how many get insurance from the national agency. The others counted by the ILO get support, so we take the ILO share minus the insurance share, as a share of those without insurance. Where that reaches everyone, it is an upper bound: offices count people the survey does not count as unemployed. Then we take the middle of 66% (take-up measured in France) and 100%: 83%.',
};
export const assistanceCoverage: Method = {
  title: 'Who really gets basic income support',
  explanation:
    'The ILO reports how many vulnerable people social assistance reaches. We multiply by the share of eligible people who claim it, 66% in France, the best measured case we read. Those who do not qualify because a partner earns or they have savings are not taken out, so the figure is on the high side. For the countries where the ILO has no figure (26 of them) we take the middle reach of the countries that have a scheme.',
};
export const taxLaws: Method = {
  title: 'The steps of income tax, read in the law',
  explanation:
    'The law says from which income on which share is taxed, and what stays free of tax. We work out the tax at every pay by these rules, for a person without a partner or children who earns only pay, and write down from which pay on one more unit of money is taxed at which rate.\n\nThe steps count pay before contributions\nMost laws tax only what is left after social contributions. We turn that around: where 35% goes to contributions and the tax is 10% of the rest, a step has 6.5%. So the steps can be laid over pay as it stands in the contract. They are multiples of average pay.\n\nA rate that falls again\nSome laws take the free amount away while pay rises. In that stretch one more unit of money is taxed higher than above it. That is the law, not a mistake.\n\nThe script stops where the steps give another tax than the law, anywhere from a quarter of average pay to four times as much.',
};
export const temporaryByGroup: Method = {
  title: 'Jobs with an end date, by kind of work, Europe',
  explanation:
    'Eurostat counts employees with an end date in nine large occupation groups. We divide them by all workers there, the self-employed among them, and put the occupations together to our groups, weighted by how many people of each work in the country.\n\nSmall numbers\nWhere Eurostat hides a number because too few people were asked, we take what is left of the total and spread it over the hidden occupations.',
};
export const temporaryByBranch: Method = {
  title: 'Jobs with an end date, by kind of work, outside Europe',
  explanation:
    'The ILO has them by branch, not by occupation. A group gets the shares of the branches in which its people work. Then we add what occupations change within a branch, as seen in 13 European countries that have both tables: a manager in a hotel has an end date less often than a waiter. One common factor makes all groups together give back the share of all employees. At last we multiply by the share of employees among the workers of the group.\n\nWhich total\nWhere the OECD has the country, its share of all employees is used: it asks for contracts with an end date. The ILO takes what each survey calls temporary, which in Australia and Japan is far more.\n\nHow good it is\nWe worked out each of those European countries from the others. The groups were 5.5 points off, against 6.1 when everybody is treated alike.',
};
export const temporaryFill: Method = {
  title: 'Jobs with an end date, by kind of work, where only one number is known',
  explanation:
    'For these countries only the share of all employees is published. We spread it over the groups as in the middle one of 82 countries outside Europe with branches, and one common factor makes the groups give back the share of all employees.',
};
export const travelShareGdp: Method = {
  title: 'Travel spending as a share of GDP',
  explanation:
    "The IMF balance of payments counts, in US dollars, what visitors from abroad spend in a country on lodging, food, local transport, shopping and the like (travel credit), and what the country's own people spend when they travel abroad (travel debit). Fares for flights and ships to and from the country are not included: they are counted as transport. We divide by the country's GDP in US dollars of the same year from the World Bank and take the newest year that both publish. Travel credit includes students and patients from abroad and the purchases of short-term foreign workers, so it is a little more than tourism alone.",
};
export const customsUsa: Method = {
  title: 'American customs today',
  explanation:
    'The United States raised its customs in 2025 and changed them several times since. Tables of rates are too old for that. So we take the customs that were counted at the border in one month and divide them by what the goods were worth.',
};
export const wealthByAsset: Method = {
  title: 'What households own by kind of asset',
  explanation:
    "We add up what all households of a country hold in six kinds of assets and give each as a share of the six together. Listed shares and investment funds; shares in companies that are not listed and other equity, such as in a family firm; homes with their land; bank deposits and cash; bonds; and life insurance and pensions. Debts are not taken off: a mortgage does not lower the share of housing. Cars, furniture, loans made to others and other small items are left out. For Europe, financial assets come from Eurostat's financial accounts and homes from its balance sheets of non-financial assets, of the same year. For the United States, everything comes from the Federal Reserve's Distributional Financial Accounts.",
};
export const equityShareByBand: Method = {
  title: 'Share of households that own shares in each tenth of income',
  explanation:
    "From the Survey of Consumer Finances 2022, families are ranked by their usual income and cut into ten groups of equal weight. In each group we count the families that own any shares, directly, in funds, or in retirement and managed accounts (the survey's own flag HEQUITY), using the survey weights. The survey file holds each family five times, as five imputations; counting all five with their weights gives the survey's own estimate, and a share does not depend on how the weights are scaled.",
};
export const workplaceSize: Method = {
  title: 'How many people work together',
  explanation:
    "Of all who work outside farming and the state, the shares in places with 1 to 9, 10 to 49, and 50 or more people.\n\nA machine or a program has a price to set up that hardly depends on how many use it. Spread over many people it is cheap, for a shop with two it isn't. So the size decides who buys first.\n\nIn Europe, the USA and a few more countries the size is that of the whole company. Elsewhere workers were asked for the size of the place where they work, so a branch of a large company can count as small.",
};
export const workplaceSizeSplit: Method = {
  title: 'How many people work together, with one band split',
  explanation:
    'Some surveys only tell places with 1 to 4, 5 to 49, and 50 or more people. We divide the band from 5 to 49 at ten people, as it is in the middle one of the countries that tell both parts: 40% of it goes to the small places.',
};
export const taiwanFromPeers: Method = {
  title: 'Taiwan from similar economies',
  explanation:
    'Where we found no free figure for Taiwan, we take the middle value of Korea, Japan, Singapore and Hong Kong, rich East Asian economies like it.',
};
export const worldWeightedMean: Method = {
  title: 'The world from its countries',
  explanation:
    'For the world as a whole we average the countries that have the number. Big countries count more: by people at work for job and pay figures, by population for crime, savings and trust, by output for money figures.',
};
