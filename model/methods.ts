/** How numbers of ours were made, once each. */
import type { Method } from './kit/number';

export const loansForeignMoney: Method = {
  id: 'm_loans_foreign_money',
  title: 'Loans in foreign money',
  explanation:
    "Loans of banks to borrowers in the country, in any money but its own, over all their loans to the same borrowers.\n\nWhen the currency falls, these debts grow in the borrower's own money while the income stays as it is.",
  formula: 'loans in foreign money / all loans',
  inputs: [],
  maths: {
    tex: String.raw`f = \dfrac{L^{f}}{L}`,
    where: [
      'f: share in foreign money [loans_in_foreign_currency_by_borrower]',
      'L^f: loans in foreign money',
      'L: all loans of the same borrowers',
    ],
  },
};
export const loansForeignMoneyFilled: Method = {
  id: 'm_loans_foreign_money_filled',
  title: 'Loans in foreign money, filled in for companies',
  explanation:
    "For countries outside the ECB's statistics nobody publishes who borrowed. The IMF has the share of foreign money in all loans of the banks. We take it for companies, since in the 28 countries where we know who borrowed, people have at most 6% of their loans in foreign money.\n\nThe true share of companies can be higher: in Romania and Poland it is, because loans to people are in the IMF's number and are almost all in the country's own money.\n\nThe IMF's share counts loans to borrowers abroad too. So we leave out a country whose lending abroad is more than twice its loans in foreign money: there the number tells us about foreigners. We also leave out countries that use another country's money, those that report exactly 0, and those whose lending abroad we don't know.\n\nFor people we fill in nothing.",
  formula:
    'the share of all loans, where lending abroad is at most twice the loans in foreign money',
  inputs: ['foreign_assets_share_gdp'],
  maths: {
    tex: String.raw`f = f_{\text{all}}`,
    where: [
      'f: share for companies [loans_in_foreign_currency_by_borrower]',
      'f_all: share of foreign money in all loans of the banks',
    ],
  },
};
export const homeLoansMoving: Method = {
  id: 'm_home_loans_moving',
  title: 'New home loans whose rate moves',
  explanation:
    'Of the home loans made in the last twelve months, the share whose rate can change within a year. We take the mean of the months.\n\nIt says how fast a rise of the rate reaches those who bought a home lately. Loans made earlier can have other terms.',
  formula: 'mean of the last 12 months',
  inputs: [],
  maths: {
    tex: String.raw`m = \dfrac{1}{n} \sum_{t=1}^{n} m_t`,
    where: [
      'm: share of new home loans whose rate moves [home_loans_moving_rate]',
      'm_t: the same in month t',
      'n: number of months, at most 12',
    ],
  },
};
export const reservesWb: Method = {
  id: 'm_reserves_wb',
  title: "The central bank's reserves",
  explanation:
    'Foreign money and gold that the central bank holds, over GDP of the same year. Taken from the World Bank where the IMF has no list of what a country owns abroad.',
  formula: 'reserves / GDP',
  inputs: ['gdp'],
  maths: {
    tex: String.raw`r = \dfrac{R}{Y}`,
    where: [
      'r: reserves as a share of GDP [foreign_assets_share_gdp]',
      'R: reserves in dollars',
      'Y: GDP in dollars [gdp]',
    ],
  },
};
export const shortDebtAbroad: Method = {
  id: 'm_short_debt_abroad',
  title: 'Debt abroad that falls due within a year',
  explanation:
    "What the state, banks and companies owe abroad and must pay back within a year, over GDP. If lenders abroad stop renewing it, this is what the country must find in foreign money.\n\nIt counts debt that was made for a year or less. Longer debt that happens to end this year isn't in it. Where a country reports nothing there is no number, which doesn't mean that it owes nothing.",
  formula: 'short-term debt abroad / GDP',
  inputs: ['gdp'],
  maths: {
    tex: String.raw`s = \dfrac{D}{Y}`,
    where: [
      's: debt abroad due within a year, as a share of GDP [short_debt_abroad_share_gdp]',
      'D: that debt in dollars',
      'Y: GDP in dollars [gdp]',
    ],
  },
};
export const benefitLaws: Method = {
  id: 'm_benefit_laws',
  title: 'What the law pays those who lose their job',
  explanation:
    'We read the law, or the page of the office that pays. Many laws pay more or longer to some than to others, so we always take the same person, the one of the OECD table: single, without children, with average pay, insured for 20 to 25 years, younger than 50, laid off by the employer and claiming for the first time. The note says what somebody gets after five years, where that is less.\n\nWhere a limit decides\nMany laws name a share of the pay and a highest sum. Where the pay of the average employee is above the limit, we divide the highest sum by that pay. Such a rate is ours and marked as estimated, because pay and limit are often of different years.\n\nBefore or after deductions\nThe laws count the pay before taxes and contributions, the OECD what is left after them. Our shares are therefore rather low beside those of the OECD.\n\nMonths\nBenefits that change from week to week are turned into the mean of each month. As with the OECD, the days one waits for the first payment are left out. The rate is that of the second month. The number of months counts those that still pay at least 90% of it.',
  formula:
    'rate = min(share x pay, highest sum) / pay; months = max{ m : rate(m) >= 0.9 x rate(2) }',
  inputs: [
    'average pay of employees and minimum wage in local money, ILOSTAT EAR_EMTA_SEX_ECO_CUR_NB_A and EAR_INEE_NOC_NB_A',
  ],
  maths: {
    tex: String.raw`r = \dfrac{\min(s\,p,\; c)}{p}, \quad n = \max\{\, m : r_m \ge 0.9\, r_2 \,\}`,
    where: [
      'r: share of the old pay that is paid',
      's: share named in the law',
      'p: average pay',
      'c: highest sum in the law',
      'n: months that benefits last',
      'r_m: the share paid in month m',
    ],
  },
};
export const benefitStepsOecd: Method = {
  id: 'm_benefit_steps_oecd',
  title: 'Unemployment benefits month by month',
  explanation:
    'The OECD works out from the rules of each country what is left of the pay after tax in each month without work, up to month 60. We write down each month in which that share changes. It is for a single person without children who earned the average wage. Social assistance is left out, because it is a fact of its own.',
  formula: 'steps = { (m, rate(m)) : rate(m) differs from rate(m - 1) }',
  inputs: ['OECD DF_NRR'],
  maths: {
    tex: String.raw`\{\, (m, r_m) : r_m \ne r_{m-1} \,\}`,
    where: [
      'm: month without work',
      'r_m: the share of the old pay after tax that is paid in month m',
    ],
  },
};
export const budgetRules: Method = {
  id: 'm_budget_rules',
  title: "What limits a state's budget",
  explanation:
    "We read the law, or an official report on it, and write down its numbers as shares of GDP or as years. The words stand in each record.\n\nA country can have a rule of its own and one of a union of countries. We keep both, because which one binds first can change.\n\nFour answers are kept apart. A rule with a number that we read. A rule without a number for debt or deficit. A rule on the IMF's list of 2021 whose number we have not read. And no answer: the country is not on that list, which does not prove that it has no rule.\n\nA rule on paper is not a rule that is kept. Many of these limits are passed today.",
  formula: 'the number in the text of the rule',
  inputs: [],
  maths: {
    tex: String.raw`x = x_{\text{law}}`,
    where: ['x: the limit', 'x_law: the number in the text of the rule'],
  },
};
export const cohortDisplacedPerYear: Method = {
  id: 'm_cohort_displaced_per_year',
  title: 'How often a cohort loses jobs in layoffs, against all workers',
  explanation:
    'Every two years the US Current Population Survey asks everyone aged 20 or more whether they lost a job in the last three years because their workplace closed, there was not enough work or their position was abolished. We count those people by the occupation of the job they lost, using the survey weights, and divide by the number of people working in that occupation in the same month, then by three for one year. Four surveys (2020 to 2026) are pooled. The number shown is that rate divided by the rate of all workers, so 2 means twice as often as the average worker.',
  formula:
    'displaced_per_year = [sum PWSUPWGT of displaced from cohort / sum PWCMPWGT of employed in cohort / 3] / [same for all workers]',
  inputs: ['cps_dws_2020', 'cps_dws_2022', 'cps_dws_2024', 'cps_dws_2026'],
  maths: {
    tex: String.raw`d = \dfrac{D_c / (3\,E_c)}{D / (3\,E)}`,
    where: [
      'd: displaced per year, against all workers',
      'D_c: people of the cohort who lost a job in the three years, weighted',
      'E_c: people of the cohort with a job, weighted',
      'D, E: the same for all workers',
    ],
  },
};
export const cohortFromCps: Method = {
  id: 'm_cohort_from_cps',
  title: 'A cohort counted in the US monthly labour survey',
  explanation:
    'People at work in the January surveys of 2020, 2022, 2024 and 2026 are sorted into cohorts by the occupation of their main job. The Census occupation code is turned into the standard US code (SOC 2018), then into the international one (ISCO-08) with the crosswalks of the US Bureau of Labor Statistics, then into our occupations and cohorts. A code that fits several occupations is shared equally. The share or median is weighted with the survey weights.',
  formula: 'value = weighted share or median over employed people of the cohort',
  inputs: ['cps_dws_2026', 'census_occ_2018', 'bls_soc_crosswalks'],
  maths: {
    tex: String.raw`x_c = \operatorname{mean}_{i \in c} w_i\, x_i \;\text{ or }\; \operatorname{median}_{i \in c} x_i`,
    where: [
      'x_c: the value of the cohort',
      'x_i: the value of employed person i',
      'w_i: the survey weight of that person',
      'c: the people with a job in the cohort',
    ],
  },
};
export const cohortFromScfClass: Method = {
  id: 'm_cohort_from_scf_class',
  title: 'Savings, home loans and shares, from three broad classes of work',
  explanation:
    'The Federal Reserve survey of family finances publishes the occupation of the head of the family in only three classes: managerial or professional; technical, sales or services; and other work with the hands. We take families whose head works for someone else and is 25 to 64, and work out the figure for each class. Each cohort gets the figure of the class most of its people belong to, so all cohorts of a class show the same number. This is an estimate: inside a class, software developers and teachers surely differ, but the public data cannot show it.',
  formula: 'value(cohort) = value(SCF class of the cohort)',
  inputs: ['fed_scf_2025'],
  maths: {
    tex: String.raw`x_c = x_{k(c)}`,
    where: [
      'x_c: the value of the cohort',
      'k(c): the class of the US Survey of Consumer Finances that the cohort belongs to',
    ],
  },
};
export const netCommodityExports: Method = {
  id: 'm_net_commodity_exports',
  title: 'What a country sells abroad of fuel, ores or food, less what it buys',
  explanation:
    "The World Bank publishes how much of a country's goods sold abroad are fuel, ores and metals or food, and the same for what it buys. We multiply each share by the value of goods sold and bought and divide the difference by GDP. A country that sells more than it buys loses when the price falls; one that buys more gains.",
  formula:
    'net_commodity_exports_gdp = (export_share x goods_exports - import_share x goods_imports) / gdp',
  inputs: [
    'TX.VAL.FUEL.ZS.UN',
    'TM.VAL.FUEL.ZS.UN',
    'TX.VAL.MMTL.ZS.UN',
    'TM.VAL.MMTL.ZS.UN',
    'TX.VAL.FOOD.ZS.UN',
    'TM.VAL.FOOD.ZS.UN',
    'TX.VAL.MRCH.CD.WT',
    'TM.VAL.MRCH.CD.WT',
    'NY.GDP.MKTP.CD',
  ],
  maths: {
    tex: String.raw`n = \dfrac{x\, X - m\, M}{Y}`,
    where: [
      'n: net exports of raw goods as a share of GDP [net_commodity_exports_gdp]',
      'x: the share of raw goods in goods exports [export_share]',
      'X: goods exports [goods_exports]',
      'm: their share in goods imports [import_share]',
      'M: goods imports [goods_imports]',
      'Y: GDP [gdp]',
    ],
  },
};
export const commodityPriceIncome: Method = {
  id: 'm_commodity_price_income',
  title: 'What a fall in world prices of fuel, ores and food does to a country',
  explanation:
    'When the world makes less than it would have, oil, gas and coal get cheaper by about 8 times as much in percent, ores and metals by about 5 times and food by about 1.5 times. A country gains or loses that change in price on what it sells abroad less what it buys, at the amounts it still trades. What it sells less is already counted with its exports, so only the price is added here.\n\nThe state\nWhere the state lives from oil, gas or mining, its income from them falls at least as much as the price.',
  formula:
    'income_change_gdp = sum over kinds of net_commodity_exports_gdp x price_elasticity x world_output_gap; state_resource_income_change = resource_revenue_price_pass x energy_price_change',
  inputs: [
    'energy_price_world_demand',
    'metal_price_world_demand',
    'food_price_world_demand',
    'resource_revenue_price_pass',
    'net_fuel_exports_gdp',
    'net_metal_exports_gdp',
    'net_food_exports_gdp',
    'resource_share_revenue',
  ],
  maths: {
    tex: String.raw`\begin{aligned} \Delta y &= \sum_k n_k\, \varepsilon_k\, g \\ \Delta R &= \phi\, \Delta p \end{aligned}`,
    where: [
      'Δy: the change of income from raw goods, as a share of GDP [income_change_gdp]',
      'n_k: net exports of kind k as a share of GDP [net_commodity_exports_gdp]',
      'ε_k: how its price answers the world economy [price_elasticity]',
      'g: the gap of world output [world_output_gap]',
      "ΔR: the change of the state's income from resources [state_resource_income_change]",
      'φ: how much of a price change reaches it [resource_revenue_price_pass]',
      'Δp: the change of energy prices [energy_price_change]',
    ],
  },
};
export const lossLawSilent: Method = {
  id: 'm_loss_law_silent',
  title: 'What the law leaves unsaid',
  explanation:
    'The law names a number of years but no share of the profit, or it carries a loss on to later years without naming a last one. We read that as no limit. It is our reading of the text, not a sentence in it.',
  formula: '',
  inputs: [],
};
export const companyDebtFill: Method = {
  id: 'm_company_debt_fill',
  title: 'Company debt for countries without a figure',
  explanation:
    'Where the IMF Global Debt Database has no figure, we start from what banks lend to people and companies in that country (World Bank) and take the part that goes to companies as in the measured countries of the same income level (median ratio of company debt to bank credit). Where the World Bank has no bank credit either, we take the median company debt of that income level. Company debt also includes bonds, which poorer countries seldom issue, so this is a rough guess.',
  formula:
    'company_debt = bank credit to the private sector x median(company_debt / bank credit) over measured countries of the same income level; else median company_debt of that level',
  inputs: ['company_debt, World Bank FS.AST.PRVT.GD.ZS'],
  maths: {
    tex: String.raw`\begin{aligned} K &= B \times \operatorname{median}\left(\tfrac{K}{B}\right) \\ &\text{else } \operatorname{median}(K) \end{aligned}`,
    where: [
      'K: company debt',
      'B: bank credit to the private sector',
      'median: over measured countries of the same income level',
    ],
  },
};
export const companyLoansFollow: Method = {
  id: 'm_company_loans_follow',
  title: 'Which part of companies’ loans follows the bank’s rate, in three countries',
  explanation:
    'No table has this part in the same form for every country. So we take what each central bank has.\n\nUnited States\nLarge banks report every larger loan to the Federal Reserve. We divide what companies owe at a floating rate by all that they owe, and take the same part for smaller banks. The figure is from 2017, the newest that we found at an open place.\n\nUnited Kingdom\nThe Bank of England publishes what companies pay on average: on all loans, on those with a floating rate and on those with a fixed rate. The first is the mean of the other two, each counted by how much is owed. If all pay 5.9%, the floating ones 6.1% and the fixed ones 5.1%, then the floating ones are about 80%. We add up twelve months, since the rates are rounded.\n\nJapan\nThe Bank of Japan shows in a chart what the rate of loans is tied to, for three groups of banks. We measured the bars, add the loans tied to market rates and to the short-term prime rate, and count each group by how much it lends.\n\nFixed loans that run for less than a year would count too, but nobody says how many there are. So the true part can be higher.',
  formula:
    'USA = floating / all loans; UK = sum(rate on all - rate on fixed) / sum(rate on floating - rate on fixed) over 12 months; Japan = sum((market + short-term prime) x loans of the group) / sum(loans of the group)',
  inputs: ['company_loans_moving_rate'],
  maths: {
    tex: String.raw`p = \dfrac{\sum_{m} (r_m - x_m)}{\sum_{m} (f_m - x_m)}`,
    where: [
      'p: part that follows, in the United Kingdom',
      'm: each of twelve months',
      'r: rate on all loans',
      'f: rate on loans with a floating rate',
      'x: rate on loans with a fixed rate',
    ],
  },
};
export const congoWorkers: Method = {
  id: 'm_congo_workers',
  title: 'Who works where in DR Congo',
  explanation:
    'The coded answers of the labour survey of 2012 can’t be right: they have almost nobody in trade and three million people in warehouses. The printed report of the same survey has 11.5% in trade.\n\nWhat we do now\nThe statistics office asked again in 2024 and 2025 and gives the size of eleven branches. We take those. Inside a branch, such as shops and wholesale in trade, we share people out as in the middle of similar countries.\n\nHow good it is\nWe wrote the test down first. In 15 poor countries with a full survey, this way misses a kind of business by 0.25% of all workers in the middle, and the middle of all countries by 0.34%.\n\nWhat it can’t say\nOnly the main job counts. Which kinds of factories people work in is the weakest part. Which of our kinds belong to a branch is our reading of its name.',
  formula:
    'part of a kind = part of its branch in the survey x its middle part of that branch in similar countries',
  inputs: ['employment_by_sector'],
  maths: {
    tex: String.raw`a_k = A_b \, \dfrac{m_k}{\sum_{j \in b} m_j}`,
    where: [
      'a_k: part of all workers in this kind of business',
      'A_b: part of its branch in the survey',
      'm_k: its part of the branch in the middle of similar countries',
    ],
  },
};
export const daysToMonths: Method = {
  id: 'm_days_to_months',
  title: 'Days of pay as months',
  explanation:
    'A law that gives a number of days of pay for each year worked is turned into months by dividing by 30: fifteen days are half a month.',
  formula: 'months = days / 30',
  inputs: ['severance_months_per_year'],
  maths: { tex: String.raw`m = \dfrac{d}{30}`, where: ['m: months', 'd: days'] },
};
export const fgtsFine: Method = {
  id: 'm_fgts_fine',
  title: 'Severance from the FGTS fine',
  explanation:
    "In Brazil the employer pays 8% of pay into a fund account every month, the 13th-month pay included, and on dismissal without just cause pays 40% of everything paid in. Per year worked that is 40% of 8% of 13 months of pay, about 0.42 months, before interest. The account itself also goes to the worker, but it is the worker's savings, not a payment on dismissal.",
  formula: 'months a year = 0.40 × 0.08 × 13',
  inputs: ['severance_months_per_year'],
  maths: {
    tex: String.raw`m = 0.40 \times 0.08 \times 13`,
    where: [
      'm: months a year of pay that a dismissal costs',
      '0.40: the fine on the fund',
      '0.08: what goes into the fund each month',
      '13: monthly pays in a year',
    ],
  },
};
export const homeOwnedSum: Method = {
  id: 'm_home_owned_sum',
  title: 'Owned homes, paid and still being paid',
  explanation:
    'The share of homes owned by those who live in them: the homes already paid for plus the homes still being paid for, as the statistics office counts them.',
  formula: 'owned = owned and paid + owned and being paid',
  inputs: ['home_ownership_rate'],
  maths: {
    tex: String.raw`h = h_{\text{paid}} + h_{\text{paying}}`,
    where: [
      'h: share of homes owned',
      'h_paid: owned and paid off',
      'h_paying: owned and still being paid',
    ],
  },
};
export const profitOwnedAbroad: Method = {
  id: 'm_profit_owned_abroad',
  title: 'Share of company profits that belongs to owners abroad',
  explanation:
    'The balance of payments records the profits that foreign owners earn in a country: dividends and the earnings they leave in their companies there, and dividends on shares held abroad. We add them up for 2021 to 2023 and divide by GDP, then by the part of GDP that is not pay, which is how the simulation counts profits. That part also holds the income of the self-employed and the rent owners would pay themselves, so the share of the profits of companies themselves that goes abroad is larger than this: where Eurostat publishes the operating surplus of companies, the note says how much.',
  formula: 'equity income paid abroad / GDP / (1 - labour_share)',
  inputs: [
    'IMF BOP D_F5_D4S, P_F5_D4S (debit)',
    'World Bank NY.GDP.MKTP.CD',
    'Eurostat nasa_10_nf_tr',
    'labour_share',
  ],
  maths: {
    tex: String.raw`a = \dfrac{P_{\text{abroad}} / Y}{1 - \lambda}`,
    where: [
      'a: share of profits owned abroad',
      'P_abroad: equity income paid abroad',
      'Y: GDP',
      'λ: the labour share of income [labour_share]',
    ],
  },
};
export const profitOwnedAbroadIncome: Method = {
  id: 'm_profit_owned_abroad_income',
  title: 'Profits owned abroad, from all income paid abroad',
  explanation:
    'Some countries publish only the total income they pay abroad, which also holds interest and the pay of workers from abroad. We take the part that is profit on shares in the countries that split it, the median of the same income level, and apply it to the total.',
  formula:
    'primary income paid abroad / GDP x median equity part / (operating surplus of corporations / GDP, else 1 - labour_share)',
  inputs: ['IMF BOP IN1, D_F5_D4S, P_F5_D4S (debit)', 'World Bank NY.GDP.MKTP.CD', 'labour_share'],
  maths: {
    tex: String.raw`a = \dfrac{(I_{\text{abroad}} / Y)\, q}{\Pi / Y}`,
    where: [
      'a: share of profits owned abroad',
      'I_abroad: primary income paid abroad',
      'q: the median part of it that is equity income',
      'Π: operating surplus of corporations, else (1 − labour share) of GDP',
      'Y: GDP',
    ],
  },
};
export const profitOwnerControlled: Method = {
  id: 'm_profit_owner_controlled',
  title: 'Whom the profits of foreign companies belong to in the end',
  explanation:
    'Statistical offices in Europe know of each company who controls it in the end, also when holdings in other countries stand in between. Eurostat adds up what the companies of each owner’s country earn. We divide that by what all companies under foreign control earn.\n\nWhat counts as profit\nWhat is left of the value added after pay, before interest, tax and the wear of machines. Farms, the state and clubs aren’t counted.\n\nWhat to keep in mind\nA company counts in full for the country that controls it, also if others own part of it. People and funds abroad with a few shares aren’t in here. Countries whose companies lost money get no part. One big company can move the number of a small country from year to year.',
  formula:
    'part of a country = what the companies it controls earn / what all companies under foreign control earn',
  inputs: [],
  maths: {
    tex: String.raw`s_o = \frac{\max(\Pi_o, 0)}{\sum_k \max(\Pi_k, 0) + \Pi_x}`,
    where: [
      's_o: part of a country',
      '\\Pi_o: what the companies that it controls earn',
      '\\Pi_k: the same of each country',
      '\\Pi_x: what is kept secret',
    ],
  },
};
export const profitOwnerStock: Method = {
  id: 'm_profit_owner_stock',
  title: 'Whom the profits of foreign companies belong to, by what the companies are worth',
  explanation:
    'For some countries nobody publishes profits by owner, but the OECD publishes what foreign companies there are worth, by the last owner. We divide profits as that worth is divided, as if every dollar earned the same.\n\nHow far off that can be\n14 countries have both. In the middle one of them, 25% of the profits would go to the wrong country, and in the worst 46%. The range beside each number comes from the same comparison.\n\nWhat to keep in mind\nThe worth counts stakes from a tenth, and loans inside the group. What owners at home hold through another country is left out, and the row “other” says how much that is.',
  formula:
    'part of a country = worth of the companies whose last owner is there / worth of all whose last owner is abroad',
  inputs: [],
  maths: {
    tex: String.raw`s_o = \frac{\max(W_o, 0)}{\sum_k \max(W_k, 0) + W_x}`,
    where: [
      's_o: part of a country',
      'W_o: worth of the companies whose last owner is there',
      'W_k: the same of each country abroad',
      'W_x: what is kept secret',
    ],
  },
};
export const profitOwnedAbroadFill: Method = {
  id: 'm_profit_owned_abroad_fill',
  title: 'Profits owned abroad, for countries without the figures',
  explanation:
    'Where the balance of payments has no figures for income paid abroad, or the labour share is itself a guess, we take the median of the measured countries of the same income level.',
  formula: 'median of profit_owned_abroad over measured countries of the same income level',
  inputs: ['profit_owned_abroad'],
  maths: {
    tex: String.raw`a = \operatorname{median}(a)`,
    where: [
      'a: the share of profits owned abroad [profit_owned_abroad]',
      'median: over measured countries of the same income level',
    ],
  },
};
export const profitReceivedAbroad: Method = {
  id: 'm_profit_received_abroad',
  title: 'Profits that come in from abroad',
  explanation:
    'The balance of payments counts what the people and companies of a country earn from companies abroad that they own: dividends and the profits those companies keep, from direct investment and from shares. We add 2021 to 2023 and divide by the GDP of the same years.\n\nWhat it means in a run\nA run of one country alone has nothing coming back from abroad, because the rest of the world goes on as before. A run of the whole world has: what owners abroad lose, owners elsewhere lose too, and this share says where it lands.',
  formula: '(D_F5_D4S + P_F5_D4S, credit, 2021-2023) / GDP(2021-2023)',
  inputs: ['imf_bop', 'wb_gdp_usd'],
  maths: {
    tex: String.raw`p = \dfrac{D + P}{Y}`,
    where: [
      'p: profits received from abroad as a share of GDP',
      'D: dividends received from companies abroad',
      'P: profits that companies abroad keep for their owners here',
      'Y: GDP; each the mean of 2021 to 2023',
    ],
  },
};
export const profitReceivedAbroadIncome: Method = {
  id: 'm_profit_received_abroad_income',
  title: 'Profits from abroad, from all income received',
  explanation:
    'Where the IMF has only the total income a country receives from abroad, we take the part of it that comes from owning companies in countries of the same income level, the middle one of them.',
  formula: 'IN1 credit / GDP x median(equity income / IN1, same income level)',
  inputs: ['imf_bop', 'wb_gdp_usd'],
  maths: {
    tex: String.raw`p = \dfrac{I}{Y}\, \tilde q`,
    where: [
      'p: profits received from abroad as a share of GDP',
      'I: all income received from investments abroad',
      'Y: GDP',
      'q̃: the median share of that income which comes from owning companies in countries of the same income level',
    ],
  },
};
export const profitReceivedAbroadFill: Method = {
  id: 'm_profit_received_abroad_fill',
  title: 'Profits from abroad, from similar countries',
  explanation:
    'Where the IMF has nothing, the middle value of measured countries of the same income level stands in, or of all measured countries where fewer than five share it.',
  formula: 'median(profit_received_abroad, same income level)',
  inputs: ['profit_received_abroad'],
  maths: {
    tex: String.raw`p_c = \operatorname{median}_{d \in G} p_d`,
    where: [
      'p_c: profits received from abroad as a share of GDP [profit_received_abroad]',
      'G: countries of the same income level',
    ],
  },
};
export const profitAbroadReference: Method = {
  id: 'm_profit_abroad_reference',
  title: 'Owners abroad in the countries that set the dividend share',
  explanation:
    'How much of the profits reaches households was measured by the dividends that households in 12 EU countries received. A part of the companies there already belonged to owners abroad, so their dividends were never in that number. Taking the share of owners abroad off again would count them twice. So we compare each country with those 12: one with fewer owners abroad gets a little more, one with more gets less.\n\nHow the 12 were weighed\nEach counts with its profits, its GDP times the part of it that is not paid as wages, in 2021 to 2023. A run of one country alone has nothing coming back from abroad; the run of the whole world has.',
  formula:
    'sum(profit_owned_abroad x GDP x (1 - labour_share)) / sum(GDP x (1 - labour_share)) over the 12 countries',
  inputs: ['profit_owned_abroad', 'labour_share', 'wb_gdp_usd'],
  maths: {
    tex: String.raw`\bar o = \dfrac{\sum_c o_c\, Y_c (1-\lambda_c)}{\sum_c Y_c (1-\lambda_c)}`,
    where: [
      'ō: the share of profits owned abroad in the 12 countries together',
      'o_c: the share owned abroad in country c [profit_owned_abroad]',
      'Y_c: its GDP',
      'λ_c: its labour share of income [labour_share]',
    ],
  },
};
export const foreignWorkerShareSau: Method = {
  id: 'm_foreign_worker_share_sau',
  title: 'Foreign workers as a share of all workers in Saudi Arabia',
  explanation:
    'The statistics authority counts workers in three registers: social insurance, the civil service and domestic workers. We take the non-Saudis among them as a share of everyone in the registers, in the same quarter. Soldiers, security staff and workers in no register are left out.',
  formula: 'non-Saudi employed / all employed',
  inputs: ['GASTAT register-based employment by nationality'],
  maths: {
    tex: String.raw`f = \dfrac{E_{\text{foreign}}}{E}`,
    where: [
      'f: share of workers who are not Saudi',
      'E_foreign: employed people who are not Saudi',
      'E: all employed people',
    ],
  },
};
export const sanedCapTotal: Method = {
  id: 'm_saned_cap_total',
  title: 'The most one claim of Saudi unemployment insurance pays',
  explanation:
    "The law caps each monthly payment: SAR 9000 for each of the first three months and SAR 7500 for each of the nine months after. We add the twelve caps and turn the sum into dollars at the World Bank's average rate of the year.",
  formula: '(3 x first cap + 9 x later cap) / PA.NUS.FCRF',
  inputs: ['Social Insurance Law Article 48', 'PA.NUS.FCRF'],
  maths: {
    tex: String.raw`B = \dfrac{3\, c_1 + 9\, c_2}{x}`,
    where: [
      'B: the most benefit paid in a year, in US dollars',
      'c_1: the monthly cap of the first three months',
      'c_2: the cap of the later months',
      'x: riyals per dollar',
    ],
  },
};
export const oilShareRevenue: Method = {
  id: 'm_oil_share_revenue',
  title: "Oil as a share of the state's income",
  explanation:
    "The central bank gives the share of the state's income that does not come from oil. The rest is oil.",
  formula: '1 - non-oil revenue share',
  inputs: ['SAMA non-oil revenue share'],
  maths: {
    tex: String.raw`o = 1 - n`,
    where: ['o: share of state revenue from oil', 'n: the non-oil revenue share'],
  },
};
export const oilShareRevenueNga: Method = {
  id: 'm_oil_share_revenue_nga',
  title: "Oil as a share of the money that flows into Nigeria's federation account",
  explanation:
    "The central bank's quarterly reports give the gross money paid into the federation account and how much of it came from oil. We add the four quarters of 2025. The third-quarter report was not found, so its totals are worked back from the changes that the fourth-quarter report gives.",
  formula: 'sum of oil revenue / sum of gross federation revenue (Q1 to Q4 2025)',
  inputs: ['CBN economic reports 2025'],
  maths: {
    tex: String.raw`o = \dfrac{\sum_q O_q}{\sum_q F_q}`,
    where: [
      'o: share of revenue from oil',
      'O_q: oil revenue in quarter q of 2025',
      'F_q: gross federation revenue in that quarter',
    ],
  },
};
export const openByLaw: Method = {
  id: 'm_open_by_law',
  title: 'Work that anybody may begin',
  explanation:
    'Some work asks for a diploma before somebody may begin it, other work does not. We write a 1 where we read the rules of a country and they let people begin without one, also if the employer has to train them afterwards.\n\nWhat to keep in mind\nWhere there is no number, either the law closes the work or nobody has looked yet. Employers may still ask for more than the law does.',
  formula: '1 = the rules let people begin without a diploma or a licence',
  inputs: [],
  maths: { tex: String.raw`o = 1`, where: ['o: the work is open to anybody'] },
};
export const goodsExportShareNga: Method = {
  id: 'm_goods_export_share_nga',
  title: 'Crude oil as a share of all goods Nigeria sold abroad',
  explanation:
    "The statistics bureau's foreign trade figures for 2025 split exports into crude oil and everything else. We divide crude oil by the two together.",
  formula: 'crude oil exports / (crude oil + non-crude oil exports)',
  inputs: ['NBS foreign trade 2025'],
  maths: {
    tex: String.raw`o = \dfrac{X_{\text{oil}}}{X_{\text{oil}} + X_{\text{other}}}`,
    where: [
      'o: share of goods exports that is crude oil',
      'X_oil: crude oil exports',
      'X_other: all other goods exports',
    ],
  },
};
export const spendingRatioByBand: Method = {
  id: 'm_spending_ratio_by_band',
  title: 'Who buys what: spending of each income band by kind of business',
  explanation:
    "Household surveys say how each income band splits its spending: food, rent, cars, restaurants, holidays and so on. We hand each kind of spending to the businesses that sell it (goods: 30% to shops, 10% to wholesale and 60% to whoever made them; restaurants to restaurants; rent to property, and so on; the table is our judgement) and compare each band with all households. A ratio of 2 for hotels in the richest tenth means that tenth puts twice the share of its spending into hotels that the average household does. The European survey gives fifths, so both tenths of a fifth get the same ratio. In the US survey a few amounts are withheld for single tenths (Miscellaneous d4, Drugs d5, Cash contributions d9); for them we use the share of total spending of the nearest tenths. Spending on pensions, life insurance and gifts is left out; owners count the rent their home would fetch.\n\nStill wrong for the United States\nUntil 31 December 2026 the parts of a few purchases added up to more or less than 1: running a car, repairs of the home's things and care of the body in Europe, five others in the United States. Europe is worked out again. The American table can only be fetched by a person, so its ratios still have the fault, and no other country is filled from them.",
  formula:
    "ratio(band, sector) = share of the band's spending going to the sector / share of all households' spending going to the sector; share = sum over spending groups of amount x weight(group, sector)",
  inputs: ['Eurostat hbs_str_t223, hbs_str_t211', 'BLS CE 2023 Table 1110'],
  maths: {
    tex: String.raw`\begin{aligned} \rho_{b,s} &= \dfrac{S_{b,s}}{S_s} \\ S_{b,s} &= \sum_j a_{b,j}\, w_{j,s} \end{aligned}`,
    where: [
      'ρ_b,s: the spending ratio of band b for business s',
      "S_b,s: the share of the band's spending that goes to business s",
      'S_s: the same share for all households',
      'a_b,j: what the band spends on spending group j',
      'w_j,s: the part of group j that business s sells',
    ],
  },
};
export const spendingRatioFill: Method = {
  id: 'm_spending_ratio_fill',
  title: 'Who buys what, for countries without a survey',
  explanation:
    'Where we read no survey by income band, each ratio is the median of the measured countries of the same income level. Only European countries and the United States were measured, and the United States are left out here until their numbers are mended, so poorer countries take the median of the upper-middle income ones (Montenegro, North Macedonia, Serbia, Turkey, Kosovo), and countries without an income level the median of all. In poorer countries the gap between rich and poor households is probably larger than this shows.',
  formula: 'ratio(country, band, sector) = median over measured countries of the same income level',
  inputs: ['spending_ratio_by_band of measured countries'],
  maths: {
    tex: String.raw`\rho_{b,s} = \operatorname{median}(\rho_{b,s})`,
    where: [
      'ρ_b,s: the spending ratio of band b for business s',
      'median: over measured countries of the same income level',
    ],
  },
};
export const stateTaxCoverage: Method = {
  id: 'm_state_tax_coverage',
  title: 'Taxes in the same part of the state as its income',
  explanation:
    'The IMF counts the income and spending of the whole state in some countries and only of the central government in others. Taxes are taken for the same part: from the OECD where it publishes that part, else from the IMF. We divide them by the IMF revenue of the same part and year, which gives the share of the state income that is taxes, and apply that share to the state income we use (spending plus balance). So taxes are never more than the income, and the kinds keep their shares.',
  formula:
    'tax_revenue = taxes (same coverage, year y) / IMF revenue G1 (year y) x (government_spending + government_balance); each kind = its share of taxes x tax_revenue',
  inputs: [
    'government_spending, government_balance, IMF WoRLD G1 G11 G121, OECD DF_RSGLOBAL sector S13 or S1311',
  ],
  maths: {
    tex: String.raw`\begin{aligned} T &= \dfrac{T_y}{R_y}\,(X + B) \\ T_k &= \sigma_k\, T \end{aligned}`,
    where: [
      'T: tax revenue of the whole state [tax_revenue]',
      'T_y: taxes of the same coverage in year y',
      "R_y: the IMF's revenue of the general government in year y",
      'X: government spending',
      'B: government balance',
      'T_k: taxes of kind k',
      "σ_k: kind k's share of taxes",
    ],
  },
};
export const statusByRest: Method = {
  id: 'm_status_by_rest',
  title: 'Few people in one status: the total less the others',
  explanation:
    'Surveys leave a number out where only few people gave that answer. It doesn’t mean that there are none. The International Labour Organization also publishes how many people work in the kind of business altogether. We take from it those whose status is published, and what is left belongs to the one that is missing.\n\nWhat it can’t say\nThe number stands on few people who were asked, so it can be some points off.',
  formula: 'work for themselves = all - employees - status not known',
  inputs: ['sector_self_employed_share'],
  maths: {
    tex: String.raw`s = \dfrac{N - E - X}{N - X}`,
    where: [
      's: part who work for themselves',
      'N: all who work in the kind of business',
      'E: employees',
      'X: people whose status is not known',
    ],
  },
};
export const agriShareCrises: Method = {
  id: 'm_agri_share_crises',
  title: 'Share of workers in farming',
  explanation:
    "The ILO's modelled number of people working in farming, forestry and fishing, divided by all people working, in the same year. A rise in a slump shows people going back to the land.",
  formula: 'share = ECO_SECTOR_AGR / ECO_SECTOR_TOTAL',
  inputs: ['EMP_2EMP_SEX_ECO_NB_A'],
  maths: {
    tex: String.raw`a = \dfrac{E_{\text{farming}}}{E}`,
    where: [
      'a: share of workers in farming',
      'E_farming: workers in farming, forestry and fishing',
      'E: all workers',
    ],
  },
};
export const policyRateYearEnd: Method = {
  id: 'm_policy_rate_year_end',
  title: 'Policy rate at the end of the year',
  explanation:
    'The European Central Bank publishes its rate only on the days it changes. We take the rate in force on 31 December: the minimum bid rate before October 2008 and the fixed rate after.',
  formula: 'rate = last change on or before 31 December',
  inputs: ['FM.B.U2.EUR.4F.KR.MRR_MBR.LEV', 'FM.B.U2.EUR.4F.KR.MRR_FR.LEV'],
  maths: {
    tex: String.raw`i = i(t^*)`,
    where: [
      'i: the central bank rate at the end of the year',
      't*: the last change on or before 31 December',
    ],
  },
};
export const currencyShares: Method = {
  id: 'm_currency_shares',
  title: 'Which money it is owed and owned in',
  explanation:
    "What a country owes or owns abroad comes in kinds: whole companies, shares, bonds, loans and deposits, reserves. The IMF has the amount of each. We give each kind its currencies and add them up.\n\nShares and companies that foreigners own count as the country's own money, since they are priced in it. When that money falls, the foreign owner loses and not the country. For bonds and loans we take the IMF's table by currency.",
  formula: 'sum of (amount of each kind x its share in the currency) / sum of the amounts',
  inputs: ['foreign_debt_in_currency', 'state_foreign_debt_in_currency'],
  maths: {
    tex: String.raw`c_k = \dfrac{\sum_j A_j \, a_{jk}}{\sum_j A_j}`,
    where: [
      'c_k: share in currency k [foreign_owed_in_currency]',
      'A_j: amount of kind j in dollars',
      'a_jk: share of kind j that is in currency k',
    ],
  },
};
export const currencySharesFilled: Method = {
  id: 'm_currency_shares_filled',
  title: 'Which money it is owed and owned in, filled where nobody tells',
  explanation:
    "The same sum over the kinds. Where a country doesn't tell the IMF its currencies, we take the next best source, and the note of each record names it.\n\nWhat it owes\n\nThe World Bank has for 45 countries how much of the debt abroad is in the country's own money. For the rest we take the middle of countries with similar income. The part in foreign money is split as the debt abroad of the state is, else as in the middle of countries with similar income.\n\nWhat it owns\n\nShares and bonds go by the IMF's table by currency, or by the money of the country where they are. Companies go by the money of the country where they are. Loans and deposits go by the middle of countries with similar income, or of all countries that tell where none of that income does. Reserves get the world's mix, because most central banks keep theirs secret. Gold counts as other.",
  formula: 'sum of (amount of each kind x its share in the currency) / sum of the amounts',
  inputs: ['foreign_debt_in_currency', 'state_foreign_debt_in_currency'],
  maths: {
    tex: String.raw`c_k = \dfrac{\sum_j A_j \, a_{jk}}{\sum_j A_j}`,
    where: [
      'c_k: share in currency k [foreign_owed_in_currency]',
      'A_j: amount of kind j in dollars',
      'a_jk: share of kind j that is in currency k',
    ],
  },
};
export const debtCosts: Method = {
  id: 'm_debt_costs',
  title: 'What the state pays on new debt',
  explanation:
    'When the central bank keeps its rate a point higher, the rate on new 10-year government debt rises by less than a point: by about 0.44 in rich countries, half of it in the first year. We take this from two studies of rich countries that find much the same.\n\nMore debt, a higher rate\nEach point of public debt to GDP raises that rate by less than a hundredth of a point in rich countries: 0.83 hundredths. It is about half as much in a country that lends more abroad than it borrows and borrows from its own savers, as Japan does, as in one that borrows abroad.\n\nAt high debt\nAn older study finds no effect below about 65% of GDP and a steeper one above it: at 141%, the highest it saw, about 2 hundredths of a point for each further point, and up to 4 in another of its samples.\n\nWhat it leaves out\nThe studies are of rich countries. For poorer countries, and for those without a currency of their own, no study we opened gives a number, so these are only a starting point there. Old debt keeps its rate until it falls due.',
  formula:
    'bond_rate_change = bond_rate_policy_pass x short_rate_change + bond_rate_per_debt x public_debt_change',
  inputs: ['bond_rate_policy_pass', 'bond_rate_per_debt', 'bond_rate_per_debt_high'],
  maths: {
    tex: String.raw`\Delta r_L = \pi\, \Delta r_S + \beta\, \Delta D`,
    where: [
      'Δr_L: change of the rate on new 10-year government debt [bond_rate_change]',
      'π: share of a lasting change of the short rate that reaches it [bond_rate_policy_pass]',
      'Δr_S: change of the short rate [short_rate_change]',
      'β: points per point of debt to GDP [bond_rate_per_debt]',
      'ΔD: change of debt to GDP [public_debt_change]',
    ],
  },
};
export const earlyExitAgeMix: Method = {
  id: 'm_early_exit_age_mix',
  title: 'Leaving work for good, by the age of the workers',
  explanation:
    "In the United States, of people who lost a job, almost nobody under 45 is retired a year to three years later, 6% of those who were 55 to 59, 22% of those 60 to 64 and 40% of those older. We weight these shares by how many of a country's workers are of each age. A country with older workers has more who leave for good. The routes are those of the United States; where the state opens early pensions to older people out of work, more leave.",
  formula: 'early_exit_share = sum over age bands of employment_share_by_age x us_share_by_age',
  inputs: [
    'early_retirement_y15_44',
    'disabled_after_job_loss_y15_44',
    'early_retirement_y45_54',
    'disabled_after_job_loss_y45_54',
    'early_retirement_y55_59',
    'disabled_after_job_loss_y55_59',
    'early_retirement_y60_64',
    'disabled_after_job_loss_y60_64',
    'early_retirement_y65',
    'disabled_after_job_loss_y65',
  ],
  maths: {
    tex: String.raw`q = \sum_a e_a\, u_a`,
    where: [
      'q: share who leave work for good after a layoff [early_exit_share]',
      'e_a: share of workers in age band a [employment_share_by_age]',
      'u_a: the US share of that age band who leave for good [us_share_by_age]',
    ],
  },
};
export const earlyExitPay: Method = {
  id: 'm_early_exit_pay',
  title: 'What those who leave work for good get from the state',
  explanation:
    'Of those who retire after losing their job, the share that the ILO counts as getting an old-age pension gets one. It pays the OECD replacement rate of the country: the pension of someone on the average wage after a full career, as a share of their pay. The OECD gives the rate of pay before tax; we apply it to pay after tax. Pensioners pay less tax than workers, so their pension after tax is the same or a little higher than that. Someone who leaves early usually gets a reduced pension, and our data has no reduced rate, so this is rather too much.\n\nOnly until the usual pension age\nAn early pension is an extra cost only until the pension age: then the person would have retired anyway. So it stops counting then (m_early_exit_years).\n\nThose who become too ill to work\nOf those who leave work as disabled, the share that gets a disability benefit gets the unemployment benefit of the country, until the pension age. That is our assumption: nobody in our data says how much a disability benefit pays.',
  formula:
    'pension_pay = pay_after_tax x pension_replacement; pensioners = early_retirees x pension_coverage; disability_pay = pay_after_tax x benefit_replacement x disability_pay_share; on_disability_pay = disabled_early x disability_coverage',
  inputs: [
    'pension_replacement',
    'pension_coverage',
    'benefit_replacement',
    'disability_coverage',
    'disability_pay_share',
    'early_exit_retire_share',
    'early_exit_disabled_share',
  ],
  maths: {
    tex: String.raw`\begin{aligned} P &= w\, \rho \qquad n_P = R\, c_P \\ D &= w\, \beta\, s \qquad n_D = I\, c_D \end{aligned}`,
    where: [
      'P: the pension of one person a year [pension_pay]',
      'w: their pay after tax [pay_after_tax]',
      'ρ: the pension against pay [pension_replacement]',
      'n_P: those who get one [pensioners]',
      'R: those who retired after a layoff [early_retirees]',
      'c_P: the share above pension age with a pension [pension_coverage]',
      'D: the disability benefit of one person [disability_pay]',
      'β: the unemployment benefit against pay [benefit_replacement]',
      's: the part of it a disability benefit pays, our assumption [disability_pay_share]',
      'n_D: those who get one [on_disability_pay]',
      'I: those who left work as disabled [disabled_early]',
      'c_D: the share of people with severe disabilities who get a benefit [disability_coverage]',
    ],
  },
};
export const earlyExitYears: Method = {
  id: 'm_early_exit_years',
  title: 'How long leaving early lasts',
  explanation:
    'Leaving work early lasts only until the usual pension age: whoever stops at 62 would have stopped at 65 anyway, and in a steady population a young person then takes the place. So we take, by the same age shares as for leaving, the mean number of years from the layoff to the usual pension age of the country. Those who were 65 or older at the layoff count with none. In the model a share of 1 in that many years leaves the group of those who left early each year: their pension or disability benefit stops being an extra cost. The pensioners do not look for work. The number of people is held fixed, so, as in the run without the layoffs, a younger person enters the workforce in place of each one who reaches the pension age; the job is gone, so that person looks for work. That is why unemployment rises a little while GDP barely moves.\n\nWhat it leaves out\nOne mean for all ages instead of each age band on its own; the pension age of today, although many countries raise it.',
  formula:
    'early_exit_years = sum over age bands of employment_share_by_age x us_share_by_age x max(0, pension_age - band_middle) / sum over age bands of employment_share_by_age x us_share_by_age',
  inputs: [
    'pension_age',
    'early_retirement_y15_44',
    'disabled_after_job_loss_y15_44',
    'early_retirement_y45_54',
    'disabled_after_job_loss_y45_54',
    'early_retirement_y55_59',
    'disabled_after_job_loss_y55_59',
    'early_retirement_y60_64',
    'disabled_after_job_loss_y60_64',
    'early_retirement_y65',
    'disabled_after_job_loss_y65',
  ],
  maths: {
    tex: String.raw`Y = \dfrac{\sum_a e_a\, u_a \max(0,\, A - m_a)}{\sum_a e_a\, u_a}`,
    where: [
      'Y: mean years until the usual pension age [early_exit_years]',
      'e_a: share of workers in age band a [employment_share_by_age]',
      'u_a: share of those laid off in band a who leave [us_share_by_age]',
      'A: the usual pension age [pension_age]',
      'm_a: the middle of the band [band_middle]',
    ],
  },
};
export const pensionAgeFill: Method = {
  id: 'm_pension_age_fill',
  title: 'The usual pension age where the OECD gives none',
  explanation:
    'The OECD gives the age at which someone who began work at 22 gets a full pension for its members and some others. For other countries we take the middle value of the OECD countries of the same World Bank income level, or of all of them where fewer than three share it. In many poorer countries the age is lower, so this is a guess, marked as one.',
  formula: 'pension_age = median of pension_age over OECD countries of the same income level',
  inputs: ['pension_age'],
  maths: {
    tex: String.raw`A_c = \operatorname{median}_{d \in G} A_d`,
    where: [
      'A_c: the usual pension age of country c [pension_age]',
      'G: OECD countries of the same income level',
    ],
  },
};
export const fillMedian: Method = {
  id: 'm_fill_median',
  title: 'Gap filled with the median of similar countries',
  explanation:
    'Where no figure exists for a country, we took the middle value (median) of the countries that have their own figure and are in the same ILO region and the same World Bank income level. If fewer than four such countries have a figure we used all countries of the same income level, then the same income level together with the levels next to it (low with lower-middle, lower-middle with low and upper-middle, upper-middle with both, high with upper-middle), and only then all countries. A country whose figure is itself filled this way is never used, nor is the world as a whole. For an even number of countries the median is the mean of the two middle values. Shares that must add up (the ten income bands, the sources of income) are scaled so that they do. A guessed total of taxes is never more than all the state takes in (its spending plus its balance), and the kinds of tax are scaled down with it. Where some parts of GDP are published and others guessed, the guessed parts are scaled so that household and government consumption, investment and exports less imports make 100%: the guessed parts are multiplied and guessed imports divided by the same number, so none becomes zero, and only while that number stays between 0.5 and 1.5; otherwise the medians stay as they are. This is a guess, not a measurement: it says what is typical for similar countries.',
  formula:
    'value = median(values of donor countries); donors = same region and income level, else same income level, else same and neighbouring income levels, else all; at least 4 at each step; filled countries and the world are never donors',
  inputs: ['every indicator marked estimated with this method'],
  maths: {
    tex: String.raw`x = \operatorname{median}_{j \in N} x_j`,
    where: [
      'x: the filled value',
      'x_j: the value of donor country j',
      'N: the donors: same region and income level, else same income level, else neighbouring income levels, else all, at least 4; filled countries and the world never',
    ],
  },
};
export const benefitMonths: Method = {
  id: 'm_benefit_months',
  title: 'Months an unemployment benefit pays about as much as at the start',
  explanation:
    'The OECD tax-benefit model gives the net replacement rate (benefit after tax as a share of earlier pay) for a single person without children who earned the average wage, for every month of unemployment from 1 to 60. We take the last month in which the rate is still at least 90% of the rate in month 2.',
  formula: 'months = max{ d in 1..60 : rate(d) >= 0.9 * rate(2) }, every month the OECD gives',
  inputs: ['OECD DF_NRR'],
  maths: {
    tex: String.raw`m = \max\{\, d \le 60 : r_d \ge 0.9\, r_2 \,\}`,
    where: [
      'm: months that benefits last',
      'r_d: the share of the old pay paid in month d',
      'r_2: that share in month 2',
    ],
  },
};
export const taxTypes: Method = {
  id: 'm_tax_types',
  title: 'Seven kinds of tax from the OECD revenue codes',
  explanation:
    'The OECD splits the taxes and social contributions of all levels of government into many codes. We keep income (personal income taxes, code 1100), profit (corporate income taxes, 1200), social (social security contributions, 2000), property (4000) and trade (customs and export duties, 5123 and 5124). Consumption is taxes on goods and services (5000) minus the trade duties. Other is payroll taxes (3000), other taxes (6000) and income taxes the country does not split by payer (1300). The seven add up to the total. We take the newest year in which the taxes of people and of companies stand apart: for Greece and Croatia that is 2024, because their figures for 2025 are not split yet.',
  formula:
    'consumption = T5000 - T5123 - T5124; trade = T5123 + T5124; other = T3000 + T6000 + T1300',
  inputs: ['OECD revenue codes'],
  maths: {
    tex: String.raw`\begin{aligned} C &= T_{5000} - T_{5123} - T_{5124} \\ M &= T_{5123} + T_{5124} \\ O &= T_{3000} + T_{6000} + T_{1300} \end{aligned}`,
    where: [
      'C: taxes on consumption',
      'M: taxes on trade',
      'O: other taxes',
      'T_n: line n of the OECD revenue statistics',
    ],
  },
};
export const worldWeighted: Method = {
  id: 'm_world_weighted',
  title: 'World figure as the GDP-weighted mean of countries',
  explanation:
    'No publisher gives this figure for the whole world, so we averaged the country figures, each weighted by the size of its economy (GDP at market exchange rates). It is only done where the countries with a figure make up at least 60% of world GDP.',
  formula: 'world = sum(GDP_i * value_i) / sum(GDP_i) over countries with a value',
  inputs: ['country facts of the same indicator, gdp'],
  maths: {
    tex: String.raw`x_W = \dfrac{\sum_i Y_i\, x_i}{\sum_i Y_i}`,
    where: [
      'x_W: the world figure',
      'x_i: the value of country i',
      'Y_i: its GDP',
      'i: every country with a value',
    ],
  },
};
export const quintileToDecile: Method = {
  id: 'm_quintile_to_decile',
  title: 'Fifths of the population given to their two tenths',
  explanation:
    "The OECD publishes household figures for five equal groups of the population by income. The engine uses ten groups. Rates (saving rate, sources of income) are those of the fifth for both its tenths: saving rate is one minus consumption divided by disposable income of the fifth. Amounts (the fifth's part of all income tax paid and of all household spending) are divided over its two tenths in proportion to their income, so both pay the same rate and the fifth keeps exactly its published total. Rates rise inside a fifth too, so the richest tenth's part of the tax is rather too low and the ninth's too high. Where a country has no income shares by tenth, the fifth is halved.",
  formula:
    'saving_rate(d2k-1) = saving_rate(d2k) = 1 - C_k / Y_k; share(d) = X_k / sum X * income(d) / (income(d2k-1) + income(d2k)) for tax and spending X',
  inputs: ['OECD DNA B6G, P31DC'],
  maths: {
    tex: String.raw`\begin{aligned} s_{2k-1} &= s_{2k} = 1 - \dfrac{C_k}{Y_k} \\ x_d &= \dfrac{X_k}{\sum X}\cdot \dfrac{y_d}{y_{2k-1} + y_{2k}} \end{aligned}`,
    where: [
      'k: a fifth of households, made of the tenths 2k−1 and 2k',
      's_d: the saving rate of tenth d [saving_rate]',
      'C_k, Y_k: spending and income of fifth k',
      'x_d: the share of tenth d in tax or spending',
      'X_k: tax or spending of fifth k',
      'y_d: income of tenth d',
    ],
  },
};
export const tradeMirror: Method = {
  id: 'm_trade_mirror',
  title: 'Exports taken from what partners say they imported',
  explanation:
    'Some countries do not report their exports by partner to the IMF. For them we take, for each partner that does report, what that partner says it imported from the country. Partners report imports including insurance and freight, so the figure runs a few percent higher than what the exporter would report, and countries that do not report at all are missing.',
  formula: 'exports(A to B) = imports(B from A), as reported by B',
  inputs: ['IMF IMTS MG_CIF_USD'],
  maths: {
    tex: String.raw`X_{A \to B} = M_{B \leftarrow A}`,
    where: ['X_A→B: exports from A to B', 'M_B←A: imports of B from A, as B reports them'],
  },
};
export const sectorSplit: Method = {
  id: 'm_sector_split',
  title: 'Kinds of business inside an OECD group of industries',
  explanation:
    "The OECD publishes value added for eleven groups of industries (for example trade, transport and hotels together). The 28 kinds of business of this app are parts of these groups. Inside a group we divide the group's value added in proportion to how many people work in each kind of business, as if pay per worker were equal within the group. This understates capital-heavy kinds of business (for example pipelines against warehouses).",
  formula: 'VA(sector) = VA(group) * employment(sector) / employment(group)',
  inputs: ['OECD T0101 value added by group, ILO employment by kind of business'],
  maths: {
    tex: String.raw`V_s = V_G \dfrac{E_s}{E_G}`,
    where: [
      'V_s: value added of business s',
      'V_G: value added of its broad group',
      'E_s, E_G: their employment',
    ],
  },
};
export const sectorEstimate: Method = {
  id: 'm_sector_estimate',
  title: 'Kinds of business for a country without OECD accounts',
  explanation:
    'For a country without OECD national accounts we start from how many people work in each group of industries (ILO) and multiply by how productive that group is compared with the average, taken as the median over the 56 countries with such accounts in the OECD table (among them some that are not OECD members), counting a country for a group only where more than 0.2% of its people at work are in that group. We then scale the groups so that agriculture, industry and services match the World Bank value-added shares of that country (or the UN main aggregates where the World Bank has none or only old ones), and divide inside each group by employment as in m_sector_split. It is a reasoned guess: the real mix can differ, most where oil, mining or tourism dominate.',
  formula:
    'VA(group) = employment(group) * relative productivity(group), scaled to the World Bank agriculture, industry, services shares',
  inputs: ['World Bank NV.AGR/IND/SRV.TOTL.ZS or UN AMA value added, ILO employment, OECD T0101'],
  maths: {
    tex: String.raw`V_G = E_G\, p_G`,
    where: [
      'V_G: value added of a broad group',
      'E_G: its employment',
      'p_G: its relative productivity; the results are scaled to the World Bank shares of agriculture, industry and services',
    ],
  },
};
export const householdSplit: Method = {
  id: 'm_household_split',
  title: 'Household debt split into mortgage and other debt',
  explanation:
    'The IMF Global Debt Database gives total household debt (loans and debt securities) as a share of GDP for most countries. We multiply it by the share of loans for homes to get mortgage debt, and by one minus the share to get other (consumer) debt. The share comes from the OECD, which counts loans from every lender. Where it has none, it comes from the ECB, which counts loans from banks, or from an office of the country itself.\n\nThe other countries publish no split that we may read. A rich country gets the median share of rich countries like it, of the same region where three or more publish one. All others get the middle between the only two below high income that do: 13% in Turkey and 49% in Mexico. That is a weak guess.',
  formula:
    'mortgage = total * (loans for homes / all loans to households); consumer = total * (1 - that share)',
  inputs: ['IMF GDD F3T4_S14_POGDP_PT, OECD table 7HH F4B and F4, ECB BSI A22 and A20'],
  maths: {
    tex: String.raw`\begin{aligned} H &= D\, h \\ C &= D\,(1 - h) \end{aligned}`,
    where: [
      'H: mortgage debt',
      'C: consumer debt',
      'D: all household debt',
      'h: the share of loans to households that are for buying a house',
    ],
  },
};
export const interestRate: Method = {
  id: 'm_interest_rate',
  title: 'Average interest rate on state debt',
  explanation:
    'The average yearly interest a state pays on what it owes: its interest bill divided by its debt. Two bills are published. The IMF gives the budget balance with and without interest, and the difference is the bill after the interest that the state itself receives. The World Bank gives what the central government pays out in interest. Where a state owns a lot (Canada, Finland, Korea, Saudi Arabia, Norway), the first says next to nothing about what new debt costs. So we divide both by the same total debt and take the higher rate. The record says which of the two it is. The second leaves out what regions and towns pay, so it can still be a little low.',
  formula:
    'rate = max( (primary balance - overall balance) / gross debt, interest paid by the central government / (gross debt * GDP) ), each in its newest year since 2019',
  inputs: ['IMF WEO GGXONLB_NGDP, GGXCNL_NGDP, GGXWDG_NGDP, NGDP', 'World Bank GC.XPN.INTP.CN'],
  maths: {
    tex: String.raw`r = \max\!\left(\dfrac{P - B}{D},\; \dfrac{I}{D\, Y}\right)`,
    where: [
      "r: interest on the state's debt",
      'P: primary balance',
      'B: overall balance',
      'D: gross debt',
      'I: interest paid by the central government',
      'Y: GDP; each in its newest year since 2019',
    ],
  },
};
export const sectorSharedCode: Method = {
  id: 'm_sector_shared_code',
  title: 'Kinds of business that the source does not tell apart',
  explanation:
    'Some sources publish one figure for several of our kinds of business: for example wholesale with shops, hotels with restaurants, banks with insurance, or law firms with head offices and consultants. Which ones depends on the table: the OECD tables on trade in value added and on supply and use, the World Input-Output Database and Eurostat. Where only the group is published, we show the figure of the whole group for each of them. Where such a group is only a part of one of our kinds of business, it counts by how many divisions of the standard list of industries (ISIC) it brings.',
  formula:
    'figure(kind) = figure(group), or the sum over groups weighted by their share of divisions',
  inputs: [
    'OECD TiVA activity codes, OECD DF_USEBP_T1611, WIOD 2016 release, Eurostat naio_10_cp1700',
  ],
  maths: {
    tex: String.raw`x_s = x_G \;\text{ or }\; \sum_G w_{G}\, x_G`,
    where: [
      'x_s: the figure of a kind of business',
      'x_G: the figure of the group of the code it shares',
      'w_G: the share of its divisions in group G',
    ],
  },
};
export const inputMedian: Method = {
  id: 'm_input_median',
  title: 'What kinds of business buy from each other, for countries without a table',
  explanation:
    'Few countries publish tables of what kinds of business buy from each other. For the others, and for the world, we take the median, pair by pair, of all countries that have one: from Eurostat, the OECD and the World Input-Output Database. Only goods and services made in the country are counted, in all three. It shows the usual pattern (factories buy from factories and from services, shops buy from wholesalers) but not the differences between economies, for example farms and mines buying more in poorer countries.',
  formula:
    'value(buyer, seller) = median over all countries with a table of value(buyer, seller), domestic goods and services, share of the output of the buyer',
  inputs: ['Eurostat naio_10_cp1700, OECD DF_USEBP_T1611, WIOD 2016 release'],
  maths: {
    tex: String.raw`a_{b,s} = \operatorname{median}(a_{b,s})`,
    where: [
      'a_b,s: what buyer b buys from seller s at home, as a share of the output of b',
      'median: over all countries with a table',
    ],
  },
};
export const insuranceSchedule: Method = {
  id: 'm_insurance_schedule',
  title: 'Insurance payments through the last paid month',
  explanation:
    'For a first involuntary layoff after a long insured spell, calculate each payment from insured earnings and the applicable minimum and maximum. Measure a partial month using 365 / 12 days. The last month paying at least nine tenths of the second month’s rate measures how long the initial protection lasts. The last month with any payment can be later. Oman uses two years of pay and caps the minimum at prior pay. Thailand uses the three highest insured months in the preceding fifteen. Russia applies its district multiplier to both limits.',
  formula:
    'rate(m) = payment(m) / prior pay, threshold = last m with rate(m) >= 0.9 rate(2), paid = last m with rate(m) > 0',
  inputs: [
    'oman_spf_2026',
    'benefit_law_omn',
    'thai_sso_2026',
    'thai_ceiling_2026',
    'thai_eligibility',
    'thai_earnings_window',
    'thai_pay_q2_2026',
    'benefit_law_tha',
    'mintrud_2026',
    'rosstat_pay_2026',
  ],
  maths: {
    tex: String.raw`r_m=\frac{P_m}{W},\quad n=\max\{m:r_m\geq0.9r_2\},\quad L=\max\{m:r_m>0\}`,
    where: [
      'r_m: payment as a share of prior pay in month m',
      'P_m: amount after floors, ceilings and partial months',
      'W: prior pay',
      'n: last month close to the initial rate',
      'L: last month with a payment',
    ],
  },
};
export const naioSplit: Method = {
  id: 'm_naio_split',
  title: 'What kinds of business buy from each other, where Eurostat puts two in one code',
  explanation:
    'Eurostat publishes how much each kind of business buys from each other kind, counting only goods and services made in the country. Two of its codes hold two of our kinds of business: hotels with restaurants, and law and accounting firms with head offices and consultants. Five countries also publish the parts, and there we use them. France publishes only what the parts sell, so we share the code by that. For the other countries we give half to each, because each is one division of the standard list of industries. So hotels and restaurants there show the same purchases, although in reality restaurants buy far more food.',
  formula:
    'value(buyer, seller) = sum of flows(product of seller, buyer) * share of the code / (output of the buyer * share of the code); share = output(part) / output(code) where published, else 1/2',
  inputs: ['Eurostat naio_10_cp1700, stk_flow DOM'],
  maths: {
    tex: String.raw`\begin{aligned} a_{b,s} &= \dfrac{\sum F_{s,b}\, \phi}{Q_b\, \phi} \\ \phi &= \dfrac{Q_{\text{part}}}{Q_{\text{code}}} \;\text{ else } \tfrac12 \end{aligned}`,
    where: [
      'a_b,s: what buyer b buys from seller s, as a share of its output',
      'F_s,b: the flows of the products of s to b',
      'Q_b: the output of b',
      'φ: the share of the code that the part has',
    ],
  },
};
export const wealthDeciles: Method = {
  id: 'm_wealth_deciles',
  title: 'Wealth of each tenth of households',
  explanation:
    'The OECD publishes the share of all wealth held by the poorest 40% and by the richest 10% of households. The richest tenth is shown as published. For the nine other tenths we assume each holds a fixed multiple of the one below it, and pick that multiple so that the poorest four add up to the published 40% share and all nine add up to what the richest tenth leaves.',
  formula:
    'd(k) = (1 - top10) * g^k / (g + ... + g^9) for k = 1..9, with g chosen so that d1 + ... + d4 = bottom40',
  inputs: ['OECD DF_WEALTH SH_BOT40, SH_TOP10'],
  maths: {
    tex: String.raw`\begin{aligned} d_k &= (1 - t)\, \dfrac{g^k}{g + \dots + g^9} \\ d_1 &+ \dots + d_4 = \beta \end{aligned}`,
    where: [
      'd_k: the wealth share of tenth k, for k = 1 to 9',
      't: the share of the top tenth (top10)',
      'g: chosen so that the bottom four add up to β',
      'β: the share of the bottom 40% (bottom40)',
    ],
  },
};
export const wealthLarge: Method = {
  id: 'm_wealth_large',
  title: 'What households own, by kind, from the accounts of the country',
  explanation:
    'We add up six kinds of things that all households of a country own: listed shares with investment funds; other companies; homes with their land; bank deposits and cash; bonds; life insurance and pensions. Each is given as a part of the six together. What they own in all is the sum over what the country makes in the same year.\n\nWhat is left out\nDebts are not taken off. Cars and furniture, loans to others and unpaid bills are not in it.\n\nWhere it comes from\nThe national accounts that countries report to the OECD, or the statistics office of the country itself. All parts are of the end of the same year.',
  formula: 'part = what is owned of this kind / all six kinds; in all = six kinds / GDP',
  inputs: ['wealth_by_asset'],
  maths: {
    tex: String.raw`s_k = \frac{A_k}{\sum_j A_j}, \quad W = \frac{\sum_j A_j}{Y}`,
    where: [
      's_k: part of kind k; A_k: what households own of kind k at the end of the year; W: what they own in all, in years of GDP; Y: GDP of that year',
    ],
  },
};
export const wealthLargeHomes: Method = {
  id: 'm_wealth_large_homes',
  title: 'What households own, where the worth of homes is a guess',
  explanation:
    'Money, shares, bonds, insurance and pensions are published. What homes with their land are worth is not.\n\nOnly the houses are published\nWe add the land: the middle of similar countries says how much more a home is worth with it. Tried on the 28 countries that publish both, half are off by less than 37% and nine in ten by less than 57%. Ireland publishes only the land, and there we add the houses in the same way: half are off by less than 40%, nine in ten by less than 58%.\n\nNothing is published\nWe take the middle of similar countries, in years of what a country makes. Tried on 28 countries, half are off by less than 33% and nine in ten by less than 88%.\n\nWhat it touches\nAll parts move with this guess, because they are parts of the same whole. What people own in money, shares, bonds and pensions, in years of what the country makes, doesn’t: there the guess cancels out.',
  formula:
    'homes = GDP x middle of similar countries, or houses x middle of (houses and land / houses)',
  inputs: ['wealth_by_asset'],
  maths: {
    tex: String.raw`A_{\mathrm{homes}} = h\, Y \quad \text{or} \quad A_{\mathrm{homes}} = l\, A_{\mathrm{houses}}`,
    where: [
      'A_homes: homes with their land; Y: GDP; h: the middle of homes over GDP in similar countries; A_houses: the houses without land; l: the middle of what both are worth over the houses',
    ],
  },
};
export const wealthLargeSplit: Method = {
  id: 'm_wealth_large_split',
  title: 'Shares of households, where listed and other ones stand together',
  explanation:
    'The accounts give one number for shares and don’t say which are listed on an exchange. We take 14% of them as listed, the middle of the countries that say. Where funds stand in the same number too, we take 33% as listed shares and funds.\n\nWhere bonds stand together with shares, we leave them there and write nothing under bonds.\n\nWhat it touches\nOnly how shares are split between the two kinds. Both together are published.',
  formula: 'listed = shares x middle of the countries that say',
  inputs: ['wealth_by_asset'],
  maths: {
    tex: String.raw`A_{\mathrm{listed}} = \lambda\, A_{\mathrm{shares}}`,
    where: [
      'A_listed: listed shares; A_shares: all shares of households; λ: the middle of countries that tell them apart',
    ],
  },
};
export const taxProgressivity: Method = {
  id: 'm_tax_progressivity',
  title: 'Who pays the income tax, where it is not measured',
  explanation:
    'For some countries the OECD publishes how much income tax each tenth of households pays. For the others we take the tenth of households own share of income and multiply it by the median ratio (tax share divided by income share) of similar measured countries, chosen in the same steps as for m_fill_median, then scale the ten shares to add up to 1. It assumes the tax system is about as progressive as in similar countries.',
  formula:
    'tax share(k) = income share(k) * median over measured countries of (tax share(k) / income share(k)), scaled to sum 1',
  inputs: ['income_share_by_band (World Bank PIP), tax_share_by_band (OECD DNA D5)'],
  maths: {
    tex: String.raw`\tau_k = y_k \operatorname{median}\left(\dfrac{\tau_k}{y_k}\right)`,
    where: [
      'τ_k: tax share of tenth k',
      'y_k: its income share',
      'median: over measured countries; the shares are scaled to add up to 1',
    ],
  },
};
export const sutSplit: Method = {
  id: 'm_sut_split',
  title: 'What kinds of business buy from each other, from supply and use tables',
  explanation:
    'Supply and use tables list, for each product, how much each industry uses. We divide what an industry buys from a kind of business by all that the industry produces. Only goods and services made in the country count, at the prices of the same year. Some product and industry codes group several of our kinds of business (for example wholesale and shops together). We share such a flow between our kinds of business by how many divisions of the standard list of industries (ISIC) each takes.',
  formula:
    'value(buyer, seller) = sum of flows(product of seller, industry of buyer) * shares / output of the buyer',
  inputs: [
    'OECD DF_USEBP_T1611 (domestic use), OECD DF_USEVA_T1600 (output P1), WIOD 2016 release',
  ],
  maths: {
    tex: String.raw`a_{b,s} = \dfrac{\sum F_{s,b}\, \phi}{Q_b}`,
    where: [
      'a_b,s: what buyer b buys from seller s, as a share of its output',
      'F_s,b: the flows of the products of s to the industry of b',
      'φ: the shares',
      'Q_b: the output of b',
    ],
  },
};
export const worldWorkforce: Method = {
  id: 'm_world_workforce',
  title: 'World figure as the mean of countries, weighted by people at work',
  explanation:
    'No publisher gives this figure for the whole world, so we averaged the country figures, each weighted by the number of people at work (ILO modelled estimate), the same weights the simulation uses when it adds countries up. It is only done where the countries with a figure make up at least 60% of the world workforce. It says what a typical working person sees, not the share of world income.',
  formula: 'world = sum(workers_i * value_i) / sum(workers_i) over countries with a value',
  inputs: ['country facts of the same indicator, employment'],
  maths: {
    tex: String.raw`x_W = \dfrac{\sum_i L_i\, x_i}{\sum_i L_i}`,
    where: [
      'x_W: the world figure',
      'x_i: the value of country i',
      'L_i: its workers',
      'i: every country with a value',
    ],
  },
};
export const tradeScaled: Method = {
  id: 'm_trade_scaled',
  title: 'Exports to each partner, scaled to total exports',
  explanation:
    'The customs reports give goods exported to each partner. For a few countries these add up to more than all exports of goods and services in the national accounts (different year or currency basis, re-exports). We scaled all partners down by the same factor so they add up to the national accounts total, which keeps the mix of partners but not the exact size.',
  formula:
    'value(partner) = reported(partner) * total exports of goods and services / sum of reported',
  inputs: ['exports_to (IMF IMTS), exports (World Bank, UN)'],
  maths: {
    tex: String.raw`x_j = r_j \dfrac{X}{\sum_j r_j}`,
    where: [
      'x_j: exports to partner j',
      'r_j: what was reported for j',
      'X: total exports of goods and services',
    ],
  },
};
export const taxUnsplit: Method = {
  id: 'm_tax_unsplit',
  title: 'Kinds of tax that a source gives only together',
  explanation:
    "Some sources give one sum for several kinds of tax. We never show the kinds inside it as 0. We divide the sum, and mark the parts as our estimate. All taxes together are not touched by this.\n\nOne sum for the income taxes of people and companies\nBotswana, Pakistan and Nauru. We divide it as the middle one of similar countries does.\n\nIncome taxes inside the other taxes\nAfghanistan, Andorra, Comoros, Haiti, Libya, Myanmar and Venezuela, whose taxes come from the IMF. First we take out the income taxes, by the proportion that the World Bank has for that country. Venezuela's comes from its last year at the OECD. Where neither has one, it is the middle one of similar countries. Then we divide them as above.\n\nNo kinds at all\nMicronesia and San Marino take the proportions of the World Bank, the United Arab Emirates and Kuwait the middle ones of Bahrain's, Oman's, Qatar's and Saudi Arabia's, as far as they have them.\n\nCustoms duties inside the taxes on goods\nCuba. We take the proportion that is usual in similar countries.\n\nWhich countries count as similar\nThe same region and income level first, then wider, at least three. Three is fewer than for other gaps. In the Gulf people pay no income tax, and three neighbours there say more than sixty rich countries elsewhere.",
  formula:
    'income = divided income + together * p; profit = divided profit + together * (1 - p); together = all undivided * q; p = median(income / (income + profit)) and q = median(income taxes / (income taxes + other taxes)) of similar countries, q of the country itself where the World Bank or the OECD has it; trade = T5000 * median((T5123 + T5124) / T5000) of similar countries',
  inputs: [
    'tax_by_type of similar countries, OECD revenue codes, World Bank GC.TAX.YPKG.RV.ZS GC.TAX.GSRV.RV.ZS GC.TAX.INTT.RV.ZS GC.TAX.OTHR.RV.ZS',
  ],
  maths: {
    tex: String.raw`\begin{aligned} U &= q\,O \\ I &= I_0 + U p \\ P &= P_0 + U (1 - p) \\ M &= T_{5000}\, \mu \end{aligned}`,
    where: [
      'I: taxes on the income of people',
      'P: taxes on profits',
      'M: customs duties',
      'U: income taxes that nobody divides',
      'O: the sum that they are in',
      'q: part of the income taxes in it',
      'I_0: income taxes of people where a part is divided',
      'P_0: the same for companies',
      'p: part that people pay, the middle one of similar countries',
      'T_{5000}: taxes on goods at the OECD',
      'μ: part of the customs duties in them, the middle one of similar countries',
    ],
  },
};
export const unemploymentSpending: Method = {
  id: 'm_unemployment_spending',
  title: 'What a state pays to the unemployed, where it is not published',
  explanation:
    'Where neither the IMF nor the OECD has a figure, we first look whether anybody gets unemployment benefits in the country. If nobody is known to get any, the spending is 0. If somebody does, we took the middle value (median) of similar countries that pay such benefits and report what they cost. Countries without benefits, or that report 0, never lend a figure. Similar countries are chosen as for every other gap: same region and income level first, then wider, at least four. This is a guess, not a measurement.',
  formula:
    'value = 0 if benefit_coverage = 0, else median(unemployment_spending of similar countries with benefit_coverage > 0 and unemployment_spending > 0)',
  inputs: ['benefit_coverage', 'unemployment_spending'],
  maths: {
    tex: String.raw`x = \begin{cases} 0 & \text{if } c = 0 \\ \operatorname{median}(x) & \text{else} \end{cases}`,
    where: [
      'x: spending on unemployment benefits [unemployment_spending]',
      'c: benefit coverage [benefit_coverage]',
      'median: of similar countries where both are above 0',
    ],
  },
};
export const taiwanSpending: Method = {
  id: 'm_taiwan_spending',
  title: 'What the state spends in Taiwan',
  explanation:
    'The IMF counts the budgets of Taiwan’s government at all levels but leaves out its social insurances (health, pensions, work accidents, unemployment). For other countries they are included, and Taiwan’s taxes include what people and companies pay into them. So we add these contributions to the spending and take it that the insurances pay out as much as they collect. In truth they may save a part or spend more.',
  formula: 'government_spending = GGX_NGDP + social contributions / GDP',
  inputs: ['IMF WEO GGX_NGDP', 'Ministry of Finance of Taiwan i0804 class 2000'],
  maths: {
    tex: String.raw`X = g + \dfrac{S}{Y}`,
    where: [
      'X: government spending, as a share of GDP',
      'g: general government spending from the IMF, as a share of GDP',
      'S: social contributions',
      'Y: GDP',
    ],
  },
};
export const worldOfAccounts: Method = {
  id: 'm_world_of_accounts',
  title: 'The world as the sum of the countries',
  explanation:
    'The United Nations table lists countries and no total for the world. The world is the sum of all countries in it, for GDP and for each part, and each part is then taken over that GDP. It comes out within a third of a point of GDP of the total that the United Nations Statistics Division publishes itself.',
  formula:
    'part of the world / GDP of the world = sum of the part over all countries / sum of GDP over all countries',
  inputs: ['gdp'],
  maths: {
    tex: String.raw`x_W = \dfrac{\sum_i V_i}{\sum_i Y_i}`,
    where: [
      'x_W: part of the world over GDP of the world',
      'V_i: the part in country i',
      'Y_i: its GDP',
      'i: every country of the UN table',
    ],
  },
};
export const bankLoansOther: Method = {
  id: 'm_bank_loans_other',
  title: 'Bank loans to all other countries',
  explanation:
    "Loans to a country that are worth less than 0.1% of the lender's GDP are not shown on their own. This line is all loans abroad less those shown. It also holds what the lender's central bank keeps secret, because a single bank could be recognised.",
  formula: 'other = total - countries shown',
  inputs: ['bank_loans_to', 'gdp'],
  maths: { tex: String.raw`\text{other} = \text{total} - \text{countries shown}`, where: [] },
};
export const bankLoansSplit: Method = {
  id: 'm_bank_loans_split',
  title: 'Bank loans by country, where only loans and bonds together are published',
  explanation:
    'For this lender the figure by country counts loans and bonds together. Loans alone are published only for all countries at once. We take the share of loans in that total and apply it to every country. A country whose bonds are popular gets too much, and one that borrows only from banks too little.',
  formula: 'loans to a country = loans and bonds there * all loans / all loans and bonds',
  inputs: ['bank_loans_to'],
  maths: {
    tex: String.raw`l_c = b_c \times \dfrac{L}{B}`,
    where: [
      'l: loans to a country',
      'b: loans and bonds in that country',
      'L: all loans',
      'B: all loans and bonds',
    ],
  },
};
export const bankLoansRest: Method = {
  id: 'm_bank_loans_rest',
  title: 'Bank loans of Japan and Saudi Arabia',
  explanation:
    'These two publish what their banks have abroad only with loans and bonds together. The source also gives the loans of all lenders at once. We take off the loans of every lender that publishes them. The rest belongs to these two, and we share it by all that their banks have abroad.\n\nThen each country gets the same share of it as of loans and bonds together. The total should be close. The split by country is rough, because banks in Japan hold many bonds of some countries and few of others.',
  formula:
    'loans = (loans of all lenders - loans of those that publish them) * own loans and bonds / loans and bonds of both',
  inputs: ['bank_loans_to'],
  maths: {
    tex: String.raw`L = \Bigl(W - \sum_j L_j\Bigr) \times \dfrac{B}{B_{\text{both}}}`,
    where: [
      'L: loans of this lender',
      'W: loans of all lenders',
      'L_j: loans of a lender that publishes them',
      'B: loans and bonds of this lender',
      'B_both: loans and bonds of Japan and Saudi Arabia',
    ],
  },
};
export const bankSavingsEuro: Method = {
  id: 'm_bank_savings_euro',
  title: 'What banks pay on all money that they keep',
  explanation:
    'Banks in the euro area report what they pay on three kinds of money: money that can be spent at any time, money put away for a fixed time, and savings accounts with notice. They also report how much people and companies have in each. We take the mean of the rates, weighted by these sums.\n\nFor money at any time and for savings accounts the rate is that of the newest month. For money put away for a fixed time it is the mean of all that is there, also of older contracts.',
  formula: 'rate = sum(money x rate) / sum(money), over the three kinds, people and companies',
  inputs: ['bank_savings_rate', 'time_savings_rate'],
  maths: {
    tex: String.raw`r = \dfrac{\sum_k M_k\, r_k}{\sum_k M_k}`,
    where: [
      'r: what banks pay a year on the money',
      'k: each kind of account of people and of companies',
      'M_k: money in it',
      'r_k: rate on it',
    ],
  },
};
export const bankMoneyKept: Method = {
  id: 'm_bank_money_kept',
  title: 'Which part of bank money is put away for a time',
  explanation:
    'The balance sheets of people and companies list their money in accounts that they can pay from at once, and in all other accounts. We divide the second by both together. Notes and coins aren’t in it.\n\nWith the rate on money put away for a time it gives the least that all money together can earn, if current accounts got nothing. In the euro area, where the true mean is known, that least is mostly about half of it.',
  formula: 'part = other accounts / (current accounts + other accounts)',
  inputs: ['bank_money_kept_for_time'],
  maths: {
    tex: String.raw`p = \dfrac{F_{29}}{F_{22} + F_{29}}`,
    where: [
      'p: part of bank money put away for a time',
      'F₂₂: money in accounts to pay from',
      'F₂₉: money in all other accounts',
    ],
  },
};
export const bankSavingsFollow: Method = {
  id: 'm_bank_savings_follow',
  title: 'How far savers’ rates follow the central bank',
  explanation:
    'We compare how far the central bank moved its rate over a year with how far the rate for savers moved over the same year. The number says how many points savers get for each point of the central bank. At 1 they get all of it, at 0.2 a fifth.\n\nIt sums up what banks in this country did, not what a law makes them do. Where the two moved together only loosely, with a correlation below 0.6, we give no number.',
  formula:
    'follow = sum(change of the rate for savers x change of the bank’s rate) / sum(change of the bank’s rate squared)',
  inputs: ['bank_savings_rate_follows', 'time_savings_rate_follows'],
  maths: {
    tex: String.raw`f = \dfrac{\sum_t \Delta s_t\, \Delta b_t}{\sum_t \Delta b_t^2}`,
    where: [
      'f: points that savers get for each point of the central bank',
      'Δs_t: change of the rate for savers over a year',
      "Δb_t: change of the central bank's rate over the same year",
    ],
  },
};
export const businessTurnover: Method = {
  id: 'm_business_turnover',
  title: 'How many businesses open and close in a normal year',
  explanation:
    "Of 100 businesses that were open at some time in the year, how many opened in it and how many closed for good.\n\nA business that was sold, merged or split up has not closed, and one that rests for less than two years hasn't either. The number has no reasons: an owner who retires is in it, as is one who ran out of money.\n\nWe take the mean of years without a slump. So this is what goes on all the time, and what a slump adds comes on top. In a kind of business made of several branches we add up the branches first. Where a statistics office keeps one branch secret, we take the whole section less its other branches, and else leave the number out. Fewer than 100 businesses are left out too.\n\nHow many close is left out for Albania. Its register records 0.6% a year, and the change in the number of businesses would give 8.8%. We don't know which is nearer, so we show neither. Its openings stay.",
  formula: 'closed (or opened) in the year / all active in the year, mean of the years',
  inputs: [],
  maths: {
    tex: String.raw`c = \dfrac{1}{T}\sum_t \dfrac{D_t}{N_t}`,
    where: [
      'c: share that closes in a year [businesses_closing]',
      'D_t: businesses that closed (or opened) in year t',
      'N_t: businesses active in year t',
      'T: number of years',
    ],
  },
};
export const businessSurvival: Method = {
  id: 'm_business_survival',
  title: 'How many new businesses are still there',
  explanation:
    "Of 100 businesses that opened in one year, how many are still open one, three or five years later.\n\nThe years after one, three and five can come from businesses that opened in different years. The note of each number says which. So don't take one from the other to learn how many close in between.\n\nMost that go do so without any debt left unpaid. Going isn't the same as bankruptcy.",
  formula: 'still open after so many years / opened in the first year',
  inputs: [],
  maths: {
    tex: String.raw`s_k = \dfrac{L_k}{B}`,
    where: [
      's_k: share still open after k years [businesses_alive_after_1]',
      'L_k: of these, still open k years later',
      'B: businesses that opened in the first year',
    ],
  },
};
export const capitalBorrowed: Method = {
  id: 'm_capital_borrowed',
  title: 'Which part of companies is paid for with loans',
  explanation:
    'What companies outside finance owe in loans and bonds, over that and what their shares are worth. Shares count at the value of the day, also those that aren’t traded, so the part falls when share prices rise. Bills that companies haven’t paid each other yet aren’t in it.\n\nCoverage\nOECD table 710 nets out holdings between companies in this sector. For Brazil, Canada, Chile, Iceland, Japan, South Korea, New Zealand, Switzerland and the United States only table 720 was available. It includes these holdings. The two treatments can give very different shares for a country.',
  formula: '(loans + bonds) / (loans + bonds + shares)',
  inputs: ['company_capital_borrowed'],
  maths: {
    tex: String.raw`b = \dfrac{F + B}{F + B + S}`,
    where: [
      'b: part of companies that is paid for with loans [company_capital_borrowed]',
      'F: their loans',
      'B: their bonds',
      'S: what their shares are worth',
    ],
  },
};
export const newCapitalTaxFill: Method = {
  id: 'm_new_capital_tax_fill',
  title: 'What tax does to a new investment, from the rate in the law',
  explanation:
    'If a company could take nothing of a new machine off its profit, tax would put a fixed part on top of what the machine has to earn: the tax rate over what is left after tax. In truth the law lets companies take off much of it, sooner or later. So only a part of that remains.\n\nWe take this part from the countries that have both numbers, the middle one of them, and use it with the rate in the law of the country itself. Where that rate isn’t known either, it is the median of similar countries.\n\nRules for taking off machines differ a lot, so this is a guess. We tried it on the countries where the true number is known. The check at each number says how far off it was.',
  formula:
    'tax on a new investment = p x rate / (1 - rate); p = median of the same over countries with both numbers',
  inputs: ['new_capital_tax', 'profit_tax_rate'],
  maths: {
    tex: String.raw`x = p\,\dfrac{\tau}{1 - \tau}, \quad p = \operatorname{median}_{c}\left(x_c \cdot \dfrac{1 - \tau_c}{\tau_c}\right)`,
    where: [
      'x: tax on a new investment [new_capital_tax]',
      'τ: rate on profits in the law [profit_tax_rate]',
      'p: part of the tax that is left after what may be taken off',
      'c: countries that have both numbers',
    ],
  },
};
export const noChoiceAfter: Method = {
  id: 'm_no_choice_after',
  title: 'Who would have nothing to live on after a job goes, counted',
  explanation:
    "The American Census Bureau asks the same people about their work, what the others at home earn and what the home has at the bank. We take everybody of 18 to 64 who has work and ask: if the pay stopped today, who would live where nobody else earns, with less money than the home needs for so many months?\n\nWhat a home needs\nThe official line of poverty for a home of that size. That is little. With twice as much, more have nothing left, and that is the high end of the range.\n\nWhat it leaves out\nBenefits come on top: who gets them starts to count when they end. Debts aren't taken off, nor help from family elsewhere added. About a quarter of the amounts at the bank is filled in by the Census Bureau, since not everybody answers. Which level of schooling an occupation asks for is our reading of its title.\n\nHaving nothing to live on doesn't mean that somebody starts a business. It says who can't wait for a good job.",
  formula:
    'share = people where nobody else earns and money < months x need / all people with work of that level',
  inputs: ['nobody_else_earns'],
  maths: {
    tex: String.raw`p_m = \frac{N(a = 0,\; b < m\,c)}{N}`,
    where: [
      'p_m: have nothing to live on after m months [no_choice_after_1_month]',
      'N: people with work of that level',
      'a: others at home who earn',
      'b: money at the bank',
      'c: what the home needs in a month',
    ],
  },
};
export const noChoiceAfterFindex: Method = {
  id: 'm_no_choice_after_findex',
  title: 'Who would have nothing to live on after a job goes, from what people say',
  explanation:
    "The World Bank asked people how long their home could pay its expenses if its main income went: less than two weeks, about one month, about two, or more. We take the answers of those who work or look for work. After one month those with less than two weeks have nothing left, and half of those with about one month. After three months all have nothing left who said two months or less.\n\nThen we count only those with nobody else who earns. They are short of money more often than others. How much more, and how far simple work and work with a degree are apart, we take from the American count, as a step on a bell curve.\n\nWhat to keep in mind\nPeople counted loans, things to sell and help from family as well. In the American and German numbers only their own money counts. So these numbers can't be laid beside those. After more than three months we have nothing, since nobody was asked.",
  formula: 'share = nobody else earns x N(N^-1(part short of money) + step)',
  inputs: ['nobody_else_earns', 'no_choice_after_1_month', 'no_choice_after_3_months'],
  maths: {
    tex: String.raw`p = q\,\Phi\!\left(\Phi^{-1}(m) + s\right)`,
    where: [
      'p: have nothing to live on after so many months [no_choice_after_1_month]',
      'q: live where nobody else earns [nobody_else_earns]',
      'm: part of the people whose money is gone by then, by their own word',
      's: how much more often people of this level of work with nobody else who earns are short, from the United States',
    ],
  },
};
export const noChoiceAfterGermany: Method = {
  id: 'm_no_choice_after_germany',
  title: 'Who would have nothing to live on after a job goes, moved from the United States',
  explanation:
    'An American survey asks the same people what they have at the bank and who else at home earns. We found none for this country that we may read. So we begin with the American count and change the two things that we know here.\n\nMoney\nThe OECD counts in both countries who has less within reach than three or six months at the line of poverty: 34.5% and 46.8% here, 46.3% and 57.3% in the United States. We move the American shares by this step on a bell curve, so that no share goes below 0 or above all. One month takes the step of three, one and two years that of six.\n\nHomes\nThen we count how many live where nobody else earns here, in place of there.\n\nWhat it borrows\nThat the same people are alone and short of money as often as in the United States, and that the four levels of work are as far apart. Both may differ here. Benefits come on top: who gets them starts to count when they end.',
  formula: 'share = nobody else earns here x N(N^-1(share there / nobody else earns there) + step)',
  inputs: [
    'nobody_else_earns',
    'no_choice_after_1_month',
    'no_choice_after_3_months',
    'no_choice_after_6_months',
    'no_choice_after_12_months',
    'no_choice_after_24_months',
  ],
  maths: {
    tex: String.raw`p = q\,\Phi\!\left(\Phi^{-1}\!\left(\frac{p_{US}}{q_{US}}\right) + s\right)`,
    where: [
      'p: have nothing to live on after so many months [no_choice_after_1_month]',
      'q: live where nobody else earns [nobody_else_earns]',
      'p_{US}: the same as p in the United States',
      'q_{US}: the same as q in the United States',
      's: how much less often people here are short of money, a step on the bell curve',
    ],
  },
};
export const nobodyElseEarns: Method = {
  id: 'm_nobody_else_earns',
  title: 'Who lives where nobody else earns, counted',
  explanation:
    "The American Census Bureau asks everybody in a home what they earn each month. We count, of people of 18 to 64 who have work, how many live where nobody else had pay in that month: they live alone, with children, or with others who don't earn.\n\nWho shares a flat with somebody who earns doesn't count here, also if the two share nothing.",
  formula: 'share = people where nobody else earns / all people with work of that level',
  inputs: [],
  maths: {
    tex: String.raw`q = \frac{N(a = 0)}{N}`,
    where: [
      'q: live where nobody else earns [nobody_else_earns]',
      'N: people with work of that level',
      'a: others at home who earn',
    ],
  },
};
export const nobodyElseEarnsGermany: Method = {
  id: 'm_nobody_else_earns_germany',
  title: 'Who lives where nobody else earns, from the homes of a country',
  explanation:
    "Eurostat counts who lives with whom and who of them works. Whoever lives alone has nobody else who earns. In couples of which only one works, that is one of the two.\n\nFor homes of several adults who are no couple, such as grown children with a parent, the table doesn't say how many earn. We take them as homes of three. The low end takes none of them as the only one who earns, the high end as many as possible.\n\nBy the schooling that the work asks for there is no such table. In the United States the four levels hardly differ, so we take that small difference from there.",
  formula: 'share = (alone + couples with one who earns + part of other homes) / all who work',
  inputs: ['nobody_else_earns'],
  maths: {
    tex: String.raw`q = \frac{A + \tfrac{1}{2} C + H}{N} \cdot \frac{q_{US,l}}{q_{US}}`,
    where: [
      'q: live where nobody else earns [nobody_else_earns]',
      'A: live alone',
      'C: people in couples of which one works',
      'H: the only one who earns in other homes',
      'N: all who work',
      'q_{US,l}: the same in the United States, at this level of work',
      'q_{US}: the same in the United States, all levels',
    ],
  },
};
export const nobodyElseEarnsIlo: Method = {
  id: 'm_nobody_else_earns_ilo',
  title: 'Who lives where nobody else earns, from the kinds of homes',
  explanation:
    'The ILO counts how many people of 25 to 54 live alone, as a couple, with children or in a wider home, and how many women and men in each of these work. From this we guess how many live with somebody else who works.\n\nThe guess takes it that one has nothing to do with the other. But those who work often live with others who work. Where we can count, in the United States and roughly in Germany, too many come out as the only one who earns. So we take off as much as there, about a twelfth.\n\nBy the schooling that the work asks for there is no such table. In the United States the four levels hardly differ, so we take that small difference from there.',
  formula: 'share = (1 - other earner) x mended by the United States and Germany',
  inputs: ['other_earner_share', 'nobody_else_earns'],
  maths: {
    tex: String.raw`q = (1 - o)\,k\,\frac{q_{US,l}}{q_{US}}`,
    where: [
      'q: live where nobody else earns [nobody_else_earns]',
      'o: live with somebody else who works [other_earner_share]',
      'k: the count over the guess, average of the United States and Germany',
      'q_{US,l}: the same in the United States, at this level of work',
      'q_{US}: the same in the United States, all levels',
    ],
  },
};
export const cashShares: Method = {
  id: 'm_cash_shares',
  title: 'How long the cash of small companies lasts',
  explanation:
    'The US Census Bureau asked small companies how long the cash they have, loans and aid included, would cover their business. They could pick a step, from none to three months or more. The number is the share of those who knew, the mean of nine weeks in early 2022.\n\nSmall numbers are kept secret. So the share with less than a month is what remains when the longer steps are taken away. Where a kind has several branches, each counts by its number of companies.\n\nThis was after two years of pandemic, when many had state aid in the bank. In a normal year companies probably hold less.',
  formula: 'companies that named the step / companies that knew',
  inputs: [],
  maths: {
    tex: String.raw`c = \dfrac{\sum_t A_t}{\sum_t (1 - U_t)}`,
    where: [
      'c: share with cash for this long [cash_under_month]',
      'A_t: share that named this step in week t',
      'U_t: share that did not know',
    ],
  },
};
export const cashMonths: Method = {
  id: 'm_cash_months',
  title: 'The middle company and its cash',
  explanation:
    "Half of the companies have more cash than this and half less.\n\nWe know which share has less than four weeks' worth and which has three months or more. We read the middle off a line between the two, with time on a scale of ratios, since going from one month to two matters as much as from two to four. The answers leave a gap between two months and three, and we set that step at two and a half.",
  formula:
    'line between the share under four weeks and the share over two and a half months, at one half',
  inputs: ['cash_under_month', 'cash_over_quarter'],
  maths: {
    tex: String.raw`M = a \left(\dfrac{b}{a}\right)^{\frac{1/2 - s}{1 - l - s}}`,
    where: [
      'M: months of the middle company [cash_months]',
      'a: four weeks, in months',
      'b: 2.5 months',
      's: share under a month [cash_under_month]',
      'l: share with three months or more [cash_over_quarter]',
    ],
  },
};
export const closingReasons: Method = {
  id: 'm_closing_reasons',
  title: 'Why companies stopped, as their owners say',
  explanation:
    'The Census Bureau asked the owners of companies with employees whether the company had stopped, and why. The number is the share of those that had stopped whose owner ticked this reason.\n\nSeveral reasons could be ticked, so the shares add up to more than one. In 2017 one in five ticked "another reason", in 2012 one in three.\n\nWho answers is a weak spot. Closed companies are harder to reach, so some are probably missing. Where the uncertainty from the sample is above 30%, we leave the number out. Where the survey has one number for several of our kinds, each gets it, marked as an estimate.',
  formula: 'owners who ticked the reason / owners whose company had stopped',
  inputs: [],
  maths: {
    tex: String.raw`r = \dfrac{A_r}{R - L}`,
    where: [
      'r: share that names this reason [closings_low_sales]',
      'A_r: companies whose owner ticked it',
      'R: companies that reported whether they still run',
      'L: companies that still run',
    ],
  },
};
export const closingsForMoney: Method = {
  id: 'm_closings_for_money',
  title: 'What part of closings is about money',
  explanation:
    'A company that is sold goes on, so it isn\'t a closing here. Of the rest we compare two groups: those whose owner named too little cash or sales, and those whose owner named a reason of their own, that is retired, ill, died, away with the army, a single job that was done, or another business begun.\n\nThe estimate is the first group as a share of both. It takes for granted that those who only said "another reason" are split in the same way. Nobody knows that, so the note gives a wide range. At its lower end stand only those who named money, among all that stopped. At its upper end stand all but those who named a reason of their own.\n\nWe put the surveys of 2012 and 2017 together. In 2012 more owners named money than in 2017. Where a small reason is kept secret for 2017, we take its share of 2012.',
  formula: 'named money / (named money + named a reason of the owner), 2012 and 2017 together',
  inputs: [
    'closings_low_sales',
    'closings_owner_retired',
    'closings_sold',
    'closings_other_reason',
  ],
  maths: {
    tex: String.raw`m = \dfrac{\sum_t C_t}{\sum_t (C_t + W_t)}`,
    where: [
      'm: part of closings that is about money [closings_for_money]',
      'C_t: companies whose owner named too little cash or sales [closings_low_sales]',
      'W_t: all ticks for a reason of the owner',
      't: 2012 and 2017',
    ],
  },
};
export const consumptionImportFigaro: Method = {
  id: 'm_consumption_import_figaro',
  title: 'How much of what households buy comes from abroad',
  explanation:
    "Eurostat's tables show who sells to whom, between all industries of 50 economies. From them we take what households buy from abroad as it is, what they buy on trips abroad, and the imported part of what they buy at home: a loaf of bread made here holds imported wheat, fuel and machines. That last part we follow back through all the industries that supplied each other.\n\nWhat visitors from abroad buy in the country is left out. Taxes on products are left out too, so it is a share at the prices the sellers get.",
  formula: "(imports + bought abroad + m'(I - A_d)^-1 f_d) / everything households buy",
  inputs: ['eurostat_figaro'],
  maths: {
    tex: String.raw`\text{share} = \dfrac{\text{imports} + \text{bought abroad} + m'(I - A_d)^{-1} f_d}{\text{everything households buy}}`,
    where: [],
  },
};
export const consumptionImportTiva: Method = {
  id: 'm_consumption_import_tiva',
  title: 'How much of what is bought comes from abroad, OECD',
  explanation:
    "For countries that Eurostat's tables leave out, the OECD's trade tables say how much of the value of everything bought in the country was made abroad: by households, the state and for investment together. The state buys mostly services made at home, so for households alone the share is likely somewhat higher.",
  formula: 'foreign value added in domestic final demand / value added in final demand',
  inputs: ['oecd_tiva_2026'],
  maths: {
    tex: String.raw`\text{share} = \dfrac{\text{foreign value added in domestic final demand}}{\text{value added in final demand}}`,
    where: [],
  },
};
export const sectorFinalUseFigaro: Method = {
  id: 'm_sector_final_use_figaro',
  title: 'Who buys what each kind of business makes',
  explanation:
    "Eurostat's tables show what the state and non-profits buy for the public (schools, hospitals, offices) and what is bought to invest (buildings, machines, software), product by product. We divide each by all the country's businesses of that kind make.",
  formula: 'purchases by the state or for investment of home-made products / output',
  inputs: ['eurostat_figaro'],
  maths: {
    tex: String.raw`s = \dfrac{P}{Y}`,
    where: [
      's: the share of what a kind of business makes that the state or investment buys [share]',
      'P: what the state buys of products made at home and what is bought of them for investment [purchases]',
      'Y: all it makes [output]',
    ],
  },
};
export const automatableCost: Method = {
  id: 'm_automatable_cost',
  title: 'Cost that pays for work AI or robots could do',
  explanation:
    "What employees are paid for each euro this kind of business sells, in the EU input-output table of 2022, times the share of the tasks of its workers that AI or robots could do: their occupations' exposure to generative AI (ILO) and to robots, combined so that a task is never counted twice, weighted by the occupations of its workers in the EU labour force surveys. It is work that could be done by machines, not work that will be.",
  formula:
    'D1 / P1 x (1 - (1 - ai) (1 - robot)), ai and robot = sum over ISCO major groups of share of workers x exposure',
  inputs: ['sector_inputs', 'automation_exposure', 'robot_exposure', 'employment_by_occupation'],
  maths: {
    tex: String.raw`\begin{aligned} c &= \dfrac{D_1}{P_1}\,\bigl(1 - (1 - a)(1 - r)\bigr) \\ a &= \sum_M e_M\, x_M \end{aligned}`,
    where: [
      'c: the part of costs that AI or robots could do',
      'D_1: pay of employees',
      'P_1: output',
      'a, r: exposure to AI and to robots',
      'e_M: the share of workers in ISCO major group M',
      'x_M: the exposure of that group; r likewise',
    ],
  },
};
export const scarceCost: Method = {
  id: 'm_scarce_cost',
  title: 'Cost that pays for things nature or place limits',
  explanation:
    'What this kind of business pays, for each euro it sells, for farm, forest and fish products, mined goods, fuels, electricity and gas, water, and land and buildings, imports included, in the EU input-output table of 2022. For farming, mining and property its own operating surplus is added: it is mostly the rent of land and deposits. Better machines do not make these cheaper.',
  formula:
    '(sum of inputs A01 A02 A03 B C19 D E36 L68 + own B2A3G for farming, mining, real estate) / P1',
  inputs: ['sector_inputs'],
  maths: {
    tex: String.raw`c = \dfrac{\sum_j A_j + G}{P_1}`,
    where: [
      'c: the part of costs that goes to scarce things',
      'A_j: inputs from farming, mining, oil refining, power, water and real estate',
      'G: own operating surplus for farming, mining and real estate',
      'P_1: output',
    ],
  },
};
export const foreignWorkerShare: Method = {
  id: 'm_foreign_worker_share',
  title: 'Foreign workers as a share of all workers in Singapore',
  explanation:
    'The Ministry of Manpower counts foreign workers by their work pass and residents in a survey. We add the two and take the foreign part. The two counts are six months apart (December and June), and domestic workers are included.',
  formula: 'foreign workforce / (foreign workforce + resident labour force)',
  inputs: ['MOM foreign workforce numbers', 'MOM resident labour force'],
  maths: {
    tex: String.raw`f = \dfrac{L_F}{L_F + L_R}`,
    where: [
      'f: share of foreign workers',
      'L_F: the foreign workforce',
      'L_R: the resident labour force',
    ],
  },
};
export const workPermitShare: Method = {
  id: 'm_work_permit_share',
  title: 'Share of foreign workers on a work permit',
  explanation:
    'Work Permits are the passes tied to one employer, for lower-paid work and for domestic workers. We divide their number by all foreign workers in the same month.',
  formula: 'Work Permit (Total) / total foreign workforce',
  inputs: ['MOM foreign workforce numbers'],
  maths: {
    tex: String.raw`p = \dfrac{W}{L_F}`,
    where: [
      'p: share of foreign workers with a work permit',
      'W: work permits',
      'L_F: the whole foreign workforce',
    ],
  },
};
export const lcuToUsd: Method = {
  id: 'm_lcu_to_usd',
  title: 'Local money turned into US dollars',
  explanation:
    "An amount set in the country's own money, divided by the average exchange rate of the same year from the World Bank.",
  formula: 'amount in local currency / PA.NUS.FCRF',
  inputs: ['PA.NUS.FCRF'],
  maths: {
    tex: String.raw`v = \dfrac{v_{\text{local}}}{x}`,
    where: [
      'v: the amount in US dollars',
      'v_local: the amount in local currency',
      'x: local currency per dollar',
    ],
  },
};
export const pensionActiveShare: Method = {
  id: 'm_pension_active_share',
  title: 'Share of workers paying into the state pension',
  explanation:
    "Members who paid in for at least a year, as SSNIT gives them, over everyone at work in the ILO's modelled count. The two are counted differently, so read it as about one in seven.",
  formula: 'SSNIT active members / employment',
  inputs: ['SSNIT active members', 'employment'],
  maths: {
    tex: String.raw`p = \dfrac{A}{E}`,
    where: [
      'p: share of workers paying into the pension fund',
      'A: active members of the fund',
      'E: employment',
    ],
  },
};
export const goodsExportShare: Method = {
  id: 'm_goods_export_share',
  title: 'Share of one good in all goods sold abroad',
  explanation:
    'What the Bank of Ghana reports as earned from one good, over the earnings from all goods in the same year.',
  formula: 'exports of the good / merchandise exports',
  inputs: ['Bank of Ghana merchandise exports'],
  maths: {
    tex: String.raw`s = \dfrac{X_g}{X}`,
    where: ['s: share of goods exports', 'X_g: exports of the good', 'X: all merchandise exports'],
  },
};
export const cashTransferHouseholds: Method = {
  id: 'm_cash_transfer_households',
  title: 'Share of households that get the LEAP cash transfer',
  explanation:
    'Households in LEAP at the end of 2022, over all households counted in the 2021 census. A year apart.',
  formula: 'LEAP households / census households',
  inputs: ['LEAP households', 'census households'],
  maths: {
    tex: String.raw`c = \dfrac{H_{\text{paid}}}{H}`,
    where: [
      'c: share of households paid cash by the state',
      'H_paid: households in the programme',
      'H: households in the census',
    ],
  },
};
export const childCare: Method = {
  id: 'm_child_care',
  title: 'How much of social care is child care, and how much of it the state pays',
  explanation:
    'Our kind of business "social care" holds care homes, help for old and disabled people, and child care together. They live by different rules: who needs a place for a child depends on whether the parents work.\n\nPeople\nWe take the employees that businesses report for child care, and those of all social care. To both we add the businesses without employees, each as one person. Many people look after children at home and work for themselves. Their part of all who look after children is a figure of its own: who works alone can’t be let go, but earns less.\n\nSales\nThe same with what these businesses take in.\n\nWho pays\nThe OECD publishes what the state spends on child care, apart from preschool, as a part of GDP. We turn it into dollars and divide by all child care that is sold in the same year.\n\nPreschool classes in schools belong to education and are left out.',
  formula:
    'part of people = child care (employees + alone) / social care (employees + alone); part alone = child care alone / child care (employees + alone); paid by state = spending on child care of GDP x GDP / child care sold',
  inputs: [
    'child_care_part_of_care_jobs',
    'child_care_part_alone',
    'child_care_part_of_care_sales',
    'child_care_paid_by_state',
  ],
  maths: {
    tex: String.raw`c = \dfrac{e_c + a_c}{e_s + a_s}, \quad p = \dfrac{g \, Y}{S}`,
    where: [
      'c: part of social care that is child care',
      'e: employees, or sales of businesses that have some',
      'a: the same for businesses without employees',
      'p: part that the state pays',
      'g: public spending on child care, of GDP',
      'Y: GDP',
      'S: child care sold',
    ],
  },
};
export const childCareEurope: Method = {
  id: 'm_child_care_europe',
  title: 'How much of child care the state pays in Europe',
  explanation:
    'Child care is paid by the state and by parents. The part of the state is what it pays, divided by what both pay.\n\nThe state\nThe OECD publishes what the state spends on child care, apart from preschool, as a part of GDP.\n\nParents\nTo measure prices, Eurostat needs to know what households spend their money on. Child care is one line of that. We take its part and multiply it by all that households spend.\n\nHow sure this is\nWhat parents pay can hold fees for kindergartens that the OECD counts as preschool. So the part of the state is rather too low here, most of all in Denmark. Each figure says what it would be with the money for preschool. The truth lies between the two.\n\nCountries where one of the two is missing have no figure.',
  formula:
    'paid by state = public spending on child care, of GDP / (the same + weight of child care in prices x consumption without imputed rents / GDP)',
  inputs: ['child_care_paid_by_state'],
  maths: {
    tex: String.raw`p = \dfrac{g}{g + w \, c}`,
    where: [
      'p: part that the state pays',
      'g: public spending on child care, of GDP',
      'w: child care in what households spend',
      'c: what households spend, of GDP, without the rent of owners',
    ],
  },
};
export const childCareLent: Method = {
  id: 'm_child_care_lent',
  title: 'Child care in countries where we have no figure of our own',
  explanation:
    'So far we worked these figures out for the United States alone. Every other country borrows them until it has its own.\n\nThis can be far off, as poor and rich countries look after children in different ways.\n\nWhat the state pays is not borrowed. In the United States it is about a quarter, in thirteen countries of Europe that we worked out it is between two fifths and nearly all.',
  formula: 'value = value of the United States',
  inputs: [
    'child_care_part_of_care_jobs',
    'child_care_part_alone',
    'child_care_part_of_care_sales',
  ],
  maths: {
    tex: String.raw`x = x_{\text{USA}}`,
    where: ['x: the figure of any other country', 'x_USA: the figure of the United States'],
  },
};
export const closingBySize: Method = {
  id: 'm_closing_by_size',
  title: 'How often companies of each size close',
  explanation:
    'For each class of size: the companies that closed in the year over all that were there, and the staff of those that closed over all staff. We take the mean of years without a slump.\n\nWhy both\nMost companies are tiny, and tiny ones close most often. So the share of companies that close says little about how many jobs or debts go with them. The share of staff counts a company by its size.\n\nLimits\nIn Europe the top class is 10 people or more. Only the United States show companies with 500 or more apart. A large company can stop paying its debts and still stay open.',
  formula:
    'closing = mean over years (closed / all there); staff = mean over years (staff of the closed / all staff)',
  inputs: ['employers_closing_by_size', 'staff_in_closing_by_size'],
  maths: {
    tex: String.raw`c_g = \frac{1}{T}\sum_t \frac{D_{g,t}}{N_{g,t}}`,
    where: [
      'c_g: part that closes in a year in class g',
      'D: companies that closed, or their staff',
      'N: all companies there, or their staff',
      'T: number of years',
    ],
  },
};
export const privateCreditShareGdp: Method = {
  id: 'm_private_credit_share_gdp',
  title: 'Bank loans to companies and people as a share of GDP',
  explanation:
    'Credit of banks to the private sector at the end of the year, over GDP. GDP is worked out from the public debt and its share of GDP in the same report.',
  formula: 'private credit / (public debt / public debt share of GDP)',
  inputs: ['Bank of Ghana private credit', 'Bank of Ghana public debt'],
  maths: {
    tex: String.raw`k = \dfrac{K}{D / d}`,
    where: [
      'k: private credit as a share of GDP',
      'K: private credit',
      'D: public debt',
      'd: public debt as a share of GDP',
    ],
  },
};
export const foreignWorkerShareTha: Method = {
  id: 'm_foreign_worker_share_tha',
  title: 'Documented foreign workers as a share of the labour force in Thailand',
  explanation:
    'The ILO note counts the migrant workers the Department of Employment has on record, under all schemes, and gives the labour force from ILOSTAT. We divide the first by the second. Workers without papers are left out, so the share is too low.',
  formula: 'documented migrant workers / labour force',
  inputs: ['ILO TRIANGLE briefing Q1 2024 (documented workers', 'labour force)'],
  maths: {
    tex: String.raw`f = \dfrac{M}{L}`,
    where: ['f: share of foreign workers', 'M: documented migrant workers', 'L: the labour force'],
  },
};
export const fullTimeHours: Method = {
  id: 'm_full_time_hours',
  title: 'A full-time week against the average one',
  explanation:
    'The usual hours of employees who say that they work full time, over the usual hours of all employees. A minimum wage is held against full-time pay, and pay by kind of work is for everybody. This number leads from one to the other.',
  formula: 'usual hours full time / usual hours of all employees',
  inputs: ['full_time_hours'],
  maths: {
    tex: String.raw`F = \frac{h_F}{h}`,
    where: [
      'F: a full-time week against the average one; h_F: usual hours of employees who work full time; h: usual hours of all employees',
    ],
  },
};
export const fullTimeHoursByBands: Method = {
  id: 'm_full_time_hours_by_bands',
  title: 'A full-time week against the average one, from how many work how long',
  explanation:
    'The survey says how many employees worked 1 to 14 hours, 15 to 29 and so on. We take 35 hours and more as full time, the middle of each band as its hours (56 for 49 and more), and divide the full-time week by the average one.\n\nThe correction\nSomebody who works full time and took two days off looks like part time here, so the number comes out too high. In 36 European countries where people are also asked whether they work full time, it is 7% too high in the middle. We take that off everywhere, and never go below 1.',
  formula: 'week of those with 35 hours and more / week of all x 0.937',
  inputs: ['full_time_hours'],
  maths: {
    tex: String.raw`F = \max\left(1,\ k\, \frac{\sum_{b \ge 35} n_b\, h_b / \sum_{b \ge 35} n_b}{\sum_b n_b\, h_b / \sum_b n_b}\right)`,
    where: [
      'F: a full-time week against the average one; n_b: employees in band b of weekly hours; h_b: hours in the middle of the band; k: correction from the countries where both are known, 0.937',
    ],
  },
};
export const fullTimeHoursFill: Method = {
  id: 'm_full_time_hours_fill',
  title: 'The full-time week without a survey',
  explanation:
    'We take the median ratio of full-time to average hours in countries of the same income group. We use only weeks estimated from ILO hours bands, after correction. The countries where Eurostat asks about full-time work are used to estimate that correction and are left out of this median. With fewer than four peers we use all countries with a week from the bands.',
  formula: 'median of corrected full-time weeks divided by their own average weeks',
  inputs: ['full_time_hours'],
  maths: {
    tex: String.raw`F = \operatorname{median}_{c \in C} F_c`,
    where: [
      'F: ratio of full-time to average hours [full_time_hours]',
      'C: countries with an estimate from hours bands in the income group, or all such countries if there are fewer than four',
      'F_c: corrected ratio in country c [full_time_hours]',
    ],
  },
};
export const benefitInsuranceOnly: Method = {
  id: 'm_benefit_insurance_only',
  title: 'Unemployment insurance only, not means-tested support',
  explanation:
    'The ILO counts everyone paid any unemployment benefit, means-tested support included, and divides by the unemployed counted in the labour force survey. Our model has basic support as a step of its own. So where the ILO figure counts support too and the insurance benefit ends after a time, we count only those paid the insurance benefit, from the national agency, and divide by the same survey count of the unemployed. Agency and survey do not count quite the same people, so this is a ratio rather than a share.',
  formula: 'min(1, insurance recipients / (ILO labour force x unemployment rate))',
  inputs: ['benefit_coverage', 'workforce', 'unemployment_rate'],
  maths: {
    tex: String.raw`c = \min\!\left(1,\; \dfrac{R}{L\, u}\right)`,
    where: [
      'c: share of the unemployed with benefits',
      'R: people paid unemployment insurance',
      'L: the ILO labour force',
      'u: the unemployment rate',
    ],
  },
};
export const benefitRightAfterJobLoss: Method = {
  id: 'm_benefit_right_after_job_loss',
  title: 'Who gets unemployment benefits right after losing a job',
  explanation:
    'Many of the unemployed have no right to benefits any more, because they have been out of work too long, or never had one, because they never worked. Those who have just lost a job get benefits more often. Where nobody measures this, we take the share of all unemployed on benefits and divide it by the share who worked before and have been out of work for less time than the benefit lasts (ILO labour force surveys). We use the last paid month where we have a complete national schedule and the comparison duration elsewhere. The result lies between the share of all unemployed and 1. Where it comes out above 1, the counts do not fit together, and we use the highest measured value (Germany 0.83). Tested where it is measured, it runs 14% (USA) to 21% (Germany) high.',
  formula:
    'max(stock, stock / (worked before x out of work shorter than the paid duration)); above 1: highest measured value',
  inputs: [
    'benefit_coverage',
    'benefit_paid_months',
    'benefit_months',
    'UNE_TUNE_SEX_CAT_NB',
    'UNE_TUNE_SEX_AGE_DUR_NB',
  ],
  maths: {
    tex: String.raw`c = \max\!\left(c_0,\; \dfrac{c_0}{w\, s}\right)`,
    where: [
      'c: share paid benefits right after losing a job',
      'c_0: share of all the unemployed paid benefits',
      'w: share who worked before',
      's: share still within the paid period [benefit_paid_months] or comparison period [benefit_months]',
    ],
  },
};
export const benefitInflowShare: Method = {
  id: 'm_benefit_inflow_share',
  title: 'Insurance benefits for those who just lost a job, from monthly inflows',
  explanation:
    'The employment agency counts every month how many people became unemployed after work, and how many of them were taken on by the unemployment insurance. We add the twelve months of the year and divide the second sum by the first.',
  formula:
    'sum of inflows into the insurance branch from work / sum of all inflows from work, 12 months',
  inputs: ['benefit_right_after_job_loss'],
  maths: {
    tex: String.raw`c = \dfrac{\sum_t N^{\text{ins}}_t}{\sum_t N_t}`,
    where: [
      'c: share of those losing work who get insurance',
      'N^ins_t: people who came from work into insurance in month t',
      'N_t: all who came from work in that month, over 12 months',
    ],
  },
};
export const pairsFloor: Method = {
  id: 'm_pairs_floor',
  title: 'Small holdings added up',
  explanation:
    "To keep the tables light, a holding in a partner country that is worth less than 0.1% of the holder's GDP is not shown on its own: all of them are added up into one line called other. The total of each holder stays what the source says.",
  formula: 'other = sum of pairs with value < 0.001 GDP of the holder',
  inputs: ['holds_state_bonds_in', 'holds_shares_in', 'holds_bonds_in', 'gdp'],
  maths: {
    tex: String.raw`\text{other} = \sum \text{pairs with value} < 0.001\;\text{GDP of the holder}`,
    where: [],
  },
};
export const debtHolders: Method = {
  id: 'm_debt_holders',
  title: 'To whom the state owes its debt',
  explanation:
    'One table of the statistical office, the debt office or the central bank lists who holds the debt of the state. We divide each holder by the whole, so the shares add up to 1.\n\nFunds are insurers, pension funds, investment funds and other finance. Others are households, companies and public bodies. In the euro area, what the European Central Bank itself holds counts as abroad.',
  formula: 'debt held by the group / all the debt in the table',
  inputs: ['public_debt_held_by'],
  maths: {
    tex: String.raw`\text{share} = \dfrac{\text{debt held by the group}}{\text{all the debt in the table}}`,
    where: [],
  },
};
export const debtHoldersBooks: Method = {
  id: 'm_debt_holders_books',
  title: 'To whom the state owes its debt, from the books of the banks',
  explanation:
    'Where no table lists the holders, we ask the holders. The central bank, the banks and other finance report to the IMF what the state owes them. We divide each by the gross debt of the state. The part abroad comes from another table, on public debt or on debt owed abroad, and what is then left belongs to others: households, companies and public bodies.\n\nThe pieces come from different tables, and banks count at market value while the debt is counted at its nominal value. So the parts can be a few points off. Where they add up to more than 1.1, we leave the country out.',
  formula: 'claims on the state / gross debt; others = 1 - abroad - central bank - banks - funds',
  inputs: ['public_debt_held_abroad'],
  maths: {
    tex: String.raw`s_h = \dfrac{c_h}{D} \;\text{ and }\; s_{\text{others}} = 1 - a - \sum_h s_h`,
    where: [
      'c: what the state owes a group of holders at home by their books',
      'D: gross debt of the state',
      'a: share owed abroad',
      'h: central bank or banks or funds',
    ],
  },
};
export const debtHoldersHome: Method = {
  id: 'm_debt_holders_home',
  title: 'To whom the state owes its debt, bonds at home and debt abroad',
  explanation:
    'The central bank lists who holds the bonds of the state. It says little about loans from abroad. So we took the part owed abroad from the statistics of external debt, and divided the rest as the bonds held at home are divided.',
  formula: 'holder = (1 - share abroad) * bonds of the holder / bonds held at home',
  inputs: ['public_debt_held_by'],
  maths: {
    tex: String.raw`s_h = (1 - a) \cdot \dfrac{b_h}{\sum_k b_k}`,
    where: [
      'a: share owed abroad',
      'b_h: bonds that this group at home holds',
      '\\sum_k b_k: all bonds held at home',
    ],
  },
};
export const debtHoldersWorld: Method = {
  id: 'm_debt_holders_world',
  title: 'To whom the states of the world owe their debt',
  explanation:
    'Nobody publishes this for the whole world, so we took the mean of all countries. A state that owes more counts for more: the weight of a country is the debt of its state in dollars. So the United States, Japan and China decide most of it.',
  formula: 'share of a holder = sum(share_i * debt_i * GDP_i) / sum(debt_i * GDP_i)',
  inputs: ['public_debt_held_by', 'public_debt', 'gdp'],
  maths: {
    tex: String.raw`s_h = \dfrac{\sum_i s_{hi}\, D_i}{\sum_i D_i}`,
    where: [
      's_{hi}: share of the debt of country i that this group holds',
      'D_i: debt of the state of country i in dollars',
    ],
  },
};
export const decemberInsurance: Method = {
  id: 'm_december_insurance',
  title: 'Insurance recipients at the end of December',
  explanation:
    'Kela and the unemployment funds count recipients at year-end. Divide earnings-related and basic allowance recipients by the number aged 15–74 looking for work in the December labour force survey. Exclude the labour market subsidy. Survey and administrative definitions differ. The bounds reflect sampling uncertainty in the denominator only.',
  formula: 'ratio = min(1, (earnings-related + basic) / December unemployed)',
  inputs: ['fin_unemployment_yearbook_2024', 'statfi_december_2024'],
  maths: {
    tex: String.raw`c=\min\left(1,\frac{E+B}{U}\right)`,
    where: [
      'c: insurance coverage',
      'E: earnings-related recipients at year-end',
      'B: basic allowance recipients at year-end',
      'U: unemployed people in December',
    ],
  },
};
export const debtHoldersFill: Method = {
  id: 'm_debt_holders_fill',
  title: 'To whom the state owes its debt, where nobody publishes it',
  explanation:
    'This is a guess. We kept what is known: the part abroad, and what the central bank or the banks report to the IMF. For the rest we took the middle value of similar countries that publish it, and scaled it so that all holders add up to 1.\n\nSimilar means the same region and the same level of income, else the same level of income alone, else all. Countries that are themselves filled this way are never used. States differ much in this: a single country can be far from the middle.',
  formula: 'holder = (1 - what is known) * median of similar countries / sum of these medians',
  inputs: ['public_debt_held_by', 'public_debt_held_abroad'],
  maths: {
    tex: String.raw`s_h = (1 - s_{\text{known}}) \cdot \dfrac{\tilde{s}_h}{\sum_k \tilde{s}_k}`,
    where: [
      's_{\\text{known}}: what is known, such as the share owed abroad',
      '\\tilde{s}_h: middle value of this group of holders in similar countries',
      '\\sum_k \\tilde{s}_k: the same for all groups that are not known',
    ],
  },
};
export const companiesOther: Method = {
  id: 'm_companies_other',
  title: 'Companies owned in all other countries',
  explanation:
    "A stake in the companies of a partner that is worth less than 0.1% of the owner's GDP is not shown on its own. This line is the owner's total less the partners that are shown. It also holds what the owner's statistical office keeps secret, because a single company could be recognised.",
  formula: 'other = total - partners shown',
  inputs: ['owns_companies_in', 'gdp'],
  maths: { tex: String.raw`\text{other} = \text{total} - \text{partners shown}`, where: [] },
};
export const debtCurrency: Method = {
  id: 'm_debt_currency',
  title: 'In which money a country owes abroad',
  explanation:
    'When a country owes dollars and its own money falls, the debt grows in its own money, though nobody borrowed more. A debt in its own money stays as it is, and the lender abroad bears the loss.\n\nThe source gives the debt in each currency. We divide by the whole. Other is what is left after the dollar, the euro and the own money.',
  formula: 'share = debt in the currency / all debt; other = 1 - dollar - euro - own money',
  inputs: ['foreign_debt_in_currency', 'state_foreign_debt_in_currency'],
  maths: {
    tex: String.raw`s_c = \dfrac{d_c}{D}`,
    where: [
      "c: the dollar or the euro or the country's own money",
      'd: debt in that currency',
      'D: all the debt; other is what is left',
    ],
  },
};
export const loansForeignMoneyParts: Method = {
  id: 'm_loans_foreign_money_parts',
  title: 'Loans of companies in foreign money, from sums for all borrowers',
  explanation:
    'The central bank says how much of all loans is in foreign money and how much all companies owe, but not both together. Where it also says what people owe in foreign money, we take that off. Where it doesn’t, we count all of it as loans of companies, and the result is the most it can be.',
  formula: 'part = (loans in foreign money - those of people) / (all loans - those of people)',
  inputs: ['loans_in_foreign_currency_by_borrower'],
  maths: {
    tex: String.raw`v = \dfrac{V - V_p}{L - L_p}`,
    where: [
      'v: part of loans of companies in foreign money [loans_in_foreign_currency_by_borrower]',
      'V: all loans in foreign money',
      'V_p: those of people',
      'L: all loans',
      'L_p: loans of people',
    ],
  },
};
export const foreignPosition: Method = {
  id: 'm_foreign_position',
  title: 'What a country owns and owes abroad',
  explanation:
    'Each country tells the IMF what its people, companies, banks and state own in other countries at the end of the year, and what the rest of the world owns in it, at market value where there is one. We divide it by what the country makes in a year.\n\nDirect investment is a company or a lasting stake in one. Shares and bonds are holdings without a say in the company. Loans include deposits in banks abroad and unpaid bills. Reserves are what the central bank keeps.',
  formula: 'position at the end of the year / GDP',
  inputs: ['foreign_assets_share_gdp', 'foreign_liabilities_share_gdp'],
  maths: {
    tex: String.raw`\text{share} = \dfrac{\text{position at the end of the year}}{\text{GDP}}`,
    where: [],
  },
};
export const foreignIncome: Method = {
  id: 'm_foreign_income',
  title: 'What a country earns and pays on it',
  explanation:
    'Interest, dividends and profits that came in from abroad in the year, or went out, by the kind of holding that earned them, divided by GDP. Profits that a company keeps count as paid to its owner and invested again. Set against what is owned, it gives the return.',
  formula: 'investment income of the year / GDP',
  inputs: ['investment_income_received_share_gdp', 'investment_income_paid_share_gdp'],
  maths: {
    tex: String.raw`\text{share} = \dfrac{\text{investment income of the year}}{\text{GDP}}`,
    where: [],
  },
};
export const foreignReckoned: Method = {
  id: 'm_foreign_reckoned',
  title: 'What Kuwait owns abroad, with its state fund',
  explanation:
    'Kuwait tells the IMF what it earns abroad, with the income of its state fund, the Kuwait Investment Authority. What the fund owns is not in what the country reports, since the law forbids to say how much it has. So in the books the country would earn more on its shares in a year than they are worth.\n\nWe turn it round. We take what Kuwait earned on shares and on bonds and divide it by the return that the middle one of all other places earned on the same kind. Loans, reserves and stakes in companies stay as published.\n\nThe result is about a fifth above the published property and the size of the fund taken together. The U.S. State Department gives that size only as "more than 1 trillion dollars", early in the year. If the fund earns more than the middle place on what it owns, our number is too high.',
  formula: 'income of the year / middle return of the other places',
  inputs: ['investment_income_received_share_gdp', 'foreign_assets_share_gdp'],
  maths: {
    tex: String.raw`a = \dfrac{I}{\operatorname{median}(r)}`,
    where: [
      'a: what is owned abroad of this kind [foreign_assets_share_gdp]',
      'I: what it earned in the year [investment_income_received_share_gdp]',
      'r: what other places earned on the same kind over what they own',
    ],
  },
};
export const fundRule: Method = {
  id: 'm_fund_rule',
  title: 'What the rules of a state fund say',
  explanation:
    "We read the law, the budget or the fund's own account of itself, and sorted what it says into a few kinds: which income goes in, and when money may come out. The words themselves stand in each record. A rule is what is written. States also change their rules when money is short, as Kuwait did in 2026.",
  formula: '',
  inputs: ['swf_in_rule', 'swf_out_rule'],
};
export const fundAbroadRead: Method = {
  id: 'm_fund_abroad_read',
  title: 'How much of a fund is abroad, where only words tell',
  explanation:
    'The fund says in words where it invests, but gives no number for all of it. We turned the words into a share, and each record says in which direction it may be wrong.',
  formula: '',
  inputs: ['swf_abroad_share'],
};
export const fundAbroadPart: Method = {
  id: 'm_fund_abroad_part',
  title: 'How much of a fund is abroad',
  explanation:
    "What the fund's foreign part is worth, divided by all that it is worth. Both come from the same report.",
  formula: 'share abroad = foreign part / whole fund',
  inputs: ['swf_abroad_share'],
  maths: {
    tex: String.raw`\text{share abroad} = \dfrac{\text{foreign part}}{\text{whole fund}}`,
    where: [],
  },
};
export const fundOutIn: Method = {
  id: 'm_fund_out_in',
  title: 'How much of the oil income the budget takes out again',
  explanation:
    'What the fund paid to the budget in a year, divided by what oil and gas brought into the fund in that year. Below 1 the fund grows from oil. Above 1 the state spends more than oil brings in, and what the fund earns, or the fund itself, pays for it.',
  formula: 'out for each dollar in = paid to the budget / oil income put in',
  inputs: ['swf_out_per_in'],
  maths: {
    tex: String.raw`\text{out for each dollar in} = \dfrac{\text{paid to the budget}}{\text{oil income put in}}`,
    where: [],
  },
};
export const homeWorth: Method = {
  id: 'm_home_worth',
  title: 'Rent, tax and upkeep beside what homes are worth',
  explanation:
    'What homes are worth is taken from the national accounts: the homes themselves after wear, for the whole country, and the land under them. Few countries publish the land under homes alone, so we used all land of households beside the homes of households, and gave the same proportion to homes that companies and towns own. Rents are those that tenants pay and those that owners would pay for their own home, as statistics offices reckon them. So this is what a home earns in a year, before costs, not what a buyer pays today for a home that is let.',
  formula: 'share = amount in a year / (homes * (1 + land of households / homes of households))',
  inputs: ['home_land_share', 'home_rent_yield', 'home_tax_share'],
  maths: {
    tex: String.raw`s = \dfrac{A}{H\,(1 + L/D)}`,
    where: [
      'A: rent, tax or upkeep in a year',
      'H: homes of the whole country',
      'L: land of households',
      'D: homes of households',
    ],
  },
};
export const homeLandMedian: Method = {
  id: 'm_home_land_median',
  title: 'Land under homes where nobody publishes it',
  explanation:
    'The country publishes what its homes are worth, but not the land. We took the middle value of similar countries that publish both. Land prices differ much from one country to the next, so this is rough.',
  formula: 'land over homes = median(land over homes of similar countries)',
  inputs: ['home_land_share'],
  maths: {
    tex: String.raw`\dfrac{L}{D} = \operatorname{median}_{c}\Bigl(\dfrac{L_c}{D_c}\Bigr)`,
    where: [
      'L: land of households',
      'D: homes of households',
      'c: similar countries that publish both',
    ],
  },
};
export const homeTaxSplit: Method = {
  id: 'm_home_tax_split',
  title: 'Tax on homes where only the tax of all owners is known',
  explanation:
    'What homes are worth is taken from the national accounts: the homes themselves after wear, for the whole country, and the land under them. Few countries publish the land under homes alone, so we used all land of households beside the homes of households, and gave the same proportion to homes that companies and towns own. The country reports the yearly tax on land and buildings for all owners together, firms too. We gave homes the middle share of the countries that report both.',
  formula:
    'tax share = tax of all owners * median(tax of households / tax of all owners) / worth of homes with land',
  inputs: ['home_land_share', 'home_tax_share'],
  maths: {
    tex: String.raw`s = \dfrac{T \times \operatorname{median}_{c}(T^{h}_c / T_c)}{H\,(1 + L/D)}`,
    where: [
      'T: tax on land and buildings of all owners',
      'T^h: the same of households',
      'c: countries that report both',
      'H: homes of the whole country',
      'L: land of households',
      'D: homes of households',
    ],
  },
};
export const homeUpkeep: Method = {
  id: 'm_home_upkeep',
  title: 'What the upkeep of homes costs',
  explanation:
    'What homes are worth is taken from the national accounts: the homes themselves after wear, for the whole country, and the land under them. Few countries publish the land under homes alone, so we used all land of households beside the homes of households, and gave the same proportion to homes that companies and towns own. Upkeep is what people pay for repairs of the home they live in, and what owners who let or live in homes buy from builders. Offices and shops that are let are in the second part too, so it is a little high. Big works that make a home last longer are not here: statistics count them as new building.',
  formula:
    'upkeep share = (repairs paid by households + building work bought by owners) / worth of homes with land',
  inputs: ['home_land_share', 'home_upkeep_share'],
  maths: {
    tex: String.raw`s = \dfrac{R + B}{H\,(1 + L/D)}`,
    where: [
      'R: repairs paid by the people in the homes',
      'B: building work bought by owners',
      'H: homes of the whole country',
      'L: land of households',
      'D: homes of households',
    ],
  },
};
export const homeUpkeepMedian: Method = {
  id: 'm_home_upkeep_median',
  title: 'What the upkeep of homes costs, partly guessed',
  explanation:
    'What people pay for repairs of the home they live in is published. What owners buy from builders is not for this country, so we took the middle value of similar countries that publish it, as a share of what homes are worth.',
  formula:
    'upkeep share = repairs paid by households / worth of homes with land + median(owners share of similar countries)',
  inputs: ['home_land_share', 'home_upkeep_share'],
  maths: {
    tex: String.raw`s = \dfrac{R}{V} + \operatorname{median}_{c}\Bigl(\dfrac{B_c}{V_c}\Bigr)`,
    where: [
      'R: repairs paid by the people in the homes',
      'V: homes with their land',
      'B: building work bought by owners',
      'c: similar countries that publish it',
    ],
  },
};
export const homeLoanMiddle: Method = {
  id: 'm_home_loan_middle',
  title: 'The middle of a published range',
  explanation:
    'The source gives a range, or one number for each group of buyers or kind of home, and no average of all. We took the middle.',
  formula: 'value = middle of the published numbers',
  inputs: ['home_loan_to_price', 'home_loan_years', 'home_cash_share'],
  maths: {
    tex: String.raw`x = \operatorname{median}_{k}(x_k)`,
    where: ['x_k: the ends of the range, or the number of each group'],
  },
};
export const homeLoanGroups: Method = {
  id: 'm_home_loan_groups',
  title: 'The average of two groups of buyers',
  explanation:
    'The source gives one average for people who buy their first home and one for those who buy again. We weighed each by its number of loans.',
  formula:
    'value = (loans of first buyers * their average + loans of others * their average) / all these loans',
  inputs: ['home_loan_to_price', 'home_loan_years'],
  maths: {
    tex: String.raw`x = \dfrac{\sum_k n_k\, x_k}{\sum_k n_k}`,
    where: ['n_k: loans of the group', 'x_k: average of the group'],
  },
};
export const homesSold: Method = {
  id: 'm_homes_sold',
  title: 'Homes sold in a year',
  explanation:
    'Homes that were sold in the year over all homes of the country at the census of 2021, empty ones too. Most sellers buy another home, so far fewer homes come free for good.',
  formula: 'share = homes sold in the year / all homes',
  inputs: ['homes_sold_share'],
  maths: {
    tex: String.raw`s = \dfrac{V}{H}`,
    where: ['V: homes sold in the year', 'H: all homes'],
  },
};
export const hoursFill: Method = {
  id: 'm_hours_fill',
  title: 'Hours in an occupation without a survey',
  explanation:
    'This is a guess. We take the middle of the countries in the same region with the same income level. With fewer than four of them it is the middle of all with the same income level, and then of all.',
  formula: 'middle of similar countries',
  inputs: ['hours_by_occupation'],
  maths: {
    tex: String.raw`q_o = \operatorname{median}_{c} q_{o,c}`,
    where: [
      'q_o: how long a week in occupation o is against the average; q_{o,c}: the same in a similar country c with a survey',
    ],
  },
};
export const hoursOfGroup: Method = {
  id: 'm_hours_of_group',
  title: 'How long people in an occupation work, by its group',
  explanation:
    "The survey doesn't show this occupation alone, or too few were asked. So it takes the hours of the group that it belongs to. Doctors and nurses get the hours of all health professionals, for example.",
  formula: 'hours of employees in the group / hours of all employees',
  inputs: ['hours_by_occupation'],
  maths: {
    tex: String.raw`q_o = \frac{h_G}{h}`,
    where: [
      'q_o: how long a week in occupation o is against the average; h_G: hours a week of employees in the group G that it belongs to; h: hours a week of all employees',
    ],
  },
};
export const hoursRatio: Method = {
  id: 'm_hours_ratio',
  title: 'How long people in an occupation work',
  explanation:
    "The hours that employees in this occupation worked in a week, over the hours of all employees of the country. 0.8 means a week that is a fifth shorter than the average.\n\nWhat it is for\nPay is published for a month. Somebody who works half the week earns half of it, and that isn't low pay for an hour. Pay for a month over this number is pay for an hour, against the average.\n\nWhat was left out\nThe newest survey since 2012 counts, and 2020 only where there is no other, because many places were closed. Values that the ILO calls unreliable are left out. So are Belarus and Algeria: their tables hold a tenth of the hours and numbers of people.\n\nLimits\nThese are the hours of one week, with the weeks of people on leave in it. Teachers look shorter than they are where the survey was taken in the holidays.",
  formula: 'hours of employees in the occupation / hours of all employees',
  inputs: ['hours_by_occupation'],
  maths: {
    tex: String.raw`q_o = \frac{h_o}{h}`,
    where: [
      'q_o: how long a week in occupation o is against the average; h_o: hours a week of its employees; h: hours a week of all employees',
    ],
  },
};
export const homeSaleMonths: Method = {
  id: 'm_home_sale_months',
  title: 'From the claim in court until the home is taken back',
  explanation:
    'Half of the cases in which the home was taken back took longer than this, and half less. It counts from the claim in court, for all orders of the court, also those that were put off at first.\n\nWhat it is not\nIt leaves out the time from the first missed payment to the claim, and from the day the home is taken back to its sale. Most people who miss a payment never get that far. So no run takes it for the time to a forced sale.',
  formula: 'months = weeks * 7 / (365.25 / 12)',
  inputs: ['home_sale_months'],
  maths: {
    tex: String.raw`m = \dfrac{12\, d}{365.25}`,
    where: ['d: days from the claim until the home is taken back, seven for each week'],
  },
};
export const homeTaxGdp: Method = {
  id: 'm_home_tax_gdp',
  title: 'Tax on homes where only the tax of all owners is known',
  explanation:
    'The country reports the yearly tax on land and buildings for all owners together, firms too. We gave homes the middle share of the countries that report both.',
  formula: 'tax on homes = tax of all owners * median(tax of households / tax of all owners)',
  inputs: ['home_tax_gdp'],
  maths: {
    tex: String.raw`t = T \times \operatorname{median}_{c}(T^{h}_c / T_c)`,
    where: [
      'T: tax on land and buildings of all owners over GDP',
      'T^h: the same of households',
      'c: countries that report both',
    ],
  },
};
export const homeLendingMedian: Method = {
  id: 'm_home_lending_median',
  title: 'Home loans and sales where nothing was found',
  explanation:
    'We took the middle value of similar countries: the same region and income level, or the same income level if fewer than four of those have a number. Laws and habits differ much between countries, so this is rough.',
  formula: 'value = median(values of similar countries)',
  inputs: [
    'home_loan_to_price',
    'home_loan_years',
    'home_cash_share',
    'homes_sold_share',
    'home_sale_months',
    'home_tax_gdp',
  ],
  maths: {
    tex: String.raw`x = \operatorname{median}_{c}(x_c)`,
    where: ['c: similar countries that have a number'],
  },
};
export const householdBuys: Method = {
  id: 'm_household_buys',
  title: 'From whom households buy',
  explanation:
    "Eurostat's tables show what the households of a country buy from each kind of business, at home and in every other country. We divide each by all they buy from businesses. The shop's own part of a price counts with the shops and the carrier's with transport, so food here is what the food maker gets.\n\nThe prices are without taxes on products. What visitors from abroad buy in the country is inside, and what people buy on trips abroad is not, as the tables don't say from which kind of business.",
  formula: 'bought from this kind of business / all that is bought',
  inputs: ['eurostat_figaro'],
  maths: {
    tex: String.raw`s_k = \dfrac{b_k}{\sum_j b_j}`,
    where: [
      'b: what households buy from a kind of business at home and abroad',
      'k: the kind of business',
    ],
  },
};
export const householdImport: Method = {
  id: 'm_household_import',
  title: 'How much of it is made abroad',
  explanation:
    'Of what households buy from a kind of business, the part that is made in another country, from the same tables. A home-made product with foreign parts counts as home-made.',
  formula: 'bought from makers abroad / bought from all makers',
  inputs: ['eurostat_figaro'],
  maths: {
    tex: String.raw`m_k = \dfrac{b_k^{\text{abroad}}}{b_k}`,
    where: ['b: what households buy from a kind of business', 'k: the kind of business'],
  },
};
export const targetMidpoint: Method = {
  id: 'm_target_midpoint',
  title: 'The middle of a target range',
  explanation:
    'Some central banks name only a range for inflation, such as 1% to 3%, without a figure in its middle. We take the middle of the range as the target that inflation is compared with.',
  formula: 'target = (low + high) / 2',
  inputs: ['inflation_target'],
  maths: {
    tex: String.raw`\pi^* = \dfrac{\pi_{\text{low}} + \pi_{\text{high}}}{2}`,
    where: ['π*: the inflation target', "π_low, π_high: the ends of the bank's band"],
  },
};
export const billedOther: Method = {
  id: 'm_billed_other',
  title: 'What trade is billed in',
  explanation:
    'The money on the bill decides who feels a change of the exchange rate. When a country sells in dollars and its own money falls, each sale brings in more of its own money, while buyers abroad see the same price. What it buys in dollars gets dearer at home at once.\n\nThe data set gives the shares of the dollar, the euro and the own money, from customs offices, central banks and statistical offices. What is left to 100% is other money. Where a country does not report the share of its own money, it sits in the rest, and the note says so.',
  formula: 'other = 1 - dollar - euro - own money',
  inputs: ['exports_billed_in', 'imports_billed_in'],
  maths: {
    tex: String.raw`o = 1 - d - e - h`,
    where: [
      'o: share billed in other money',
      'd: in US dollars',
      'e: in euros',
      "h: in the country's own money",
    ],
  },
};
export const billedFill: Method = {
  id: 'm_billed_fill',
  title: 'What trade is billed in, from similar countries',
  explanation:
    'The money on the bill decides who feels a change of the exchange rate. When a country sells in dollars and its own money falls, each sale brings in more of its own money, while buyers abroad see the same price. What it buys in dollars gets dearer at home at once.\n\nFor this country no figure was found. We take the middle value of countries in the same region and with the same income level, at least four, else of all with that income level, and scale the shares so that they add up to 100%. Countries whose own money is the dollar or the euro are left out, as they bill far more in it. A country that uses the euro is filled from other euro countries. Where the dollar is the own money, the share that others bill in theirs is added to the dollar.',
  formula: 'share of a currency = median over similar countries; scaled to sum 1',
  inputs: ['exports_billed_in', 'imports_billed_in'],
  maths: {
    tex: String.raw`b_{c;k} = \dfrac{\operatorname{median}_{j \in g(c)} b_{j;k}}{\sum_k \operatorname{median}_{j \in g(c)} b_{j;k}}`,
    where: [
      'b: share billed in currency k',
      'c: the country without a figure',
      'g(c): similar countries with a figure',
    ],
  },
};
export const billedChina: Method = {
  id: 'm_billed_china',
  title: 'How we estimate the currencies on China’s invoices',
  explanation:
    'In 2024, 27.2% of payments for Chinese goods trade across borders were in yuan. Soochow Securities reports an increase of 2.4 percentage points, which implies 24.8% in 2023. China Daily Asia repeats the 2024 figure. The two accounts refer to one observation.\n\nPayments and invoices\nThe statistic covers exports and imports together. We assume the same yuan share on invoices in each direction. Neither that split nor the currency on the invoices was directly observed.\n\nOther currencies\nWe divide the remaining 72.8% in proportion to the median shares of dollars, euros and other currencies among similar countries. We use export data for exports and import data for imports. These shares come from the Global Currencies Database, under CC BY-NC-SA 4.0.',
  formula:
    'Yuan share = 0.272. Share of each other currency = 0.728 × its median share / sum of the three median shares.',
  inputs: [
    'pboc_rmb_2025',
    'china_daily_rmb',
    'invoicing_2025',
    'exports_billed_in',
    'imports_billed_in',
  ],
  maths: {
    tex: String.raw`b_{\text{yuan}} = 0.272 \;\text{ and }\; b_k = (1 - 0.272)\; \dfrac{\tilde b_k}{\sum_k \tilde b_k}`,
    where: [
      'b: share billed in a currency',
      '\\tilde b: the same share in similar countries',
      'k: dollar or euro or other',
    ],
  },
};
export const miningExportShare: Method = {
  id: 'm_mining_export_share',
  title: 'What part of oil, gas and ores goes abroad',
  explanation:
    'Trade records list every product that a country sells abroad. We add up what comes straight out of the ground: coal, crude oil, gas, ores, stone, salt, gold and rough gems. Then we divide by all that mining sells, at home and abroad. It is never more than 95%, as some is always used at home.\n\nWhat is not in it\nRefined fuel and smelted metal. Refineries and smelters make them, which are other kinds of business.\n\nHow far off it can be\nWe tried it on the 18 countries with much mining that the OECD follows: the middle one is 14 points off.',
  formula:
    'share = min(0.95, mined goods sold abroad / GDP / (value added of mining / (1 - what mining buys from others)))',
  inputs: ['sector_value_added', 'sector_inputs'],
  maths: {
    tex: String.raw`x = \min\left(0.95,\; \dfrac{G\,(1 - b)}{V}\right)`,
    where: [
      'G: mined goods sold abroad, as a share of GDP',
      'V: value added of mining, as a share of GDP',
      'b: what mining buys from other businesses, as a share of its sales',
    ],
  },
};
export const miningExportShareFill: Method = {
  id: 'm_mining_export_share_fill',
  title: 'What part of oil, gas and ores goes abroad, where trade records hide it',
  explanation:
    'Some countries sell oil that shows in no trade record, for example under sanctions. Where the records show less than half of the exports that the national accounts have, we don’t use them. This is then a guess from the eight countries in which oil, gas, coal and ores earn the nearest to the same share of GDP: the middle value of what mining sells abroad there. In countries that we know, the middle one is 19 points off.',
  formula: 'share = median of the eight likes',
  inputs: ['sector_export_share', 'exports'],
  maths: {
    tex: String.raw`x = \tilde{x}`,
    where: [
      '\\tilde{x}: middle value of the eight countries where the ground earns the nearest to as much',
    ],
  },
};
export const miningFuelShare: Method = {
  id: 'm_mining_fuel_share',
  title: 'How much of mining is oil, gas and coal',
  explanation:
    'The OECD has two groups of mines: those for oil, gas and coal, and those for ores, stone, sand and salt. We divide what the first adds to the economy by what both add.',
  formula: 'value added of oil, gas and coal / value added of both groups',
  inputs: ['oecd_tiva_2026_mining'],
  maths: {
    tex: String.raw`f = \dfrac{V_{\text{fuel}}}{V_{\text{fuel}} + V_{\text{ores}}}`,
    where: [
      'V_{\\text{fuel}}: what mines and wells for oil, gas and coal add to the economy',
      'V_{\\text{ores}}: what mines for ores, stone, sand and salt add',
    ],
  },
};
export const miningFuelShareRents: Method = {
  id: 'm_mining_fuel_share_rents',
  title: 'How much of mining is oil, gas and coal, where the OECD has no table',
  explanation:
    'The World Bank says what oil, gas, coal and ores each earn above what it costs to get them out. We take the part of the first three. It leaves out stone and sand, so it is a little high for oil countries. In the 79 countries with both figures the middle difference is 13 points. Where nothing of all this is found, what mining there is digs stone or sand, and the share is zero.',
  formula: 'rents of oil, gas and coal / rents of oil, gas, coal and ores',
  inputs: ['wb_wdi_rents'],
  maths: {
    tex: String.raw`f = \dfrac{R_{\text{oil}} + R_{\text{gas}} + R_{\text{coal}}}{R_{\text{oil}} + R_{\text{gas}} + R_{\text{coal}} + R_{\text{ores}}}`,
    where: ['R: what each earns above what it costs to get it out, share of GDP'],
  },
};
export const miningStateShare: Method = {
  id: 'm_mining_state_share',
  title: 'What the state gets of what mines and wells make',
  explanation:
    'We take what the state got from oil, gas and mining in a year: taxes, fees, its own share of the oil and dividends of its companies. We divide that by all that mining made in the same year, which is wages and profits together. Where there are several years we take the middle of the newest five, as taxes are often paid a year late.\n\nWhat it can’t say\nWhen the price falls, the state may lose more than this share, since taxes on profits fall faster than sales.',
  formula: 'share = income of the state from mining / value added of mining, in the same year',
  inputs: ['sector_value_added'],
  maths: {
    tex: String.raw`\tau = \operatorname{med}_{y} \dfrac{R_y}{M_y}`,
    where: [
      'R_y: what the state got from oil, gas and mining in year y',
      'M_y: what mining made in that year [sector_value_added]',
    ],
  },
};
export const miningStateShareImf: Method = {
  id: 'm_mining_state_share_imf',
  title: 'What the state gets of what oil and gas make',
  explanation:
    'The IMF gives two balances of the state for countries that live from oil: one with the oil money and one without it. What lies between them is the oil money. The balance without oil is given as a share of the economy without oil, so we first turn it into a share of the whole. Then we divide by what mining made in the same year, and take the middle of the newest five years.',
  formula:
    'share = (balance of the state - balance without oil × (1 - mining)) / mining, all as shares of GDP',
  inputs: ['sector_value_added'],
  maths: {
    tex: String.raw`\tau = \operatorname{med}_{y} \dfrac{B_y - N_y (1 - m_y)}{m_y}`,
    where: [
      'B_y: balance of the state, share of GDP',
      'N_y: its balance without oil, share of GDP without oil',
      'm_y: mining as a share of GDP [sector_value_added]',
    ],
  },
};
export const missingIndustryWorkers: Method = {
  id: 'm_missing_industry_workers',
  title: 'Jobs in industries without a survey count',
  explanation:
    'An empty survey cell gives no count for this industry. First we look at its share of the section in up to five recent surveys of the country. We use the median, or the average if the median is zero and an earlier survey recorded workers. With one survey and a positive count in at least nine out of ten countries of similar income, we take their median share. Otherwise we use at most half the share of the smallest industry counted in the survey, capped by the peer median when positive.\n\nKeeping the section total\nWe reserve those estimated jobs first. The other industries divide the remaining jobs in proportion to their survey counts. A missing count never changes the employment total of a section.',
  formula:
    'Industry with no count = estimated share of all jobs. Other industry = remaining section share × original industry share / original section share.',
  inputs: ['ilostat_lfs_isco2', 'ilostat_modelled_2026nov'],
  maths: {
    tex: String.raw`r=S-\sum_{k \in M} e_k,\qquad s_i=\begin{cases} e_i & i\in M \\ r\,p_i/S & i\notin M \end{cases}`,
    where: [
      's_i: share of all jobs in the industry [employment_by_sector]',
      'S: original section share of jobs',
      'M: industries missing a count',
      'e_k: estimated share for a missing industry',
      'r: share left for the other industries',
      'p_i: original industry share of all jobs',
    ],
  },
};
export const miningStateShareFill: Method = {
  id: 'm_mining_state_share_fill',
  title: 'What the state gets of what mines and wells make, where nobody says it',
  explanation:
    'A guess: the middle of the countries that we know, where mining is at least 1% of GDP. Where oil, gas and coal earn at least 5% of GDP, the state gets 64% of what is made (27 countries), elsewhere 22% (35 countries). States that live from oil often own the wells.\n\nHow far off it can be\nIn the countries that we know, the middle error of this guess is 12 points.',
  formula: 'share = median of the known countries of the same kind',
  inputs: ['mining_state_share'],
  maths: {
    tex: String.raw`\tau = \tilde{\tau}`,
    where: [
      '\\tilde{\\tau}: middle value of the known countries of the same kind [mining_state_share]',
    ],
  },
};
export const ownBusinessSmall: Method = {
  id: 'm_own_business_small',
  title: 'Small businesses of one person',
  explanation:
    'The US tax records say for each kind of business how many without employees took in how much in the year. The number is the share that took in less than $25,000.\n\nIt is what came in, before any cost. For many it is a second job.',
  formula: 'businesses that took in under $25,000 / all without employees',
  inputs: [],
  maths: {
    tex: String.raw`s = \dfrac{N_{<25}}{N}`,
    where: [
      's: share that takes in little [own_business_small]',
      'N_{<25}: businesses that took in under $25,000',
      'N: all without employees',
    ],
  },
};
export const ownBusinessTakings: Method = {
  id: 'm_own_business_takings',
  title: 'What the middle business of one person takes in',
  explanation:
    'Half of the businesses without employees take in more than this in a year and half less.\n\nThe tax records give only classes, such as $10,000 to $24,999. We look for the class that holds the middle one and place it inside on a scale of ratios, because twice as much is as large a step from 10,000 as from 20,000. So the number can be off by a part of its class.\n\nWhat owners earn\nThese are receipts before costs. In the 2024 US Census Survey of Income and Program Participation, self-employed people working all year for at least 35 hours a week had median earnings of $50,040 for 2023. The top tenth started at 5.21 times the median and 17.85% earned zero or lost money.\n\nOur examples assume how much sellers differ. The top tenth starts at 1.26 times the median with a sales spread of 0.4 and a year to learn, or 1.48 with a spread of 0.9 and three years. Both miss much of the observed spread. We have only head counts for year-to-year falls. Longitudinal weights and replicate errors remain unverified. These comparisons do not set a default.',
  formula: 'place of the middle one inside its class',
  inputs: ['own_business_small'],
  maths: {
    tex: String.raw`m = a \left(\dfrac{b}{a}\right)^{\frac{N/2 - B}{n}}`,
    where: [
      'm: takings of the middle one [own_business_takings]',
      'a: where its class begins',
      'b: where it ends',
      'N: all businesses',
      'B: those in lower classes',
      'n: those in this class',
    ],
  },
};
export const startMoney: Method = {
  id: 'm_start_money',
  title: 'The money a business starts with',
  explanation:
    "The US Census Bureau asked owners in 2012 with how much money the business was started or bought. The answers are classes. We look for the class that holds the middle one among those who named an amount, and place it inside on a scale of ratios.\n\nThree in ten owners who work alone said that the question doesn't fit them. They aren't counted, and most of them probably needed nothing. One in five owners with employees didn't know. Many businesses began long before 2012, and the amounts are in dollars of that time.\n\nOnly those still open in 2012 were asked.",
  formula: 'place of the middle one inside its class',
  inputs: [],
  maths: {
    tex: String.raw`m = a \left(\dfrac{b}{a}\right)^{\frac{N/2 - B}{n}}`,
    where: [
      'm: money of the middle one [own_business_start_money]',
      'a: where its class begins',
      'b: where it ends',
      'N: all that named an amount',
      'B: those in lower classes',
      'n: those in this class',
    ],
  },
};
export const startWork: Method = {
  id: 'm_start_work',
  title: 'Months of work before the first sale',
  explanation:
    'Nobody measures how much work goes into a business before it sells something. The nearest is a survey in Germany. It asked people who had just started how long they had prepared hard for it, and we take their average.\n\nWhat to keep in mind\nThe survey is of 2012 and of one country. It ends at the start of the business, and the first sale can come before or after. People who gave up weren’t asked. So the range is wide: from one month to nine.',
  formula: 'months of work = months of hard preparation in Germany',
  inputs: [],
  maths: {
    tex: String.raw`T = P`,
    where: [
      'T: months of work before the first sale [own_business_start_work]',
      'P: months of hard preparation, average of founders in Germany',
    ],
  },
};
export const safeReturn: Method = {
  id: 'm_safe_return',
  title: 'What a safe loan pays after inflation',
  explanation:
    'What a bond of the United States for ten years pays above rising prices, less a little because even that state might not pay. We take it on the day of the table with the risks.\n\nIt is the same for every country. That assumes two things: owners can take their money elsewhere, and moneys keep their worth once prices are taken into account. The risk of a country is counted once, in what owners and lenders ask on top.',
  formula: 'safe return = real yield of the bond - extra rate for the risk of the United States',
  inputs: ['safe_return'],
  maths: {
    tex: String.raw`r = y - s_{\text{US}}`,
    where: [
      'r: safe return after inflation [safe_return]',
      'y: what the bond of the United States for ten years pays above rising prices',
      's: what is asked because the United States might not pay',
    ],
  },
};
export const ownersAskRisk: Method = {
  id: 'm_owners_ask_risk',
  title: 'What owners ask for the risk',
  explanation:
    'Who owns a part of a company can lose it, so owners ask for more than a safe loan pays. Aswath Damodaran works out how much. For the largest companies of the United States he takes the price of their shares and the money they are expected to pay out, and looks for the return at which the two fit.\n\nFor another country he adds what lenders ask because its state might not pay, times about one and a half, because shares swing more than bonds. It comes from the rating of the state’s debt, so it says more about the country than about its companies.\n\nIt counts for the part of a company that its owners paid for. For the part that is borrowed there is what lenders ask.',
  formula:
    'premium = premium of the safest countries + extra rate of the state x how much more shares swing than bonds',
  inputs: ['owners_ask_for_risk'],
  maths: {
    tex: String.raw`o = p + k \, s`,
    where: [
      'o: what owners ask on top of a safe return [owners_ask_for_risk]',
      'p: what they ask in the safest countries',
      'k: how much more shares swing than bonds, about 1.5',
      's: what lenders ask because the state might not pay',
    ],
  },
};
export const lendersAskRisk: Method = {
  id: 'm_lenders_ask_risk',
  title: 'What lenders ask a company for the risk',
  explanation:
    'Two parts. The first is what lenders ask because the state of the country might not pay, from the rating of its debt. The second is what they ask of a company in the middle, with the rating Baa2 or BBB, on top of that. It is measured on bonds of companies in the United States, and we take it for every country.\n\nThe rate that companies pay at their bank isn’t used, because in many countries it is published only together with loans to people, or only for the best customers.',
  formula: 'risk = extra rate of the state + extra rate of a company rated Baa2/BBB',
  inputs: ['lenders_ask_for_risk'],
  maths: {
    tex: String.raw`l = s + c`,
    where: [
      'l: what lenders ask a company on top of a safe return [lenders_ask_for_risk]',
      's: what they ask because the state might not pay',
      'c: what they ask on top of a company with the rating Baa2 or BBB',
    ],
  },
};
export const peoplePerPlace: Method = {
  id: 'm_people_per_place',
  title: 'How many people work in one place',
  explanation:
    'All people who work in a kind of business over the number of its places: shops, workshops, offices, schools. A company with ten shops has ten places.\n\nEurope counts owners who work there and also places where only the owner works. The United States count only places with employees, and only employees. So the American number is larger for the same shop. A European number below 1 means that many places have nobody who works there, as companies that only own a building.',
  formula: 'people who work there / places',
  inputs: [],
  maths: {
    tex: String.raw`n = \dfrac{E}{P}`,
    where: [
      'n: people in one place [people_per_place]',
      'E: people who work in this kind of business',
      'P: its places',
    ],
  },
};
export const placeEmptyDays: Method = {
  id: 'm_place_empty_days',
  title: 'How long a place stays empty, from what employers told',
  explanation:
    'A study followed what American employers told the statistics office from 2001 to 2006: how many places were open at the end of a month and how many people they hired in it. From both it worked out how many working days a place stays open, also counting places that open and are filled within the same month.\n\nWe divide by 26 working days in a month, as the study counts them.',
  formula: 'months = working days / 26',
  inputs: [],
  maths: {
    tex: String.raw`T = \dfrac{d}{26}`,
    where: ['T: months that a place stays empty', 'd: working days that a place stays open'],
  },
};
export const placesOverStarts: Method = {
  id: 'm_places_over_starts',
  title: 'How long a place stays empty, from open places and new people',
  explanation:
    'If 100 places are open at any moment and 50 people start in a month, a place stays empty for two months on average. So we divide the open places by the people who start in a month.\n\nEurope\nThe statistics offices ask employers how many places are open, and people whether they started their job in the last three months. A third of those are the people of one month. We take the mean of every quarter since 2015, good years and bad ones.\n\nCanada and Japan\nIn Canada both are counted every month, also by kind of business. In Japan one survey of workplaces asks for both, the open places at the end of June and the new people of the year.\n\nElder care in England\nIts own survey gives the part of places that are empty and the part of the staff who started within a year. We take the mean of seven years.\n\nWhat it can’t say\nSome people start and leave again before they are asked. That makes the time too long. Some places are filled without ever being open, and some employers don’t tell of every open place. That makes it too short. Countries ask employers in different ways, so small differences between them mean little.',
  formula: 'months = open places / (people who started in the last 3 months / 3)',
  inputs: [],
  maths: {
    tex: String.raw`T = \dfrac{V}{S_3 / 3}`,
    where: [
      'T: months that a place stays empty',
      'V: places open at one moment',
      'S_3: people who started in the last three months',
    ],
  },
};
export const jobsInSmallPlaces: Method = {
  id: 'm_jobs_in_small_places',
  title: 'Who works in a small place',
  explanation:
    'Of all employees in a kind of business, the share who work in a place with fewer than 20 people. Where it is large, one place that closes takes few jobs, but many places are near the size at which nobody more can be let go.',
  formula: 'employees in places with fewer than 20 / all employees',
  inputs: [],
  maths: {
    tex: String.raw`s = \dfrac{E_{<20}}{E}`,
    where: [
      's: share who work in small places [jobs_in_small_places]',
      'E_{<20}: employees in places with fewer than 20',
      'E: all employees of this kind',
    ],
  },
};
export const jobsJapanSplit: Method = {
  id: 'm_jobs_japan_split',
  title: 'Workers in wholesale, insurance and law firms in Japan',
  explanation:
    'Japan’s labour survey reaches us through the ILO with all of trade counted as shops, all of finance as banks, and nobody in law and accounting firms.\n\nJapan’s census of businesses counts the people in every place of work in 2021 and tells these kinds apart. We keep the size of trade, of finance and of professional services from the ILO, and split each with the census.\n\nThe census sorts businesses by a list of its own. We moved what the international list has elsewhere: wholesale and repair of cars go with shops, and insurance agents go with finance.',
  formula:
    'share of a kind = share of the branch (ILO) * people in the kind / people in the branch (census)',
  inputs: ['employment_by_sector'],
  maths: {
    tex: String.raw`s_k = S \cdot \dfrac{p_k}{\sum_j p_j}`,
    where: [
      's_k: share of all workers who are in this kind of business',
      'S: share of all workers who are in its branch',
      'p: people that the census counts in a kind',
    ],
  },
};
export const policyRateAbroad: Method = {
  id: 'm_policy_rate_abroad',
  title: 'What the other central banks ask',
  explanation:
    'The mean of the rates that all other central banks set. A money counts for more if the countries that pay with it buy and sell more abroad.\n\nWho counts as one\nCountries that share a money, use the money of another or hold theirs to it count with the bank that sets its rate. So all of the euro area is one, and Saudi Arabia counts with the US dollar. The own money of a place is left out with everybody on it.\n\nWhat it leaves out\nPlaces whose rate we don’t know. They make up 4.9% of all trade.',
  formula:
    'mean = sum(rate of each other money * trade of the countries on it) / sum(trade of the countries on it)',
  inputs: ['policy_rate', 'monetary_regime', 'anchor_currency', 'exports', 'imports', 'gdp'],
  maths: {
    tex: String.raw`\bar{i} = \dfrac{\sum_m i_m\, T_m}{\sum_m T_m}`,
    where: [
      'i_m: rate that the central bank of money m sets',
      'T_m: exports plus imports of all countries on that money',
      "m: every money but the country's own",
    ],
  },
};
export const policyRateCurrency: Method = {
  id: 'm_policy_rate_currency',
  title: "The rate where people use another country's money",
  explanation:
    'Some places have no money of their own and use the dollar, the euro or another currency. Their interest rate is set by the central bank that issues that money. So we give them the same rate, from the same source. It is not a guess.',
  formula: 'policy rate here = policy rate of the bank that issues the money used here',
  inputs: ['policy_rate', 'monetary_regime'],
  maths: {
    tex: String.raw`i = i^{*}`,
    where: ['i: the rate here', 'i^*: the rate of the bank that issues the money used here'],
  },
};
export const policyRateAnchor: Method = {
  id: 'm_policy_rate_anchor',
  title: 'The rate where the money is held to another one',
  explanation:
    'A bank that holds its money to another at a fixed price has to pay about the interest that the other pays. Else people would move their money out. Where we found no published rate of the bank itself, we took the rate of the money it follows. The true rate is often somewhat higher, as lenders want to be paid for the risk that the fixed price ends.',
  formula: 'policy rate here = policy rate of the anchor currency',
  inputs: ['policy_rate', 'monetary_regime'],
  maths: {
    tex: String.raw`i = i^{*}`,
    where: ['i: the rate here', 'i^*: the rate of the money that this one is held to'],
  },
};
export const anchorCurrency: Method = {
  id: 'm_anchor_currency',
  title: 'Whose money it follows',
  explanation:
    "The International Monetary Fund's table says that the money of some places is held to another currency, but not to which one. We divided the price of a dollar in the one money by its price in the other, month by month. Where this number stays the same, the one follows the other.",
  formula:
    'units per dollar here / units per dollar of the anchor = the same number every month (within 2%)',
  inputs: ['monetary_regime'],
  maths: {
    tex: String.raw`\dfrac{e_t}{e^{*}_t} = \text{constant}`,
    where: [
      'e: units of this money for a dollar',
      'e^*: units of the anchor for a dollar',
      't: the month',
    ],
  },
};
export const tenantsFilled: Method = {
  id: 'm_tenants_filled',
  title: 'Tenants by fifth of income, filled',
  explanation:
    'For this country nobody publishes how many households rent in each fifth of income. We begin with the share of all households that rent. It comes from the last census that the country reported to the UN, for Brazil and India from surveys of their own. Where there is none, we take the middle census of countries at the same level of income.\n\nWho rents\nIn rich countries the poor rent more often than the rich. In poorer ones this hardly differs, since tenants there live mostly in cities, where people earn more. So a rich country gets the pattern of the middle one of 37 rich countries, and a poorer one that of Colombia, Mexico, Turkey. Three countries are few, so take the split between the fifths as rough.',
  formula:
    'tenants in a fifth = tenants among all households * how many times the average this fifth has elsewhere',
  inputs: ['home_tenure_share', 'home_tenure_by_income'],
  maths: {
    tex: String.raw`t_q = t\, a_q`,
    where: [
      't: share of all households that rent',
      'a_q: how many times the average this fifth has elsewhere, the middle country',
    ],
  },
};
export const actualRentFilled: Method = {
  id: 'm_actual_rent_filled',
  title: 'Rent that tenants pay, filled',
  explanation:
    'No survey that we know shows this for the country. The more households rent, the more of all spending is rent. So we take the share of tenants in each fifth, times what rent takes for each tenant in the middle one of 30 countries that publish both. We tried it on those 30, each time without the country itself: the middle error is 0.8 points of spending. Nearly all of them are rich, so elsewhere it can be further off.',
  formula: 'rent share = tenants in the fifth * rent share for each tenant elsewhere',
  inputs: ['home_tenure_by_income', 'actual_rent_share_by_income'],
  maths: {
    tex: String.raw`s_q = t_q\, c_q`,
    where: [
      't_q: share of the fifth that rents',
      'c_q: rent as a share of spending for each tenant elsewhere, the middle country',
    ],
  },
};
export const tenantsMovedFilled: Method = {
  id: 'm_tenants_moved_filled',
  title: 'Tenants who move in a year, filled',
  explanation:
    'Nobody publishes it for this country, so it gets the middle value of the 32 countries that do. Nearly all of them are in Europe.',
  formula: 'middle value of the countries that are known',
  inputs: ['tenants_moved_share'],
  maths: {
    tex: String.raw`m = \tilde{m}`,
    where: ['\\tilde{m}: middle value of the countries that are known'],
  },
};
export const tenureBands: Method = {
  id: 'm_tenure_bands',
  title: 'Years in the job, from how many have been there how long',
  explanation:
    'For this country the OECD says how many people have been in their job for less than a year, for 1 to 2, 3 to 4 and 5 to 9 years, and for 10 years or more, but no average. We multiply each part with the years that people in it usually have, the middle value of 34 countries that publish both.\n\nHow good it is\nTried on those 34 countries, each as if it weren’t known, it is off by 5% on average and by at most 9% in nine of ten.',
  formula: 'years = sum over lengths of time (part of the people x usual years in it)',
  inputs: [],
  maths: {
    tex: String.raw`T = \sum_k n_k\, t_k`,
    where: [
      'T: years in the job so far, on average',
      'n_k: part of the people in length of time k',
      't_k: their usual years',
    ],
  },
};
export const tenureCounted: Method = {
  id: 'm_tenure_counted',
  title: 'Years in the job, counted person by person',
  explanation:
    'The Census Bureau asked people in January 2024 how long they have worked for their employer. We take the average of all employees who answered. Each answer counts for as many people as it stands for in the survey.\n\nWhat to keep in mind\nIt is the time so far, not how long the job will last. Few people with a very long time pull the average up: half of all have been there for much less.',
  formula: 'years = sum over employees (weight x years so far) / sum of weights',
  inputs: [],
  maths: {
    tex: String.raw`T = \frac{\sum_i w_i\, t_i}{\sum_i w_i}`,
    where: [
      'T: years in the job so far, on average',
      't_i: years of person i',
      'w_i: how many people the answer stands for',
    ],
  },
};
export const rentRuleFilled: Method = {
  id: 'm_rent_rule_filled',
  title: 'What happens to a running rent, filled',
  explanation:
    'We found no source that says what happens to the rent of tenants who stay in this country. We let it follow prices, as most countries with a known rule do.',
  formula: 'all leases follow prices',
  inputs: ['rent_running_rule'],
  maths: {
    tex: String.raw`r_{\text{prices}} = 1`,
    where: ['r: share of leases whose rent follows prices'],
  },
};
export const rentRunningRule: Method = {
  id: 'm_rent_running_rule',
  title: 'What happens to the rent of a tenant who stays',
  explanation:
    'We read what the ministries told the OECD, or what the European Central Bank wrote, and put each country under the one rule that its words name for most leases. The number 1 stands for that rule. It is our reading, not a count of leases: other kinds of lease exist beside it. Where the source names no rule and leases run for a fixed time, we take it that the rent is set anew when the lease ends. Countries on which the sources are silent are left out.',
  formula: '1 = the rule that the source names for most leases',
  inputs: ['rent_running_rule'],
  maths: { tex: String.raw`r = 1`, where: ['r: the rule that the source names for most leases'] },
};
export const reportedSurvival: Method = {
  id: 'm_reported_survival',
  title: 'Survival rate reported by the OECD',
  explanation:
    'The OECD reports the percentage of the original cohort still trading one, three or five years later. It publishes only a rate for these observations. We use the opening count to screen out cohorts below 100 businesses. The cohort can differ between durations.',
  formula: 'reported survival percentage / 100',
  inputs: [],
  maths: {
    tex: String.raw`s_k = R_k / 100`,
    where: [
      's_k: share still trading after k years [businesses_alive_after_1]',
      'R_k: published percentage for the opening cohort after k years',
    ],
  },
};
export const actualRentAccounts: Method = {
  id: 'm_actual_rent_accounts',
  title: 'What tenants pay, of all that households spend',
  explanation:
    'The rents that tenants really paid in a year, divided by all that households spent. Both come from the national accounts. These accounts also count a rent for people who live in their own home, as if they paid it to themselves. That one is left out, since no money moves.',
  formula: 'share = rents that tenants paid / all spending of households',
  inputs: [],
  maths: {
    tex: String.raw`s = \dfrac{R}{C}`,
    where: [
      'R: rents that tenants really paid in the year',
      'C: all that households spent, in the national accounts',
    ],
  },
};
export const actualRentTotal: Method = {
  id: 'm_actual_rent_total',
  title: 'What tenants pay, where the national accounts don’t tell it apart',
  explanation:
    'Household surveys, or our estimate from the number of tenants, say what each fifth of households spends on rent. We put the five together, each with its part of all spending. National accounts count more spending than surveys do, so the same rent is a smaller part of it. In 33 countries that have both, the share in the accounts is 0.82 times that in the survey (middle country), so we multiply by that.\n\nHow far off it can be\nIn those countries the middle error is 0.7 points of spending. In 9 countries whose accounts tell the rents but where we have no survey, it is 0.5 points.',
  formula:
    'share = rent by fifth, added up by spending × how much smaller the share is in the accounts',
  inputs: ['actual_rent_share_by_income', 'consumption_share_by_band'],
  maths: {
    tex: String.raw`s = \alpha \sum_{q=1}^{5} w_q\, s_q`,
    where: [
      's_q: rent as a share of the spending of fifth q [actual_rent_share_by_income]',
      'w_q: part of all spending that the fifth has [consumption_share_by_band]',
      '\\alpha: share in the national accounts over share in surveys, the middle country',
    ],
  },
};
export const tenantsMoved: Method = {
  id: 'm_tenants_moved',
  title: 'Tenants who move in a year',
  explanation:
    'Europe asked once, in 2012, who had moved within five years. We ask which share a year gives that share after five years, if every year is alike. Some people move twice in five years and count once, so the true share is a little higher.',
  formula: 'share in a year = 1 - (1 - share in five years)^(1/5)',
  inputs: ['tenants_moved_share'],
  maths: {
    tex: String.raw`m = 1 - (1 - f)^{1/5}`,
    where: ['m: share who move in a year', 'f: share who moved within five years'],
  },
};
export const realRent: Method = {
  id: 'm_real_rent',
  title: 'Rents compared with all prices',
  explanation:
    'The index of rents over the index of all consumer prices, with 2008 as 100. It shows what the average tenant pays, also in old contracts, so it moves later and less than the rent of a home that is let today.',
  formula: 'real rent = 100 * (rents / all prices) / (the same in 2008)',
  inputs: ['real_rent'],
  maths: {
    tex: String.raw`r_t = 100 \times \dfrac{R_t / P_t}{R_{2008} / P_{2008}}`,
    where: ['R: index of rents', 'P: index of all consumer prices', 't: the year'],
  },
};
export const loansMovingRate: Method = {
  id: 'm_loans_moving_rate',
  title: 'Which part of running loans follows the bank’s rate',
  explanation:
    'Banks in the euro area report which of their loans end or get a new rate within 12 months, and which within 24 months. A loan that follows the rate of the central bank is in both counts. A loan with a rate that was set for years comes in only when its time is up, so the second count has about twice as many of those as the first, if they come due evenly. Twice the first count less the second leaves the loans that follow. Where the second count is smaller than the first, or more than twice as large, this can’t be right and we give no figure.\n\nLoans that were made for a year or less are added: they end and are made again at the rate of the day. We take the mean of four quarters. Loans made for one to two years are in the first count but not in the second, so the true part can be somewhat lower, above all for companies. Loans of companies in other currencies are only in the total.',
  formula:
    'follow = (2 x due in 12 months - due in 24 months) / all loans + loans made for up to a year / all loans',
  inputs: ['household_loans_moving_rate', 'company_loans_moving_rate'],
  maths: {
    tex: String.raw`f = \dfrac{2 D_{12} - D_{24} + K}{L}`,
    where: [
      "f: part of running loans that follows the bank's rate",
      'D₁₂: loans made for more than a year that end or get a new rate within 12 months',
      'D₂₄: the same within 24 months',
      'K: loans made for up to a year',
      'L: all loans',
    ],
  },
};
export const loansSetAnew: Method = {
  id: 'm_loans_set_anew',
  title: 'Which part of the other loans gets a new rate in a year',
  explanation:
    'Loans whose rate stays for years get today’s rate when they are signed or agreed anew. We add up what people signed for in the last twelve months and divide it by what they owe at such rates.\n\nThe banks report which part of new home loans has a rate that can move within a year. We leave that part out, and the same part of loans for other ends. Loans for consumption all count as having a fixed rate, which is a guess of ours. Where more than three quarters of all loans follow the bank, the rest is too small for this sum and we give no figure. A rate that changes by the old contract, without a new agreement, isn’t counted, so the true part can be higher.\n\nSome of the new loans only make what people owe larger. We take that off, so that what is left are old loans that got a new rate. How much was added is known for all loans together, so we take the same growth for those with a rate that stays.',
  formula:
    'set anew = (new home loans x (1 - m) + new consumer loans + other new loans x (1 - m)) / (all loans x (1 - follow)) - growth / (1 + growth); m = part of new home loans whose rate moves',
  inputs: [
    'household_loans_set_anew',
    'household_loans_moving_rate',
    'home_loans_moving_rate',
    'household_loans_growth',
  ],
  maths: {
    tex: String.raw`a = \dfrac{(H + O)\,(1 - m) + C}{L\,(1 - f)} - \dfrac{g}{1 + g}`,
    where: [
      'a: part of the other loans that gets a new rate in a year',
      'H: new home loans of a year',
      'O: new loans for other ends',
      'C: new loans for consumption',
      'm: part of new home loans whose rate moves [home_loans_moving_rate]',
      'L: all loans',
      "f: part that follows the bank's rate [household_loans_moving_rate]",
      'g: growth of all loans in the year [household_loans_growth]',
    ],
  },
};
export const loansMovingRateContract: Method = {
  id: 'm_loans_moving_rate_contract',
  title: 'Which part of running loans follows the bank’s rate, by contract',
  explanation:
    'The central bank keeps a register of single loans, which says for each what its rate is tied to. We add up the loans that are tied to the rate of the central bank, or to the rate between banks for a day, which stays next to it. We divide them by all loans in the money of the country.\n\nLoans tied to another rate aren’t counted. Loans made for less than a year aren’t added either, unlike in the euro area: the register shows when a loan is due but not for how long it was made. They are in the part that gets a new rate soon.',
  formula: 'follow = loans tied to the bank’s rate / loans in home money',
  inputs: ['household_loans_moving_rate', 'company_loans_moving_rate'],
  maths: {
    tex: String.raw`f = \dfrac{B}{L}`,
    where: [
      "f: part of running loans that follows the bank's rate",
      "B: loans tied to the bank's rate or to the rate between banks for a day",
      'L: all loans in the money of the country',
    ],
  },
};
export const loansForeignMoneyTrade: Method = {
  id: 'm_loans_foreign_money_trade',
  title: 'Loans of companies in foreign money, from a register that doesn’t name the currency',
  explanation:
    'The register of Brazil says what a loan is for and what its rate is tied to, but not in which currency it is. Companies there borrow foreign money mostly to export or import. So we count loans for exports and imports, less those tied to the rate of the central bank or between banks at home, because these are in reais. We divide by all loans of companies.\n\nIt is a guess: some of these loans may be in reais, and some others in foreign money.',
  formula:
    'in foreign money = loans for trade abroad not tied to a rate at home / all loans of companies',
  inputs: ['loans_in_foreign_currency_by_borrower'],
  maths: {
    tex: String.raw`v = \dfrac{T - T_h}{L}`,
    where: [
      'v: part of loans in foreign money [loans_in_foreign_currency_by_borrower]',
      'T: loans of companies for exports and imports',
      'T_h: those tied to a rate at home',
      'L: all loans of companies',
    ],
  },
};
export const loansSetAnewDue: Method = {
  id: 'm_loans_set_anew_due',
  title: 'Which part of the other loans gets a new rate in a year, by when they are due',
  explanation:
    'A loan that is paid back is mostly replaced by a new one at the rate of the day. So what comes due tells how fast new rates reach what is owed. We calculate which part of today’s loans is left after a year, and then the equal part that has to get a new rate each month to leave just that. Twelve of these are the yearly part.\n\nWhere a register shows how much is due within a year, we take that. Where only the average time that is left is known, we take the loans to be repaid in equal parts. Such a loan has a third of its whole time left on average.\n\nThis is a guess of ours, since nobody publishes what is really lent again.',
  formula:
    'set anew = 12 x (1 - left^(1/12)); left = 1 - due within a year / owed, or (1 - 12 / (3 x months left))^2',
  inputs: [
    'household_loans_set_anew',
    'company_loans_set_anew',
    'other_household_loans_free_set_anew',
    'company_loans_free_set_anew',
  ],
  maths: {
    tex: String.raw`a = 12\,\bigl(1 - r^{1/12}\bigr), \quad r = 1 - \dfrac{D}{R} \ \text{or}\ \Bigl(1 - \dfrac{12}{3m}\Bigr)^{2}`,
    where: [
      'a: part of the other loans that gets a new rate in a year',
      "r: part of today's loans that is left after a year",
      'D: due within a year',
      "R: loans that don't follow the bank",
      'm: months that fixed loans still run on average',
    ],
  },
};
export const loansMovingRateRule: Method = {
  id: 'm_loans_moving_rate_rule',
  title: 'Which part of running loans follows the bank’s rate, put together from a report',
  explanation:
    'The central bank doesn’t publish this part for people and for companies. We put it together from single figures in its report.\n\nPeople: the highest rate on cards and overdrafts is set by a rule that moves with the bank’s rate, and the report says that their rates follow it. So we count both as following, and all other loans as fixed.\n\nCompanies: the report says which part of all loans in lira has a fixed rate. We take the rest as following, and the same part for companies. Their loans in foreign money follow rates abroad and aren’t counted at all.',
  formula:
    'people = (cards + overdrafts) / all loans; companies = 1 - part of loans in lira with a fixed rate',
  inputs: ['household_loans_moving_rate', 'company_loans_moving_rate'],
  maths: {
    tex: String.raw`f_p = \dfrac{C + O}{L_p}, \quad f_c = 1 - x`,
    where: [
      'f_p: part for people',
      'C: cards',
      'O: overdrafts',
      'L_p: all that people owe to banks',
      'f_c: part for companies',
      'x: part of loans in lira with a fixed rate',
    ],
  },
};
export const loansForeignMoneyBan: Method = {
  id: 'm_loans_foreign_money_ban',
  title: 'Loans in foreign money where the law forbids them',
  explanation:
    'Where the law doesn’t let people borrow in foreign money, we take none. Loans from before the ban may still run, and nobody publishes how much is left of them.',
  formula: 'in foreign money = 0',
  inputs: ['loans_in_foreign_currency_by_borrower'],
  maths: {
    tex: String.raw`v = 0`,
    where: ['v: part of loans in foreign money [loans_in_foreign_currency_by_borrower]'],
  },
};
export const runningLoansUsa: Method = {
  id: 'm_running_loans_usa',
  title: 'Which loans follow the bank’s rate in the United States',
  explanation:
    'Home loans: the database of the housing agency has one in twenty of all home loans. Few have a rate that can move, and such a loan can start with some years at a fixed rate. So we count the ones made more than four years ago.\n\nCards: the Federal Reserve writes that 93 percent of card offers by mail in 2025 had a rate that moves. We take that for all that is owed on cards. Loans for cars and studies count as fixed.\n\nWhat gets a new rate in a year: the home loans signed in four quarters at a rate that stays, over all that is owed at such rates. Some of them only make what is owed larger. We take off by how much such loans grew in that year, so that what is left are old loans that got a new rate.',
  formula:
    'part that moves = (home loans x part that moves + cards x 0.93) / all; set anew = new fixed loans of a year / fixed loans owed - growth / (1 + growth)',
  inputs: ['home_loans_owed_moving_rate', 'home_loans_set_anew', 'household_loans_moving_rate'],
  maths: {
    tex: String.raw`m = \dfrac{H \, v + 0.93 \, C}{H + C + O}, \quad n = \dfrac{S}{F} - \dfrac{g}{1 + g}`,
    where: [
      'm: part of what households owe that moves [household_loans_moving_rate]',
      'H: home loans',
      'v: part of them that moves [home_loans_owed_moving_rate]',
      'C: owed on cards',
      'O: other loans',
      'n: part set anew in a year [home_loans_set_anew]',
      'S: home loans signed in a year at a rate that stays',
      'F: home loans owed at such rates',
      'g: growth of them in the year',
    ],
  },
};
export const tivaShare: Method = {
  id: 'm_tiva_share',
  title: 'Kinds of business from the OECD trade tables',
  explanation:
    'The OECD builds tables of what each kind of business adds to the economy, for 76 countries, to follow trade through them. We take its value added for 2022 and divide by GDP of the same year.',
  formula: 'value added(kind) / GDP',
  inputs: ['oecd_tiva_2026', 'wb_gdp_usd'],
  maths: {
    tex: String.raw`\text{share of GDP}(\text{kind}) = \dfrac{\text{value added}(\text{kind})}{\text{GDP}}`,
    where: [],
  },
};
export const tivaSplit: Method = {
  id: 'm_tiva_split',
  title: 'Kinds of business inside an OECD group',
  explanation:
    'The OECD tables keep some kinds of business together, for example shops with wholesale or hospitals with care homes. We split such a group by how many people work in each part.',
  formula: 'value added(group) x jobs(kind) / jobs(group)',
  inputs: ['oecd_tiva_2026', 'employment_by_sector'],
  maths: {
    tex: String.raw`\text{value added}(\text{kind}) = \text{value added}(\text{group}) \times \dfrac{\text{jobs}(\text{kind})}{\text{jobs}(\text{group})}`,
    where: [],
  },
};
export const tradeCommonYear: Method = {
  id: 'm_trade_common_year',
  title: 'Partner exports and the national total in the same year',
  explanation:
    'We use the latest year for which both sources reported the amounts we need. Divide the value of goods sold to each of the 15 largest destinations by GDP from the same national accounts as total exports. If the combined share exceeds all goods and services exported, reduce it to that total. The same factor applies to every destination, so their weights stay in proportion. An export through a port may be recorded differently in customs and national accounts.',
  formula:
    'Partner share = goods to this destination / GDP × the smaller of 1 and total export share / sum of partner shares',
  inputs: ['imf_imts', 'un_sna_main_aggregates', 'exports'],
  maths: {
    tex: String.raw`x_j=\frac{d_j}{Y}\min\left(1,\frac{X Y}{\sum_k d_k}\right)`,
    where: [
      'x_j: partner exports as a share of GDP [exports_to]',
      'd_j: goods sold to this destination in US dollars',
      'Y: GDP in US dollars in the same national accounts',
      'X: all exports as a share of GDP [exports]',
    ],
  },
};
export const timShare: Method = {
  id: 'm_tim_share',
  title: 'Jobs by kind of business from the OECD trade tables',
  explanation:
    'The OECD counts the people who work in each kind of business, employees and self-employed, for its tables of trade in jobs. We take the share of each kind in all of them, for 2022.',
  formula: 'persons engaged(kind) / persons engaged(all)',
  inputs: ['oecd_tim_2025'],
  maths: {
    tex: String.raw`\text{share}(\text{kind}) = \dfrac{\text{persons engaged}(\text{kind})}{\text{persons engaged}(\text{all})}`,
    where: [],
  },
};
export const timSplit: Method = {
  id: 'm_tim_split',
  title: 'How manufacturing and transport jobs divide between industries',
  explanation:
    'We keep the share of all jobs in each section from the earlier ILO figures for 2025. Within manufacturing and within transport and storage, the OECD tells us how many people worked in each industry in 2022. These counts include employees and people working for themselves. We divide each section’s share in proportion to those counts.',
  formula:
    'Industry share of jobs = ILO share of jobs in the section × OECD workers in the industry / OECD workers in the section.',
  inputs: ['employment_by_sector', 'oecd_tim_2025'],
  maths: {
    tex: String.raw`s_i = S_g^{\mathrm{ILO}} \times \dfrac{N_i^{\mathrm{OECD}}}{\sum_{j\in g} N_j^{\mathrm{OECD}}}`,
    where: [
      's_i: share of all jobs in industry i [employment_by_sector]',
      'S_g: earlier ILO share of all jobs in section g',
      'N_i: OECD count of people working in industry i',
      'j: industry within the same section',
    ],
  },
};
export const sectorAccounts: Method = {
  id: 'm_sector_accounts',
  title: 'Kinds of business inside a section of the country’s own accounts',
  explanation:
    'The country reports its value added by section, such as trade, finance or manufacturing. A section can hold more than one of our kinds of business: trade holds wholesale and shops, finance holds banks and insurers. The section keeps the size that the country reports.\n\nInside a section\nThe kinds of business share it by how many people work in each, times what a worker in that kind adds in the countries that tell them apart (the middle country). Where we have no count of the workers, the usual size of each kind counts instead. Where the newest labour survey finds nobody in a kind of business, its older surveys count too. If none of them finds anybody, we take no more than half of the smallest kind that the survey does count. If there is only one survey and nearly every country with a similar income has people there, we take their part of the section.\n\nWhere a country gives only one sum for mining, electricity and water, mining is told by what oil, gas, coal and ores earn there, as the World Bank estimates it.',
  formula:
    'value added of a kind = section / GDP * (workers of the kind * what one of them adds elsewhere) / the same summed over the section',
  inputs: ['employment_by_sector', 'sector_value_added'],
  maths: {
    tex: String.raw`v_s = \dfrac{A}{Y} \cdot \dfrac{e_s\, p_s}{\sum_k e_k\, p_k}`,
    where: [
      "A: value added of the section in the country's own accounts",
      'Y: GDP',
      'e_s: people at work in this kind of business',
      'p_s: what one of them adds elsewhere, the middle country',
      'k: all kinds in the section',
    ],
  },
};
export const sectorUn: Method = {
  id: 'm_sector_un',
  title: 'Kinds of business from the seven branches of the UN',
  explanation:
    'This country does not report its sections. The UN publishes for every country how much farming, mining with electricity and water, manufacturing, building, trade with hotels and restaurants, transport with communication, and all other services add to GDP. When the branches add up to more than total value added or GDP, we reduce every branch by the same fraction until their sum fits both totals. Otherwise each branch keeps its published size.\n\nInside a branch\nThe kinds of business share the branch by how many people work in each, times what a worker in that kind adds in the countries that tell them apart (the middle country). Where we have no count of the workers, the usual size of each kind counts instead. Where the newest labour survey finds nobody in a kind of business, its older surveys count too. If none of them finds anybody, we take no more than half of the smallest kind that the survey does count. If there is only one survey and nearly every country with a similar income has people there, we take their part of the section.\n\nMining, electricity and water\nAn oil well adds a lot with few workers, so workers say little here. The World Bank estimates what oil, gas, coal and ores earn above their cost. Utilities take what this many workers usually add there. What is left of the branch is mining where the ground earns 1% of GDP or more, and power from rivers and the like where it earns less.\n\nWhat it can’t say\nSplits inside a branch are a reasoned guess. We tried it on the 78 countries that report each section themselves. The middle one is 0.5 points of GDP off in mining, 1.6 in banks and insurers and 2.4 in real estate. A place that lives from banks is further off.',
  formula:
    'value added of a kind = branch / GDP * (workers of the kind * what one of them adds elsewhere) / the same summed over the branch; in mining, what the ground earns takes the place of the workers',
  inputs: ['employment_by_sector', 'sector_value_added', 'resource_rents_share_gdp'],
  maths: {
    tex: String.raw`v_s = \dfrac{B}{Y} \cdot \dfrac{e_s\, p_s}{\sum_k e_k\, p_k}`,
    where: [
      'B: value added of the branch at the UN',
      'Y: GDP',
      'e_s: people at work in this kind of business',
      'p_s: what one of them adds elsewhere, the middle country',
      'k: all kinds in the branch. In mining, what the ground earns takes the place of the workers',
    ],
  },
};
export const shortOfMoney: Method = {
  id: 'm_short_of_money',
  title: 'Who is short of money, counted in a survey',
  explanation:
    "A household is short of money when all it has in cash, in the bank, in shares and in bonds is less than one month of its own income before tax. Savings for a pension don't count, because one can't get at them at once. We count these households in the raw answers of a survey, each with its weight, and add up what they owe.\n\nFor the United States we add up income and spending in the same way.\n\nWhat they own is all of the money above, savings for a pension, homes, land and businesses. Debts are not taken off, and cars and furniture are left out.\n\nOne answer in that survey is a warning, and a test for our engine. Asked what they would do with money that comes once and unexpectedly, those short of money would spend 24% of it, the others 21%. Theory says that who is short spends nearly all. No number of ours is made from this.\n\nThe poverty line would be another measure. Fewer people have less than a month at the poverty line. In the United States in 2022 they owed only about 12 to 14% of home loans. That is the least it can be, because who lacks a month at the poverty line nearly always lacks a month of their own income too.",
  formula:
    'share = weight of households with money < income / 12, over the weight of all; the same with what they owe, get, spend and own',
  inputs: [
    'households_short_of_money',
    'short_of_money_owe_home_loans',
    'short_of_money_owe_other_loans',
    'short_of_money_part_of_income',
    'short_of_money_part_of_spending',
    'short_of_money_part_of_wealth',
  ],
  maths: {
    tex: String.raw`s = \dfrac{\sum_i w_i \, [M_i < Y_i / 12]}{\sum_i w_i}`,
    where: [
      's: households short of money [households_short_of_money]',
      'w_i: how many households one answer stands for',
      'M_i: its cash, deposits, shares and bonds',
      'Y_i: its income in a year',
    ],
  },
};
export const shortOfMoneyLink: Method = {
  id: 'm_short_of_money_link',
  title: 'Who is short of money, from what is published',
  explanation:
    "The OECD counts people with less than three months at the poverty line in cash, deposits, shares and bonds. In the United States in 2022 46% were below that and 41% below a month of their own income. We take the same distance for the other countries of the OECD. One country to learn this from is thin, so the range is wide: from those who can't pay a month of basics up to the number of the OECD itself.\n\nWhere only Eurostat has asked, who can't pay a month of basics from their own money, we add the usual distance between the two. Tried on 23 countries as if we didn't know them, half are off by less than 7 points and nine in ten by less than 22.\n\nElsewhere we go by income per person: the poorer a country, the more people are short of money. Tried on 32 countries, half are off by less than 7 points and nine in ten by less than 30. Nearly all of these are rich countries, so for poor ones it is a rough guess.",
  formula:
    'scale(share) = scale(published share) + usual distance, on the scale of the normal curve',
  inputs: ['households_short_of_money', 'cannot_pay_a_month_of_basics'],
  maths: {
    tex: String.raw`s = \Phi(\Phi^{-1}(p) + d)`,
    where: [
      's: households short of money [households_short_of_money]',
      'p: the published share',
      'd: the usual distance between the two',
      'Φ: the normal curve',
    ],
  },
};
export const shortOfMoneyLoans: Method = {
  id: 'm_short_of_money_loans',
  title: 'Which part of loans, income, spending and wealth is theirs',
  explanation:
    'People who are short of money owe a bit less than their share of households. In the United States they are 44% of households and owe 28% of home loans and 42% of other loans. In Mexico they are 85% and owe 79% and 76%. For other countries we take the middle of the two distances, and the two themselves as the range. We found no other country that publishes it.\n\nThey also earn and spend less than their share: 24% of income and 32% of spending in the United States, and 83% of income in Mexico, where nearly everyone is short of money. The survey of Mexico has no spending. Who is short of money puts less aside, so we take the middle between their part of income and of households. The other countries are again between the two.\n\nThey own the least of all: 10% of what American households have, before debts, and 71% in Mexico. The two are far apart, so for other countries the range is wide.',
  formula:
    'scale(their part) = scale(share of households) - distance, on the scale of the normal curve',
  inputs: [
    'households_short_of_money',
    'short_of_money_owe_home_loans',
    'short_of_money_owe_other_loans',
    'short_of_money_part_of_income',
    'short_of_money_part_of_spending',
    'short_of_money_part_of_wealth',
  ],
  maths: {
    tex: String.raw`\ell = \Phi(\Phi^{-1}(s) - g)`,
    where: [
      'ℓ: part of the loans, of income or of spending that is theirs [short_of_money_owe_home_loans]',
      's: households short of money [households_short_of_money]',
      'g: the distance in the surveys of two countries',
      'Φ: the normal curve',
    ],
  },
};
export const stateDebtCurrency: Method = {
  id: 'm_state_debt_currency',
  title: 'In which money the state owes its debt',
  explanation:
    'We divide what the state owes in one money by all its debt, at home and abroad. Own is the money that people use in the country. A member of the euro area owes in its own money when it owes in euros, but it cannot make that money by itself.',
  formula: 'share = debt in this money / all debt of the state',
  inputs: ['state_debt_in_currency'],
  maths: {
    tex: String.raw`s_c = \dfrac{d_c}{D}`,
    where: ['d_c: what the state owes in this money', 'D: all debt of the state'],
  },
};
export const swfShareGdp: Method = {
  id: 'm_swf_share_gdp',
  title: 'How large the fund is next to the economy',
  explanation:
    "The fund's own value at market prices, from its own report or its government's, or as the US State Department reports it, divided by what the country produces in a year (GDP, from the IMF), both in the same currency. Where the fund reports during 2026, the IMF's GDP for 2026 is its own estimate.",
  formula: 'fund value / GDP',
  inputs: ['swf_assets_share_gdp'],
  maths: { tex: String.raw`\text{share} = \dfrac{\text{fund value}}{\text{GDP}}`, where: [] },
};
export const swfEquityShare: Method = {
  id: 'm_swf_equity_share',
  title: 'How much of the fund is in shares',
  explanation:
    'The shares the fund holds, listed and unlisted, divided by the whole fund. Property and wind and solar farms are not counted as shares.',
  formula: 'shares / fund value',
  inputs: ['swf_equity_share'],
  maths: { tex: String.raw`\text{share} = \dfrac{\text{shares}}{\text{fund value}}`, where: [] },
};
export const stateAbroad: Method = {
  id: 'm_state_abroad',
  title: 'What the state owns abroad',
  explanation:
    'Each country tells the IMF once a year what its residents own abroad and who among them owns it. We add up what belongs to the state: bonds, shares, and loans and deposits in other countries, at their value at the end of the year, and divide by GDP. It shows how far a state can live on savings abroad. Where the state has a fund abroad, the fund is in this number too, so the two must not be added: for Norway the fund alone is 386% of GDP and this number 423%.\n\nThe reserves of the central bank are counted apart. Some countries count their fund outside the state, as China does with its investment company, so a small number here does not prove that there is no fund.',
  formula: '(bonds + shares + loans and deposits abroad of the general government) / GDP',
  inputs: ['state_foreign_assets_share_gdp'],
  maths: {
    tex: String.raw`a = \dfrac{b + s + l}{\text{GDP}}`,
    where: [
      'b: bonds from abroad that the state holds',
      's: shares from abroad',
      'l: its loans and deposits abroad',
    ],
  },
};
export const swfOutsideEstimate: Method = {
  id: 'm_swf_outside_estimate',
  title: 'The size of a fund that keeps it secret',
  explanation:
    'Some states do not say how large their fund is. We take the estimate that the US State Department quotes in its yearly report on the country, mostly from institutes that follow such funds, and divide it by GDP.\n\nNobody outside can check these figures. We take the true size to lie between half and one and a half times the estimate, which is our own judgement.',
  formula: 'estimated fund value / GDP',
  inputs: ['swf_assets_share_gdp'],
  maths: {
    tex: String.raw`\text{share} = \dfrac{\text{fund value as others estimate it}}{\text{GDP}}`,
    where: [],
  },
};
export const monetaryRegimeTaiwan: Method = {
  id: 'm_monetary_regime_taiwan',
  title: "Taiwan's kind of money policy",
  explanation:
    'The IMF sorts the money policy of its members into kinds, and Taiwan is not a member. Its central bank sets its own policy rate: in December 2026 it raised it by 0.125 points, and it says it does so to keep prices and the financial system stable and, within that, to help the economy grow. That is the kind the IMF calls a central bank that sets its own rate, so we give Taiwan that kind. It has no published inflation target.',
  formula: '',
  inputs: ['policy_rate'],
};
export const moneyAim: Method = {
  id: 'm_money_aim',
  title: 'What a central bank says about its exchange rate',
  explanation:
    'We read the page, the speech or the report in which the central bank itself says what it does about its exchange rate, and keep the sentence. Each country gets one of six kinds.\n\nThe six kinds\nHeld at a rate by a law or a treaty. Held at a rate by a promise of the bank. Steered without a promised rate. Set by the market, but the bank may move it when it is too high or too low. Set by the market, and the bank only calms wild days. Set by the market, and the page names no reason to step in.\n\nWhat to keep in mind\nThis is what the banks say. What their money really did is a number of its own. A bank can change its mind, and some pages are years old: the year beside the number is that of the page. Many countries are missing, since we found no such page or its site does not let programs in.',
  formula: '1 = the kind that the bank’s own words fit',
  inputs: [],
  maths: { tex: String.raw`a_k = 1`, where: ['a_k: the bank’s words fit kind k'] },
};
export const moneyByLaw: Method = {
  id: 'm_money_by_law',
  title: 'Whose money a place uses, where the IMF’s table has no line for it',
  explanation:
    'The IMF’s yearly table covers its members. For four places outside it we read what the central bank or the office concerned writes, and keep the sentence. Puerto Rico and Guam use the US dollar. The franc of the French Pacific is held to the euro.\n\nWhat to keep in mind\nFor Cuba we found no such text. Palestine uses the shekel, which isn’t entered yet.',
  formula: '1 = the kind of money that the text names',
  inputs: [],
  maths: { tex: String.raw`r_k = 1`, where: ['r_k: the place has money of kind k'] },
};
export const wearWithoutHomes: Method = {
  id: 'm_wear_without_homes',
  title: 'What wears out in a year besides homes',
  explanation:
    "Statistics offices work out how much of all machines, buildings, roads, software and homes wears out or gets out of date in a year. We take this as a part of GDP and take off what wears out of homes: what homes are worth, times the part of them that wears out in a year. Where homes aren't measured, we take off 16.0% of the total, the middle of 28 countries that measure both. Tried on each of these as if we didn't know it, half are wrong by less than 0.5 points of GDP and nine in ten by less than 2.3.\n\nThe wear of public buildings and roads is in it. GDP counts it as work of the state, so it is part of what is made in a year but nobody earns it.\n\nThe World Bank gives the number as a part of national income. We turn that into a part of GDP with its own two totals.",
  formula:
    'wear without homes = everything that wears out / GDP - homes / GDP x part of homes that wears out',
  inputs: ['wear_without_homes', 'dwellings_stock', 'dwellings_wear'],
  maths: {
    tex: String.raw`w = \dfrac{W}{Y} - h \, \delta_H`,
    where: [
      'w: wear without homes [wear_without_homes]',
      'W: everything that wears out in a year',
      'Y: GDP',
      'h: what homes are worth over GDP [dwellings_stock]',
      'δ_H: part of homes that wears out in a year [dwellings_wear]',
    ],
  },
};
export const worldPriceShare: Method = {
  id: 'm_world_price_share',
  title: 'Trade in goods with one world price',
  explanation:
    'Oil, copper or wheat cost about the same wherever they are sold. A country that sells them can’t ask for more, and its own costs don’t change the price. So we need to know how much of its trade is in such goods.\n\nWhat counts\nFuel is coal, oil, gas and electricity. Metals are ores, scrap, raw minerals and metals other than steel. Gold is not in it, so the figure is too low for countries that sell much gold, such as Mali or Ghana. Food also holds drinks, tobacco and oil seeds, and food that a factory has worked on, so a part of it does have a price of its own.\n\nHow it is worked out\nThe World Bank gives each group as a share of all goods traded. We multiply by trade in goods and divide by trade in goods and services. We take the mean of the last three years with figures, as prices jump from year to year. Where a country lives from oil and its latest records leave it out, we take the last years that show it.',
  formula: 'share = group / goods traded * goods traded / goods and services traded',
  inputs: ['world_price_share_exports', 'world_price_share_imports'],
  maths: {
    tex: String.raw`s_g = \dfrac{x_g\, G}{T}`,
    where: [
      'x_g: share of this group in all goods traded',
      'G: goods traded',
      'T: goods and services traded',
    ],
  },
};
export const worldPriceShareFill: Method = {
  id: 'm_world_price_share_fill',
  title: 'Trade in goods with one world price, where no figure is known',
  explanation:
    'This is a guess. The country reports no such figures, so it takes the middle value of similar countries that do: the same region and level of income, else the same level of income, else levels next to it, else all. Where oil, gas and coal earn at least 5% of GDP, exports follow countries where they earn between half and twice as much. A country that lives from one ore can be far from the middle.',
  formula: 'share = median of similar countries',
  inputs: ['world_price_share_exports', 'world_price_share_imports'],
  maths: {
    tex: String.raw`s_g = \operatorname{median}_{i} s_{gi}`,
    where: ['s_{gi}: the same share in the similar country i'],
  },
};
export const effectTies: Method = {
  id: 'm_effect_ties',
  title: 'Effects that are likely wrong together',
  explanation:
    'Each effect has a range: a low and a high. When the model tries many settings, it usually picks each effect on its own. But some effects come from the same study, the same crises or the same channel. If one of them is too high, the others are probably off in the same way, or the opposite way. So we tie them into groups.\n\nHow a group works\nEach group has one common cause. Each effect in it leans on that cause by its rho, a share between 0 and 1. Its direction says whether it moves towards its high or towards its low when the cause is up. Two effects in a group move together by the product of their rhos.\n\nWhere the numbers come from\nOne group follows from a formula. A few come from the same estimate. The rest are our judgement, because studies rarely publish how their estimates move together.',
  formula:
    'pull = rho x common + root(1 - rho x rho) x own; place in range = direction x pull; together = rho of one x rho of other x direction of one x direction of other',
  inputs: [
    'mpc_by_band',
    'consumption_drop_benefits',
    'consumption_drop_no_income',
    'consumption_drop_job_loss',
    'consumption_drop_benefits_end',
    'consumption_drop_per_replacement',
    'spending_elasticity_agri_rich',
    'spending_elasticity_agri_poorer',
    'spending_elasticity_mfg_food_rich',
    'spending_elasticity_mfg_food_poorer',
    'spending_elasticity_mfg_light_rich',
    'spending_elasticity_mfg_light_poorer',
    'spending_elasticity_mfg_process_rich',
    'spending_elasticity_mfg_process_poorer',
    'spending_elasticity_mfg_metal_rich',
    'spending_elasticity_mfg_metal_poorer',
    'spending_elasticity_mfg_elec_veh_rich',
    'spending_elasticity_mfg_elec_veh_poorer',
    'spending_elasticity_utilities_rich',
    'spending_elasticity_utilities_poorer',
    'spending_elasticity_construction_rich',
    'spending_elasticity_construction_poorer',
    'spending_elasticity_wholesale_rich',
    'spending_elasticity_wholesale_poorer',
    'spending_elasticity_retail_rich',
    'spending_elasticity_retail_poorer',
    'spending_elasticity_transport_rich',
    'spending_elasticity_transport_poorer',
    'spending_elasticity_hotels_rich',
    'spending_elasticity_hotels_poorer',
    'spending_elasticity_food_service_rich',
    'spending_elasticity_food_service_poorer',
    'spending_elasticity_info_comms_rich',
    'spending_elasticity_info_comms_poorer',
    'spending_elasticity_banking_rich',
    'spending_elasticity_banking_poorer',
    'spending_elasticity_insurance_rich',
    'spending_elasticity_insurance_poorer',
    'spending_elasticity_real_estate_rich',
    'spending_elasticity_real_estate_poorer',
    'spending_elasticity_education_rich',
    'spending_elasticity_education_poorer',
    'spending_elasticity_health_rich',
    'spending_elasticity_health_poorer',
    'spending_elasticity_social_care_rich',
    'spending_elasticity_social_care_poorer',
    'spending_elasticity_arts_sport_rich',
    'spending_elasticity_arts_sport_poorer',
    'spending_elasticity_personal_household_rich',
    'spending_elasticity_personal_household_poorer',
    'jobs_per_output_first_year',
    'jobs_per_output_years',
    'jobs_per_output_years_industry',
    'jobs_per_output_years_building',
    'fiscal_multiplier',
    'fiscal_multiplier_high_debt',
    'fiscal_multiplier_low_debt',
    'lasting_pay_loss',
    'lasting_pay_loss_high_unemployment',
    'new_work_pay',
    'downgrade_share',
    'mortality_after_job_loss',
    'mortality_after_job_loss_long',
    'alcohol_deaths_after_job_loss',
    'suicide_unemployment',
    'suicide_unemployment_population',
    'illness_after_job_loss',
    'mental_illness_unemployment',
    'crime_violent_unemployment',
    'early_retirement_y15_44',
    'early_retirement_y45_54',
    'early_retirement_y55_59',
    'early_retirement_y60_64',
    'early_retirement_y65',
    'disabled_after_job_loss_y15_44',
    'disabled_after_job_loss_y45_54',
    'disabled_after_job_loss_y55_59',
    'disabled_after_job_loss_y60_64',
    'disabled_after_job_loss_y65',
    'informal_pay_crowding',
    'informal_entry_added_output',
    'company_default_output',
    'bank_rescue_cost_per_bad_loans',
    'loan_spread_bad_loans',
    'household_lending_tightening',
    'household_credit_supply',
    'credit_tightening',
    'bank_loss_given_default',
    'use_half_years',
    'robots_half_years',
    'use_lag_years_rich',
    'use_lag_years_upper_middle',
    'use_lag_years_lower_middle',
    'use_lag_years_low',
    'worry_per_unemployment_rise',
    'worry_per_unemployment_level',
    'expected_unemployment_per_worry',
    'energy_price_world_demand',
    'metal_price_world_demand',
    'food_price_world_demand',
    'output_scar_share',
    'productivity_scar',
    'employment_scar',
    'almp_employment_short',
    'almp_employment_medium',
    'almp_employment_long',
    'hiring_credit_jobs',
    'hiring_credit_anyway',
    'hiring_credit_after',
    'hiring_credit_slump',
    'hiring_credit_lasting',
    'infant_deaths_income_girls',
    'infant_deaths_income_boys',
    'wealth_effect_housing',
    'wealth_effect_stocks',
  ],
  maths: {
    tex: String.raw`\begin{aligned} Z_i &= \rho_i\, C + \sqrt{1 - \rho_i^2}\; O_i \\ x_i &= d_i\, Z_i \\ r_{12} &= \rho_1\, \rho_2\, d_1\, d_2 \end{aligned}`,
    where: [
      'Z_i: the pull on effect i',
      'ρ_i: how strongly it is tied to its group (rho)',
      'C: the common draw, which the whole group shares',
      'O_i: the own draw of the effect alone; both draws are standard normal',
      'x_i: its place in range',
      'd_i: its direction, 1 or −1',
      'r_{12}: how much two effects of a group move together',
    ],
  },
};
export const farmStatus: Method = {
  id: 'm_farm_status',
  title: 'Who works on the farms',
  explanation:
    "Of all who work on farms, in forests and in fishing, the shares who are hired, who hire others, who work on their own, and who help their family without pay.\n\nWho does the work tells two kinds of farm apart. A farm with hired hands pays wages and can lay people off. A farm household works with its own hands, and nobody there loses a job.\n\nWhere a survey couldn't tell the status of more than one worker in twenty, we take the latest one that could. Where there is none, those people are spread like the rest and the shares are marked as estimated.\n\nIndia\nThe labour office of the UN counts India's day labourers among those who work for themselves. We take India's own table, which has them apart. It puts employers and people on their own together, so we take the employers from the labour office.",
  formula: 'people with this status / people whose status is known',
  inputs: [],
  maths: {
    tex: String.raw`s_k = \dfrac{N_k}{\sum_j N_j}`,
    where: [
      's_k: share of farm workers with status k [farm_workers_by_status]',
      'N_k: people on farms whose status k is known',
    ],
  },
};
export const farmFamily: Method = {
  id: 'm_farm_family',
  title: 'What family farms grow',
  explanation:
    "How much of the value of all farm output comes from farms that belong to people and families, not to companies.\n\nEvery country draws this line in its own way. In Europe we take all farms but those of companies. In the USA it is all but the farms where no family owns most of the business. In Brazil the law decides, and only small farms count. So the numbers can't be compared between these three.\n\nNo rule of the simulation reads this number. It is here to check the shares of who does the work.",
  formula: '1 - output of the other farms / all output',
  inputs: [],
  maths: {
    tex: String.raw`f = 1 - \dfrac{Y_c}{Y}`,
    where: [
      'f: share of family farms in farm output [farm_family_output_share]',
      'Y_c: output of the farms of companies or other owners',
      'Y: output of all farms',
    ],
  },
};
export const farmCapital: Method = {
  id: 'm_farm_capital',
  title: 'Capital behind each farm worker',
  explanation:
    "The FAO adds up what farms, forestry and fishing have put into machines, buildings, herds and planted trees, and takes off the wear. We divide it by the people who work there.\n\nThe land itself isn't in it. For most countries the FAO estimates the capital from what was invested over the years.",
  formula: 'net capital stock / people at work in farming, forestry and fishing',
  inputs: [],
  maths: {
    tex: String.raw`k = \dfrac{K}{L}`,
    where: [
      'k: capital for each farm worker [farm_capital_per_worker]',
      'K: machines, buildings, herds and planted trees, after wear',
      'L: people who work on farms, in forests and in fishing',
    ],
  },
};
export const fiscalReaction: Method = {
  id: 'm_fiscal_reaction',
  title: 'How the state reacts to its own debt',
  explanation:
    "Each year the state saves a little more for every point its debt stands above the level it started with: taxes rise and spending falls, together adding about 0.034 of a point of GDP per point of debt. It moves there gradually, carrying over 0.57 of last year's balance. About half of the saving comes from taxes. This holds for every country with one rule: high-debt states cut most because their debt is high, not because they cross a line.",
  formula:
    'primary_balance_change = (1 - fiscal_balance_persistence) x (fiscal_debt_response / (1 - fiscal_balance_persistence) x (debt_ratio - debt_ratio_start) - primary_balance_gap)',
  inputs: ['public_debt', 'fiscal_debt_response', 'fiscal_balance_persistence', 'fiscal_tax_share'],
  maths: {
    tex: String.raw`\begin{aligned} \Delta p &= (1 - \rho)\,\Bigl(\tfrac{\gamma}{1 - \rho}\,(D - D_0) - \hat p\Bigr) \end{aligned}`,
    where: [
      'Δp: the change of the primary balance [primary_balance_change]',
      'ρ: how much of the balance stays from year to year [fiscal_balance_persistence]',
      'γ: how the balance answers debt [fiscal_debt_response]',
      'D: debt ratio',
      'D_0: debt ratio at the start [debt_ratio_start]',
      'p̂: primary balance gap',
    ],
  },
};
export const foodFactories: Method = {
  id: 'm_food_factories',
  title: 'How much of what factories add comes from food',
  explanation:
    'For many countries only all of manufacturing is published. We used to share it out by how many people work in each kind of factory, times what one of them adds elsewhere. Where many people sew or build furniture at home that gave too little to food.\n\nWhat we do now\nIf the country’s own accounts name food, drink and tobacco, we take their part. If not, we take the part that UNIDO publishes, the mean of its last three years since 2010. All of manufacturing stays as it was, and the other four kinds share the rest as before.\n\nHow good it is\nWe wrote the test down first. In five poor countries with accounts of their own and a figure of UNIDO, UNIDO was 5 points off on average and our old way 29. In eight middle-income countries it was 3.5 against 4.6 points.\n\nWhat it can’t say\nUNIDO often counts only larger factories, so small bakeries, mills and tailors may be missing. We don’t use it where its part for food more than doubles or halves within the three years, or is smaller than in any country that publishes its own. Where neither the country nor UNIDO has a figure, the old way stays, and in poor countries it is likely too low for food.',
  formula:
    'food = manufacturing x part of food; others = (manufacturing - food) x their old parts among the four',
  inputs: ['sector_value_added', 'employment_by_sector'],
  maths: {
    tex: String.raw`V_f = \varphi \, V_m \qquad V_k = (1 - \varphi) \, V_m \dfrac{w_k}{\sum_{j \neq f} w_j}`,
    where: [
      'V_f: what food, drink and tobacco add',
      'V_m: what all factories add',
      'φ: part of food',
      'V_k: what another kind adds',
      'w_k: its size when shared out by workers',
    ],
  },
};
export const remittancesOutShare: Method = {
  id: 'm_remittances_out_share',
  title: 'Remittances sent abroad as a share of GDP',
  explanation:
    "The World Bank publishes remittances paid in US dollars only. We divide them by the country's GDP in US dollars of the same year from the same database and take the newest year that has both.",
  formula: 'share = WDI BM.TRF.PWKR.CD.DT / WDI NY.GDP.MKTP.CD (same year)',
  inputs: ['BM.TRF.PWKR.CD.DT', 'NY.GDP.MKTP.CD'],
  maths: {
    tex: String.raw`r = \dfrac{R}{Y}`,
    where: [
      'r: money sent abroad by workers, as a share of GDP',
      'R: personal remittances paid',
      'Y: GDP, the same year',
    ],
  },
};
export const remittances2009: Method = {
  id: 'm_remittances_2009',
  title: 'How remittances followed the slump of 2009',
  explanation:
    'In 2009 the real GDP of high-income countries, where most migrants work, fell by 3.4%. Remittances received by low- and middle-income countries fell by 3.1% in US dollars, from 267.9 to 259.5 billion. Dividing one by the other gives about 0.9: remittances fell almost one for one with the income of the countries they come from. This is one episode, in dollars against real income, so it is a rough guide.',
  formula: 'elasticity = (259.5 / 267.9 - 1) / (-3.36%)',
  inputs: ['WDI BX.TRF.PWKR.CD.DT LMY 2008-2009', 'WDI NY.GDP.MKTP.KD.ZG HIC 2009'],
  maths: {
    tex: String.raw`\varepsilon = \dfrac{259.5 / 267.9 - 1}{-3.36\%}`,
    where: [
      'ε: how remittances answered the world slump of 2009',
      '259.5, 267.9: remittances in 2009 and 2008, billions of dollars',
      '−3.36%: the fall of output in the countries they came from',
    ],
  },
};
export const reserveOther: Method = {
  id: 'm_reserve_other',
  title: 'Reserves held in all other currencies',
  explanation:
    'The IMF publishes the shares of the Australian and Canadian dollar, the Swiss franc and a group of other currencies separately. We add them into one share, so that the six shares add up to the whole.',
  formula: 'other = AUD + CAD + CHF + other currencies (COFER shares of allocated reserves)',
  inputs: ['COFER AFXRA SHRO_PT CI_AUD', 'CI_CAD', 'CI_CHF', 'CI_OTHC'],
  maths: {
    tex: String.raw`o = s_{\text{AUD}} + s_{\text{CAD}} + s_{\text{CHF}} + s_{\text{other}}`,
    where: [
      'o: share of reserves in other currencies',
      's: the IMF COFER shares of allocated reserves',
    ],
  },
};
export const debtAbroadShare: Method = {
  id: 'm_debt_abroad_share',
  title: "Share of the state's debt held abroad",
  explanation:
    "We divide the debt the state owes to creditors abroad by all its gross debt, abroad and at home. From the World Bank we take general government, or central government where that is all there is, in the newest quarter that has both parts. For EU countries the World Bank lacks, we take Eurostat's debt held by the rest of the world over debt held by everyone.",
  formula:
    'share = debt to creditors abroad / (debt to creditors abroad + debt to creditors at home)',
  inputs: [
    'DP.DOD.DECX.CR.GG.CD',
    'DP.DOD.DECD.CR.GG.CD',
    'DP.DOD.DECX.CR.CG.CD',
    'DP.DOD.DECD.CR.CG.CD',
    'gov_10dd_ggd GD S2 S1_S2',
  ],
  maths: {
    tex: String.raw`a = \dfrac{D_A}{D_A + D_H}`,
    where: [
      'a: share of state debt owed abroad',
      'D_A: debt to creditors abroad',
      'D_H: debt to creditors at home',
    ],
  },
};
export const householdKind: Method = {
  id: 'm_household_kind',
  title: 'In which kind of household people live',
  explanation:
    'Of all people aged 25 to 54, the shares who live alone, with a partner, with a partner and children, alone with children, or in a wider household, for example with parents or grown-up brothers and sisters.\n\nWith children means the parents: who heads the household and their partner, with a child of any age at home. A grown child who still lives there is not counted as one of them.\n\nWe leave out surveys that show almost nobody alone or in a couple, since they did not ask who belongs to whom.',
  formula: 'people in this kind of household / people in all five kinds',
  inputs: [],
  maths: {
    tex: String.raw`h_k = \dfrac{N_k}{\sum_j N_j}`,
    where: [
      'h_k: share of people in households of kind k [household_kind]',
      'N_k: people aged 25 to 54 in households of kind k',
    ],
  },
};
export const otherEarner: Method = {
  id: 'm_other_earner',
  title: 'Does somebody else at home earn?',
  explanation:
    'Of all who work, how many live with another person who works. When one of them loses the job, the household still has a wage.\n\nWe know how many women and how many men in each kind of household work, but not who lives with whom. So we take it that the one has nothing to do with the other. In a wider household we count one more grown-up. Who lives alone, or alone with children, has nobody else.\n\nThe number is rather too low, for two reasons: those who work often live with others who work, and a wider household can have more than two grown-ups.\n\nThe test\nFor couples with children Eurostat counts in how many one or both work. In 27 countries our guess is 1.6 points too low in the middle case, and at most 12 points.',
  formula:
    'couples: 2 x women x men / (women + men), with the shares who work. All: the average over those who work',
  inputs: ['household_kind', 'at_work_by_household_kind'],
  maths: {
    tex: String.raw`o_k = \dfrac{2 w_k m_k}{w_k + m_k}`,
    where: [
      'o_k: of those at work in couples of kind k, the share whose partner works too [other_earner_share]',
      'w_k: share of women who work [at_work_by_household_kind]',
      'm_k: share of men who work [at_work_by_household_kind]',
    ],
  },
};
export const otherEarnerFilled: Method = {
  id: 'm_other_earner_filled',
  title: 'Does somebody else at home earn? Filled',
  explanation:
    'For this country we found no survey. We take the middle one of the places of the same income level in the same part of the world, or of the same income level anywhere where there are fewer than five.\n\nPlaces where more than half of the workers come from abroad, or of all people where nobody counts the workers, stay empty, such as Qatar and the Emirates: most of these workers live without their family.',
  formula: 'median of the places like it',
  inputs: ['other_earner_share'],
  maths: {
    tex: String.raw`o = \operatorname{median}(o_1, \dots, o_n)`,
    where: [
      'o: share of workers who live with another who works [other_earner_share]',
      'o_1, …, o_n: the same share in the places like it',
    ],
  },
};
export const infantDeathsIncome: Method = {
  id: 'm_infant_deaths_income',
  title: 'More babies die when income falls below its trend',
  explanation:
    "In 59 poorer countries, when GDP per head fell below its trend, more babies died in their first year, and girls far more than boys. We take the number of girls and of boys born in a year from the birth rate, the population and how many boys are born for each girl. For each 1% that GDP per head is below its trend, the study found 0.55 more deaths of every 1,000 girls and 0.21 more of every 1,000 boys.\n\nWhere fewer babies die than in the study\nThe surveys of the study were taken when about 8 of every 100 babies died before their first birthday. Today far fewer die in most of these countries. So we take the study's numbers in proportion: times the deaths of today over those of the study, never more than the study's numbers. The high end of the range keeps the study's numbers as they are.\n\nNo further than the study saw\nThe study's large falls of income averaged 5.9%. Beyond that we add no more deaths, which probably counts too few where income falls much further.\n\nWhat this is and is not\nIt is a link measured in surveys of mothers, not a trial, and it is for these 59 countries only. Births and deaths of babies are kept as they are today, although both are falling in most of these countries. Richer countries are left out: the study says nothing about them.",
  formula:
    'girls_born = birth_rate x population / (1 + sex_ratio_at_birth); boys_born = girls_born x sex_ratio_at_birth; girls_part = infant_deaths_plain_share + (1 - infant_deaths_plain_share) x min(1, infant_mortality_girls / infant_deaths_sample_mortality_girls); boys_part = infant_deaths_plain_share + (1 - infant_deaths_plain_share) x min(1, infant_mortality_boys / infant_deaths_sample_mortality_boys); extra_infant_deaths = (girls_born x infant_deaths_income_girls x girls_part + boys_born x infant_deaths_income_boys x boys_part) / 1000 x min(gdp_gap_pct, infant_deaths_largest_fall)',
  inputs: [
    'birth_rate',
    'population',
    'sex_ratio_at_birth',
    'infant_mortality_girls',
    'infant_mortality_boys',
    'infant_deaths_income_girls',
    'infant_deaths_income_boys',
    'infant_deaths_sample_mortality_girls',
    'infant_deaths_sample_mortality_boys',
    'infant_deaths_plain_share',
    'infant_deaths_largest_fall',
  ],
  maths: {
    tex: String.raw`\begin{aligned} G &= \dfrac{b\, N}{1 + x} \qquad B = x\, G \\ s_G &= w + (1 - w) \min\left(1, \dfrac{m_G}{\bar m_G}\right) \\ s_B &= w + (1 - w) \min\left(1, \dfrac{m_B}{\bar m_B}\right) \\ \Delta d &= \dfrac{G\, \mu_G\, s_G + B\, \mu_B\, s_B}{1000} \\ &\quad \times \min(g, \hat g) \end{aligned}`,
    where: [
      'G: girls born in a year [girls_born]',
      'b: births per person [birth_rate]',
      'N: the population [population]',
      'x: boys born per girl [sex_ratio_at_birth]',
      'B: boys born [boys_born]',
      "s_G: the part of the study's number that holds for girls here [girls_part]",
      'w: how far it holds unchanged [infant_deaths_plain_share]',
      'm_G: girls who die in their first year today [infant_mortality_girls]',
      'm̄_G: the same in the surveys of the study [infant_deaths_sample_mortality_girls]',
      's_B, m_B, m̄_B: the same for boys [boys_part, infant_mortality_boys, infant_deaths_sample_mortality_boys]',
      'Δd: more babies who die before their first birthday [extra_infant_deaths]',
      'μ_G: more deaths per 1000 girls for each point of income lost [infant_deaths_income_girls]',
      'μ_B: the same for boys [infant_deaths_income_boys]',
      'g: the points by which GDP falls short [gdp_gap_pct]',
      'ĝ: the furthest we carry the link [infant_deaths_largest_fall]',
    ],
  },
};
export const weeksToMonths: Method = {
  id: 'm_weeks_to_months',
  title: 'From weeks to months',
  explanation:
    'The World Bank gives weeks of pay. A year has 52 weeks and 12 months, so a month is 52 / 12 weeks.\n\nWhat the table asks\nEvery country gets the same question, so that the answers can be compared: a cashier of 19 years in a food shop with 60 workers, in the largest city, who loses the job because the company needs fewer people. The answers come from local lawyers and officials.\n\nWhat it leaves out\nThe rules are those of 2019, the last year of this series. The numbers are the least that the law or a general agreement asks for. Many companies pay more, and people without a contract get nothing. In Bolivia, Oman, Tonga and Venezuela the law did not allow layoffs because a company needs fewer people, so they have no number here.',
  formula: 'months = weeks / (52 / 12)',
  inputs: ['notice_months', 'severance_months'],
  maths: {
    tex: String.raw`m = \dfrac{w}{52 / 12}`,
    where: ['m: months of pay', 'w: weeks of pay in the table [weeks]'],
  },
};
export const unemploymentFromModelled: Method = {
  id: 'm_unemployment_from_modelled',
  title: 'Unemployment rate from the two ILO modelled series',
  explanation:
    'The unemployment rate is one minus employment divided by the workforce, both aged 15 and over, both from the ILO modelled estimates of November 2026. Doing it this way keeps the rate consistent with the headcounts shown beside it.',
  formula: 'unemployment_rate = 1 - employment / workforce',
  inputs: ['employment', 'workforce'],
  maths: {
    tex: String.raw`u = 1 - \dfrac{E}{L}`,
    where: [
      'u: the unemployment rate [unemployment_rate]',
      'E: people working',
      'L: people working or looking for work',
    ],
    numbers: {
      tex: String.raw`= 1 - \dfrac{\text{⟨E⟩}}{\text{⟨L⟩}} = \text{⟨u⟩}`,
      from: ['E=employment', 'L=workforce', 'u=unemployment_rate'],
    },
  },
};
export const groupSplitOwn: Method = {
  id: 'm_group_split_own',
  title: 'Eight labour groups, country with its own occupation survey',
  explanation:
    "Step 1: Count by major group\nThe ILO publishes how many people work in each ISCO-08 major group (managers, professionals, technicians, clerks, service and sales, craft, machine operators, and a joint group of farm and elementary workers).\n\nStep 2: Split by the country's own survey\nInside each major group, the national labour-force survey (latest year since 2012 that covers at least 95% of workers) gives the more detailed two-digit occupations. Each two-digit occupation belongs to one of our eight groups (see data/taxonomy/occupations.csv), so the major-group headcount is spread over our groups by the survey shares.\n\nExample\nISCO major group 5 (service and sales) goes to Shops, food and hospitality (cooks, waiters, sellers) and to Care, health and teaching (care workers, police, fire fighters). Managers all become Executives, clerks all Office.\n\nStep 3: Shares\nShares are the group headcounts divided by total employment.\n\nWhy it is an estimate\nTwo sources are combined, and the survey year is not always 2025.",
  formula:
    'group_share = sum over ISCO major groups M of [ employment(M) x survey_share(group within M) ] / employment',
  inputs: ['employment_by_isco', 'ISCO-08 two-digit survey counts'],
  maths: {
    tex: String.raw`g = \dfrac{\sum_M E_M\, s_{g,M}}{E}`,
    where: [
      'g: the group share of employment [group_share]',
      'E_M: employment in ISCO major group M',
      's_g,M: the survey share of the group within M [survey_share]',
      'E: employment',
    ],
  },
};
export const groupSplitCluster: Method = {
  id: 'm_group_split_cluster',
  title: 'Eight labour groups, country without an occupation survey',
  explanation:
    "Same as the own-survey method, but the split inside each ISCO major group is the median of the splits of the surveyed countries in the same World Bank income level and ILO region (income level only, then all countries, when fewer than three are found). A survey that has nobody in a major group is left out there.\n\nFarm work\nThe ILO model joins farm workers (ISCO 6) with elementary workers (ISCO 9). For each surveyed country of the cluster we divide the share of farm workers in its survey by the share of agriculture (ISIC section A) in the ILO model. The median of these ratios, times the ILO model's agriculture headcount of this country, is its farming, capped at the joint group. The rest is divided between Shops, food and hospitality and Building, trades and transport by the cluster median.\n\nLimits\nNothing here is a measurement for this country.",
  formula:
    'group_share = sum over ISCO major groups M of [ employment(M) x median_cluster_share(group within M) ] / employment; farming inside ISCO 6+9 = median(share of farm workers in the survey / share of agriculture in the ILO model) x agriculture workers in the ILO model',
  inputs: [
    'employment_by_isco',
    'employment_by_isic_section',
    'ISCO-08 two-digit survey counts of similar countries',
  ],
  maths: {
    tex: String.raw`\begin{aligned} g &= \dfrac{\sum_M E_M\, \tilde s_{g,M}}{E} \\ F &= \operatorname{median}\!\left(\tfrac{f}{a}\right) A \end{aligned}`,
    where: [
      'g: the group share [group_share]',
      'E_M: employment in ISCO major group M',
      's̃_g,M: median share of the group within M in similar countries [median_cluster_share]',
      'E: employment',
      'F: farm workers inside ISCO 6 and 9',
      'f: share of farm workers in a survey',
      'a: share of agriculture in the ILO model',
      'A: agriculture workers in the ILO model',
    ],
  },
};
export const worldSum: Method = {
  id: 'm_world_sum',
  title: 'World as the weighted sum of countries',
  explanation:
    "World group shares are the countries' group headcounts added up and divided by the added up employment. Countries without ILO modelled estimates are left out. The world headcounts of employment and workforce are the ILO published world totals (code X01).",
  formula: 'group_share_world = sum_c group_employment(c) / sum_c employment(c)',
  inputs: ['employment_by_group', 'employment'],
  maths: {
    tex: String.raw`g_W = \dfrac{\sum_c E_{g,c}}{\sum_c E_c}`,
    where: [
      'g_W: the world group share [group_share_world]',
      'E_g,c: employment of the group in country c [group_employment]',
      'E_c: all employment in country c',
    ],
  },
};
export const fillClusterMedian: Method = {
  id: 'm_fill_cluster_median',
  title: 'Gap filled with the median of similar countries',
  explanation:
    'Where a country has no published value since 2012, or none that can be used (the note says why), we take the median of the published values of countries with the same World Bank income level and ILO region (income level alone, then all countries, when fewer than three are found).\n\nInformal work in rich countries\nFor informal work in rich countries we always take all rich countries, because the few in one region can be very unlike each other.\n\nLimits\nIt says nothing specific about this country and is shown as an estimate.',
  formula:
    'value = median(published values of other countries in the same income level and region)',
  inputs: ['the same indicator in other countries'],
  maths: {
    tex: String.raw`x = \operatorname{median}(x_j)`,
    where: [
      'x: the filled value',
      'x_j: published values of other countries of the same income level and region',
    ],
  },
};
export const longTermShare: Method = {
  id: 'm_long_term_share',
  title: 'Unemployed for a year or more',
  explanation:
    "National surveys ask the unemployed how long they have been without work. We divide those who say 12 months or more by all who gave a duration, so people whose duration is unknown don't count as short-term.\n\nWhich year\nWe take the latest year from 2012 to 2025, the year up to which we read all labour figures, in which the duration is known for at least half of the unemployed. A newer year is passed over when more than half is unknown, when the number for 12 months or more is missing, or when the parts add up to far more than the total. The note of the number then says which year and why.\n\nGaps\nWhere no year is left, the gap is filled from similar countries.",
  formula: 'share = unemployed for 12 months or more / unemployed whose duration is known',
  inputs: ['ILO UNE_TUNE_SEX_AGE_DUR_NB_A'],
  maths: {
    tex: String.raw`l = \dfrac{U_{12}}{U}`,
    where: [
      'l: share of the unemployed out of work a year or more',
      'U_12: unemployed for 12 months or more',
      'U: unemployed whose time out of work is known',
    ],
  },
};
export const sectorSplitOwn: Method = {
  id: 'm_sector_split_own',
  title: 'Employment by kind of business, country with its own survey',
  explanation:
    "The ILO modelled estimates give employment in each ISIC section (A to U), and the country's own survey splits each section into our kinds of business.\n\nThe split\nMany of our 28 kinds of business are only part of a section (manufacturing has five, trade two, finance two and so on). The national labour-force survey, two-digit divisions, tells how each section divides into our kinds of business; the modelled section headcount is spread by those shares. Kinds of business that cover whole sections (farming, construction, education...) need no split.\n\nShares\nShares are the headcounts divided by total employment.",
  formula:
    'sector_share = sum over sections S of [ employment(S) x survey share of the sector inside S ] / employment',
  inputs: ['employment_by_isic_section', 'ISIC rev. 4 two-digit survey counts'],
  maths: {
    tex: String.raw`s = \dfrac{\sum_S E_S\, q_S}{E}`,
    where: [
      'q_S: the survey share of the business inside section S',
      's: the sector share of employment [sector_share]',
      'E_S: employment in ISIC section S',
      'E: employment',
    ],
  },
};
export const sectorSplitCluster: Method = {
  id: 'm_sector_split_cluster',
  title: 'Employment by kind of business, country without a usable survey',
  explanation:
    'Same as the own-survey method, but the split of each section into kinds of business is the median over surveyed countries of the same income level and region (income level alone, then all countries, when fewer than three are found).',
  formula:
    'sector_share = sum over sections S of [ employment(S) x median_cluster_share(sector inside S) ] / employment',
  inputs: [
    'employment_by_isic_section',
    'ISIC rev. 4 two-digit survey counts of similar countries',
  ],
  maths: {
    tex: String.raw`s = \dfrac{\sum_S E_S\, \tilde q_S}{E}`,
    where: [
      's: the sector share [sector_share]',
      'E_S: employment in ISIC section S',
      'q̃_S: the median share of the business inside S in similar countries [median_cluster_share]',
      'E: employment',
    ],
  },
};
export const payByGroup: Method = {
  id: 'm_pay_by_group',
  title: 'Pay of each labour group relative to all workers',
  explanation:
    'ILOSTAT publishes average monthly earnings of employees for each ISCO major group, and we average them over the pieces each of our groups is made of.\n\nHow the pieces are weighted\nOur groups are made of pieces of those major groups (for example care workers and shop workers are both in ISCO 5). For each group we average the earnings of the major groups it is made of, weighted by how many of its workers come from each (the split used for employment_by_group). Farm workers use skilled agricultural pay (ISCO 6), elementary pay (ISCO 9) where that is missing.\n\nThe ratio\nThe result is divided by the same calculation for all workers together, so 1 means average pay.\n\nLimits\nPay of employees only, not self-employed; inside a major group every part gets the same pay.',
  formula:
    'pay(group) = sum over major groups M of [ workers(M in group) x earnings(M) ] / workers in group; ratio = pay(group) / pay(all workers)',
  inputs: ['employment_by_group', 'earnings by ISCO major group'],
  maths: {
    tex: String.raw`\begin{aligned} w_g &= \dfrac{\sum_M N_{M,g}\, e_M}{N_g} \\ r_g &= \dfrac{w_g}{w} \end{aligned}`,
    where: [
      'w_g: pay of the group',
      'N_M,g: workers of ISCO major group M in the group',
      'e_M: earnings in M',
      'N_g: workers in the group',
      'r_g: its pay ratio',
      'w: pay of all workers',
    ],
  },
};
export const payByGroupCluster: Method = {
  id: 'm_pay_by_group_cluster',
  title: 'Pay ratios of a country without earnings by occupation',
  explanation:
    "The median pay ratio of each group in countries with the same World Bank income level and ILO region (income level only, then all countries, when fewer than three are found), rescaled so that the average over this country's own mix of groups is 1.",
  formula:
    'ratio(group) = median_cluster(ratio(group)) / sum over groups of [ share(group) x median_cluster(ratio(group)) ]',
  inputs: ['pay_by_group of similar countries', 'employment_by_group'],
  maths: {
    tex: String.raw`r_g = \dfrac{\tilde r_g}{\sum_h e_h\, \tilde r_h}`,
    where: [
      'r_g: the pay ratio of group g',
      'r̃_g: its median ratio in similar countries [median_cluster]',
      'e_h: the share of group h in employment',
    ],
  },
};
export const payByGroupGulf: Method = {
  id: 'm_pay_by_group_gulf',
  title: 'Pay by kind of work in Bahrain, Kuwait and Oman',
  explanation:
    'This is a guess. No survey was found that says what each kind of work earns here. We take the middle of Qatar, Saudi Arabia and the United Arab Emirates, and scale it so that everybody together earns the average.\n\nIn these countries most simple work is done by people from abroad for little pay, and managers earn about three times the average. Other rich countries are not like that.',
  formula: 'middle of three neighbours / sum over groups of share of workers x middle',
  inputs: ['pay_by_group', 'employment_by_group'],
  maths: {
    tex: String.raw`r_g = \frac{m_g}{\sum_h e_h\, m_h}`,
    where: [
      'r_g: pay of kind of work g, as a ratio to the average; m_g: the middle of three neighbours; e_h: share of workers in kind h',
    ],
  },
};
export const payByGroupJapan: Method = {
  id: 'm_pay_by_group_japan',
  title: 'Pay by kind of work in Japan',
  explanation:
    'The Ministry of Health, Labour and Welfare asks companies what they pay in 144 jobs. We place each job in one of our occupations. That is our judgement.\n\nPay for a year\nFull-time staff: twelve months of regular pay with overtime, and the yearly bonus. Part-time staff: pay for an hour, by hours a day, by days a month, by twelve, and the bonus. Both count by how many they are.\n\nThe ratio\nEach kind of work is the average of its occupations, weighed by how many work in each. We divide it by the same average of everybody, so 1 means average pay.\n\nLimits\nCompanies with fewer than 10 workers are not in it, and neither are public servants, such as most teachers of state schools and the police. Part-time staff counts in full, so a kind of work with many of them, such as shops and restaurants, looks poorly paid for a year.',
  formula: 'average over occupations of pay for a year / the same for everybody',
  inputs: ['employment_by_occupation', 'employment_by_group'],
  maths: {
    tex: String.raw`r_g = \frac{\sum_{o \in g} n_o\, w_o / \sum_{o \in g} n_o}{\bar w}`,
    where: [
      'r_g: pay of kind of work g, as a ratio to the average; w_o: average pay for a year in occupation o; n_o: share of all workers in occupation o; w̄: the same average for everybody',
    ],
  },
};
export const payByGroupRich: Method = {
  id: 'm_pay_by_group_rich',
  title: 'Pay by kind of work in rich countries of Asia and the Pacific without a figure',
  explanation:
    "This is a guess. No survey was found that says what each kind of work earns here. We take the middle of all rich countries that have one, and scale it so that everybody together earns the average.\n\nWhy not the neighbours\nThe rich neighbours with figures are Brunei, Hong Kong and Singapore. Many who do simple work there come from abroad and earn little, so builders would earn less than half of the average. That doesn't fit Australia or Japan.\n\nHow good it is\nJapan, Korea and Taiwan have surveys of their own, so we can test it. For trades the rule would have said 0.84, 0.80 and 0.80 of the average, and the surveys say 0.83, 0.79 and 0.71. For shops and restaurants in Japan it would have said 0.71 and the survey says 0.49, since most who work there are part-time. For managers in Korea it would have said about 1.9 and the survey says 3.0.",
  formula: 'middle of rich countries / sum over groups of share of workers x middle',
  inputs: ['pay_by_group', 'employment_by_group'],
  maths: {
    tex: String.raw`r_g = \frac{m_g}{\sum_h e_h\, m_h}`,
    where: [
      'r_g: pay of kind of work g, as a ratio to the average; m_g: the middle of all rich countries with a survey; e_h: share of workers in kind h',
    ],
  },
};
export const payByGroupTaiwan: Method = {
  id: 'm_pay_by_group_taiwan',
  title: 'Pay by kind of work in Taiwan',
  explanation:
    'The Ministry of Labor takes the pay of a whole year from tax records, with bonuses and without overtime, for seven large groups of occupations. Craft and machine workers are one group there. We average them for each kind of work, weighed by how many work in each occupation, and divide by the same average of everybody.\n\nFarm work\nIt is not in that survey. We take what farm workers earn against craft workers from the survey of households of May 2023.\n\nLimits\nOnly full-time staff in industry and services. Farms, offices of the state and public schools up to universities are not in it.',
  formula: 'average over occupations of pay for a year / the same for everybody',
  inputs: ['employment_by_occupation', 'employment_by_group'],
  maths: {
    tex: String.raw`r_g = \frac{\sum_{o \in g} n_o\, w_o / \sum_{o \in g} n_o}{\bar w}`,
    where: [
      'r_g: pay of kind of work g, as a ratio to the average; w_o: average pay for a year in occupation o; n_o: share of all workers in occupation o; w̄: the same average for everybody',
    ],
  },
};
export const averagePayFromCostRatio: Method = {
  id: 'm_average_pay_from_cost_ratio',
  title: 'Average yearly pay from the labour cost of a worker',
  explanation:
    "Where the ILO survey of employees' earnings is missing or looks partial (below half, or above the full labour cost per worker), pay is estimated in two steps.\n\nStep 1: Labour cost per worker\nLabour cost per worker = labour income share of GDP x GDP at market rates / all people working. This counts employers' contributions and the self-employed, so it is higher than pay.\n\nStep 2: From cost to pay\nIn countries where the survey earnings are between 0.5 and 1.0 times that cost, take the median ratio of pay to cost among countries with the same World Bank income level and ILO region (income level only, then all countries, when fewer than three). Pay = labour cost x that median ratio.",
  formula:
    'average_pay = labour_share x gdp / employment x median(survey earnings / labour cost of accepted countries)',
  inputs: ['labour_share', 'gdp', 'employment', 'earnings of employees'],
  maths: {
    tex: String.raw`w = \dfrac{\lambda\, Y}{E}\, m`,
    where: [
      'w: average pay [average_pay]',
      'λ: labour share [labour_share]',
      'Y: GDP (gdp)',
      'E: employment',
      'm: median of survey earnings over labour cost in accepted countries',
    ],
  },
};
export const bankLaws: Method = {
  id: 'm_bank_laws',
  title: 'What the law tells a central bank',
  explanation:
    'For central banks that have neither a target for prices nor a fixed exchange rate we read the law, or what the bank or the government itself writes. We keep the sentence and sort it.\n\nThe answers\nThe aim: steady prices, steady prices first and then the economy, several aims side by side, or the worth of the money. Who has the last word: the bank, or a government that has to agree. What it moves: an interest rate, the amount of money and loans, or both. Where a government or parliament names how much prices should rise, that number is kept too, also where it is only an upper end. A number that the bank itself names as its target is kept apart from it.\n\nWhat to keep in mind\nA law says what should be, not what is done. Steady banks and payments are not counted as an aim, since every central bank looks after them. Where the text says nothing, there is no answer. The year is that of the text.',
  formula: '1 = the answer that the text gives',
  inputs: [],
  maths: { tex: String.raw`a_k = 1`, where: ['a_k: the text gives answer k'] },
};
export const groupBySector: Method = {
  id: 'm_group_by_sector',
  title: 'Which labour groups work in each kind of business',
  explanation:
    "The national survey counts people by ISCO major group and by kind of business (ISIC division), and we divide each cell among our labour groups.\n\nWho goes where\nEach major group is made of parts that belong to different labour groups of ours (the country-wide split of employment_by_group tells how much). Farm, forest and fishing labourers are counted as farm workers, not as labourers in trades or services. Inside the survey cells we place them first in farming, care workers first in health, social care, education and government, trade workers and drivers first in building, transport and utilities, factory workers first in manufacturing and mining, shop and service workers first in shops, hotels, restaurants and personal services. Whatever is left is spread in proportion.\n\nLimits\nThe survey cannot see two-digit occupations, so this ordering is our assumption, not a measurement.\n\nSurveys that can't be used\nA table in which fewer than five of the ten major groups have people doesn't tell occupations apart, so an older survey is used: Bhutan's of 2025 puts nearly everybody into the armed forces, and we take 2024.",
  formula:
    'share(group in sector) = people of the group placed in the sector / all people of the sector',
  inputs: ['employment_by_group', 'ISCO major group x ISIC division survey counts'],
  maths: {
    tex: String.raw`s_{g,b} = \dfrac{N_{g,b}}{N_b}`,
    where: [
      's_g,b: share of group g among the workers of business b',
      'N_g,b: people of the group placed in the business',
      'N_b: all its workers',
    ],
  },
};
export const groupBySectorCluster: Method = {
  id: 'm_group_by_sector_cluster',
  title: 'Which labour groups work in each kind of business, country without a usable survey',
  explanation:
    "The median, over surveyed countries with the same World Bank income level and ILO region (income level only, then all countries, when fewer than three), of the share of each group in this kind of business, scaled to add to 1.\n\nWhich countries count\nOnly countries whose survey found people in this kind of business count: a survey that found nobody there says nothing about who works there. DR Congo's survey of 2012 puts everyone in transport into warehouses, so its transport and warehouses are filled this way too.",
  formula: 'share = median over similar countries, rescaled to sum to 1 per sector',
  inputs: ['group_by_sector of similar countries'],
  maths: {
    tex: String.raw`s_{g,b} = \operatorname{median}(s_{g,b})`,
    where: [
      's_g,b: share of group g in business b',
      'median: over similar countries, scaled so that each business adds up to 1',
    ],
  },
};
export const occupationSplitOwn: Method = {
  id: 'm_occupation_split_own',
  title: "Occupations inside each labour group, from the country's own survey",
  explanation:
    'Each labour group is made of ISCO-08 two-digit occupations. The national survey says how many people work in each, so the group headcount (see employment_by_group) is spread over its occupations in the same proportions. Armed forces are left out. Shares are the occupation headcounts divided by total employment.',
  formula:
    'occupation_share = group_share x (survey workers in the occupation / survey workers in the group)',
  inputs: ['employment_by_group', 'ISCO-08 two-digit survey counts'],
  maths: {
    tex: String.raw`o = g\, \dfrac{n_o}{n_g}`,
    where: [
      'o: the occupation share of employment [occupation_share]',
      'g: the group share [group_share]',
      'n_o: survey workers in the occupation',
      'n_g: survey workers in the group',
    ],
  },
};
export const occupationSplitCluster: Method = {
  id: 'm_occupation_split_cluster',
  title: 'Occupations inside each labour group, from similar countries',
  explanation:
    'Same as the own-survey method, but the within-group shares are the medians of surveyed countries of the same World Bank income level and ILO region (income level only, then all countries, when fewer than three), scaled to add to 1 within the group.',
  formula: 'occupation_share = group_share x median_cluster(share of the occupation in the group)',
  inputs: ['employment_by_group', 'ISCO-08 two-digit survey counts of similar countries'],
  maths: {
    tex: String.raw`o = g\, \tilde q_o`,
    where: [
      'o: the occupation share [occupation_share]',
      'g: the group share [group_share]',
      'q̃_o: median share of the occupation in the group in similar countries [median_cluster]',
    ],
  },
};
export const exposureIscoMean: Method = {
  id: 'm_exposure_isco_mean',
  title: 'Exposure of an occupation to generative AI',
  explanation:
    'The ILO scored every task of every ISCO-08 four-digit occupation from 0 to 1 for how far generative AI could do it (a worker survey, expert input and an AI model).\n\nFrom tasks to our occupations\nThe score of an occupation is the mean of its task scores. Our occupations contain several four-digit occupations; their scores are averaged with equal weight, since no country publishes headcounts at that depth. 0 means no task can be done by AI, 1 all of them.\n\nWhat it is not\nThis is exposure to text, data and image work done by generative AI, not to robots, and exposure does not mean the job disappears: the ILO expects most exposed jobs to be changed, not removed.',
  formula:
    'exposure(occupation) = mean over its 4-digit occupations of the mean of their task scores',
  inputs: ['ILO task-level scores'],
  maths: {
    tex: String.raw`x_o = \operatorname{mean}_{j \in o} \operatorname{mean}_{t \in j} x_t`,
    where: [
      'x_o: the exposure of the occupation',
      'j: its 4-digit occupations',
      'x_t: the score of task t',
    ],
  },
};
export const payShareByGroup: Method = {
  id: 'm_pay_share_by_group',
  title: 'Share of all pay earned by each labour group',
  explanation:
    "Each group's share of workers (employment_by_group) times its pay relative to the average worker (pay_by_group), divided by the same sum over all groups.\n\nThe self-employed\nThe pay ratio comes from employee earnings, so the self-employed are counted at the pay of employees in their group.\n\nFarmers\nFarmers are the exception: most are own-account, so their ratio is capped at the value added per worker of agriculture relative to the whole economy, since they cannot earn more than their work produces. Where this cap bites, the farming share of pay is low and the share of the rest rises.",
  formula: 'pay_share(group) = employment_share x pay_ratio / sum over groups of the same',
  inputs: ['employment_by_group', 'pay_by_group'],
  maths: {
    tex: String.raw`s_g = \dfrac{e_g\, r_g}{\sum_h e_h\, r_h}`,
    where: [
      "s_g: group g's part of all pay [pay_share]",
      'e_g: its part of the people working [employment_share]',
      'r_g: its pay over the average pay [pay_ratio]',
      'h: each of the eight groups',
    ],
    numbers: {
      tex: String.raw`= \dfrac{\text{⟨e⟩} \times \text{⟨r⟩}}{\text{⟨D⟩}} = \text{⟨s⟩}`,
      from: [
        'e=employment_by_group:{category}',
        'r=pay_by_group:{category}',
        'D=sum:employment_by_group*pay_by_group',
        's=pay_share_by_group:{category}',
      ],
    },
  },
};
export const gdpShareByGroup: Method = {
  id: 'm_gdp_share_by_group',
  title: 'Share of GDP that comes from each labour group',
  explanation:
    "For each kind of business the value added (share of GDP, sector_value_added) is handed to the labour groups that work there in proportion to their pay in that business: workers of the group in the business (group_by_sector) times the group's pay ratio (pay_by_group).\n\nFitting the table to the country\nBefore that, the table of who works in which business is fitted to the country's own numbers of people in each group (employment_by_group) and in each kind of business (employment_by_sector): its rows and columns are scaled in turn, 40 times, ending with the kinds of business. A business about which nothing is known starts with the mix of the whole country. Without it a country without a survey of its own would give managers the typical share of similar countries, even if it has few. A group that a survey doesn't find in a business stays out of it.\n\nFarmers\nSurveys also find farmers in other businesses, so their share could come out above what farming itself adds. As in the share of pay, farmers get at most the value added of agriculture, and the rest goes to the other groups in proportion. This matters most in the Democratic Republic of the Congo (9% instead of 54%) and in Laos (18% instead of 43%), where far more people call themselves farmers than work in farming.\n\nLimits\nProfits are therefore counted in proportion to pay, which probably understates the part of GDP that comes from managers and owners, and overstates it for low-paid groups. The shares are summed over businesses and scaled to 1 (value added of the listed businesses only, not taxes on products).",
  formula:
    "gdp_share(group) = sum over sectors of [ value_added(sector) x share of the sector's wage bill that belongs to the group ]",
  inputs: [
    'sector_value_added',
    'group_by_sector',
    'employment_by_sector',
    'employment_by_group',
    'pay_by_group',
  ],
  maths: {
    tex: String.raw`G_g = \sum_s V_s\, w_{g,s}`,
    where: [
      "G_g: group g's part of GDP [gdp_share]",
      'V_s: what business s adds to GDP, as a share of it [value_added]',
      "w_{g,s}: group g's share of all pay in business s",
    ],
  },
};
export const oewsIscoMap: Method = {
  id: 'm_oews_isco_map',
  title: 'Pay and jobs of an occupation from US employer surveys',
  explanation:
    'The Bureau of Labor Statistics counts jobs and mean yearly pay for about 830 detailed US occupations (SOC 2018), which we carry to ISCO-08 and add up into our occupations.\n\nThe crosswalk\nIts official crosswalks turn each into ISCO-08 four-digit occupations (SOC 2018 to SOC 2010 to ISCO-08). A job that matches several ISCO occupations is split equally between them; a few grouped or new codes the crosswalk cannot reach take the ISCO codes of the occupations next to them.\n\nJobs and pay\nFor each of our occupations we add up the jobs and take the job-weighted mean pay of the ISCO occupations inside it. The pay ratio is that mean divided by the mean of all occupations.\n\nLimits\nThe survey counts employees of employers only, so self-employed people, farm owners and the military are missing or thin.',
  formula: 'pay_ratio(occupation) = sum(jobs x mean pay) / sum(jobs) / mean pay of all occupations',
  inputs: ['BLS OEWS', 'BLS SOC crosswalks'],
  maths: {
    tex: String.raw`r_o = \dfrac{\sum_j N_j\, w_j}{\sum_j N_j}\Big/ w`,
    where: [
      'r_o: the pay ratio of the occupation [pay_ratio]',
      'N_j: jobs in US occupation j',
      'w_j: their mean pay',
      'w: mean pay of all occupations',
    ],
  },
};
export const payByOccupationUsSpread: Method = {
  id: 'm_pay_by_occupation_us_spread',
  title: 'Pay of an occupation where only the pay of its group is known',
  explanation:
    "Most countries publish earnings only for broad groups of occupations, so each occupation inside a group is estimated from how the occupations of that group compare in the United States.\n\nHow\nWe keep the country's own pay for each labour group. The Bureau of Labor Statistics publishes pay for hundreds of US occupations; the US relations are scaled so that the occupations of the group, weighted by the country's own jobs, average to exactly the country's group pay.\n\nLimits\nIt assumes that a nurse earns the same share of the care group's pay everywhere, which is probably least true in poor countries.",
  formula:
    'pay(occupation) = pay_by_group(country, group) x US_pay(occupation) / jobs-weighted mean of US_pay over the occupations of the group (country jobs as weights)',
  inputs: ['pay_by_group', 'employment_by_occupation', 'BLS OEWS'],
  maths: {
    tex: String.raw`w_o = w_g\, \dfrac{v_o}{\bar v_g}`,
    where: [
      'w_o: pay of the occupation',
      'w_g: the pay of its group in the country [pay_by_group]',
      'v_o: US pay of the occupation (US_pay)',
      "v̄_g: the mean of US pay over the occupations of the group, weighted by the country's jobs",
    ],
  },
};
export const detailSplitUs: Method = {
  id: 'm_detail_split_us',
  title: 'Detailed jobs (nurses, lawyers, lorry drivers ...) where no country figure exists',
  explanation:
    "The share of a detailed job is the country's own share of the occupation it belongs to, times the share this job has inside that occupation in the United States (BLS OEWS jobs). It assumes the mix inside an occupation is the same everywhere, which is wrong for example for nurses against doctors in countries with few nurses.",
  formula: 'share(detail) = share(parent occupation) x US_jobs(detail) / US_jobs(parent)',
  inputs: ['employment_by_occupation', 'BLS OEWS'],
  maths: {
    tex: String.raw`s_d = s_o\, \dfrac{J_d}{J_o}`,
    where: [
      's_d: share of the detailed occupation',
      's_o: share of its parent occupation',
      'J_d, J_o: their jobs in the US (US_jobs)',
    ],
  },
};
export const domesticStatusResidual: Method = {
  id: 'm_domestic_status_residual',
  title: 'When the accounts leave self-employment blank',
  explanation:
    'The domestic accounts count everyone working in an industry and the employees in that industry. Where they leave self-employment blank, the difference between the two headcounts gives an estimate. It can round to zero even if a few people work for themselves. Both counts cover the same activities and year as pay.',
  formula: 'Self-employed share = (people at work − employees) / people at work',
  inputs: ['eurostat_nama_emp'],
  maths: {
    tex: String.raw`s = \dfrac{N - E}{N}`,
    where: [
      's: share of people working for themselves [sector_self_employed_share]',
      'N: people at work in the domestic economy',
      'E: employees in the same industries and year',
    ],
  },
};
export const jobFindingFromLongTerm: Method = {
  id: 'm_job_finding_from_long_term',
  title: 'Monthly chance of finding a job from how long people stay unemployed',
  explanation:
    'Where no source publishes how many unemployed people find a job each month, we use the share of the unemployed who have been without work for a year or more. Where that share is high, people find jobs slowly.\n\nThe fit\nFor the 35 countries with a published monthly rate we fitted a straight line between the logarithms of the two (correlation about -0.86) and used it for the others, limited to 0.5%-30% a month.\n\nLimits\nThe 35 are Europe, Turkey and the USA, so for poor countries with large informal work the estimate is an extrapolation and likely too low or too high in ways we cannot measure.',
  formula:
    'job_finding = exp(a + b x ln(long_term_unemployed_share)), fitted on published countries',
  inputs: ['job_finding_rate (published)', 'long_term_unemployed_share'],
  maths: {
    tex: String.raw`f = e^{\,a + b \ln l}`,
    where: [
      'f: the job finding rate [job_finding]',
      'l: the share unemployed a year or more [long_term_unemployed_share]',
      'a, b: fitted on the countries that publish both',
    ],
  },
};
export const consumptionShareByGroup: Method = {
  id: 'm_consumption_share_by_group',
  title: 'Share of household spending made by each labour group',
  explanation:
    "Each group's share of all pay is multiplied by how much of their income households at that pay level spend. Poorer groups spend more of what they earn, so their share of spending is a little above their share of pay.\n\nWhere the spending comes from\nIt is taken from the country's income bands: spending share divided by income share of the ten bands, read at the group's pay relative to the average.\n\nLimits\nGroups are not households: this treats a group's workers as if they lived in households of the same income, ignores savings of the rich beyond the band figures, and ignores income from other sources.\n\nFarm families\nFarm families live partly from other income, so where a spending survey measured consumption (World Bank PIP), the farming share is at least what the same number of poorest people spend in that survey; the rest is scaled down to fit.",
  formula:
    'consumption_share(group) = pay_share x spend_rate(pay level of the group) / sum over groups',
  inputs: [
    'pay_share_by_group',
    'pay_by_group',
    'income_share_by_band',
    'consumption_share_by_band',
  ],
  maths: {
    tex: String.raw`c_g = \dfrac{p_g\, k_g}{\sum_h p_h\, k_h}`,
    where: [
      "c_g: group g's part of all household spending [consumption_share]",
      'p_g: its part of all pay [pay_share]',
      'k_g: how much of their income households at its pay level spend [spend_rate]',
      'h: each of the eight groups',
    ],
  },
};
export const investmentShareByGroup: Method = {
  id: 'm_investment_share_by_group',
  title: 'Share of investment that belongs to each labour group',
  explanation:
    "No source splits investment by kind of worker. We spread a country's investment like each group's share of GDP, meaning the work of the group is assumed to need new buildings, machines and software in proportion to the value it adds. This is an assumption, not a measurement; it ignores that some work needs far more capital than other work.",
  formula: 'investment_share(group) = gdp_share_by_group',
  inputs: ['gdp_share_by_group'],
  maths: {
    tex: String.raw`I_g = G_g`,
    where: [
      'I_g: the investment share of group g [investment_share]',
      'G_g: its GDP share [gdp_share_by_group]',
    ],
    numbers: { tex: String.raw`= \text{⟨G⟩}`, from: ['G=gdp_share_by_group:{category}'] },
  },
};
export const detailPublishedCount: Method = {
  id: 'm_detail_published_count',
  title: 'A detailed job from a published head count',
  explanation:
    'For doctors (World Bank, from WHO and OECD data) and primary and early-years teachers (World Bank, from UNESCO data) a count of people exists for most countries. The share is that count divided by all workers of the country (ILO modelled employment).\n\nTeachers\nPrimary and pre-primary teachers are counted apart, and we add the newest count of each. Where they are of two different years, the record names both and carries the newer one.\n\nWhat it replaces\nThe count replaces the estimate that spreads the occupation like the United States.\n\nLimits\nThe count is a density times population and covers licensed or practising doctors, which can include people who do not work as doctors.',
  formula: 'share(detail) = published head count / all workers',
  inputs: ['wb_wdi_2', 'employment'],
  maths: {
    tex: String.raw`s_d = \dfrac{N_d}{N}`,
    where: [
      's_d: share of the detailed occupation',
      'N_d: its published head count',
      'N: all workers',
    ],
  },
};
export const detailPublishedLowered: Method = {
  id: 'm_detail_published_lowered',
  title: 'A published head count, lowered to fit',
  explanation:
    "We lowered the published count, so that it fits into the occupation above it, as the ILO counts it for the same country. A part can't be larger than the whole, but the count can be, for example because it includes people with a licence who do not work.\n\nHow much\nWhere the count, or doctors and nurses together, would be more than 90% of the occupation above, we lower it to 90%, doctors and nurses in the same proportion. The number is then our estimate.\n\nWhat we don't know\nWhich of the two sources is wrong, we don't know. The record names the published share and the lowered one.",
  formula:
    'share(detail) = published head count / all workers x min(1; 0.9 x share of the occupation above / sum of the published parts)',
  inputs: ['wb_wdi_2', 'employment', 'employment_by_occupation'],
  maths: {
    tex: String.raw`s_d = \dfrac{N_d}{N} \min\!\left(1,\; \dfrac{0.9\, s_o}{\sum N_j / N}\right)`,
    where: [
      's_d: share of the detailed occupation',
      'N_d: its published head count',
      'N: all workers',
      's_o: the share of the occupation above it',
      'N_j: the published parts of that occupation',
    ],
  },
};
export const oewsArmed: Method = {
  id: 'm_oews_armed',
  title: 'Pay of the armed forces, from civilian technicians',
  explanation:
    "The US survey of employers leaves out the military, and we have no pay of soldiers to put in its place. The official crosswalk ties one civilian occupation, engineering technicians, also to the armed forces. We show their mean pay divided by the mean of all occupations. How far the pay of soldiers is from it, we don't know.",
  formula:
    'pay_ratio(armed forces) = mean pay of civilian engineering technicians (SOC 17-3029) / mean pay of all occupations',
  inputs: ['BLS OEWS', 'BLS SOC crosswalks'],
  maths: {
    tex: String.raw`r_{\text{armed}} = \dfrac{w_{\text{tech}}}{w}`,
    where: [
      'r_armed: the pay ratio of the armed forces [pay_ratio]',
      'w_tech: mean US pay of civilian engineering technicians',
      'w: mean pay of all occupations',
    ],
  },
};
export const detailPublishedNurses: Method = {
  id: 'm_detail_published_nurses',
  title: 'Nurses from the published count of nursing and midwifery personnel (World Bank',
  explanation: ' from WHO and OECD data)',
  formula:
    'The source counts nursing and midwifery professionals and associates together. The ISCO group of nurses is the professionals only. We scale the published count by the same factor in every country: US nurses of that group (BLS OEWS) divided by the published count for the United States. Where associates make up a different part of the nursing workforce, the share is wrong by that difference. Where doctors and nurses together would be more than 90% of the health professionals that the ILO counts, both are lowered in proportion, and the record says from what to what.',
  inputs: [
    'share(nurses) = published personnel x US_ISCO222_jobs / published_US_personnel / all workers',
  ],
  maths: {
    tex: String.raw`s = \dfrac{N}{E}\cdot \dfrac{U}{N_{\text{US}}}`,
    where: [
      's: share of workers who are nurses',
      'N: nursing and midwifery professionals and associates, as published',
      'E: all workers',
      'U: US nurses of the professional group',
      'N_US: the published count for the United States; lowered in proportion where doctors and nurses would pass 90% of health professionals',
    ],
  },
};
export const incomeSourceByGroup: Method = {
  id: 'm_income_source_by_group',
  title: 'Where the income of each labour group comes from',
  explanation:
    'No source gives income by kind of work, so we read it from the income band of the country that matches the pay of each group. The bands show where income comes from (wages, self-employment, capital, benefits).\n\nHow\nFor each labour group we read the band whose income level matches the pay of the group (pay of the group against the average, income share of the band against an equal share). Between two bands the figures are blended and scaled to add to 1.\n\nLimits\nA group is not a household: the band is an average family at that level, which has other earners, pensioners and capital income.',
  formula:
    'sources(group) = interpolation of income_source_by_band at the log of the pay ratio of the group, scaled to 1',
  inputs: ['income_source_by_band', 'income_share_by_band', 'pay_by_group'],
  maths: {
    tex: String.raw`\sigma_g = \dfrac{f(\ln r_g)}{\sum f(\ln r_g)}`,
    where: [
      'σ_g: where the income of group g comes from (sources)',
      'f: the income sources of the bands [income_source_by_band], read between bands',
      'r_g: the pay ratio of the group; the parts are scaled to add up to 1',
    ],
  },
};
export const indHired: Method = {
  id: 'm_ind_hired',
  title: 'Hired dwellings in India as a proxy for market rent',
  explanation:
    'The national survey reports hired dwellings without separating market and reduced rents. We count those households once among tenants. The fraction paying market rent could be smaller.',
  formula: 'Market proxy = hired dwellings per hundred households / 100',
  inputs: [],
  maths: {
    tex: String.raw`r=h/100`,
    where: [
      'r: proxy for the share at market rent',
      'h: hired dwellings per hundred households in Statement 20',
    ],
  },
};
export const industriesWorld: Method = {
  id: 'm_industries_world',
  title: 'How countries divide the seven world industry totals',
  explanation:
    'The United Nations gives totals for seven broad branches. We sum 2024 amounts in US dollars for the 211 economies that have GDP, excluding former states and the separate Zanzibar row. Farming and construction stand alone. We subtract manufacturing once from the combined mining, manufacturing and utilities line. The seven branches add up to 95.4225% of GDP. The published total for value added is 95.5436%. We leave the difference visible.\n\nWithin a branch\nFor each country we multiply its share of GDP in each industry by GDP in US dollars. An industry receives its fraction of the covered branch applied to the UN world total. We use 209 economies with all 28 industries. Their combined GDP is 99.7957% of the separate 2025 world GDP figure. Missing GDP prevents weighting AIA, COK, MSR, PRK, VGB. Missing industry detail excludes ASM, IMN, MAF, MNP, VIR.\n\nDifferent years\nGDP years span 2019–2025 and industry years 2018–2025. In 62 economies they match across all industries. Only 2 match the UN branch year as well. The result estimates how the branch divides. It cannot supply an observation for a missing country or year.',
  formula:
    'Industry share = UN branch share × sum of country industry amounts / sum of covered branch amounts',
  inputs: ['un_ama_branches', 'gdp', 'sector_value_added'],
  maths: {
    tex: String.raw`s_i=B_b\frac{\sum_c Y_c v_{ci}}{\sum_c Y_c \sum_{j\in b} v_{cj}}`,
    where: [
      's_i: share of world GDP in industry i [sector_value_added]',
      'B_b: share of world GDP in its UN branch',
      'Y_c: dollar GDP of a country with complete detail [gdp]',
      'v_{ci}: country share of GDP in the industry',
      'c: countries with GDP and all 28 industries',
      'j: each industry in the branch',
    ],
  },
};
export const industryAccounts: Method = {
  id: 'm_industry_accounts',
  title: 'How we divide a reported industry total',
  explanation:
    'We read the country’s notes on what each line includes. We add separate lines where possible and keep reported losses. A missing line with no amount left is shown as an estimated zero. It gives no evidence that the activity is absent.\n\nSplitting a line\nFirst we set aside any published amount within it. We divide the rest by the number of people in each industry times what one worker usually adds, relative to the national average, in countries that publish detail. Without a local survey we use their median shares of GDP. Where UNIDO reports the share of food in manufacturing, the mean of up to three recent observations fixes that share before we divide the rest among the other factories.\n\nUncertainty\nThe limits allow the full range of allocations consistent with the total and separately reported parts. An absent line could be included elsewhere. Its upper limit allows reclassification within the wider account.',
  formula: 'Share of GDP = known share + remainder × weight / sum of weights',
  inputs: ['undata_accounts', 'employment_by_sector', 'sector_value_added', 'wb_wdi_unido_food'],
  maths: {
    tex: String.raw`v_i=f_i+(S-\sum_j f_j)\frac{w_i}{\sum_j w_j}`,
    where: [
      'v_i: industry share of GDP [sector_value_added]',
      'f_i: separately reported share assigned first',
      'S: published share of GDP for the combined line',
      'w_i: industry weight from employment and relative output per worker, or the typical industry share when employment is missing',
    ],
  },
};
export const healthPayOecd: Method = {
  id: 'm_health_pay_oecd',
  title: 'Pay of doctors and nurses from OECD Health Statistics',
  explanation:
    'The OECD publishes the yearly pay of employed general practitioners, specialist doctors and hospital nurses as a multiple of the average annual wage of the country. Doctors are the mean of general practitioners and specialists (or whichever is published); nurses are hospital nurses. The latest year since 2012 is used. The average wage is that of full-time employees, a little above the average pay of all workers, so the ratios are slightly low.',
  formula:
    'pay(doctors) = mean(GP, specialist) factor of average wage; pay(nurses) = hospital nurse factor',
  inputs: ['oecd_health_remun'],
  maths: {
    tex: String.raw`\begin{aligned} w_{\text{doctors}} &= \tfrac{1}{2}(f_{\text{GP}} + f_{\text{spec}})\, w \\ w_{\text{nurses}} &= f_{\text{nurse}}\, w \end{aligned}`,
    where: [
      'w: the average wage',
      'f: pay as a multiple of it, for general practitioners, specialists and hospital nurses',
    ],
  },
};
export const healthPayRelation: Method = {
  id: 'm_health_pay_relation',
  title: 'Pay of doctors and nurses where the OECD has no figure',
  explanation:
    'In the countries where the OECD publishes pay for doctors or nurses, we divide it by the pay of all health professionals (the occupation they belong to). The median of this relation over countries of the same income level (or all, if fewer than three) is applied to the health professionals pay of the country. It assumes doctors and nurses stand to their group in the same way in countries of similar income.',
  formula:
    'pay(doctors) = median(pay(doctors) / pay(health professionals), same income level) x pay(health professionals)',
  inputs: ['oecd_health_remun', 'pay_by_occupation'],
  maths: {
    tex: String.raw`w_D = \operatorname{median}\!\left(\dfrac{w_D}{w_H}\right) w_H`,
    where: [
      'w_D: pay of doctors',
      'w_H: pay of health professionals',
      'median: over countries of the same income level',
    ],
  },
};
export const actualRentShare: Method = {
  id: 'm_actual_rent_share',
  title: 'Rent that tenants really pay',
  explanation:
    'Statisticians count a rent for people who live in their own home too, because they save it. Nobody pays that rent, so no landlord loses it. This is only the rent that tenants pay to somebody, divided by all that the households of this fifth spend, tenants and owners together.\n\nWhere it comes from\nThe household budget surveys: Eurostat for Europe, the Consumer Expenditure Survey in the US, the family surveys of Japan and Brazil.',
  formula: 'share = rent paid by tenants of the fifth / all spending of the fifth',
  inputs: ['spending_share_by_band'],
  maths: {
    tex: String.raw`s = \dfrac{R}{C}`,
    where: [
      'R: rent that the tenants of the fifth pay',
      'C: all that the households of the fifth spend, owners too',
    ],
  },
};
export const aiPreparednessFill: Method = {
  id: 'm_ai_preparedness_fill',
  title: 'AI preparedness from similar countries',
  explanation:
    'The IMF gives no AI Preparedness Index for this country, so it takes the median of the countries with the same World Bank income level in the same ILO region (income level alone when fewer than three are found). It says nothing specific about this country.',
  formula: 'ai_preparedness = median over countries of the same income level and region',
  inputs: ['ai_preparedness'],
  maths: {
    tex: String.raw`a = \operatorname{median}(a)`,
    where: [
      'a: AI preparedness [ai_preparedness]',
      'median: over countries of the same income level and region',
    ],
  },
};
export const aiPreparednessWorld: Method = {
  id: 'm_ai_preparedness_world',
  title: 'AI preparedness of the whole world',
  explanation:
    'The world has no index of its own. This is the index at which the world as a whole starts with AI as far as all countries do together.\n\nHow it is made\nFor each country, its start against the US is worked out from its index (exp of the slope times its index less the US index). These starts are averaged, each country weighted by its workforce, and the average is turned back into an index. With the default slope the world starts at about a third of the US start. Countries without an IMF index count with their estimated one.',
  formula:
    'ai_preparedness_WLD = ai_preparedness_USA + ln(sum of workforce × exp(b × (ai_preparedness − ai_preparedness_USA)) / sum of workforce) / b',
  inputs: ['ai_preparedness', 'ai_start_per_preparedness'],
  maths: {
    tex: String.raw`a_W = a_{\text{US}} + \dfrac{1}{b} \ln \dfrac{\sum_i L_i\, e^{\,b (a_i - a_{\text{US}})}}{\sum_i L_i}`,
    where: [
      'a_W: AI preparedness of the world [ai_preparedness]',
      'a_US: that of the United States',
      'a_i: that of country i',
      'L_i: its workforce',
      'b: how fast AI spreads with preparedness',
    ],
  },
};
export const lendingRateMean: Method = {
  id: 'm_lending_rate_mean',
  title: 'Rate on new loans to companies',
  explanation:
    'The mean of the twelve months of 2025 of the rate euro-area banks charge companies on new loans, as the ECB publishes it for each country.',
  formula: 'r = mean of the monthly rates',
  inputs: ['lending_rate_companies'],
  maths: {
    tex: String.raw`r = \tfrac{1}{12}\sum_{m=1}^{12} r_m`,
    where: [
      'r: the rate of the year',
      'r_m: the rate on new loans to companies in month m of 2025',
    ],
  },
};
export const bankLoansCompaniesEcb: Method = {
  id: 'm_bank_loans_companies_ecb',
  title: 'Bank loans to companies against GDP',
  explanation:
    'What companies outside finance owe to banks at the end of 2025 (the United Kingdom: 2021), as the central bank or the office of statistics publishes it, divided by the GDP of the year.',
  formula: 'L / GDP',
  inputs: ['bank_loans_companies'],
  maths: {
    tex: String.raw`\ell = L / Y`,
    where: [
      'ℓ: bank loans to companies as a share of GDP',
      'L: what companies owe to banks at the end of 2025',
      'Y: GDP of the year',
    ],
  },
};
export const bankLoansCompaniesPart: Method = {
  id: 'm_bank_loans_companies_part',
  title: 'Bank loans to companies, elsewhere in Europe',
  explanation:
    'All loans that companies outside finance owe, from the financial accounts, times the part of them that banks hold in the middle euro country. The rest is owed to other companies, to lenders abroad and to finance other than banks.',
  formula: 'L_bank / GDP = L_all / GDP x median over euro countries of (L_bank / L_all)',
  inputs: ['bank_loans_companies'],
  maths: {
    tex: String.raw`\ell = \dfrac{L_{all}}{Y}\cdot \operatorname{median}_{euro}\dfrac{L_{bank}}{L_{all}}`,
    where: [
      'ℓ: bank loans to companies as a share of GDP',
      'L_all: all loans companies owe',
      'L_bank: what they owe to banks',
      'Y: GDP',
    ],
  },
};
export const bankLoansCompaniesCredit: Method = {
  id: 'm_bank_loans_companies_credit',
  title: 'Bank loans to companies, from all that banks lend',
  explanation:
    'The World Bank publishes how much banks lend to people and companies together. We take the part of it that companies owe in the middle one of the 29 countries that publish it: 43%. It runs from 18% to 76% there. All of them are European, so the guess is weaker elsewhere: in Brazil, whose own figure we quote, it would come out about one and a half times too high. Bonds and loans from abroad are not in it.',
  formula: 'L_companies / GDP = credit of banks / GDP x median of (L_companies / credit of banks)',
  inputs: ['bank_loans_companies'],
  maths: {
    tex: String.raw`\ell = \dfrac{K}{Y}\cdot \operatorname{median}\dfrac{L_{bank}}{K}`,
    where: [
      'ℓ: bank loans to companies as a share of GDP',
      'K: all that banks lend to people and companies',
      'L_bank: what companies owe to banks, in the countries that publish it',
      'Y: GDP',
    ],
  },
};
export const companyCash: Method = {
  id: 'm_company_cash',
  title: 'Cash of companies against GDP',
  explanation:
    'The currency and deposits that companies outside finance hold at the end of the year, divided by GDP of that year. It is the cash a company can spend before it must borrow or stop paying.',
  formula: 'C / GDP',
  inputs: ['company_cash'],
  maths: {
    tex: String.raw`c = C / Y`,
    where: [
      'c: cash of companies as a share of GDP',
      'C: currency and deposits companies hold',
      'Y: GDP',
    ],
  },
};
export const dwellingsStock: Method = {
  id: 'm_dwellings_stock',
  title: 'Homes as years of GDP',
  explanation:
    'What all dwellings are worth after wear, without the land, divided by GDP of the same year, both in current prices.',
  formula: 'H / GDP',
  inputs: ['dwellings_stock'],
  maths: {
    tex: String.raw`h = H / Y`,
    where: ['h: homes as a share of GDP', 'H: net value of dwellings, without land', 'Y: GDP'],
  },
};
export const dwellingsWear: Method = {
  id: 'm_dwellings_wear',
  title: 'How fast homes wear out',
  explanation:
    'Each year, what was built in new homes and repairs less how much the stock of homes grew, as a share of the stock at the start of the year, all in prices of 2015; the mean of the years since 2011.',
  formula: 'delta = mean of (I_t - (K_t - K_{t-1})) / K_{t-1}',
  inputs: ['dwellings_wear'],
  maths: {
    tex: String.raw`\delta_H = \operatorname{mean}_t \dfrac{I_t - (K_t - K_{t-1})}{K_{t-1}}`,
    where: [
      'δ_H: share of homes that wears out in a year',
      'I_t: building of homes in year t',
      'K_t: stock of homes at the end of year t, in prices of 2015',
    ],
  },
};
export const banksFill: Method = {
  id: 'm_banks_fill',
  title: 'Countries without a figure',
  explanation:
    'The median of the countries in the same income group that have one. If fewer than three have one, the median of all.',
  formula: 'median',
  inputs: [
    'lending_rate_companies',
    'bank_loans_companies',
    'dwellings_stock',
    'dwellings_wear',
    'bank_capital_to_risk_assets',
    'bank_capital_to_assets',
    'company_cash',
  ],
  maths: {
    tex: String.raw`x_c = \operatorname{median}_{j \in g(c)} x_j`,
    where: [
      'x_c: the value for a country without one',
      'g(c): measured countries of the same income level',
    ],
  },
};
export const constructionShare: Method = {
  id: 'm_construction_share',
  title: 'Who pays for building',
  explanation:
    "Builders work for four kinds of buyer: households that buy new homes, households that repair and improve the homes they have, businesses, and the state. Each buyer's share is its part of all building in a year.\n\nUnited States\nThe Census Bureau's value of construction put in place, added up over the twelve months. New homes are new single-family and multifamily homes, and improvements are the rest of private residential building. It leaves out maintenance and small repairs.\n\nUnited Kingdom\nONS construction output by sector, in current prices. It includes repair and maintenance.\n\nEurope\nEurostat investment in dwellings and in other buildings and structures. The state is the part built for public administration, education and health. Only investment is counted, so repairs paid as running costs are missing.",
  formula: 'share = building for the buyer / all building',
  inputs: ['construction_share_by_buyer'],
  maths: {
    tex: String.raw`s_b = \dfrac{C_b}{C}`,
    where: [
      's_b: the share of building done for buyer b',
      'C_b: building for that buyer',
      'C: all building',
    ],
  },
};
export const constructionShareSplit: Method = {
  id: 'm_construction_share_split',
  title: 'Who pays for building, where the source does not split it',
  explanation:
    'Europe\nEurostat does not split investment in dwellings into new homes and improvements. The split of the United States and the United Kingdom is used, the mean of their shares: 0.426 of building on homes is repairs and improvements.\n\nUnited Kingdom\nONS does not say who pays for infrastructure: roads, railways, water and power networks. Half goes to the state and half to business, since both build it.',
  formula:
    'share of new homes = share of homes × (1 - s), s = mean share of improvements in the US and the UK',
  inputs: ['construction_share_by_buyer'],
  maths: {
    tex: String.raw`s_n = s_h\,(1 - \bar\imath)`,
    where: [
      's_n: the share of new homes',
      's_h: the share of all building on homes',
      'ī: the mean share of home improvements in the US and the UK',
    ],
  },
};
export const constructionShareFill: Method = {
  id: 'm_construction_share_fill',
  title: 'Who pays for building, for countries without a source',
  explanation:
    'Where no source was read, each share is the median of the measured countries of the same income level, and the four are scaled to add up to 1. Measured are the United States, the United Kingdom and 33 European countries. Poorer countries take the upper-middle median, so they surely get too small a share for the state and too large a share for homes.',
  formula:
    'share = median over measured countries of the same income level / sum of the four medians',
  inputs: ['construction_share_by_buyer'],
  maths: {
    tex: String.raw`s_b = \dfrac{\tilde s_b}{\sum_a \tilde s_a}`,
    where: [
      's_b: the share of building done for buyer b',
      's̃_b: the median of countries of the same income level where it is measured',
      'a: the four kinds of buyer',
    ],
  },
};
export const eatingOutCheap: Method = {
  id: 'm_eating_out_cheap',
  title: 'Cheap places as a share of eating out',
  explanation:
    "Household surveys say how much each fifth of households spends at each kind of place to eat. The cheap part is fast food, take-away, snacks and canteens. The rest is restaurants with service at the table. Drinks are left out.\n\nHow it is made\nFor each fifth, cheap spending is divided by cheap and full-service spending together. The value is the mean of the last two survey years, so that one year's sample does not decide it. Both tenths of a fifth take the fifth's value.\n\nWhat it can't say\nThe US groups cafeterias and carry out with fast food, and the UK counts café meals as full service. So the two countries draw the line in slightly different places.",
  formula:
    'cheap share = (fast food + take-away + snacks + canteens) / (those + restaurant and café meals)',
  inputs: ['eating_out_cheap_share_by_band'],
  maths: {
    tex: String.raw`s = \dfrac{f + t + n + k}{f + t + n + k + r}`,
    where: [
      's: the cheap share of eating out',
      'f: fast food',
      't: take-away',
      'n: snacks',
      'k: canteens',
      'r: meals in restaurants and cafés',
    ],
  },
};
export const eatingOutCheapFill: Method = {
  id: 'm_eating_out_cheap_fill',
  title: 'Cheap places as a share of eating out, for countries without a survey',
  explanation:
    'Only the United States and the United Kingdom publish eating out split by kind of place for each income group. Every other country takes the mean of the two for the same fifth. This is a stated rule, not a measurement. In both countries the poorest fifth spends a larger part of its eating out at cheap places than the richest fifth does, and the rule keeps that pattern. How far it holds in poorer countries, where eating out is more often street food, was not measured.',
  formula: 'cheap share = (United States + United Kingdom) / 2 for the same fifth',
  inputs: ['eating_out_cheap_share_by_band'],
  maths: {
    tex: String.raw`s_q = \tfrac12 \big(s^{\text{US}}_q + s^{\text{UK}}_q\big)`,
    where: [
      's_q: the cheap share of eating out in fifth q',
      's^US_q: the same in the United States',
      's^UK_q: the same in the United Kingdom',
    ],
  },
};
export const spendingShareByBand: Method = {
  id: 'm_spending_share_by_band',
  title: 'Shares of spending by kind and income group',
  explanation:
    "Household budget surveys say how each fifth of households, from the poorest to the richest, splits its spending. We group what they report into eleven kinds: food for home, eating out, travel and holidays, sport, culture and entertainment, paid care, housing, energy at home, repairs and upkeep of the home, everyday goods (clothes and shoes, medicines, drink and tobacco, cleaning goods, books), goods that can wait (cars, furniture, appliances, electronics, jewellery, sports equipment), and everything else.\n\nHow it is made\nEurope: Eurostat gives each fifth's spending on each group of goods and services, per thousand of its total, for 33 countries (the newest of 2020, 2015 and 2010). The groups of a kind are added up. Housing includes the rent that owners save by living in their own home.\n\nThe United States: the BLS survey of 2023 gives the money each fifth spends. Each kind is divided by all spending, leaving out insurance, pensions and gifts. Owners' housing here is what they pay (mortgage interest, taxes, repairs), not the rent they save, so their housing share is lower than in Europe. Paid care is household operations less other household expenses, that is child care and care of old people.\n\nBoth tenths of a fifth take the fifth's value. Everything else is the rest of the spending, so the eleven kinds add up to 1.\n\nUnited States\nThe BLS survey by fifth of income before taxes, 2023, from its published series. Spending is without insurance, pensions and gifts of money. Repairs and upkeep count only owners' homes, since what renters pay for upkeep is not shown apart.",
  formula: 'share = spending of the fifth on the groups of the kind / all spending of the fifth',
  inputs: ['spending_share_by_band'],
  maths: {
    tex: String.raw`s_k = \dfrac{\sum_{g \in k} x_g}{X}`,
    where: [
      "s_k: the share of kind k in a fifth's spending [spending_share_by_band]",
      'x_g: what the fifth spends on survey group g of the kind',
      'X: all its spending',
    ],
  },
};
export const spendingShareFill: Method = {
  id: 'm_spending_share_fill',
  title: 'Shares of spending by kind, for countries without a survey',
  explanation:
    'Where no survey by income fifth was read, each share is the median of the measured countries of the same income level. The eleven medians are then scaled so that they add up to 1. Only European countries, the United States, Japan and Brazil were measured. Lower-middle and low income countries take the upper-middle median (Montenegro, North Macedonia, Serbia, Türkiye and Kosovo), so they surely get too small a share for food. The world takes the median of all measured countries.',
  formula:
    'share = median over measured countries of the same income level / sum of the eleven medians',
  inputs: ['spending_share_by_band'],
  maths: {
    tex: String.raw`s_k = \dfrac{\operatorname{median}(s_k)}{\sum_j \operatorname{median}(s_j)}`,
    where: [
      's_k: the share of kind k [spending_share_by_band]',
      'median: over the measured countries of the same income level',
      'j: every kind',
    ],
  },
};
export const spendingShareSurveyEstimate: Method = {
  id: 'm_spending_share_survey_estimate',
  title: 'Shares of spending by kind, where a survey shows them only in part',
  explanation:
    'Japan and Brazil publish what households spend by income group, but in coarser groups than Europe.\n\nPaid care\nNeither survey shows paid care apart. It takes the median of the measured countries of the same income level, and the rest of the spending is that much smaller.\n\nBrazil\nThe survey gives seven classes of family income, not fifths. Each fifth of families takes the classes that fall in it, in order of income, weighted by their number of families. Families within a class are taken as alike, so the fifths are an estimate built from measured classes.\n\nJapan\nLeisure services include package tours and lodging, which are travel elsewhere. Owners count no housing cost, so the housing share is small. Cars are not shown apart from their running costs, so they stay in everything else, and televisions, computers and toys count as everyday goods: goods that can wait are too small for Japan.',
  formula:
    'share = (spending of the classes in the fifth on the kind) / (all their spending); care = median of the same income level',
  inputs: ['spending_share_by_band'],
  maths: {
    tex: String.raw`s_{q,k} = \dfrac{\sum_c w_{q,c}\, x_{c,k}}{\sum_c w_{q,c}\, X_c}`,
    where: [
      's_{q k}: the share of kind k in fifth q [spending_share_by_band]',
      'w_{q c}: the families of income class c that fall in fifth q',
      'x_{c k}: what a family of class c spends on kind k',
      'X_c: all its spending',
    ],
  },
};
export const capitalPerValueAdded: Method = {
  id: 'm_capital_per_value_added',
  title: 'Capital per value added, by kind of business',
  explanation:
    'All fixed assets of a NACE section, net of wear and at what it would cost to replace them, less the homes in it, divided by the value added of the section in the same year. Kinds of business that share a section get its ratio.\n\nWhy homes are left out\nHomes belong to households and to letting. Here capital is what businesses make things with.',
  formula: 'k_s = (K_section - H_section) / VA_section',
  inputs: ['capital_per_value_added'],
  maths: {
    tex: String.raw`k_s = \dfrac{K_{sec} - H_{sec}}{VA_{sec}}`,
    where: [
      'k_s: capital per value added of kind s',
      'K_sec: fixed assets of its section, net, at replacement cost',
      'H_sec: homes in it',
      'VA_sec: value added of the section',
    ],
  },
};
export const businessCapital: Method = {
  id: 'm_business_capital',
  title: 'Capital of businesses and the state against GDP',
  explanation:
    'All fixed assets net of wear, less homes, at replacement cost, divided by GDP of the same year.',
  formula: 'k = (K - H) / GDP',
  inputs: ['business_capital_to_gdp'],
  maths: {
    tex: String.raw`k = \dfrac{K - H}{Y}`,
    where: [
      'k: capital per GDP',
      'K: all fixed assets, net, at replacement cost',
      'H: homes',
      'Y: GDP',
    ],
  },
};
export const capitalFill: Method = {
  id: 'm_capital_fill',
  title: 'Capital where it is not published',
  explanation:
    'The median of the measured countries in Europe and the OECD, for each kind of business. It is not scaled by the Penn World Table: across the measured countries its capital per GDP, which holds homes and is in prices of 2021, does not follow the capital of businesses at replacement cost (the measured ratio of the two runs from 0.16 to 0.81).',
  formula: 'k_s(c) = median over measured countries of k_s',
  inputs: ['capital_per_value_added', 'business_capital_to_gdp'],
  maths: {
    tex: String.raw`k_s(c) = \operatorname{median}_{j \in M} k_s(j)`,
    where: [
      'k_s(c): the value for a country without one',
      'M: the measured countries in Europe and the OECD',
    ],
  },
};
export const contractLength: Method = {
  id: 'm_contract_length',
  title: 'How long a job with an end date lasts',
  explanation:
    'Eurostat counts these jobs in groups, such as 6 to 11 months. We take the middle of each group. Less than a month counts as one month, and three years or more as four years.\n\nWhy not a plain average\nWe want to know how many of these jobs end in a month when nobody renews them. Of jobs that last two months, half end each month. Of jobs that last two years, one in 24 does. So we add up what ends in each group and turn it round. Short jobs count for more that way.\n\nWhat it can’t say\nMany people don’t know how long their job will last, in Spain about half, in Sweden and Norway a third. They are left out. Jobs that are renewed again and again count as short.',
  formula: 'months = 1 / sum(share of a group / its length)',
  inputs: [],
  maths: {
    tex: String.raw`L = \dfrac{1}{\sum_i a_i / \ell_i}`,
    where: [
      'L: months that a job with an end date lasts',
      'a_i: share of these jobs in group i',
      '\\ell_i: middle length of group i',
    ],
  },
};
export const crisisDemand: Method = {
  id: 'm_crisis_demand',
  title: 'What was no longer bought in a crisis',
  explanation:
    'How much more or less of something was bought in a year than in the last year before the crisis, without price rises. We give it as a part of the GDP of that last year, so that all buyers can be compared.',
  formula: 'share of GDP in the first year x (volume in the year / volume in the first year - 1)',
  inputs: ['crisis_exports', 'crisis_state_buys', 'crisis_homes_built'],
  maths: {
    tex: String.raw`d_t = \dfrac{A_0}{Y_0}\left(\dfrac{a_t}{a_0} - 1\right)`,
    where: [
      'd_t: change in year t as a share of GDP at the start',
      'A_0: what was bought in the last year before the crisis',
      'Y_0: GDP of that year',
      'a_t: volume in year t',
      'a_0: volume in the last year before',
    ],
  },
};
export const crisisIncome: Method = {
  id: 'm_crisis_income',
  title: 'What pay and profits did in a crisis',
  explanation: 'The sum of a year over the prices of GDP, against the last year before the crisis.',
  formula: '(sum / price of GDP) / (the same in the first year) - 1',
  inputs: ['crisis_pay', 'crisis_profits'],
  maths: {
    tex: String.raw`g_t = \dfrac{S_t / P_t}{S_0 / P_0} - 1`,
    where: [
      'g_t: change in year t',
      'S_t: the sum in year t',
      'P_t: price of GDP in year t',
      'S_0: the sum in the last year before the crisis',
      'P_0: price of GDP in that year',
    ],
  },
};
export const crisisKinds: Method = {
  id: 'm_crisis_kinds',
  title: 'Kinds of business of an earlier year that are published together',
  explanation:
    'Two pairs of our kinds of business share one number in the accounts: hotels with restaurants, and law and accounting firms with other firms that give advice. So do new and repaired homes. We split the number of that year in the proportion of today.',
  formula: 'both together x part of today',
  inputs: ['sector_value_added', 'employment_by_sector', 'construction_share_by_buyer'],
  maths: {
    tex: String.raw`x_k = X\,\dfrac{n_k}{\sum_{j} n_j}`,
    where: [
      'x_k: the number of one kind then',
      'X: the number of both together then',
      'n_k: the number of this kind today',
      'n_j: the numbers of all kinds in the pair today',
    ],
  },
};
export const currencyMix: Method = {
  id: 'm_currency_mix',
  title: 'Which currencies a mix is made of',
  explanation:
    'Some central banks hold their money to a mix of currencies and not to a single one. We read what the bank itself writes about the mix and take over its weights.\n\nWhat to keep in mind\nWe know the weights only of Morocco and Botswana. Other banks name the currencies without weights, or keep them secret.',
  formula: 'weight = part of the currency in the mix, as the bank states it',
  inputs: [],
  maths: { tex: String.raw`\sum_k w_k = 1`, where: ['w_k: part of currency k in the mix'] },
};
export const kindPayGroup: Method = {
  id: 'm_kind_pay_group',
  title: 'Kinds of business that are published only together',
  explanation:
    'Some accounts and surveys publish several of our kinds of business as one, for example hotels together with restaurants, or all factories. Then each of them gets the figure of the group. How they differ inside the group is not known from this source.',
  formula: 'share of the kind = share of the group',
  inputs: ['sector_pay_share', 'sector_self_employed_share'],
  maths: { tex: String.raw`\text{share}(\text{kind}) = \text{share}(\text{group})`, where: [] },
};
export const kindPayWorld: Method = {
  id: 'm_kind_pay_world',
  title: 'The world: all countries together',
  explanation:
    'For pay we add up what this kind of business pays in every country and divide by all that it adds. For people who work for themselves we add up the people and divide by all who work in this kind of business. Countries with a guess count with their guess.',
  formula:
    'pay = sum(share x value added) / sum(value added); people = sum(share x workers) / sum(workers)',
  inputs: [
    'sector_pay_share',
    'sector_self_employed_share',
    'sector_value_added',
    'employment_by_sector',
    'gdp',
    'workforce',
  ],
  maths: {
    tex: String.raw`\begin{aligned} \lambda &= \dfrac{\sum_c \lambda_c\, Y_c}{\sum_c Y_c} \\ o &= \dfrac{\sum_c o_c\, n_c}{\sum_c n_c} \end{aligned}`,
    where: [
      'λ: pay of employees over what the business adds',
      'Y: what the business adds in the country',
      'o: share of its people who work for themselves',
      'n: its people',
      'c: country',
    ],
  },
};
export const largeClosingElsewhere: Method = {
  id: 'm_large_closing_elsewhere',
  title: 'How often large companies close where nobody counts it',
  explanation:
    'Only the United States publish how often companies with 500 people or more close. For all other countries we take the American rate, but never more than what companies with 10 people or more have in the country itself, since larger ones close less often.\n\nHow sure this is\nNot sure at all. Laws on bankruptcy, help from the state and the size of the country all matter, and we have nothing to test it with. So the range goes from none to the rate of companies with 10 people or more.',
  formula:
    'rate = the lower of the American rate and the rate of companies with 10 people or more here',
  inputs: ['employers_closing_by_size', 'staff_in_closing_by_size'],
  maths: {
    tex: String.raw`c = \min(c^{\mathrm{USA}}_{500+},\; c_{10+})`,
    where: [
      'c: part of large companies that closes in a year',
      'c^USA_500+: the same in the United States, 500 people or more',
      'c_10+: companies with 10 people or more in the country itself',
    ],
  },
};
export const largeCompanies: Method = {
  id: 'm_large_companies',
  title: 'How much of a kind of business large companies are',
  explanation:
    'The people, or the sales, of large companies over those of all companies of this kind.\n\nWhat is large\nIn Europe a company with 250 people or more. The American table has no such line, so there it is 500 or more. By the European line the American part would be larger.\n\nWhat is missing\nWhere a few companies could be recognised, countries keep the number back. Then we show none. Farms and public administration aren’t in these surveys.',
  formula: 'part = people in large companies / people in all companies',
  inputs: ['staff_in_large_companies', 'sales_of_large_companies'],
  maths: {
    tex: String.raw`g_s = \frac{N^{\mathrm{large}}_s}{N_s}`,
    where: [
      'g_s: part of large companies in kind of business s',
      'N: people at work, or sales, of large companies and of all',
    ],
  },
};
export const largePlacesClosing: Method = {
  id: 'm_large_places_closing',
  title: 'How often places of large companies shut',
  explanation:
    'A place is one shop, one factory or one office. We count those of companies with 500 people or more that were there at the start of the year and shut for good within it, and the people who worked in them. We take the mean of years without a slump, to March 2017, 2018, 2019, 2022 and 2023.\n\nWhy it matters\nLarge companies seldom close, but they shut places all the time and go on. The people there lose their job, and the company still pays its debts.\n\nWhat it leaves out\nA place that another company takes over goes on, so it isn’t counted.',
  formula: 'shutting = mean over years (places that shut / places at the start)',
  inputs: ['large_company_places_closing', 'staff_in_closing_large_places'],
  maths: {
    tex: String.raw`c_s = \frac{1}{T}\sum_t \frac{X_{s,t}}{P_{s,t}}`,
    where: [
      'c_s: part that shuts in a year in kind of business s',
      'X: places that shut, or the people in them',
      'P: places at the start of the year, or the people in them',
      'T: number of years',
    ],
  },
};
export const lastPayment: Method = {
  id: 'm_last_payment',
  title: 'Last payment of unemployment insurance',
  explanation:
    'Start with the complete monthly payment schedule of the reference worker in the law. Include the last month with any part paid, even if the payment has fallen below the threshold used for comparisons. Stop before the first full month with no payment.',
  formula: 'paid = last m with rate(m) > 0',
  inputs: ['benefit_steps'],
  maths: {
    tex: String.raw`L=\max\{m:r_m>0\}`,
    where: ['L: last paid month', 'r_m: rate from the schedule in month m [benefit_steps]'],
  },
};
export const lawFirms: Method = {
  id: 'm_law_firms',
  title: 'Law and accounting firms, and head offices with consultants',
  explanation:
    'National accounts publish law and accounting together with head offices and consulting. They are two kinds of business here.\n\nThe size of both together stays as published. Eurostat’s business statistics say how much each of the two adds, and we share the sum by that. Where a country is not in them, we share it by how many people work in each, from its labour survey.\n\nEngineers, researchers and advertising are in the same kind of business as consultants, but not in that sum. They have figures of their own, which we add.',
  formula:
    'law and accounting = published sum / GDP * value added of law and accounting / value added of the two (business statistics)',
  inputs: ['sector_value_added'],
  maths: {
    tex: String.raw`v = \dfrac{A}{Y} \cdot \dfrac{a_{69}}{a_{69} + a_{70}}`,
    where: [
      'v: what law and accounting firms add, of GDP',
      'A: published value added of both together',
      'Y: GDP',
      'a_69: law and accounting in the business statistics',
      'a_70: head offices and consulting there',
    ],
  },
};
export const highestOfSimilar: Method = {
  id: 'm_highest_of_similar',
  title: 'Where the law allowed no layoff for lack of work',
  explanation:
    'In a few countries a company was not allowed to let people go because it needs fewer of them, so the survey has no months of notice or severance pay. Letting go must then be dearer than where the law allows it and names a price. We take the highest figure among similar countries. What companies there really pay to part with people we do not know.',
  formula: 'highest of similar countries',
  inputs: ['notice_months', 'severance_months'],
  maths: {
    tex: String.raw`x = \max_{j \in N} x_j`,
    where: [
      'x: the filled value',
      'x_j: the value of similar country j',
      'N: the countries of the same region and income level, else the same income level, else all, at least 4',
    ],
  },
};
export const payMedian: Method = {
  id: 'm_pay_median',
  title: 'The middle pay against the average',
  explanation:
    'Line up all employees by their pay: the one in the middle has the median pay. We divide it by the average pay of the same survey and year. It is below one, because a few high salaries pull the average up. The self-employed are not in it.',
  formula: 'median pay / average pay',
  inputs: ['pay_median'],
  maths: {
    tex: String.raw`m = \dfrac{\text{median pay}}{\text{average pay}}`,
    where: ['both of employees, from the same survey and year'],
  },
};
export const payTopTenth: Method = {
  id: 'm_pay_top_tenth',
  title: 'Where the best paid tenth begins',
  explanation:
    'Pay follows the same pattern nearly everywhere: many people a little below the average and a few far above it. Its logarithm is close to a normal curve, so one number, its spread, describes all of it.\n\nWe take that spread from the median against the average, and read off the pay that one in ten employees exceeds. For 43 countries with such a survey the OECD publishes this pay against the median: half of them lie within 8% of ours.',
  formula: 'exp(1.2816 s - s^2 / 2), s = sqrt(-2 ln(median / average))',
  inputs: ['pay_median'],
  maths: {
    tex: String.raw`q = e^{1.2816\;s - s^2/2} \;\text{ with }\; s = \sqrt{-2 \ln m}`,
    where: [
      'q: pay where the best paid tenth begins, over average pay',
      'm: median over average pay',
      's: spread of the logarithm of pay',
    ],
  },
};
export const payMedianDecile: Method = {
  id: 'm_pay_median_decile',
  title: 'The middle pay from the pay of the best paid tenth',
  explanation:
    'No survey with both the median and the average was found. The OECD publishes how much more than the median the best paid tenth earns at least, for full-time employees.\n\nPay follows the same pattern nearly everywhere: many people a little below the average and a few far above it. Its logarithm is close to a normal curve, so one number, its spread, describes all of it. From the ratio of the OECD follows the spread, and from it the median against the average.',
  formula: 's = ln(D9 / D5) / 1.2816; median / average = exp(-s^2 / 2)',
  inputs: ['pay_median'],
  maths: {
    tex: String.raw`m = e^{-s^2/2} \;\text{ with }\; s = \dfrac{\ln(D_9/D_5)}{1.2816}`,
    where: [
      'm: median over average pay',
      'D_9: pay where the best paid tenth begins',
      'D_5: median pay',
      's: spread of the logarithm of pay',
    ],
  },
};
export const payFromTenths: Method = {
  id: 'm_pay_from_tenths',
  title: 'The middle pay and the best paid tenth from the shares of the tenths',
  explanation:
    'No survey of pay was found. The ILO estimates which share of all earnings from work goes to each tenth of people at work. A smooth curve through two neighbouring tenths gives the pay at the border between them: the fifth border is the median, the ninth is where the best paid tenth begins.\n\nThese tenths hold the self-employed too, so in poor countries they are wider than the pay of employees.',
  formula: 'lognormal curve through the shares of tenths k and k + 1, read at their border',
  inputs: ['pay_share_by_band'],
  maths: {
    tex: String.raw`q_k = \dfrac{S_{k+1}}{\Phi(z_{k+1} - s) - \Phi(z_k - s)}\; e^{s z_k - s^2/2}`,
    where: [
      'q_k: pay at the border above tenth k, over average pay',
      'S: share of all pay that goes to a tenth',
      'z_k: point of the normal curve with k tenths below it',
      's: spread that fits tenths k and k + 1',
      'Φ: share of the normal curve below a point',
    ],
  },
};
export const paySpreadFill: Method = {
  id: 'm_pay_spread_fill',
  title: 'The spread within an occupation, from similar countries',
  explanation:
    'In this country our figures for the average pay of each occupation already lie as far apart as all pay does by the survey, or nearly. That leaves no room for differences within an occupation, which exist everywhere. The fault is most likely in our pay by occupation, much of which is estimated.\n\nSo we take the middle value of the countries with the same income level, by the World Bank.',
  formula: 'median of the spread within occupations over countries of the same income level',
  inputs: ['pay_spread_within'],
  maths: {
    tex: String.raw`s_c = \operatorname{median}_{j \in g(c)} s_j`,
    where: [
      's_c: spread within an occupation in this country',
      'g(c): countries of the same income level where it could be worked out',
    ],
  },
};
export const paySpreadWithin: Method = {
  id: 'm_pay_spread_within',
  title: 'How far pay spreads within one occupation',
  explanation:
    'Two people in the same occupation do not earn the same. We know the average pay of each occupation and how many work in it. Pay follows the same pattern nearly everywhere: many people a little below the average and a few far above it. Its logarithm is close to a normal curve, so one number, its spread, describes all of it.\n\nWe give every occupation of a country the same spread around its own average, and choose it so that all occupations together have the Gini index of pay that the surveys publish. Where none is published, we take the Gini index that belongs to the median.',
  formula:
    'spread s so that Gini(all occupations; pay = average of the occupation * exp(s z - s^2 / 2)) = published Gini',
  inputs: ['pay_by_occupation', 'employment_by_occupation', 'pay_median'],
  maths: {
    tex: String.raw`G\left(\textstyle\sum_o n_o\; w_o\; e^{s z - s^2/2}\right) = G_{\text{published}}`,
    where: [
      's: spread within an occupation',
      'n_o: share of people in occupation o',
      'w_o: its average pay',
      'z: a normal random number',
      'G: Gini index of pay',
    ],
  },
};
export const povertyLine: Method = {
  id: 'm_poverty_line',
  title: 'The poverty line in dollars a year',
  explanation:
    "What counts as poor depends on where one lives. We use one rule for all countries, the World Bank's societal poverty line: 1.30 dollars a day plus half of what the person in the middle of the country lives on, and never less than 3 dollars a day. The dollars are international dollars of 2021, which buy the same everywhere.\n\nTo put it beside pay, we turn it into the country's own money with the price level of 2021, add how much prices have risen up to 2025 (IMF), and change it into US dollars at the average market rate of 2025.\n\nThe line is for one person, after taxes and with help from the state. Pay is before tax, and one pay often feeds several people: multiply the line by the number of people for each person at work (population over employment) to see what a worker must earn, on average, to keep a family out of poverty.",
  formula:
    'line = line per day * 365 * price level 2021 * (prices 2025 / prices 2021) / exchange rate 2025',
  inputs: ['poverty_line'],
  maths: {
    tex: String.raw`L = \dfrac{365\; l \; P_{2021} \; (C_{2025} / C_{2021})}{e_{2025}}`,
    where: [
      'L: poverty line in US dollars a year',
      'l: line in international dollars of 2021 a day',
      'P: price level of the country in 2021',
      'C: consumer prices',
      'e: units of its money for one US dollar',
    ],
  },
};
export const povertyLineGdp: Method = {
  id: 'm_poverty_line_gdp',
  title: 'The poverty line where prices or the exchange rate cannot be used',
  explanation:
    "What counts as poor depends on where one lives. We use one rule for all countries, the World Bank's societal poverty line: 1.30 dollars a day plus half of what the person in the middle of the country lives on, and never less than 3 dollars a day. The dollars are international dollars of 2021, which buy the same everywhere.\n\nFor this country the rise of prices or the market exchange rate is missing, or still counts in the money from before a currency reform. So we turn the line into US dollars with the ratio of its GDP in dollars of today to its GDP in international dollars of 2021, which holds both at once but for all goods, not only what households buy.\n\nThe line is for one person, after taxes and with help from the state. Pay is before tax, and one pay often feeds several people: multiply the line by the number of people for each person at work (population over employment) to see what a worker must earn, on average, to keep a family out of poverty.",
  formula: 'line = line per day * 365 * GDP in US dollars / GDP in international dollars of 2021',
  inputs: ['poverty_line'],
  maths: {
    tex: String.raw`L = 365\; l \; \dfrac{Y_{\$}}{Y_{PPP}}`,
    where: [
      'L: poverty line in US dollars a year',
      'l: line in international dollars of 2021 a day',
      'Y with dollar sign: GDP of 2025 in US dollars',
      'Y with PPP: the same GDP in international dollars of 2021',
    ],
  },
};
export const robotExposureIsco: Method = {
  id: 'm_robot_exposure_isco',
  title: 'Exposure of an occupation to robots',
  explanation:
    "Anthropic rated every physical task of every US occupation in O*NET by where a robot shown today could do it: in a setting built for the machine, in a workplace kept in order for people, or anywhere. We add up the share of working time in tasks that a robot can do in any of these settings.\n\nTo our occupations\nThe European Commission's crosswalk links each US occupation to European ones, and those to ISCO-08 four-digit groups. Our occupations contain several such groups; their values are averaged with equal weight, as are the US occupations within a group, since no employment weights were used.",
  formula:
    'exposure = mean over ISCO 4-digit groups of mean over their O*NET occupations of sum of time_share over tasks of tier E1 to E3',
  inputs: ['robot_exposure_tasks.csv', 'ESCO-O*NET crosswalk'],
  maths: {
    tex: String.raw`x = \operatorname{mean}_{j} \operatorname{mean}_{o \in j} \sum_{t} \tau_t`,
    where: [
      'x: robot exposure',
      'j: ISCO 4-digit groups',
      'o: their O*NET occupations',
      'τ_t: the time share of task t, over tasks of tier E1 to E3 [time_share]',
    ],
  },
};
export const robotExposureGroup: Method = {
  id: 'm_robot_exposure_group',
  title: 'Robot exposure from similar work',
  explanation:
    'No US occupation matches this work. It takes the mean robot exposure of the measured occupations of its group, here the other farm work.',
  formula:
    'exposure = mean of robot_exposure over measured occupations of the same group and level',
  inputs: ['robot_exposure'],
  maths: {
    tex: String.raw`x = \operatorname{mean}(x_o)`,
    where: [
      'x: robot exposure [robot_exposure]',
      'x_o: measured occupations of the same group and level',
    ],
  },
};
export const jobsWorkplaceShare: Method = {
  id: 'm_jobs_workplace_share',
  title: 'Jobs where people work',
  explanation:
    'Some surveys count only the people who live in a country. Where many come from abroad to work, as in Singapore and Luxembourg, we count the jobs in the country instead: from the records of every work pass in Singapore, from the national accounts in Luxembourg. Each kind of business gets its jobs over all jobs.',
  formula: 'jobs(kind) / jobs(all)',
  inputs: ['employment_by_sector'],
  maths: {
    tex: String.raw`\text{share}(\text{kind}) = \dfrac{\text{jobs}(\text{kind})}{\text{jobs}(\text{all})}`,
    where: [],
  },
};
export const jobsWorkplaceSplit: Method = {
  id: 'm_jobs_workplace_split',
  title: 'Jobs where people work, split by the survey',
  explanation:
    'Where the count of jobs keeps kinds of business together, for example all factories in Singapore, we split the group as the survey does among the people who live there. In Singapore the foreign domestic workers, who work for households, are counted with households.',
  formula: 'jobs(group) x survey share(kind) / survey share(group)',
  inputs: ['employment_by_sector'],
  maths: {
    tex: String.raw`\text{jobs}(\text{kind}) = \text{jobs}(\text{group}) \times \dfrac{\text{survey share}(\text{kind})}{\text{survey share}(\text{group})}`,
    where: [],
  },
};
export const shortTime: Method = {
  id: 'm_short_time',
  title: 'Shorter hours instead of layoffs, by law',
  explanation:
    'In many countries a company with too little to do may cut hours and keep its staff. The state then pays a part of the hours that nobody works. We read in each law how long this may last, what people get for such an hour and what the company still pays, as shares of the pay for an hour of work.\n\nWhat the company pays\nTwo things, kept apart because different people receive them: its part of what people get, and the contributions that it owes to the social insurances for idle hours. What the state gives back is taken off.\n\nBefore or after tax\nSome laws count pay before tax and tax what people get. Others count what is left after tax and tax nothing. Either way people keep about that share of what they usually have in the hand, so the app takes it from pay after tax.\n\nWhat is left out\nCompanies often add something by agreement with their staff. That isn’t law, so it isn’t in here. Where the law pays as much as when somebody is out of work, we take the unemployment benefit of that country.',
  formula:
    'cost = company’s part of what people get - what the state gives back; contributions = rate x pay that they are taken from',
  inputs: ['benefit_replacement', 'company_contribution_rate', 'worker_contribution_rate'],
  maths: {
    tex: String.raw`c = \dfrac{k - g}{p}, \quad d = \dfrac{s\,b}{p}`,
    where: [
      'c: share of the pay that the company still pays for an idle hour',
      'd: contributions that it owes for it',
      'k: its part of what the worker gets',
      'g: what the state gives back to it',
      's: rate of the contributions',
      'b: pay that they are taken from',
      'p: pay for an hour of work',
    ],
  },
};
export const lawNotRead: Method = {
  id: 'm_law_not_read',
  title: 'Where we haven’t read the law on shorter hours',
  explanation:
    'We read the law, or a description of it, for 32 countries of Europe and seven others. For the rest we take it that a company can’t count on the state when it cuts hours. That is a guess: some of these countries may have such a law. In the simulation their companies then keep people only as long as that pays for the company itself.',
  formula: 'months = 0',
  inputs: ['short_time_months'],
  maths: {
    tex: String.raw`m = 0`,
    where: ['m: months that a company may cut hours with help of the state'],
  },
};
export const slumpMonths: Method = {
  id: 'm_slump_months',
  title: 'How long a slump lasts in this country',
  explanation:
    'We follow what the country made each year since 1961. A slump begins when it makes less than in its best year before, and ends when it makes as much again. We divide the years in slumps by the number of slumps. A slump that isn’t over counts with its years so far.\n\nWhat it is for\nA company with too little to do has to guess how long that will last. We take it that it knows the past of its own country, and nothing about the future.\n\nWhat it can’t say\nYears are coarse: a slump of three months counts as a year or not at all. Wars and the end of a state count like any other slump.',
  formula: 'months = 12 x years below the best year before / number of slumps',
  inputs: [],
  maths: {
    tex: String.raw`D = 12\,\dfrac{\sum_t [Y_t < \max_{s<t} Y_s]}{n}`,
    where: [
      'D: months that a slump lasts',
      'Y_t: what the country made in year t',
      'n: number of slumps',
    ],
  },
};
export const stateInvestment: Method = {
  id: 'm_state_investment',
  title: 'What the state invests',
  explanation:
    'What general government invests in a year, from its own accounts, divided by the GDP of the same year. Where a country has no such accounts, it is all investment less what private owners invest.\n\nWhat the model does with it\nThe state builds and buys by its budget, not by what it sells. So the model takes the machines, software and arms of the state out of the investment that follows the sales of companies. Its buildings were apart already.',
  formula:
    'state investment = investment of general government / GDP; else (all investment - private investment) / GDP',
  inputs: ['state_investment_share_gdp'],
  maths: {
    tex: String.raw`i_G = \dfrac{I_G}{Y} \quad\text{or}\quad i_G = i - i_P`,
    where: [
      'i_G: what the state invests per GDP',
      'I_G: investment of general government',
      'Y: GDP of the same year',
      'i: all investment per GDP',
      'i_P: private investment per GDP',
    ],
  },
};
export const worryMean12m: Method = {
  id: 'm_worry_mean_12m',
  title: 'Worry about jobs over the last year',
  explanation:
    'The European Commission asks people each month whether unemployment will rise or fall over the next 12 months. The balance is those who say it will rise less those who say it will fall, of 100. We take the mean of the last 12 months, adjusted for the season, and divide by 100.',
  formula: 'worry = mean of the last 12 monthly balances / 100',
  inputs: ['BS-UE-NY'],
  maths: {
    tex: String.raw`w = \dfrac{1}{100} \cdot \dfrac{1}{12} \sum_{t=1}^{12} b_t`,
    where: ['w: worry about jobs', 'b_t: the balance of answers in month t of the last 12'],
  },
};
export const lifeYears: Method = {
  id: 'm_life_years',
  title: 'How far ahead adults can plan',
  explanation:
    'First the age in the middle: half of all people of 18 and more are younger, half are older. The United Nations count people in groups of five years. Within a group we take them to be spread evenly.\n\nThen how many years somebody of that age still has to live, from the same edition. It has a figure for each fifth birthday, and we go in a straight line between two of them.\n\nIt says how long people would live if those of each age went on dying as often as in this year. Where health gets better they live longer. Both are estimates of the United Nations for 2026, made in 2024.',
  formula: 'years left = life expectancy at the middle age of adults',
  inputs: ['adult_middle_age', 'years_left_at_middle_age'],
  maths: {
    tex: String.raw`y = e(a), \quad \int_{18}^{a} P = \tfrac{1}{2} \int_{18}^{\infty} P`,
    where: [
      'y: years still to live [years_left_at_middle_age]',
      'e: life expectancy at an age',
      'a: the age in the middle of all adults [adult_middle_age]',
      'P: people of each age',
    ],
  },
};
export const machineImportShare: Method = {
  id: 'm_machine_import_share',
  title: 'Share of machines and software bought from abroad',
  explanation:
    'Of all the software and computer services, computers and electronics, and machinery a country uses, in its businesses and in final use, the share made abroad. From the FIGARO tables of Eurostat, which follow each product from the country that makes it to the country that uses it.',
  formula:
    'machine_import_share = (all use - use from home) / all use, summed over J62_63, C26 and C28',
  inputs: ['machine_import_share'],
  maths: {
    tex: String.raw`\text{machine import share} = \frac{\text{all use} - \text{use from home}}{\text{all use}}`,
    where: ['summed over software and computer services, computers and electronics, and machinery'],
  },
};
export const machineExportShare: Method = {
  id: 'm_machine_export_share',
  title: 'Who makes the machines and software that others buy',
  explanation:
    'When a country buys software, computers or machines abroad, somebody there makes and sells them. From the FIGARO tables of Eurostat we add up what each country sells of these three to all other countries, and divide by what all countries sell to others. What a country makes for itself is not in it.\n\nThe numbers of all countries add up to one. Countries without a number are in neither table by name. The little they sell is counted with the others.',
  formula:
    'machine_export_share = exports of the country / exports of all countries, summed over J62_63, C26 and C28',
  inputs: ['machine_export_share'],
  maths: {
    tex: String.raw`e = \dfrac{X}{\sum_c X_c}`,
    where: [
      'e: share of all exports of machines and software [machine_export_share]',
      'X: what the country sells of them to all others [exports of the country]',
      'X_c: the same for each country c [exports of all countries]',
    ],
  },
};
export const machineExportSplit: Method = {
  id: 'm_machine_export_split',
  title: 'Who makes the machines in the rest of the world',
  explanation:
    'FIGARO has 49 countries and puts all others together. Taiwan, Vietnam, Singapore and Malaysia are among those. We split what this rest sells by what each of its countries exports in the tables of the OECD. Trade between two countries of the rest is not in the total from FIGARO, so the rest is rather too small.',
  formula:
    'machine_export_share = share of the rest of the world in FIGARO x exports of the country / exports of the rest of the world, both from the OECD',
  inputs: ['machine_export_share'],
  maths: {
    tex: String.raw`e = r\, \dfrac{X}{\sum_{c \in R} X_c}`,
    where: [
      'e: share of all exports of machines and software [machine_export_share]',
      'r: share of the rest of the world in FIGARO [share of the rest of the world]',
      'X: exports of the country, OECD [exports of the country]',
      'R: the countries that FIGARO puts together as the rest of the world [rest of the world]',
    ],
  },
};
export const machineImportFill: Method = {
  id: 'm_machine_import_fill',
  title: 'Machines from abroad where FIGARO has no table',
  explanation:
    'FIGARO covers 49 countries. For the others we take the middle value of the high-income FIGARO countries for a high-income country. FIGARO has one lower-middle-income country (India) and no low-income one, so all countries that are not high income get the middle value of the 12 middle-income FIGARO countries. Small countries buy more from abroad than large ones, so for a small poor country this is probably too low. It is a guess, marked as one.',
  formula:
    'machine_import_share = median of machine_import_share over FIGARO countries, high income or not',
  inputs: ['machine_import_share'],
  maths: {
    tex: String.raw`m_c = \operatorname{median}_{d \in G} m_d`,
    where: [
      'm_c: the share of machines and software that country c buys from abroad [machine_import_share]',
      'G: the FIGARO countries of its income level: high income for a high-income country and middle income for the rest',
    ],
  },
};
export const managedMoney: Method = {
  id: 'm_managed_money',
  title: 'What a central bank steers',
  explanation:
    "The IMF looks at how each currency really moved, not at what the law says, and sorts countries by it. We take its table as it is.\n\nStabilised: the currency stayed within a narrow band for at least six months. Crawl-like: it followed a trend within a narrow band. Managed: neither, though the central bank acts. Floating: the market sets it, and the central bank steps in now and then.\n\nA note behind a country's name says which currency it follows in fact.",
  formula: '1 for the kind the table puts the country in',
  inputs: [],
  maths: {
    tex: String.raw`x = 1`,
    where: ["x: 1 for the kind that the IMF's table puts the country in"],
  },
};
export const loanRateFollows: Method = {
  id: 'm_loan_rate_follows',
  title: 'How far loans follow the central bank',
  explanation:
    "We take the rate on loans and the central bank's rate of each month since 2014, and how much each changed over twelve months. The number says how many points the rate on loans moved for each point of the central bank.\n\nAt 1 banks pass everything on. Near 0 the central bank's rate changes little for people who borrow.\n\nIt is what happened, not a law of nature. Where loans follow after more than a year it comes out too low. Only countries whose central bank's rate moved by at least 2 points in that time have it.",
  formula:
    'sum of (change of loan rate x change of central bank rate) / sum of (change of central bank rate squared), changes over 12 months',
  inputs: ['policy_rate'],
  maths: {
    tex: String.raw`f = \dfrac{\sum_t \Delta l_t \, \Delta b_t}{\sum_t \Delta b_t^2}`,
    where: [
      'f: points that loans follow [loan_rate_follows]',
      'Δl_t: change of the rate on loans over 12 months [loan_rate]',
      "Δb_t: change of the central bank's rate over the same months [policy_rate]",
    ],
  },
};
export const loanRateOwnGap: Method = {
  id: 'm_loan_rate_own_gap',
  title: 'What companies pay for a loan, from the country’s own gap',
  explanation:
    'The published rate is some years old, and the central bank has moved since. Banks ask for more than the central bank does, and that gap changes less than the rates. So we take the gap of the year of the old rate and add it to the central bank’s rate of today.\n\nHow far off it can be\nWe tried it on 81 pairs of years, 5 years apart, where both rates are known: half were off by less than 0.9 percentage points and nine in ten by less than 4.5. The old rate left as it is was off by 1.5 points in the middle.',
  formula: 'rate = central bank rate now + (loan rate then − central bank rate then)',
  inputs: ['policy_rate'],
  maths: {
    tex: String.raw`r = p + (r_0 - p_0)`,
    where: [
      'r: what companies pay for a loan [lending_rate_companies]',
      'p: the central bank’s rate now [policy_rate]',
      'r_0: the last published loan rate',
      'p_0: the central bank’s rate in that year',
    ],
  },
};
export const loanRateUsualGap: Method = {
  id: 'm_loan_rate_usual_gap',
  title: 'What companies pay for a loan, from the usual gap',
  explanation:
    'No recent rate is published, or no central bank rate of that year could be read. So we take the central bank’s rate of today and add the middle gap between both rates in countries with the same income level. In poorer countries banks ask for more on top.\n\nHow far off it can be\nWe tried it on 99 countries whose rate is known: half were off by less than 1.1 percentage points and nine in ten by less than 5.5. The middle rate of the income level, which we used before, was off by 2.0 points in the middle.',
  formula: 'rate = central bank rate now + middle gap of countries with the same income level',
  inputs: ['policy_rate', 'lending_rate_companies'],
  maths: {
    tex: String.raw`r = p + \operatorname{median}_c (r_c - p_c)`,
    where: [
      'r: what companies pay for a loan [lending_rate_companies]',
      'p: the central bank’s rate now [policy_rate]',
      'r_c, p_c: both rates in a country c with the same income level',
    ],
  },
};
export const loansFollowByYears: Method = {
  id: 'm_loans_follow_by_years',
  title:
    'Which part of people’s loans follows the bank’s rate, from the home loans of twenty years',
  explanation:
    'Some countries don’t publish which part of the loans that people already have follows the central bank. They do publish it for new home loans, month by month. What people owe today was signed over many years, so we add those years up.\n\nThe sum\nWe take each month of the last twenty years. A loan is taken to be paid back evenly over that time, so an old month counts less than a new one. The average is the part that follows.\n\nHow far off it is\nWe wrote the test down before we calculated anything. In 19 countries the part is known from other tables. There our sum is 8 points off on average, and in nine of ten countries at most 19 points. The middle value of the other countries would be 31 points off. We give that range with each number, and less where another table sets a limit. It is more often too high than too low: in 13 countries of 19, and by 3 points on average over all.\n\nWhat it leaves out\nLoans for consumption aren’t in it. A rate that is fixed for some years and moves later counts as fixed, so the true part can be higher.',
  formula:
    'part = sum(share of new home loans that move x what is left of them) / sum(what is left); what is left = 1 - age in months / 240',
  inputs: ['home_loans_moving_rate', 'household_loans_moving_rate'],
  maths: {
    tex: String.raw`p = \dfrac{\sum_{a} m_a \, (1 - a / 240)}{\sum_{a} (1 - a / 240)}`,
    where: [
      'p: part that follows',
      'a: age of a loan in months',
      'm: part of the home loans signed that month whose rate moves',
    ],
  },
};
export const loansFollowNordic: Method = {
  id: 'm_loans_follow_nordic',
  title: 'Which part of running loans follows the bank’s rate in Sweden and Norway',
  explanation:
    'A loan whose rate is fixed for three months at most counts as following the rate of the central bank.\n\nSweden\nThe statistics office publishes all loans by how long their rate was fixed when it was agreed. We divide the first group by all loans.\n\nNorway\nHere only average rates are published: on all loans, on those that float and on those with a fixed rate. The first lies between the other two, and where it lies says how much there is of each. We take the line that fits 24 months best, so that months in which both cost nearly the same count little.\n\nWe tested this on 2014, the last year for which Norway published the amounts too. For companies it gives 96%, and 97% was true. For people it gives 90%, and 93% was true, with credit lines, which the rates leave out.',
  formula:
    'Sweden = loans fixed for up to 3 months / all loans; Norway = sum((rate on all - fixed) x (floating - fixed)) / sum((floating - fixed)^2), over 24 months',
  inputs: ['household_loans_moving_rate', 'company_loans_moving_rate'],
  maths: {
    tex: String.raw`p = \dfrac{\sum_{m} (r_m - x_m)(f_m - x_m)}{\sum_{m} (f_m - x_m)^2}`,
    where: [
      'p: part that follows, in Norway',
      'm: each of 24 months',
      'r: rate on all loans',
      'f: rate on loans that float',
      'x: rate on loans with a fixed rate',
    ],
  },
};
export const yieldFromQuarters: Method = {
  id: 'm_yield_from_quarters',
  title: 'Yearly bond yield from the quarters published',
  explanation:
    'Where the OECD publishes no yearly average for the newest year, we take the mean of the quarterly averages it publishes for that year. When a quarter is missing, the note says so.',
  formula: 'yield = mean of the published quarterly IRLT values of the year / 100',
  inputs: ['OECD IRLT quarterly'],
  maths: {
    tex: String.raw`y = \dfrac{1}{100}\, \operatorname{mean}_q y_q`,
    where: ['y: the yield of ten-year state bonds', 'y_q: the published value of quarter q'],
  },
};
export const yieldTurNewBorrowing: Method = {
  id: 'm_yield_tur_new_borrowing',
  title: 'Türkiye: the cost of new state borrowing in place of a 10-year yield',
  explanation:
    'No source we could open publishes a 10-year bond yield for Türkiye. The Treasury publishes what its new borrowing in lira cost on average: 39.0% from January to October 2025, for borrowing that ran 33.9 months on average. We use that, marked estimated, because it is the rate the state pays on new debt, which is what the 10-year yield stands for here. Fixed-coupon lira borrowing cost 39.4%.',
  formula: 'yield = 39.0 / 100',
  inputs: ['Hazine ve Maliye Bakanlığı 2026 Finance Programme p. 2'],
  maths: {
    tex: String.raw`y = \dfrac{39.0}{100}`,
    where: ['y: the yield of new state borrowing', '39.0: the published rate, in percent'],
  },
};
export const migrantsByGroup: Method = {
  id: 'm_migrants_by_group',
  title: 'Workers from abroad in each kind of work',
  explanation:
    'Surveys of the labour force ask where people were born and whether they are citizens. The ILO publishes the answers by the ten large groups of occupations. Our kinds of work are cut differently, so for each country we take how many of its workers are in each smaller occupation that belongs to a kind of work, and give each the share from abroad of its large group.\n\nWhat it leaves out\nWithin a large group the share from abroad is taken as the same: among professionals it is not told apart for engineers and teachers. Where a country publishes no table of smaller occupations, the mix of all countries together is used.',
  formula:
    'share_by_group(g) = sum over major groups m of employment(g, m) x share(m) / sum over m of employment(g, m)',
  inputs: ['EMP_TEMP_SEX_OCU_CBR_NB_A', 'EMP_TEMP_SEX_OCU_CCT_NB_A', 'EMP_TEMP_SEX_OC2_NB_A'],
  maths: {
    tex: String.raw`s_g = \dfrac{\sum_m E_{g,m}\, s_m}{\sum_m E_{g,m}}`,
    where: [
      's_g: share of the workers of group g who are from abroad [share_by_group]',
      'E_{g,m}: workers of group g in large occupation group m [employment]',
      's_m: share from abroad in large group m [share]',
    ],
  },
};
export const migrantsFill: Method = {
  id: 'm_migrants_fill',
  title: 'Workers from abroad where no survey tells',
  explanation:
    'Where the ILO has no table, we start from what the UN counts for the country itself: the share of its people born abroad. People from abroad are more often of working age, so among workers the share is different; we take the middle value of that difference in the countries that have both, of the same income level where there are enough.\n\nKinds of work\nThe split over kinds of work follows similar countries: how much more often than others a worker there is from abroad in each kind of work, as odds. All odds are then moved by one common factor, so that the kinds of work together give back the share of all workers. Kuwait, Bahrain and Singapore count their workers without citizenship themselves; only the split is ours there. Saudi Arabia and Oman also publish occupations, which we use.\n\nWhat it leaves out\nWhere nearly all people from abroad come for a job and leave their families at home, the share among workers is higher than this says. For the Gulf states we therefore take only what they count themselves. The Emirates publish no such count that we could open, so they stay empty.',
  formula:
    'worker_share = migrant_stock_share x median(worker_share / migrant_stock_share); odds(share_by_group(g)) = common_factor x median(odds(share_by_group(g)) / odds(worker_share))',
  inputs: ['SM.POP.TOTL.ZS', 'foreign_born_worker_share', 'noncitizen_worker_share'],
  maths: {
    tex: String.raw`w = s\, \operatorname{median}\left(\dfrac{w_d}{s_d}\right), \quad o(w_g) = k\, \operatorname{median}\left(\dfrac{o(w_{g,d})}{o(w_d)}\right)`,
    where: [
      'w: share of workers from abroad [worker_share]',
      's: share of the population born abroad, UN [migrant_stock_share]',
      'w_g: share of the workers of group g from abroad [share_by_group]',
      'o: odds, the share over one less the share [odds]',
      'k: one common factor, so that the groups give back w [common_factor]',
      'w_d, s_d, w_{g,d}: the same in similar countries that have both',
    ],
  },
};
export const migrantsPermits: Method = {
  id: 'm_migrants_permits',
  title: 'Workers from abroad where the survey misses them',
  explanation:
    'Surveys of the labour force ask households. They miss many people who live in shared housing or came only lately. The state counts them another way: everybody from outside the EU needs a permit for work. In some countries there are more valid permits for work than the survey finds workers without citizenship, although that number also holds people from the EU, who need none. There we take the permits instead of the survey, and add the same missing people to the workers born abroad.\n\nKinds of work\nThe people in the survey stay in the kinds of work where it found them. The missing people are spread as workers without citizenship are in similar countries.\n\nWhat it leaves out\nWorkers from the EU, refugees, family members who work and people without papers come on top, so the share is more likely too low than too high. On the other side some permits belong to people who have left again.',
  formula:
    'noncitizen_worker_share = work_permits / (workers + missing); foreign_born_worker_share = (workers_born_abroad + missing) / (workers + missing); missing = work_permits - noncitizen_workers',
  inputs: ['migr_resvalid', 'EMP_TEMP_SEX_OCU_CBR_NB_A', 'EMP_TEMP_SEX_OCU_CCT_NB_A'],
  maths: {
    tex: String.raw`s = \dfrac{P}{L + M}, \quad b = \dfrac{B + M}{L + M}, \quad M = P - N`,
    where: [
      's: share of workers without citizenship [noncitizen_worker_share]',
      'P: valid permits for work [work_permits]',
      'L: workers in the survey [workers]',
      'M: workers the survey misses [missing]',
      'b: share of workers born abroad [foreign_born_worker_share]',
      'B: workers born abroad in the survey [workers_born_abroad]',
      'N: workers without citizenship in the survey [noncitizen_workers]',
    ],
  },
};
export const minimumFromAverage: Method = {
  id: 'm_minimum_from_average',
  title: 'The minimum wage against the pay in the middle, from average pay',
  explanation:
    'The ILO publishes the legal minimum for a month and average pay for a month, but not the pay of the employee in the middle. So we take average pay times the part that middle pay is of it in our own records.\n\nHow far off it can be\nTried on 29 countries where the OECD publishes the answer, half are off by less than 15% and nine in ten by less than 44%.\n\nWhat we left out\nMinimums in another money than average pay, for some branches or towns only, or without a word on whom they hold for. Ratios that changed by more than a half from one year to the next.',
  formula: 'ratio = minimum wage / (average pay x middle pay over average pay)',
  inputs: ['pay_median', 'minimum_wage_to_middle_pay'],
  maths: {
    tex: String.raw`r = \frac{M}{A\, \mu}`,
    where: [
      'r: minimum wage over middle pay; M: legal minimum for a month; A: average pay for a month; μ: middle pay over average pay',
    ],
  },
};
export const minimumLowest: Method = {
  id: 'm_minimum_lowest',
  title: 'The lowest minimum wage against the pay in the middle',
  explanation:
    'Some countries have many minimum wages, by province or by kind of work, and the table of the ILO holds a high one. So we take the lowest one that the law knows, for a month, and divide it by the pay for a month of the employee in the middle, from the ILO’s table for the same year.\n\nWhat to keep in mind\nMany employees live where the minimum is higher, or do work with a higher one. For them the law asks more than this number says.',
  formula: 'ratio = lowest legal minimum wage for a month / pay for a month of the middle employee',
  inputs: ['minimum_wage_to_middle_pay'],
  maths: {
    tex: String.raw`r = \frac{M}{P}`,
    where: [
      'r: minimum wage over middle pay [minimum_wage_to_middle_pay]',
      'M: lowest legal minimum wage for a month',
      'P: pay for a month of the employee in the middle',
    ],
  },
};
export const netMigrationRate: Method = {
  id: 'm_net_migration_rate',
  title: 'How many more people come than go, each year',
  explanation:
    'The UN estimates for each country how many more people arrive than leave in a year (World Population Prospects, as the World Bank publishes it). Single years swing with wars and crises, so we take the mean of 2015 to 2024 over the mean population. It is a net figure: a country where many come and many go shows little.',
  formula: 'net_migration_rate = SM.POP.NETM / SP.POP.TOTL',
  inputs: ['SM.POP.NETM', 'SP.POP.TOTL'],
  maths: {
    tex: String.raw`n = \dfrac{M}{P}`,
    where: [
      'n: net migration a year over the population [net_migration_rate]',
      'M: people who arrive less people who leave, summed over 2015-2024 [SM.POP.NETM]',
      'P: the population, summed over the same years [SP.POP.TOTL]',
    ],
  },
};
export const migrantsHome: Method = {
  id: 'm_migrants_home',
  title: 'What people from abroad would have at home',
  explanation:
    'When people who came from abroad lose their job, they can stay and look for another or go home. For that we need to know what waits for them there.\n\nWe take the average pay and the share without a job in each country they were born in, and weigh them by how many come from there. Pay is counted twice: in dollars, and by what it buys at the prices there, in dollars as they buy in the USA. For the choice to go home the second one counts.\n\nWhat we fill\nFor about 45 countries, among them Syria, Eritrea and South Sudan, we have no pay or no share without a job. Their pay is what the country makes a head, times the middle ratio of pay to that in the countries of the same income level. The share without a job is the middle one of the same level.\n\nWhat it can not say\nMany did not come for the pay. In Turkey, Lebanon, Jordan and Uganda most people from abroad fled a war, and do not go back because a job is lost.\n\nBorn abroad is not the same as foreign. In Romania many of them are children of Romanians who came back from Italy or Spain, so the number there is high.\n\nIn poor countries few are counted as without a job, since nobody can afford it. The chance of a job looks better there than it is.',
  formula:
    'sum over the countries of birth of (share of those born there x number of that country) / sum of the shares',
  inputs: ['migrant_origin', 'average_pay', 'unemployment_rate', 'gdp', 'gdp_ppp', 'population'],
  maths: {
    tex: String.raw`\bar{x} = \dfrac{\sum_o s_o x_o}{\sum_o s_o}`,
    where: [
      'x: pay or the chance of a job, on average over the countries of birth [origin_pay] [origin_job_chance]',
      's_o: share of the people from abroad who were born in country o [migrant_origin]',
      'x_o: the same number in country o [average_pay] [unemployment_rate]',
    ],
  },
};
export const inflationExpected: Method = {
  id: 'm_inflation_expected',
  title: 'Inflation expected over the next six years',
  explanation:
    "How fast prices are expected to rise each year, on average, over the six years after the data. We take the IMF staff projections of consumer price inflation for 2026 to 2031 from the World Economic Outlook and average them the way prices add up. Where the IMF projects fewer years, we average those it gives. The state pays interest in money, while the model counts in today's prices, so this part of the interest only makes up for rising prices.",
  formula:
    'inflation_expected = ((1 + p2026) x ... x (1 + p2031))^(1/n) - 1, p = WEO PCPIPCH / 100, n = number of years projected',
  inputs: ['PCPIPCH'],
  maths: {
    tex: String.raw`\pi^e = \Bigl(\prod_{t} (1 + p_t)\Bigr)^{1/n} - 1`,
    where: [
      'π^e: inflation expected [inflation_expected]',
      'p_t: the IMF projection for year t, from 2026 to 2031',
      'n: the number of years projected',
    ],
  },
};
export const informalEmployees: Method = {
  id: 'm_informal_employees',
  title: 'Employees in informal jobs, by kind of work',
  explanation:
    'The employees in this kind of work whose job is informal, over all employees in it. The survey of each country counts both. The newest one since 2012 counts. Numbers that the ILO calls unreliable are left out.\n\nWhat informal means\nEach country decides. In 46 of 54 countries it is asked whether the employer pays into social insurance, often also whether there is a written contract, paid holidays and paid sick leave (ILO for the Statistical Commission of the UN, 2022).\n\nWhat it is for\nWhere the employer doesn’t register a job, nobody sees whether it pays the minimum by law. That is our reading, not a finding of the survey. So the minimum can lie above what such work pays on average.',
  formula: 'informal employees / all employees in this kind of work',
  inputs: ['informal_employees_by_isco'],
  maths: {
    tex: String.raw`i_k = \frac{E^{\mathrm{informal}}_k}{E_k}`,
    where: [
      'i_k: part of the employees in kind of work k whose job is informal; E_k: all employees in it',
    ],
  },
};
export const monetaryRegime: Method = {
  id: 'm_monetary_regime',
  title: 'Which kind of money policy a country has',
  explanation:
    'The IMF sorts every member by how its currency is held (from fixed to freely floating) and by what its central bank aims at. We read that table and give each country one of six kinds. It is dollarised where it has no money of its own. It is in a union where it shares a currency: the euro, the East Caribbean dollar or one of the two CFA francs. It is pegged where its currency is held to the US dollar, the euro or another currency. It uses a basket where its currency is steered against several (a fixed rate to several counts as pegged). It sets its own rate where the central bank targets inflation, or where the currency floats and nothing else is named, as in the United States and Switzerland. Everywhere else, where the central bank aims at the amount of money or names no anchor, it has none we can model. The anchor says to which currency a peg is held.',
  formula:
    'dollarised: no separate legal tender; union: ECCU, WAEMU, CEMAC or EMU member; target: inflation targeting, or floating with no stated anchor (not Somalia, note 13); basket: composite anchor, not a conventional peg; peg: any other exchange rate anchor; none: monetary aggregate target or other',
  inputs: ['IMF AREAER exchange rate arrangement', 'IMF AREAER monetary policy framework'],
  maths: {
    tex: String.raw`\text{regime} = \begin{cases} \text{dollarised} & \text{no own money} \\ \text{union} & \text{a currency union} \\ \text{target} & \text{inflation target, float} \\ \text{basket} & \text{basket of currencies} \\ \text{peg} & \text{other anchor} \end{cases}`,
    where: [
      "regime: how the country sets its money, from the IMF's list; none for a money target or other",
    ],
  },
};
export const unionGdpWeight: Method = {
  id: 'm_union_gdp_weight',
  title: "A member's weight in its currency union",
  explanation:
    "A currency union has one central bank, which sets one rate for all its members. It looks at all of them together, so when only one member is hit, the rate moves by that member's weight. We take the weight as the member's GDP over the GDP of all members, in US dollars of the same year, from the World Bank.",
  formula: 'union_gdp_weight = gdp of the member / sum of gdp of all members of its union',
  inputs: ['gdp', 'monetary_regime'],
  maths: {
    tex: String.raw`\omega = \dfrac{Y}{\sum_{j \in U} Y_j}`,
    where: [
      'ω: the weight of the member in its union [union_gdp_weight]',
      'Y: its GDP (gdp)',
      'Y_j: the GDP of each member of the union',
    ],
  },
};
export const moneyHeldDown: Method = {
  id: 'm_money_held_down',
  title: 'Did the central bank keep its money from rising?',
  explanation:
    "A central bank can print its own money without end. So when its rate can hardly fall any further, it can still sell its money and buy that of others, and keep its own from rising. Some banks did, most didn't.\n\nWe say yes where the bank or the state itself said that it bought to stop the rise, and its own rate was at most half a percent all that time. We say no where the rate was that low for a year or longer and the bank bought less than one percent of GDP a year. Both limits are ours.\n\nWhere a bank bought more than that and we couldn't read why, or where the rate never was that low, there is no answer. Countries that tie their money to another, such as Denmark and Hong Kong, aren't here: they buy and sell to keep the tie.",
  formula: '',
  inputs: [],
};
export const moneyHeldDownBought: Method = {
  id: 'm_money_held_down_bought',
  title: 'How much it bought a year',
  explanation:
    "The foreign money that the central bank bought in the months in which it held its own money down, less what it sold, as a share of the country's GDP, for a year.\n\nMost countries publish it. For Switzerland we take the estimate of the IMF, which reads it from the reserves without the gains and losses in value.",
  formula: '12 x sum of the monthly purchases / number of months',
  inputs: [],
  maths: {
    tex: String.raw`b = \dfrac{12}{T} \sum_{t=1}^{T} \dfrac{F_t}{Y}`,
    where: [
      'b: foreign money bought a year, as a share of GDP [money_held_down_bought]',
      'F_t: foreign money bought less sold in month t',
      'Y: GDP of a year',
      'T: number of months',
    ],
  },
};
export const moneyMayLeave: Method = {
  id: 'm_money_may_leave',
  title: 'Who may take money out of a country',
  explanation:
    'We read a law, a rule of the central bank or a report of the US State Department on the climate for investment, and keep the sentence that says whether people and companies may take money out. Then we sort it.\n\nThe four answers\nOnly if the central bank says yes. Freely up to a sum a year or a day. Free by law, but there are too few dollars, so people and companies wait for them. Freely.\n\nWhat to keep in mind\nWhich answer fits is our reading of the text. The reports are written for foreign companies and say more about profits taken home than about the savings of residents. How strictly a rule is kept, and how much leaves by other ways, no text shows.',
  formula: '1 = the answer that the text gives',
  inputs: [],
  maths: { tex: String.raw`a_k = 1`, where: ['a_k: the text gives answer k'] },
};
export const jobTiedStay: Method = {
  id: 'm_job_tied_stay',
  title: 'Who may stay only because of the job',
  explanation:
    'Many people from abroad may live in a country only as long as they work there. Others have settled, are from the EU or came with their family, and may stay without a job.\n\nEurope\nWe divide the valid permits for work by all workers without citizenship. People from the EU need no permit, so they are not among them. Where there are more permits than the survey finds workers, we take all.\n\nThe Gulf and Singapore\nIn Singapore and the four Gulf estimates we use all as an upper bound. Bahrain has no estimate. The transfer rule alone cannot tell us how many workers qualify.\n\nThe United States\nWe take the adults among the temporary workers and their families. Husbands and wives without a job are still in it, so the share is rather too high.\n\nWhere we have not read the law, there is no number. That does not mean that everybody may stay.',
  formula: 'job_tied_stay_share = min(1, work_permits / noncitizen_workers)',
  inputs: ['migr_resvalid', 'EMP_TEMP_SEX_AGE_CCT_NB_A'],
  maths: {
    tex: String.raw`t = \min\left(1, \dfrac{P}{N}\right)`,
    where: [
      't: share who may stay only because of the job [job_tied_stay_share]',
      'P: valid permits for work [work_permits]',
      'N: workers without citizenship [noncitizen_workers]',
    ],
  },
};
export const mustLeave: Method = {
  id: 'm_must_leave',
  title: 'How long a permit holder may have to find another job',
  explanation:
    'The rule for the permit class gives a period after the job or permit ends. We divide days by 30.4375 and round to two decimals. A deadline alone does not establish that someone leaves. In Singapore three kinds of permit have three limits, and we take the mean over all who hold one. In Kuwait we only know the longest time that the ministry may set.\n\nThis holds only for those who may stay because of their job. A country without a number is one whose law we have not read.',
  formula: 'must_leave_months = days / 30.4375',
  inputs: [],
  maths: {
    tex: String.raw`m = \dfrac{d}{30.4375}`,
    where: [
      'm: months under the stated rule for eligible workers [must_leave_months]',
      'd: days that the law gives [days]',
    ],
  },
};
export const mustLeaveEu: Method = {
  id: 'm_must_leave_eu',
  title: 'Estimated protection against withdrawal of an EU single permit',
  explanation:
    'For eligible workers, the ordinary protection against withdrawal solely for unemployment lasts three months in total during a valid permit. It rises to six after more than two years holding the permit. Report the start and end under national procedures. Longer periods may apply, including three extra months for credible evidence of particularly exploitative conditions. Resources may be required after three months. Denmark and Ireland are outside this rule. Each country figure is an estimate.',
  formula: 'must_leave_months = 3',
  inputs: [],
  maths: {
    tex: String.raw`m = 3`,
    where: ['m: months under the stated rule for eligible workers [must_leave_months]'],
  },
};
export const noncitizenAge: Method = {
  id: 'm_noncitizen_age',
  title: 'How old workers from abroad are',
  explanation:
    'Surveys give the ages of workers without citizenship in four wide bands. Within each band we take the mean age of all workers of the country, from bands of five years. Workers over 64 count as 68. Where no survey asks for citizenship, the mean age of all workers stands in.',
  formula:
    'noncitizen_mean_age = sum over bands of (noncitizen_workers_in_band x mean_age_in_band) / noncitizen_workers',
  inputs: ['EMP_TEMP_SEX_AGE_CCT_NB_A', 'EMP_TEMP_SEX_AGE_NB_A'],
  maths: {
    tex: String.raw`a = \dfrac{\sum_b N_b\, a_b}{\sum_b N_b}`,
    where: [
      'a: mean age of the workers without citizenship [noncitizen_mean_age]',
      'N_b: workers without citizenship in age band b [noncitizen_workers_in_band]',
      'a_b: mean age of all workers in that band [mean_age_in_band]',
    ],
  },
};
export const minimumToMiddle: Method = {
  id: 'm_minimum_to_middle',
  title: 'The minimum wage against the pay in the middle',
  explanation:
    'The OECD publishes this for its members and some more, over the pay of full-time employees. Elsewhere we divide two tables of the ILO for the same year and the same money: the legal minimum for a month over the pay for a month of the employee in the middle.\n\nWhat to keep in mind\nThe ILO counts part-time employees too, so its middle pay is lower and the ratio higher than the one of the OECD would be. Many of these countries have several minimum wages, by region or kind of work, and the ILO gives one.\n\nWhat we left out\nCountries whose two amounts are in different money, whose minimum holds for some branches only, or whose ratio changed by more than a half from one survey to the next: 17 countries.',
  formula: 'ratio = minimum wage for a month / pay for a month of the middle employee',
  inputs: ['minimum_wage_to_middle_pay'],
  maths: {
    tex: String.raw`r = \dfrac{M}{P}`,
    where: [
      'r: minimum wage over middle pay [minimum_wage_to_middle_pay]',
      'M: legal minimum wage for a month [minimum_wage]',
      'P: pay for a month of the employee in the middle [middle_pay]',
    ],
  },
};
export const capitalOutputRatio: Method = {
  id: 'm_capital_output_ratio',
  title: 'How many years of output the capital stock is worth',
  explanation:
    "The Penn World Table values each country's machines, buildings, roads and other equipment, net of wear, and its GDP at the same prices. We divide one by the other.",
  formula: 'capital_output_ratio = rnna / rgdpna',
  inputs: ['rnna', 'rgdpna'],
  maths: {
    tex: String.raw`k = \dfrac{K}{Y}`,
    where: [
      'k: capital as years of GDP [capital_output_ratio]',
      'K: the stock of capital at constant prices [rnna]',
      'Y: GDP at constant prices [rgdpna]',
    ],
  },
};
export const capitalScar: Method = {
  id: 'm_capital_scar',
  title: 'Fewer machines after a slump',
  explanation:
    "Each year a share of the capital stock wears out (depreciation_rate) and investment adds to it. When companies invest less in a slump, the stock ends up smaller and stays smaller for years after investment comes back. Output then falls by the stock's shortfall times the part of income that goes to capital, one minus labour_share.\n\nWhat else is already counted\nPeople who leave work for good (early_retirement and disabled_after_job_loss) and pay lost after a layoff (lasting_pay_loss) are the other lasting losses. Nothing is added for lower output per worker (productivity_scar is 0), because the best study we found sees none.",
  formula:
    'capital_next = (1 - depreciation_rate) x capital + investment; capital_start = capital_output_ratio x gdp_start; output_scar = (1 - labour_share) x (capital / capital_path - 1)',
  inputs: [
    'capital_output_ratio',
    'depreciation_rate',
    'labour_share',
    'investment',
    'productivity_scar',
  ],
  maths: {
    tex: String.raw`\begin{aligned} K_{t+1} &= (1-\delta)\, K_t + I_t \\ K_0 &= k\, Y_0 \\ s_t &= (1-\lambda) \Big(\dfrac{K_t}{\bar K_t} - 1\Big) \end{aligned}`,
    where: [
      'K_t: the stock of capital in year t [capital] [capital_next]',
      'δ: the share that wears out each year [depreciation_rate]',
      'I_t: investment [investment]',
      'k: capital as years of GDP [capital_output_ratio]',
      'K_0: capital at the start [capital_start]',
      'Y_0: GDP at the start [gdp_start]',
      's_t: how much less is produced for lack of capital [output_scar]',
      'λ: the labour share of income [labour_share]',
      'K̄_t: capital on the path without the shock [capital_path]',
    ],
  },
};
export const carersOwnCount: Method = {
  id: 'm_carers_own_count',
  title: 'Carers of children and of old and sick people, by the count of the country',
  explanation:
    'We have one number for all carers of a country. Its own statistics count each job in there by name. So we divide our number as they do: childcare workers and teaching aides on one side, those who care for old and sick people on the other.\n\nWhat to keep in mind\nThe two counts are of different years and take in different people, so only the parts are used and our total stays as it was. They say nothing of who needs a diploma for this work.',
  formula:
    'people in one kind of care = all carers × (its workers in the count / carers in the count)',
  inputs: ['employment_by_occupation'],
  maths: {
    tex: String.raw`c = a\,\frac{s}{t}`,
    where: [
      'c: people in one kind of care',
      'a: all carers [employment_by_occupation]',
      's: its workers in the count of the country',
      't: all carers in that count',
    ],
  },
};
export const carersSplit: Method = {
  id: 'm_carers_split',
  title: 'Carers of children and carers of old and sick people',
  explanation:
    'Statistics count all carers together, but laws treat them differently. So we divide them as a second survey of the country does, one that asks companies for each job by name.\n\nWhat to keep in mind\nThe second survey leaves out small companies and families that hire somebody. Which job belongs to which kind of care is our judgement.',
  formula:
    'people in one kind of care = all carers × (its workers in the survey of companies / carers in that survey)',
  inputs: ['employment_by_occupation'],
  maths: {
    tex: String.raw`c = a\,\frac{s}{t}`,
    where: [
      'c: people in one kind of care',
      'a: all carers [employment_by_occupation]',
      's: its workers in the survey of companies',
      't: carers in that survey',
    ],
  },
};
export const jobFindingUsCps: Method = {
  id: 'job_finding_us_cps',
  title: 'Monthly job finding rate, United States',
  explanation:
    'Each month the survey counts how many people who were unemployed the month before now have a job. We divide that by the number unemployed the month before, and average the last twelve months.',
  formula: 'mean over 12 months of flow_UE(t) / unemployed(t-1)',
  inputs: ['BLS LNS17100000', 'BLS LNS13000000'],
  maths: {
    tex: String.raw`f = \dfrac{1}{12} \sum_t \dfrac{F_t}{U_{t-1}}`,
    where: [
      'f: the job finding rate',
      'F_t: people who moved from unemployed to employed in month t (flow_UE)',
      'U_t−1: the unemployed of the month before',
    ],
  },
};
export const theftSum: Method = {
  id: 'theft_sum',
  title: 'Thefts, burglaries and robberies',
  explanation:
    'We add up the three kinds of property crime the police recorded in a year, each per 100,000 people.',
  formula: 'theft + burglary + robbery',
  inputs: ['Eurostat crim_off_cat ICCS0502', 'ICCS0501', 'ICCS0401'],
  maths: {
    tex: String.raw`T = t + b + r`,
    where: ['T: thefts', 't: theft', 'b: burglary', 'r: robbery'],
  },
};
export const workingAgeDeathsFromAdultMortality: Method = {
  id: 'working_age_deaths_from_adult_mortality',
  title: 'Yearly deaths among working-age people',
  explanation:
    'The UN gives the chance that a 15-year-old dies before 60. We take the average of men and women and spread that chance evenly over the 45 years, which gives the share who die in one year.',
  formula: 'rate = -ln(1 - q) / 45 x 100,000, q = (male + female) / 2 / 1000',
  inputs: ['SP.DYN.AMRT.MA', 'SP.DYN.AMRT.FE'],
  maths: {
    tex: String.raw`\begin{aligned} d &= -\dfrac{\ln(1 - q)}{45} \times 10^5 \\ q &= \dfrac{q_m + q_f}{2 \times 1000} \end{aligned}`,
    where: [
      'd: deaths of working age in 100,000 a year',
      'q: the chance of dying between 15 and 60',
      'q_m, q_f: that chance for men and women, per 1000',
    ],
  },
};
export const savingsMonthsFindex: Method = {
  id: 'savings_months_findex',
  title: 'Months a household can get by, from the Findex survey',
  explanation:
    'Findex asks people how long their household could cover its expenses if it lost its main income: less than two weeks, about one month, about two months, or more than two months. We take the answer of the person in the middle, reading the four answers as 0 to half a month, half to one and a half, one and a half to two and a half, and two and a half to four months. This counts borrowing and help from family too, not only savings.',
  formula: 'median of the four answer bins, linear inside the bin',
  inputs: ['fin24ba', 'fin24bb', 'fin24bc', 'fin24bd'],
  maths: {
    tex: String.raw`m = \operatorname{median}(\text{four answer bins})`,
    where: ['m: months people could live from savings; linear inside the bin'],
  },
};
export const savingsMonthsOecd: Method = {
  id: 'savings_months_oecd',
  title: 'Months a household can live on its savings, from OECD wealth surveys',
  explanation:
    'The OECD publishes the share of people whose cash, deposits and securities would last less than 3 months, and less than 6 months, at the poverty line. We find where the person in the middle stands between those marks. The poverty line is half the middle income, so we halve the result to get months of typical spending.',
  formula: 'median months at the poverty line (bins 0-3, 3-6, 6-12) / 2',
  inputs: ['OECD DF_WEALTH SH_LFA_B PL_25', 'PL_50'],
  maths: {
    tex: String.raw`m = \tfrac12 \operatorname{median}(m_{\text{poverty}})`,
    where: [
      'm: months people could live from savings',
      'm_poverty: months at the poverty line, in bins 0–3, 3–6, 6–12',
    ],
  },
};
export const mortgageNplFromBankNpl: Method = {
  id: 'mortgage_npl_from_bank_npl',
  title: 'Mortgages in arrears, from all bad bank loans',
  explanation:
    'Where no mortgage figure is published, we take the share of all bank loans that have gone bad and scale it by how mortgages compare with all loans at European banks, where both are published. In Europe mortgages go bad less often than loans in general.',
  formula: 'bad_loans x median over 30 EBA countries of (mortgage NPL ratio / all-loan NPL ratio)',
  inputs: ['FB.AST.NPER.ZS', 'EBA T23_1', 'EBA T23_3'],
  maths: {
    tex: String.raw`h = B\, \operatorname{median}\!\left(\dfrac{n_H}{n}\right)`,
    where: [
      'h: share of mortgages in arrears',
      'B: bad loans [bad_loans]',
      'n_H: the ratio of bad mortgages',
      'n: the ratio of bad loans of all kinds',
      'median: over 30 countries of the European Banking Authority',
    ],
  },
};
export const officeLoansEba: Method = {
  id: 'office_loans_eba',
  title: 'Bank loans on commercial property, European banks',
  explanation:
    "The EBA publishes how much the large banks of each country lend on commercial property, such as offices and shops. We divide it by the country's yearly output. It counts what these banks lend abroad too, so financial centres look high.",
  formula: 'EBA T21_6 (bn EUR) / Eurostat GDP (bn EUR)',
  inputs: ['EBA T21_6', 'nama_10_gdp B1GQ'],
  maths: {
    tex: String.raw`o = \dfrac{L}{Y}`,
    where: [
      'o: office loans as a share of GDP',
      'L: loans for commercial property, billions of euros',
      'Y: GDP, billions of euros',
    ],
  },
};
export const officeLoansFromBankCredit: Method = {
  id: 'office_loans_from_bank_credit',
  title: 'Bank loans on commercial property, elsewhere',
  explanation:
    'Where nothing is published, we take what banks lend to companies and households as a share of yearly output and assume the same part of it is on commercial property as at the middle European bank system.',
  formula: 'FD.AST.PRVT.GD.ZS x median over 30 EBA countries of CRE / (household + firm loans)',
  inputs: ['FD.AST.PRVT.GD.ZS', 'EBA T21_2', 'EBA T21_4', 'EBA T21_6'],
  maths: {
    tex: String.raw`o = k\, \operatorname{median}\!\left(\dfrac{C}{H + F}\right)`,
    where: [
      'o: office loans as a share of GDP',
      'k: private credit as a share of GDP',
      'C: loans for commercial property',
      'H, F: loans to households and firms',
      'median: over 30 countries of the European Banking Authority',
    ],
  },
};
export const officeVacancyNatural: Method = {
  id: 'office_vacancy_natural',
  title: 'Empty offices, what is normal',
  explanation:
    'Open figures on how many offices stand empty are rare, and the model starts from a country at rest. So we use the share that a market comes back to when nothing happens to it. A study of office markets in US cities in the 1980s found averages from 3.9% to 8.6%, depending on how it was worked out. We take the middle for every country but the United States. It says nothing about how empty offices are today, which after the move to home working is often much more.',
  formula: '(3.91% + 8.59%) / 2',
  inputs: ['Shilling, Sirmans and Corgel 1992'],
  maths: {
    tex: String.raw`v = \dfrac{v_{\text{low}} + v_{\text{high}}}{2}`,
    where: [
      'v: share of offices empty',
      'v_low, v_high: the lowest and highest mean natural vacancy rate the study found',
    ],
  },
};
export const businessCrimeFromPolice: Method = {
  id: 'business_crime_from_police',
  title: 'What theft costs firms, Germany',
  explanation:
    'The German police record the value of what is stolen. We add the theft from offices, factories and stores, from restaurants and hotels, from shops and from building sites, and divide by yearly output. Fraud, and theft that nobody reports, are not in it, so the full cost of crime to firms is higher.',
  formula: 'theft from business premises / GDP',
  inputs: ['BKA PKS 2024 Tabelle 07', 'nama_10_gdp B1GQ'],
  maths: {
    tex: String.raw`c = \dfrac{S}{Y}`,
    where: [
      'c: cost of theft to firms as a share of GDP',
      'S: the value the police recorded as stolen from business premises',
      'Y: GDP',
    ],
  },
};
export const businessCrimeScaled: Method = {
  id: 'business_crime_scaled',
  title: 'What theft costs firms, elsewhere',
  explanation:
    "We start from Germany's share and make it larger or smaller by how common recorded theft is compared with Germany, at most three times and at least a fifth. How much theft the police get to hear of differs between countries, so this is rough.",
  formula: 'Germany share x clamp(theft_rate / theft_rate Germany, 0.2, 3)',
  inputs: ['business_crime_cost DEU', 'theft_rate'],
  maths: {
    tex: String.raw`c = c_{\text{DE}}\, \operatorname{clamp}\!\left(\dfrac{t}{t_{\text{DE}}},\, 0.2,\, 3\right)`,
    where: [
      'c: cost of theft to firms',
      'c_DE: that share in Germany',
      't: the theft rate [theft_rate]',
      't_DE: the theft rate of Germany',
    ],
  },
};
export const insuredTheftFromPolice: Method = {
  id: 'insured_theft_from_police',
  title: 'What insurers pay for theft, Germany',
  explanation:
    'We add what the German police record as taken in break-ins into homes and as the value of stolen cars, and divide by yearly output. We have no open figure for what insurers pay, so we take this as what they pay. Not everything is insured and some cars are found again, so it is likely high.',
  formula: '(home burglary + car theft damage) / GDP',
  inputs: ['BKA PKS 2024 Tabelle 07', 'nama_10_gdp B1GQ'],
  maths: {
    tex: String.raw`l = \dfrac{D_{\text{home}} + D_{\text{car}}}{Y}`,
    where: [
      'l: insured losses to theft as a share of GDP',
      'D: the value the police recorded as taken in burglaries of homes and as stolen cars',
      'Y: GDP',
    ],
  },
};
export const insuredTheftScaled: Method = {
  id: 'insured_theft_scaled',
  title: 'What insurers pay for theft, elsewhere',
  explanation:
    "We start from Germany's share and make it larger or smaller by how common recorded theft is compared with Germany, at most three times and at least a fifth.",
  formula: 'Germany share x clamp(theft_rate / theft_rate Germany, 0.2, 3)',
  inputs: ['insured_theft_losses DEU', 'theft_rate'],
  maths: {
    tex: String.raw`l = l_{\text{DE}}\, \operatorname{clamp}\!\left(\dfrac{t}{t_{\text{DE}}},\, 0.2,\, 3\right)`,
    where: [
      'l: insured losses to theft',
      'l_DE: that share in Germany',
      't: the theft rate [theft_rate]',
      't_DE: the theft rate of Germany',
    ],
  },
};
export const gapMedianPeers: Method = {
  id: 'gap_median_peers',
  title: 'Filling a gap from similar countries',
  explanation:
    'Where a country publishes no figure, we take the middle value of countries in the same World Bank region and income level. If fewer than three of those have one, we use all countries of the same income level, then all of the same region. The countries used are listed with the number.',
  formula: 'median of peers (region and income, else income, else region), at least 3 peers',
  inputs: ['the same indicator in other countries', 'World Bank region and income level'],
  maths: {
    tex: String.raw`x = \operatorname{median}(x_j)`,
    where: [
      'x: the filled value',
      'x_j: values of peers: same region and income, else income, else region, at least 3',
    ],
  },
};
export const jobFindingQuarterToMonth: Method = {
  id: 'job_finding_quarter_to_month',
  title: 'Monthly job finding rate from quarterly transitions',
  explanation:
    'Eurostat publishes the share of unemployed people who have a job three months later. We average the last four quarters and turn it into a chance per month, assuming the chance is the same in each of the three months.',
  formula: 'monthly = 1 - (1 - quarterly)^(1/3)',
  inputs: ['Eurostat lfsi_long_q UNE_EMP PC_UNE'],
  maths: {
    tex: String.raw`f_m = 1 - (1 - f_q)^{1/3}`,
    where: ['f_m: the monthly job finding rate (monthly)', 'f_q: the quarterly rate (quarterly)'],
  },
};
export const religionFactbookGroups: Method = {
  id: 'm_religion_factbook_groups',
  title: 'Religions from the Factbook in seven groups',
  explanation:
    'The CIA World Factbook lists the religions of each country in its own words, with a share of the people and the year of the count or estimate. We add its groups into the seven the app shows: Christian (all churches it names), Muslim, Buddhist, Hindu, Jewish, no religion, and other (all else, with unspecified and no answer).\n\nWhat we do not do\nWhere the Factbook names only some groups, the others have no figure, not zero, and we do not share out the rest. A group it gives as under 1% counts as half of that, and a range such as 81-90% as its middle. Where it gives subgroups inside a group, only the group counts.',
  formula: 'share(group) = sum of the Factbook shares of the religions in that group',
  inputs: ['religion'],
  maths: {
    tex: String.raw`s_g = \sum_{r \in g} f_r`,
    where: [
      'g: a group of religions [group]',
      's_g: its share of the people [share]',
      'f_r: the share of religion r in the World Factbook',
    ],
  },
};
export const spendingBySector: Method = {
  id: 'm_spending_by_sector',
  title: 'What households cut first, by kind of business',
  explanation:
    'Households do not cut everything equally when they have less. We first find, for about twenty kinds of spending (food for home, restaurants, cars, rent, health and so on), how much each fell for each 1% fall of total household spending in real slumps: ten in Europe (EE 2007-2010 -18%, IE 2007-2012 -6.7%, EL 2008-2013 -24.5%, ES 2007-2013 -11.6%, IT 2007-2013 -7.4%, CY 2008-2013 -9.6%, LV 2007-2009 -21.4%, LT 2008-2010 -18.8%, PT 2010-2013 -8.7%, SI 2011-2013 -5.5%, RO 2008-2010 -11%, HR 2008-2014 -13.6%, HU 2006-2013 -9.9%, RS 2008-2014 -7.6%) and the United States in 2007-2009, measured against its trend of 2004-2007. For rich countries we take the middle of the European slumps and the US; for poorer ones the middle of four eastern European slumps (for the large kinds of spending only: food, alcohol and tobacco, clothes, furniture and appliances, health, cars, phone, education; for the others the rich figure stands in) together with a USDA comparison across 176 countries (2017 prices). Hotels leave out Europe, and restaurants the eastern slumps, where spending by foreign visitors held the figures up. The range for poorer countries reaches the rich figure, because a comparison across countries cannot show how a slump differs from slow growth. Then each of our kinds of business gets the mix of spending it sells to households: restaurants get restaurant spending, shops a share of all goods in proportion to what households spend on them (USDA budget shares), and so on. Where households buy hardly anything directly (mining, wholesale aside, law firms, government) the number is 1. The engine rescales the numbers so that total spending stays what it is, so only the differences matter. The mixes are our judgement; the slump figures are measured.',
  formula:
    'e(sector) = sum over purposes of w(sector, purpose) * e(purpose); e(purpose, rich) = mean(median of European slumps, US off-trend ratio); e(purpose, poorer) = mean(median of eastern European slumps or else e(purpose, rich), mean of TB-1971 low and middle income)',
  inputs: [
    'Eurostat nama_10_co3_p3',
    'OECD annual national accounts Table 5 (United States)',
    'USDA ERS TB-1971 Tables 1a and 3b',
  ],
  maths: {
    tex: String.raw`\begin{aligned} e_s &= \sum_p w_{s,p}\, e_p \\ e_p &= \operatorname{mean}(e^{\text{slumps}}_p,\; e^{\text{trend}}_p) \end{aligned}`,
    where: [
      'e_s: how spending on business s answers income',
      'w_s,p: the part of purpose p that business s sells',
      'e_p: how spending on purpose p answers: for rich countries the mean of European slumps and the US off-trend ratio, for poorer ones of eastern European slumps and a 1971 study',
    ],
  },
};
export const taxStepsLaw: Method = {
  id: 'm_tax_steps_law',
  title: 'The steps of income tax, as the law writes them',
  explanation:
    'The law says from which income on which share is taxed. We divide those limits by average pay, so that countries can be compared, and add the usual local income tax where there is one.\n\nWhat stays free of tax depends on allowances and credits that every country writes in its own way. We put them into one amount, chosen so that a person with average pay pays exactly what the OECD publishes. As a test we compare the tax at 67, 133 and 167% of average pay: where one is more than 1.5% of pay off, we use another way.\n\nWhat to keep in mind\nThe steps hold for a person without a partner or children, who earns only pay. They are the rules of 2025. Average pay is the one of the OECD: full-time employees in the private economy.',
  formula:
    'tax = rate of the step x pay within the step, summed; free amount: tax at average pay = OECD',
  inputs: ['income_tax_from', 'income_tax_rate'],
  maths: {
    tex: String.raw`\begin{aligned} T(x) &= \sum_i r_i\, \min(\max(x - f - b_i, 0),\, b_{i+1} - b_i) \\ T(1) &= T_{\text{OECD}} \end{aligned}`,
    where: [
      'T: tax at pay x [tax]',
      'r_i: rate of step i [income_tax_rate]',
      'b_i: where step i begins [income_tax_from]',
      'f: what stays free of tax [free_amount]',
      'x: pay over average pay [pay]',
    ],
  },
};
export const taxStepsPaid: Method = {
  id: 'm_tax_steps_paid',
  title: 'Steps from what people really pay',
  explanation:
    'In some countries credits shrink as pay rises, or some pay is taxed at a lower rate. Then the bare steps of the law give a wrong tax.\n\nThe OECD publishes what is paid at 67, 100, 133 and 167% of average pay. Between two of these levels we take one rate: what is paid more, over what is earned more. Below the lowest level we take one rate, from the amount that the law leaves free. Nothing published tests that part. Above the highest level the steps of the law go on, moved by what was paid beside them, such as a regional tax.\n\nWhat to keep in mind\nThe steps hold for a person without a partner or children, who earns only pay. They are the rules of 2025. Average pay is the one of the OECD: full-time employees in the private economy.',
  formula: 'rate = (paid at the higher pay - paid at the lower pay) / (higher pay - lower pay)',
  inputs: [
    'income_tax_from',
    'income_tax_rate',
    'worker_contribution_from',
    'worker_contribution_rate',
    'company_contribution_from',
    'company_contribution_rate',
  ],
  maths: {
    tex: String.raw`r = \dfrac{t_2 x_2 - t_1 x_1}{x_2 - x_1}`,
    where: [
      'r: rate between two levels of pay [rate]',
      't_1, t_2: share of pay that is paid at each level [paid_share]',
      'x_1, x_2: the two levels, over average pay [pay]',
    ],
  },
};
export const contributionSteps: Method = {
  id: 'm_contribution_steps',
  title: 'Social contributions and their ceiling',
  explanation:
    'The law says which share of pay goes to pensions, health and unemployment insurance, and often up to which pay. We divide the limits by average pay. A last step with the rate 0 is the ceiling: no more is paid on pay above it.\n\nThe table gives some limits for a week, a month or a year without saying so. We take the one that gives back the rates that the OECD publishes at four levels of pay, to within 0.3% of pay. Where the table leaves out a small part, we raise or lower all rates by the same factor, by a tenth at most, and the record says so.\n\nWhat to keep in mind\nThe steps hold for a person without a partner or children, who earns only pay. They are the rules of 2025. Average pay is the one of the OECD: full-time employees in the private economy.',
  formula: 'contribution = rate of the step x pay within the step, summed',
  inputs: [
    'worker_contribution_from',
    'worker_contribution_rate',
    'company_contribution_from',
    'company_contribution_rate',
  ],
  maths: {
    tex: String.raw`C(x) = \sum_i r_i\, \min(\max(x - b_i, 0),\, b_{i+1} - b_i)`,
    where: [
      'C: contribution at pay x [contribution]',
      'r_i: rate of step i [rate]',
      'b_i: where step i begins, over average pay [from]',
    ],
  },
};
export const taxAveragePay: Method = {
  id: 'm_tax_average_pay',
  title: 'The average pay behind the tax steps',
  explanation:
    'To apply the tax brackets, divide annual pay by this reference wage. The OECD and Eurostat use a full-time employee in the private economy. South Africa uses a proxy from formal jobs outside farming, including part-time jobs, bonuses and overtime. Three months at each of the four reported pay levels give a year.\n\nWe use the annual average exchange rate to convert pay to dollars. The same wage scales both the brackets and the pay compared with them.',
  formula: 'pay in local money / local money for a dollar',
  inputs: ['tax_average_pay'],
  maths: {
    tex: String.raw`P = \dfrac{W}{e}`,
    where: [
      'P: average pay in dollars [tax_average_pay]',
      'W: average pay in local money [average_wage]',
      'e: local money for a dollar [exchange_rate]',
    ],
  },
};
export const trendGrowth: Method = {
  id: 'm_trend_growth',
  title: 'How fast an economy grows in a normal year',
  explanation:
    'The IMF forecasts each economy five years ahead. By then a slump or a boom of today has passed, so the last years show what it holds for normal. We take the middle one of the last three years, since a new gas field or mine can lift a single year.\n\nPrices are those of everything the country makes. Growth with prices is both together.\n\nWhat to keep in mind\nThis is a forecast of the IMF, made without a large shock from AI.',
  formula: 'middle of the last three years; prices: index / index of the year before - 1',
  inputs: ['trend_growth_real', 'trend_growth_prices'],
  maths: {
    tex: String.raw`g = \operatorname{median}(g_{T-2}, g_{T-1}, g_T), \quad \pi_t = \dfrac{P_t}{P_{t-1}} - 1`,
    where: [
      'g: growth in a normal year [trend_growth_real]',
      'T: last year of the forecast',
      'P_t: price level of all that is made in year t [gdp_deflator]',
      '\\pi_t: rise of prices [trend_growth_prices]',
    ],
  },
};
export const assistancePoorestPeers: Method = {
  id: 'assistance_poorest_peers',
  title: 'Basic income support outside the OECD model',
  explanation:
    'Outside the countries the OECD models, we take the middle amount of the five poorest countries it does model. Their schemes pay little or nothing to a single adult.',
  formula: 'median of the 5 lowest GDP per head among DF_NRR countries',
  inputs: ['DF_NRR', 'NY.GDP.PCAP.CD'],
  maths: {
    tex: String.raw`x = \operatorname{median}_{5\,\text{poorest}}(x)`,
    where: [
      'x: the value',
      'the 5 countries with the lowest GDP per head among those in the OECD net replacement rates',
    ],
  },
};
export const assistanceNone: Method = {
  id: 'assistance_none',
  title: 'No basic income support',
  explanation:
    'Where social assistance reaches fewer than 5 in 100 vulnerable people, we treat the country as having no scheme for adults of working age.',
  formula: 'ILO SOC_CONTIG_VULN < 5% -> 0',
  inputs: ['SDG_0131_SEX_SOC_RT'],
  maths: {
    tex: String.raw`c = 0 \;\text{ if } v < 5\%`,
    where: [
      'c: share reached by assistance',
      'v: the ILO share of vulnerable people with cash benefits',
    ],
  },
};
export const assistanceCoverageSplit: Method = {
  id: 'assistance_coverage_split',
  title: 'Basic income support where the ILO counts it as an unemployment benefit',
  explanation:
    'In some countries the ILO counts everyone out of work who gets money, from unemployment insurance or from means-tested support, as getting an unemployment benefit. We know how many get insurance from the national agency. The others counted by the ILO get support, so we take the ILO share minus the insurance share, as a share of those without insurance. Where that reaches everyone, it is an upper bound: offices count people the survey does not count as unemployed. Then we take the middle of 66% (take-up measured in France) and 100%: 83%.',
  formula:
    '(ILO unemployment coverage - insurance ratio) / (1 - insurance ratio); 1 or more: (0.66 + 1) / 2',
  inputs: ['SDG_0131_SEX_SOC_RT', 'benefit_coverage'],
  maths: {
    tex: String.raw`c = \dfrac{c_{\text{ILO}} - i}{1 - i}`,
    where: [
      'c: share of the unemployed reached by assistance',
      'c_ILO: the ILO unemployment coverage',
      'i: the insurance ratio; 1 or more: (0.66 + 1) / 2',
    ],
  },
};
export const assistanceCoverage: Method = {
  id: 'assistance_coverage',
  title: 'Who really gets basic income support',
  explanation:
    'The ILO reports how many vulnerable people social assistance reaches. We multiply by the share of eligible people who claim it, 66% in France, the best measured case we read. Those who do not qualify because a partner earns or they have savings are not taken out, so the figure is on the high side. For the countries where the ILO has no figure (26 of them) we take the middle reach of the countries that have a scheme.',
  formula: 'min(1, ILO reach) x 0.66',
  inputs: ['SDG_0131_SEX_SOC_RT', 'DREES take-up'],
  maths: {
    tex: String.raw`c = 0.66 \min(1,\, c_{\text{ILO}})`,
    where: ['c: share reached by assistance', 'c_ILO: the reach the ILO reports'],
  },
};
export const taxLaws: Method = {
  id: 'm_tax_laws',
  title: 'The steps of income tax, read in the law',
  explanation:
    'The law says from which income on which share is taxed, and what stays free of tax. We work out the tax at every pay by these rules, for a person without a partner or children who earns only pay, and write down from which pay on one more unit of money is taxed at which rate.\n\nThe steps count pay before contributions\nMost laws tax only what is left after social contributions. We turn that around: where 35% goes to contributions and the tax is 10% of the rest, a step has 6.5%. So the steps can be laid over pay as it stands in the contract. They are multiples of average pay.\n\nA rate that falls again\nSome laws take the free amount away while pay rises. In that stretch one more unit of money is taxed higher than above it. That is the law, not a mistake.\n\nThe script stops where the steps give another tax than the law, anywhere from a quarter of average pay to four times as much.',
  formula:
    'rate of a step = (tax(b) - tax(a)) / (b - a), a and b the pays where the rule changes; from = a / average pay',
  inputs: ['income_tax_from', 'income_tax_rate', 'tax_average_pay'],
  maths: {
    tex: String.raw`r_i = \dfrac{T(b_{i+1}) - T(b_i)}{b_{i+1} - b_i}, \quad f_i = \dfrac{b_i}{P}`,
    where: [
      'r_i: rate of step i [income_tax_rate]',
      'T: the tax by the law at a pay',
      'b_i: a pay where the rule changes',
      'f_i: where step i begins [income_tax_from]',
      'P: average pay [tax_average_pay]',
    ],
  },
};
export const temporaryByGroup: Method = {
  id: 'm_temporary_by_group',
  title: 'Jobs with an end date, by kind of work, Europe',
  explanation:
    'Eurostat counts employees with an end date in nine large occupation groups. We divide them by all workers there, the self-employed among them, and put the occupations together to our groups, weighted by how many people of each work in the country.\n\nSmall numbers\nWhere Eurostat hides a number because too few people were asked, we take what is left of the total and spread it over the hidden occupations.',
  formula: 's_g = sum over occupations of jobs x temporary / workers, over all jobs of the group',
  inputs: ['temporary_share_by_group'],
  maths: {
    tex: String.raw`s_g = \dfrac{\sum_m E_{g,m}\, t_m}{\sum_m E_{g,m}}, \quad t_m = \dfrac{T_m}{W_m}`,
    where: [
      's_g: share of the workers of group g whose job has an end date [temporary_share_by_group]',
      'E_{g,m}: workers of group g in occupation m [workers]',
      'T_m: employees with an end date [temporary_employees]',
      'W_m: all workers [workers]',
    ],
  },
};
export const temporaryByBranch: Method = {
  id: 'm_temporary_by_branch',
  title: 'Jobs with an end date, by kind of work, outside Europe',
  explanation:
    'The ILO has them by branch, not by occupation. A group gets the shares of the branches in which its people work. Then we add what occupations change within a branch, as seen in 13 European countries that have both tables: a manager in a hotel has an end date less often than a waiter. One common factor makes all groups together give back the share of all employees. At last we multiply by the share of employees among the workers of the group.\n\nWhich total\nWhere the OECD has the country, its share of all employees is used: it asks for contracts with an end date. The ILO takes what each survey calls temporary, which in Australia and Japan is far more.\n\nHow good it is\nWe worked out each of those European countries from the others. The groups were 5.5 points off, against 6.1 when everybody is treated alike.',
  formula: 'odds of g = odds of its branches x gap within branches x one common factor',
  inputs: ['temporary_share', 'group_by_sector', 'employment_by_sector'],
  maths: {
    tex: String.raw`s_g = a_g\, p_g, \quad o(p_g) = k\, o(b_g)\, \operatorname{median}\left(\dfrac{o(p_{g,d})\, o(p)}{o(b_{g,d})\, o(p_d)}\right)`,
    where: [
      's_g: share of the workers of group g whose job has an end date [temporary_share_by_group]',
      'a_g: share of employees among them [employee_share]',
      'p_g: share of its employees with an end date [share_of_employees]',
      'b_g: the same from the branches they work in [share_in_branches]',
      'p: share of all employees [temporary_share]',
      'o: odds, the share over one less the share [odds]',
      'k: one common factor, so that the groups give back p [common_factor]',
      'p_d, p_{g,d}, b_{g,d}: the same in European countries that have both tables',
    ],
  },
};
export const temporaryFill: Method = {
  id: 'm_temporary_fill',
  title: 'Jobs with an end date, by kind of work, where only one number is known',
  explanation:
    'For these countries only the share of all employees is published. We spread it over the groups as in the middle one of 82 countries outside Europe with branches, and one common factor makes the groups give back the share of all employees.',
  formula: 'odds of g = median odds of g elsewhere x one common factor',
  inputs: ['temporary_share'],
  maths: {
    tex: String.raw`s_g = a_g\, p_g, \quad o(p_g) = k\, \operatorname{median}(o(p_{g,d}))`,
    where: [
      's_g: share of the workers of group g whose job has an end date [temporary_share_by_group]',
      'a_g: share of employees among them [employee_share]',
      'p_g: share of its employees with an end date [share_of_employees]',
      'p_{g,d}: the same in countries outside Europe with branches',
      'o: odds, the share over one less the share [odds]',
      'k: one common factor, so that the groups give back the share of all employees [common_factor]',
    ],
  },
};
export const travelShareGdp: Method = {
  id: 'm_travel_share_gdp',
  title: 'Travel spending as a share of GDP',
  explanation:
    "The IMF balance of payments counts, in US dollars, what visitors from abroad spend in a country on lodging, food, local transport, shopping and the like (travel credit), and what the country's own people spend when they travel abroad (travel debit). Fares for flights and ships to and from the country are not included: they are counted as transport. We divide by the country's GDP in US dollars of the same year from the World Bank and take the newest year that both publish. Travel credit includes students and patients from abroad and the purchases of short-term foreign workers, so it is a little more than tourism alone.",
  formula:
    'share = IMF BOP SD travel (credit or debit) in USD / WDI NY.GDP.MKTP.CD of the same year',
  inputs: ['IMF BOP SD CD_T', 'IMF BOP SD DB_T', 'NY.GDP.MKTP.CD'],
  maths: {
    tex: String.raw`t = \dfrac{T}{Y}`,
    where: [
      't: travel spending as a share of GDP',
      'T: travel in the balance of payments, credit or debit, in US dollars',
      'Y: GDP of the same year',
    ],
  },
};
export const customsUsa: Method = {
  id: 'm_customs_usa',
  title: 'US customs rates in August 2026',
  explanation:
    'USAFacts reports duties as a share of the value of goods imported from each partner. The base includes goods that entered duty free. Dividing by the value of goods subject to duty alone would give a different rate.\n\nThe rate covers August 2026. The comparison covers all of 2025. A blank cell means the figure is missing. A reported zero remains zero.',
  formula:
    'Rate = duties in August 2026 / value of all goods imported from the partner in August 2026',
  inputs: [],
  maths: {
    tex: String.raw`r = \dfrac{T}{m}`,
    where: ['T: customs counted on the goods of a month', 'm: what these goods are worth'],
  },
};
export const wealthByAsset: Method = {
  id: 'm_wealth_by_asset',
  title: 'What households own by kind of asset',
  explanation:
    "We add up what all households of a country hold in six kinds of assets and give each as a share of the six together. Listed shares and investment funds; shares in companies that are not listed and other equity, such as in a family firm; homes with their land; bank deposits and cash; bonds; and life insurance and pensions. Debts are not taken off: a mortgage does not lower the share of housing. Cars, furniture, loans made to others and other small items are left out. For Europe, financial assets come from Eurostat's financial accounts and homes from its balance sheets of non-financial assets, of the same year. For the United States, everything comes from the Federal Reserve's Distributional Financial Accounts.",
  formula: 'share(asset) = holdings(asset) / sum of the six holdings',
  inputs: [
    'Eurostat nasa_10_f_bs F2 F3 F511 F512 F519 F52 F62 F63_F64_F65',
    'Eurostat nama_10_nfa_bs N111N N211N',
    'Fed DFA levels',
  ],
  maths: {
    tex: String.raw`s_a = \dfrac{H_a}{\sum_b H_b}`,
    where: ['s_a: the share of asset a', 'H_a: holdings of it', 'b: the six kinds of holdings'],
  },
};
export const equityShareByBand: Method = {
  id: 'm_equity_share_by_band',
  title: 'Share of households that own shares in each tenth of income',
  explanation:
    "From the Survey of Consumer Finances 2025, families of every age are ranked by their usual income and cut into ten groups of equal weight. Many families report exactly the same income. Where a cut falls among them, each side gets its part of all of them, so that the order of the file doesn't matter. In each group we count the families that own any shares, directly, in funds, or in retirement and managed accounts (the survey's own flag HEQUITY), using the survey weights. The survey file holds each family five times, as five imputations; counting all five with their weights gives the survey's own estimate, and a share does not depend on how the weights are scaled.",
  formula:
    'share(band) = sum of weights of families with HEQUITY = 1 in the band / sum of weights in the band',
  inputs: ['SCF 2025 HEQUITY', 'NORMINC', 'WGT'],
  maths: {
    tex: String.raw`e_b = \dfrac{\sum_{i \in b,\, \text{shares}} w_i}{\sum_{i \in b} w_i}`,
    where: [
      'e_b: share of families in band b who own shares',
      'w_i: the survey weight of family i',
    ],
  },
};
export const wealthMore: Method = {
  id: 'm_wealth_more',
  title: 'What households own by kind, outside the European Union',
  explanation:
    'We add up six kinds of things that all households of a country own, and give each as a part of the six together. Listed shares with investment funds; other companies; homes with their land; bank deposits and cash; bonds; life insurance and pensions. Debts are not taken off. Everything is from the balance sheets that countries report to the OECD, of the same year.',
  formula: 'part = what is owned of this kind / all six kinds',
  inputs: ['wealth_by_asset'],
  maths: {
    tex: String.raw`w_i = \frac{A_i}{\sum_j A_j}`,
    where: [
      'w: part of what households own [wealth_by_asset]',
      'A: what all households hold of one kind',
      'i: the kind',
      'j: all six kinds',
    ],
  },
};
export const wealthMoreGuess: Method = {
  id: 'm_wealth_more_guess',
  title: 'What households own by kind, where the worth of homes is a guess',
  explanation:
    "Money, bonds, shares and pensions are published. For what homes and their land are worth the OECD has no figure. We take it from similar countries, as years of what a country makes. Tried on 28 countries as if we didn't know them, half are off by less than 33% and nine in ten by less than 88%.\n\nThe range in each note is for homes worth 1.2 and 3.7 years of what a country makes. Eight in ten countries lie between the two. All other parts move with it, because they are parts of the same whole. What households own in all, in years of GDP, rests on the same guess.\n\nWhere a country gives only all shares together, we take 14% of them as listed, the middle of the countries that say.",
  formula:
    'homes = GDP x median(homes / GDP of similar countries); part = what is owned of this kind / all six kinds',
  inputs: ['wealth_by_asset'],
  maths: {
    tex: String.raw`w_i = \frac{A_i}{\sum_j A_j}, \quad A_{homes} = Y \cdot \operatorname{median}_k \frac{H_k}{Y_k}`,
    where: [
      'w: part of what households own [wealth_by_asset]',
      'A: what all households hold of one kind',
      'Y: what the country makes in a year',
      'H: homes with land in a country that counts them',
      'k: similar countries',
    ],
  },
};
export const workplaceSize: Method = {
  id: 'm_workplace_size',
  title: 'How many people work together',
  explanation:
    "Of all who work outside farming and the state, the shares in places with 1 to 9, 10 to 49, and 50 or more people.\n\nA machine or a program has a price to set up that hardly depends on how many use it. Spread over many people it is cheap, for a shop with two it isn't. So the size decides who buys first.\n\nIn Europe, the USA and a few more countries the size is that of the whole company. Elsewhere workers were asked for the size of the place where they work, so a branch of a large company can count as small.",
  formula: 'people in places of this size / people in places of known size',
  inputs: [],
  maths: {
    tex: String.raw`s_b = \dfrac{N_b}{\sum_k N_k}`,
    where: [
      's_b: share of people in places of size b [people_by_workplace_size]',
      'N_b: people who work in places of size b',
    ],
  },
};
export const workplaceSizeSplit: Method = {
  id: 'm_workplace_size_split',
  title: 'How many people work together, with one band split',
  explanation:
    'The survey counts workers in places with 1–4, 5–49 and 50 or more people. For the first two shares we estimate how the middle band divides. Among 77 surveys giving both parts, the middle ratio comes from Tonga in 2023 (BA:1712). It puts 2,789 of 6,946 workers in places with 5–9 people. We add this fraction to the smallest band and leave the rest in 10–49. We divide each count by the workers with a reported size. The share in places with at least 50 people comes directly from the survey.',
  formula:
    '1–9 share = (workers in 1–4 + fraction × workers in 5–49) / known workers. 10–49 share = (1 − fraction) × workers in 5–49 / known workers.',
  inputs: [],
  maths: {
    tex: String.raw`\begin{aligned}s_1 &= \dfrac{N_{1-4} + a N_{5-49}}{K} \\ s_2 &= \dfrac{(1-a)N_{5-49}}{K}\end{aligned}`,
    where: [
      's_1: share in workplaces with 1 to 9 people [people_by_workplace_size]',
      's_2: share in workplaces with 10 to 49 people [people_by_workplace_size]',
      'N_b: workers in a reported size band b',
      'K: workers with a known workplace size',
      'a: fraction of workers in the 5 to 49 band assigned to 5 to 9',
    ],
  },
};
export const taiwanFromPeers: Method = {
  id: 'taiwan_from_peers',
  title: 'Taiwan from similar economies',
  explanation:
    'Where we found no free figure for Taiwan, we take the middle value of Korea, Japan, Singapore and Hong Kong, rich East Asian economies like it.',
  formula: 'median(KOR, JPN, SGP, HKG)',
  inputs: [
    'average_pay',
    'savings_months',
    'mortgage_default_rate',
    'office_vacancy',
    'office_loans',
    'business_crime_cost',
    'insured_theft_losses',
    'theft_rate',
    'working_age_death_rate',
    'trust_in_government',
  ],
  maths: {
    tex: String.raw`x = \operatorname{median}(x_{\text{KOR}}, x_{\text{JPN}}, x_{\text{SGP}}, x_{\text{HKG}})`,
    where: ['x: the value for Taiwan, from South Korea, Japan, Singapore and Hong Kong'],
  },
};
export const worldWeightedMean: Method = {
  id: 'world_weighted_mean',
  title: 'The world from its countries',
  explanation:
    'For the world as a whole we average the countries that have the number. Big countries count more: by people at work for job and pay figures, by population for crime, savings and trust, by output for money figures.\n\nWhich countries\nCountries that we simulate always count, also with an estimate. Small places that are only on the map count where they have a figure of their own. We guess nothing for them, as a guess would only repeat what the others say. Each figure says how many countries are in it and what part of the world they are.',
  formula: 'sum(weight x value) / sum(weight)',
  inputs: ['employment', 'workforce', 'population', 'gdp'],
  maths: {
    tex: String.raw`x_W = \dfrac{\sum_i w_i\, x_i}{\sum_i w_i}`,
    where: ['x_W: the world figure', 'x_i: the value of country i', 'w_i: its weight'],
  },
};
export const companiesWithoutProfit: Method = {
  id: 'm_companies_without_profit',
  title: 'How many companies have no profit',
  explanation:
    'The tax office of the United States counts the tax returns of all companies, and those that show a profit. The rest had a loss or came out at nothing.\n\nThis is profit for the tax: after interest, after wear of machines as the law allows it, and after the pay of owners who are on the payroll. Companies that hardly do business are in it. Partnerships and people who work for themselves are not.',
  formula: '1 - returns with a profit / all returns',
  inputs: [],
  maths: {
    tex: String.raw`l = 1 - \dfrac{G}{N}`,
    where: [
      'l: share without a profit [companies_without_profit]',
      'G: returns with a profit',
      'N: all returns',
    ],
  },
};
export const companyCosts: Method = {
  id: 'm_company_costs',
  title: 'What companies pay for goods, people, rooms, loans and wear',
  explanation:
    'Each cost is divided by the sales of all companies of a kind, from their tax returns. Large companies weigh more than small ones.\n\nThe cost of goods holds what a shop buys to sell again. In a factory or a building company it also holds a part of the pay, so pay alone looks too small there. Rent is what is paid for rooms, land and vehicles. Who owns the building pays none. What is missing to the whole are other costs, such as insurance, taxes and services.\n\nWhat is left also holds income beside the sales, such as interest or the gain from a building sold. So all parts together can be more than the sales. Banks are left out, since they live from interest and not from sales.',
  formula: 'cost / sales of the companies',
  inputs: [],
  maths: {
    tex: String.raw`c = \dfrac{K}{Y}`,
    where: [
      'c: part of sales that goes to this cost [company_cost_rent]',
      'K: what the companies of a kind pay for it',
      'Y: their sales',
    ],
  },
};
export const companyCreditorShare: Method = {
  id: 'm_company_creditor_share',
  title: 'Who lent to companies on one balance sheet',
  explanation:
    'Use loans and debt securities of the same companies at the end of one year. Divide loans from local monetary institutions by that total. The part from abroad is the total less what lenders here hold, divided by the same total. We leave that part open where the residence of lenders is missing.',
  formula: 'Share = amount held by the lenders / (loans + debt securities)',
  inputs: [],
  maths: {
    tex: String.raw`s=H/(L+B)`,
    where: [
      's: share of corporate borrowing',
      'H: amount owed to this group of lenders',
      'L: total loans',
      'B: debt securities outstanding',
    ],
  },
};
export const becomesShort: Method = {
  id: 'm_becomes_short',
  title: 'Who becomes short of money within a year, counted',
  explanation:
    'In 2007 the American central bank asked families what they own and earn, and in 2009 it went back to the same 3,857 families. We count who had more than a month of their own income in cash, in the bank, in shares and in bonds the first time and less than that the second time. It was 22.8% of them, 20.9% to 24.8% if we allow for the sample.\n\nJust as many went the other way: 22.6% of those short of money no longer were. So the part of all families that is short hardly moved, from 46% to 48%.\n\nFrom two years to one: we take the same chance in both years, whatever came before. This gives 13.1%. If nobody came back in between it would be 12%, and if everybody who moves does so at once 23%.\n\nSome of it is only noise near the line. Of families with over two months put aside, 15.5% were short two years later. And 2007 to 2009 were years of crisis.',
  formula: 'in one year = in two years x (1 - root(1 - in - out)) / (in + out)',
  inputs: ['households_short_of_money'],
  maths: {
    tex: String.raw`p = a\,\frac{1 - \sqrt{1 - a - b}}{a + b}`,
    where: [
      'p: become short within a year [becomes_short_of_money]',
      'a: of those not short, were short two years later',
      'b: of those short, no longer were two years later',
    ],
  },
};
export const becomesShortElsewhere: Method = {
  id: 'm_becomes_short_elsewhere',
  title: 'Who becomes short of money within a year, where nobody asked twice',
  explanation:
    'We found one country with free answers of the same families from two years, the United States. All others get its number, marked as a guess. Where work is less safe or help from the state is small, more people may become short.',
  formula: 'share = share in the United States',
  inputs: ['becomes_short_of_money'],
  maths: {
    tex: String.raw`p = p_{US}`,
    where: [
      'p: become short within a year [becomes_short_of_money]',
      'p_{US}: the same in the United States',
    ],
  },
};
export const householdWealth: Method = {
  id: 'm_household_wealth',
  title: 'What all households own, against what the country makes in a year',
  explanation:
    'We add up what households own: homes with their land, shares, other companies, money in the bank and cash, bonds, life insurance and pensions. Debts are not taken off. Cars and furniture are left out. We divide this by the GDP of the same year, in the same money. A 4 means that households own as much as the country makes in four years.',
  formula: 'wealth = value of the six kinds at the end of the year / GDP of that year',
  inputs: ['wealth_by_asset'],
  maths: {
    tex: String.raw`w = \frac{\sum_k A_k}{Y}`,
    where: [
      'w: what households own, in years of GDP [household_wealth]',
      'A_k: what they own of one kind, before debts',
      'Y: GDP of the same year',
    ],
  },
};
export const householdWealthNearest: Method = {
  id: 'm_household_wealth_nearest',
  title: 'What all households own, from the five countries most alike',
  explanation:
    "For this country we found no published total of what households own. We look for the five countries with a published total that are closest in two things: what the country makes for each person, at local prices, and what households owe against GDP. We take the middle one of the five.\n\nTried on 35 countries as if we didn't know them, it was off by 33% in the average case, against 51% when we took the middle of all countries. Nine in ten lay within 1.82 times as much or as little in the harder of two trials, and the range is at least that wide.\n\nThe same trial failed for the kinds of things that people own, such as homes or shares. So we leave those empty, and nothing here can tell how much people lose when prices of shares or homes fall.",
  formula:
    'wealth = median(wealth of the 5 nearest); distance = root of the sum of squares of log(income) and log(debt), each over its standard deviation',
  inputs: ['household_wealth', 'gdp_ppp', 'population', 'mortgage_debt', 'consumer_debt'],
  maths: {
    tex: String.raw`w = \operatorname{median}(w_1, \dots, w_5), \quad d_j = \sqrt{\left(\frac{\ln y_j - \ln y}{s_y}\right)^2 + \left(\frac{\ln b_j - \ln b}{s_b}\right)^2}`,
    where: [
      'w: what households own, in years of GDP [household_wealth]',
      'w_1, \\dots, w_5: the same in the five countries with the smallest distance',
      'd_j: how far country j is from this one',
      'y: GDP of a person at local prices',
      'b: what households owe, against GDP',
      's_y, s_b: how widely the logarithms of the two are spread among the countries with a published total',
    ],
  },
};
export const stateDebtFloating: Method = {
  id: 'm_state_debt_floating',
  title: 'How much of what the state owes pays the rate of the day',
  explanation:
    "Most states borrow at a rate that stays the same until the loan falls due. Some of the debt pays a rate that is set anew every few months or even every day. When the central bank moves its rate, that part costs more or less almost at once.\n\nWe take the figure of the debt office itself and leave out bonds whose interest follows prices, since that is another matter. Countries count different things as debt of the state, so the note at each number says what is in it.\n\nMost countries have no number here. That doesn't mean zero: we found no figure that says the same thing.",
  formula: 'share = debt with a rate that is set anew, without what follows prices / all debt',
  inputs: [],
  maths: {
    tex: String.raw`f = \dfrac{V - P}{D}`,
    where: [
      'f: part that pays the rate of the day [state_debt_floating]',
      'V: debt whose rate is set anew',
      'P: of that, what follows prices',
      'D: all debt counted',
    ],
  },
};
export const stateDebtFloatingBrazil: Method = {
  id: 'm_state_debt_floating_brazil',
  title: 'How much of the debt of Brazil pays the rate of the day',
  explanation:
    'The central bank of Brazil says what one point less on its rate, held for twelve months, takes off the debt of the state: 0.49% of GDP. If all debt paid the rate of the day it would be a hundredth of the debt, 0.84% of GDP. So 58.5% of it does.\n\nThis leaves out that some debt falls due within these twelve months and is replaced at the new rate. If the central bank counts that, the true share is somewhat lower.',
  formula: 'share = what one point for a year does to the debt / one hundredth of the debt',
  inputs: [],
  maths: {
    tex: String.raw`f = \dfrac{\Delta D}{0.01\,D}`,
    where: [
      'f: part that pays the rate of the day [state_debt_floating]',
      '\\Delta D: what one point less for twelve months takes off the debt',
      'D: the debt',
    ],
  },
};
export const stateEmploys: Method = {
  id: 'm_state_employs',
  title: 'Whom the state employs, by industry',
  explanation:
    'The people in this industry whose employer is the state, over all people at work in it. The survey of each country asks for both. The newest one since 2012 counts. Numbers that the ILO calls unreliable are left out.\n\nWho doesn’t say\nWhere the survey doesn’t know the employer, we count the person as not employed by the state. In Uganda that is more than three of four at work, but in public administration it is less than one in ten everywhere.\n\nWhat it is for\nThe state sets the pay of the people it employs. Where it only pays the bill, a company or a charity sets it.\n\nWhat was left out\nSurveys in which hardly anybody in public administration works for the state, or in which it employs more than 40% of the people in shops. There something was mixed up, and we take an older one. Austria is left out as a whole: the state pays most of the pay in its schools, and its survey has the state employ hardly anybody there.\n\nLimits\nPeople say themselves who employs them. A teacher at a church school that the state pays can be counted either way.',
  formula: 'people employed by the state / all people at work in this industry',
  inputs: ['state_employed_by_isic'],
  maths: {
    tex: String.raw`g_s = \frac{N^{\mathrm{state}}_s}{N_s}`,
    where: [
      'g_s: part of the people in industry s whom the state employs; N_s: all people at work in it',
    ],
  },
};
export const stateEmploysAccounts: Method = {
  id: 'm_state_employs_accounts',
  title: 'Whom the state employs in schools, hospitals and care, from what it pays them',
  explanation:
    'Some countries have no survey that says who employs teachers and nurses. The national accounts say what the state pays its own staff for education, for health and for social protection, and what everybody in these industries is paid. The one over the other is the state’s part of the pay. Part of the people there work for themselves and get no pay, so we take only the part who are employees.\n\nHealth and social care\nStaff for social protection also sits in offices that pay out pensions. So we work it out without them and with all of them, and take the middle.\n\nHow far off it is\nTried on 13 countries that have a survey. Education is off by 12 points on average, and in nine of ten by at most 18. The middle value of the other countries would be off by 17. Health and care is off by 13 points on average, and in nine of ten by at most 25. The middle value of the other countries would be off by 22. That is better than a plain guess, but still rough, so we give the range with each number.\n\nWhy the two differ\nWhere the state pays the teachers of a church school, the accounts often count the school as the state. People who work there may say that the church employs them.',
  formula:
    'part = pay of the state’s staff / all pay in the industry x employees / all people at work in it',
  inputs: ['state_employed_by_isic'],
  maths: {
    tex: String.raw`g_s = \frac{W^{\mathrm{state}}_s}{W_s} \cdot \frac{E_s}{N_s}`,
    where: [
      'g_s: part of the people in industry s whom the state employs',
      'W: pay, of the state’s own staff and of all',
      'E_s: employees',
      'N_s: all people at work',
    ],
  },
};
export const stateHealthStudy: Method = {
  id: 'm_state_health_study',
  title: 'Whom the state employs in health in India, by kind of work',
  explanation:
    'A study of the survey of 2017 and 2018 says how many doctors, nurses and others work in India, and which part of each works in private practices and hospitals. We take what is left as employed by the state, and add up the kinds of work.\n\nWhat to keep in mind\nThe survey is old. Cleaners, clerks and others without a health profession are missing, and so are carers.',
  formula: 'share = sum over kinds of work (people x (1 - private share)) / all people',
  inputs: [],
  maths: {
    tex: String.raw`g = \frac{\sum_k N_k\,(1 - p_k)}{\sum_k N_k}`,
    where: [
      'g: part of the people in health whom the state employs',
      'N_k: people in kind of work k',
      'p_k: part of them in private employment',
    ],
  },
};
export const trainingByLaw: Method = {
  id: 'm_training_by_law',
  title: 'How long the law makes somebody train before they may do this work',
  explanation:
    'In some work nobody may begin without a diploma or a licence that the law names. This number says how many years of training for the work itself that takes, at least.\n\nFor doctors and nurses one law of the European Union says how long. For other work in Europe each country has its own law and reports to the Commission which of six levels it asks for. We take the years at which that level begins: 1 for a shorter diploma after secondary school, 3 or 4 for a longer one. Where a country has several ways in, we take the shortest. Outside Europe we read the law of each country.\n\nA 0 means that the work is closed by a certificate or an exam, and the list does not say how long that takes. Where there is no number, the country did not list the work. It may still be closed under another name.',
  formula: 'years = the years at which the lowest level that the law accepts begins',
  inputs: [],
  maths: {
    tex: String.raw`Y = \min_{w} b(l_w)`,
    where: [
      'Y: years of training at least; w: each way in that the law accepts; l: the level of that way; b: the years at which a level begins',
    ],
  },
};
export const trainingStandIn: Method = {
  id: 'm_training_stand_in',
  title: 'Years of training where we could not read the law of the country',
  explanation:
    'Doctors and nurses need a licence there, too, but we could not open one list for the whole country. So a law that we could read stands in: the law of one large state, or the common law of the European Union. It is a guess for all the others.',
  formula: 'years = the years that the law standing in asks for',
  inputs: [],
  maths: {
    tex: String.raw`Y = Y_s`,
    where: [
      'Y: years of training at least; s: the state or the group of countries whose law stands in',
    ],
  },
};
export const statePaysWithInsurance: Method = {
  id: 'm_state_pays_with_insurance',
  title: 'What the state pays of health and care, its insurance included',
  explanation:
    'Tables of who buys what count care as bought by households, even when a public insurance pays the bill. Here we count who pays.\n\nWe add up what Medicare, Medicaid, the insurance for children, the army, the office for veterans and smaller programmes of the state pay, and divide it by all that is spent. What people pay themselves, private insurance, employers and gifts are not the state.\n\nWhat to keep in mind\nThis is who pays in the end. It does not say that the state orders this care or runs the places that give it.',
  formula: 'share = what all public programmes pay / all that is spent',
  inputs: [],
  maths: {
    tex: String.raw`s = \frac{\sum_p P_p}{E}`,
    where: [
      's: part that the state pays; P: what each public programme pays; E: all that is spent',
    ],
  },
};
export const stateStaffAll: Method = {
  id: 'm_state_staff_all',
  title: 'Whom the state employs, its staff over everybody at work',
  explanation:
    'The country counts all people whom the state employs in its schools, or in its health service. We divide them by all people at work in the industry.\n\nWhat to keep in mind\nThe state’s staff is counted by job. Those at work are people, and somebody with two jobs is one of them. So the number is rather too high.',
  formula: 'share = state staff / everybody at work in the industry',
  inputs: ['employment_by_isic_section'],
  maths: {
    tex: String.raw`g = \frac{S}{E}`,
    where: [
      'g: part of the people in the industry whom the state employs',
      'S: the state’s staff',
      'E: everybody at work in the industry',
    ],
  },
};
export const stateStaffByWork: Method = {
  id: 'm_state_staff_by_work',
  title: 'Whom the state employs, from who makes the services',
  explanation:
    'The country says which part of all services of schools, or of hospitals and care, is made by organisations that the state owns. We take the same part of the people at work.\n\nHow good it is\nWe can’t test it for this country. In others we tried a like way, by what the state pays its staff. There it was off by 12 to 13 points on average, and that sets the range.',
  formula:
    'share = mean over the quarters (services made by the state’s organisations / all services)',
  inputs: [],
  maths: {
    tex: String.raw`g = \frac{1}{n} \sum_q \frac{Y^s_q}{Y_q}`,
    where: [
      'g: part of the people in the industry whom the state employs',
      'Y^s_q: services made by the state’s organisations in quarter q',
      'Y_q: all services',
      'n: quarters',
    ],
  },
};
export const stateStaffEnds: Method = {
  id: 'm_state_staff_ends',
  title: 'Whom the state employs in schools and hospitals, between two ends',
  explanation:
    'No survey of this country says who employs its teachers and nurses. Its own statistics count the staff of schools or hospitals by who owns them. But they leave people out: tutors, courses, some kinds of schools.\n\nThe two ends\nThe low end takes everybody who wasn’t counted for private: the state’s staff over all people at work in the industry. The high end takes them to be split like those who were counted: the state’s staff over the counted staff. We take the middle of the two, and show both as the range.\n\nHow good it is\nIt is our estimate, and we have nothing to test it with. The two ends lie far apart, so read the range and not only the middle. In China the census of 2023 found fewer people in education than we divide by. With its number the state would employ 68%, close to our middle of 67%.',
  formula:
    'share = (state staff / everybody at work in the industry + state staff / counted staff) / 2',
  inputs: ['employment_by_isic_section'],
  maths: {
    tex: String.raw`g = \tfrac{1}{2}\left(\frac{S}{E} + \frac{S}{C}\right)`,
    where: [
      'g: part of the people in the industry whom the state employs',
      'S: the state’s staff',
      'E: everybody at work in the industry',
      'C: the staff that was counted',
    ],
  },
};
export const homeReferenceShare: Method = {
  id: 'm_home_reference_share',
  title: 'Home loans linked to a reference rate',
  explanation:
    'The loan register identifies outstanding balances by index. The reference-rate category is a proxy for the statutory rate on home loans. A few contracts follow prices.',
  formula: 'share = outstanding home loans tied to a reference rate / all outstanding home loans',
  inputs: ['home_loans_on_reference'],
  maths: {
    tex: String.raw`f = \dfrac{R}{L}`,
    where: [
      'f: share linked to a reference rate [home_loans_on_reference]',
      'R: home loans tied to a reference rate',
      'L: all home loans in home money',
    ],
  },
};
export const loansRateByLaw: Method = {
  id: 'm_loans_rate_by_law',
  title: 'Which part of running loans has a rate that the law or a program sets',
  explanation:
    'Some states decide what a loan may cost: loans for homes, for farms or from a state bank. Such a rate hardly moves when the central bank moves its own, or it moves by a rule of its own.\n\nThe register of Brazil marks every loan that is made for a purpose set by law or by a program. We add up those that aren’t tied to the rate of the central bank, and the home loans tied to the reference rate TR. We divide by all loans of that kind in the money of the country.\n\nThe TR follows from a formula (National Monetary Council, Resolution 4,624, article 6). From a market rate for a month, T, it takes (1 + T) / (a + b x T) - 1, and never less than zero. The law lists a and b for five ranges of T. So it is zero while the central bank’s rate is below about 8% a year, and about 2% a year when that rate is at 14 or 17%.',
  formula:
    'by law = loans for a set purpose that don’t follow the bank / all loans of that kind in home money',
  inputs: [
    'home_loans_rate_by_law',
    'other_household_loans_rate_by_law',
    'company_loans_rate_by_law',
  ],
  maths: {
    tex: String.raw`f = \dfrac{S - V + H}{L}`,
    where: [
      'f: part whose rate the law or a program sets [home_loans_rate_by_law]',
      'S: loans for a set purpose',
      'V: of these, loans tied to the rate of the central bank',
      'H: other home loans tied to the reference rate',
      'L: all loans of that kind in home money',
    ],
  },
};
export const leaseByLaw: Method = {
  id: 'm_lease_by_law',
  title: 'When a tenant may leave, from the law',
  explanation:
    'Nobody was found who counts leases in this country, but its law says for how long a business is bound: the shortest lease it allows, the time that holds where the contract is silent, or the years after which a tenant may leave.\n\nThis is what the law asks for, not what is usual. Many leases will be longer, and in some countries a tenant may leave sooner at a price.',
  formula: 'years = the years that the law names',
  inputs: [],
  maths: { tex: String.raw`T = T_{\mathrm{law}}`, where: ['T: years until a tenant may leave'] },
};
export const leaseOfSector: Method = {
  id: 'm_lease_of_sector',
  title: 'How long leases run in one kind of business, from the number of its sector',
  explanation:
    'Statistics Canada asked businesses with staff for how many months their lease was signed and when it ends. It prints the mean for whole sectors, such as all factories or hotels and restaurants together. We use that number for each kind of business in the sector.',
  formula: 'years of the kind = years of its sector',
  inputs: [],
  maths: {
    tex: String.raw`T_k = T_{s(k)}`,
    where: ['T: years of a lease; k: kind of business; s(k): its sector'],
  },
};
export const cashMonthsCanada: Method = {
  id: 'm_cash_months_canada',
  title: 'How long the middle company in Canada lasts without sales',
  explanation:
    'Companies were asked how many days they could have gone on if they had sold nothing from 1 February 2020. They picked a step, such as 31 to 60 days.\n\nWe leave out those who did not know, more than a third. Then we look for the step in which the middle company lies, and read its days off a line inside that step, with time on a scale of ratios.\n\nA company without sales can also cut some costs, so this is a little longer than the cash alone would last.',
  formula: 'line inside the step in which half of the companies that knew are reached',
  inputs: [],
  maths: {
    tex: String.raw`M = \frac{12}{365.25}\, a \left(\frac{b}{a}\right)^{\frac{1/2 - F_a}{F_b - F_a}}`,
    where: [
      'M: months of the middle company; a, b: first and last day of its step; F: share of companies that last no longer than that',
    ],
  },
};
export const lentLease: Method = {
  id: 'm_lent_lease',
  title: 'How long leases run where nobody counted',
  explanation:
    'We found one statistics office that asks businesses how long their lease runs, the one of Canada. It is lent to every country that has no number of its own, and it is a guess for all of them.\n\nWhy it may stand for others: a lease has to be long enough for a tenant to earn back what a kitchen or a shop front costs, and that is much the same everywhere. Why it may not: laws differ. Some let a tenant leave after a few months or years, others bind both sides for longer.',
  formula: 'years = years in Canada',
  inputs: ['business_lease_years', 'business_lease_left'],
  maths: {
    tex: String.raw`T_k = T_{k,\mathrm{Canada}}`,
    where: ['T: years of a lease; k: kind of business'],
  },
};
export const lentClosing: Method = {
  id: 'm_lent_closing',
  title: 'How many companies close in a normal year where nobody counted',
  explanation:
    'We take the country in the middle of all that count how many companies with staff close in a year. It is lent to every country that has no number of its own, and it is a guess for all of them.\n\nHow often companies close differs by about three times between countries that count, as much as between kinds of business. So the middle is the best single number, and not a good one. Nearly all of these countries are rich. Where most businesses are not registered, many more open and close than anybody sees.',
  formula: 'share = median of the countries with a number',
  inputs: ['employers_closing'],
  maths: {
    tex: String.raw`c_k = \operatorname{median}_i\, c_{k,i}`,
    where: [
      'c: share of companies that close in a year; k: kind of business; i: each country with a number',
    ],
  },
};
export const lentCash: Method = {
  id: 'm_lent_cash',
  title: 'How long the cash of a company lasts where nobody asked',
  explanation:
    'Two countries asked companies how long they could go on, the United States and Canada. We take the middle of the two. It is lent to every country that has no number of its own, and it is a guess for all of them.\n\nWhy it may stand for others: both asked in other words and in other years, and most answers lie between one month and two. Why it may not: both are rich and have banks that lend easily.',
  formula: 'months = middle of the countries with a number',
  inputs: ['cash_months'],
  maths: {
    tex: String.raw`M_k = \operatorname{median}_i\, M_{k,i}`,
    where: ['M: months that the cash lasts; k: kind of business; i: each country with a number'],
  },
};
export const lentAmerican: Method = {
  id: 'm_lent_american',
  title: 'The American number, lent to others',
  explanation:
    'Only the United States publish this for each kind of business, as far as we found. It is lent to every country that has no number of its own, and it is a guess for all of them.\n\nWhy it may stand for others: what a kind of business needs, such as rooms, machines and staff, is much the same everywhere, so kinds differ from each other in a similar way. Why it may not: rents, loans, taxes and habits differ, and nobody has measured by how much.\n\nFor hotels we take the middle of three American numbers, because their companies often rent from their own owners. For care homes we take the national accounts for rent, and clinics for interest. Where the United States have no reasons for a kind, we take the kind in the middle.',
  formula: 'share = share in the United States',
  inputs: ['closings_for_money', 'company_cost_rent', 'company_cost_interest'],
  maths: {
    tex: String.raw`x_k = x_{k,\mathrm{USA}}`,
    where: ['x: the share; k: kind of business'],
  },
};
