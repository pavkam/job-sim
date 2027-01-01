/** Every effect as a sentence around its number, so that nobody has to read an elasticity. */
import type { EffectRecord, Explanation } from '../contract';
import { effectWords } from '../provenance/words';
import { BUILD_EFFECTS, CUT_EFFECTS, SPENDING_EFFECTS } from './spending';
import type { Where } from './topics';

const digits = (value: number, most: number) =>
  Math.abs(value).toLocaleString('en-US', { maximumFractionDigits: most });

const percent = (value: number) => `${digits(value * 100, Math.abs(value) < 0.1 ? 1 : 0)}%`;
const asPercent = (value: number) => `${digits(value, 2)}%`;
const times = (value: number) => `${digits(value, 2)} times`;
const months = (value: number) => `${digits(value, 0)} months`;
const plain = (value: number) => digits(value, 2);
/** For an effect whose range reaches to the other side of nothing. */
const signed = (value: number) => `${value < 0 ? '−' : ''}${plain(value)}`;
const years = (value: number) => `${digits(value, 1)} years`;
const signedDollars = (value: number) => `${value < 0 ? '-' : ''}$${Math.abs(value).toFixed(2)}`;
/** Large sums, to three figures. */
const dollars = (value: number) => `$${Number(value.toPrecision(3)).toLocaleString('en-US')}`;
const points = (value: number) => `${digits(value, 1)} point${Math.abs(value) === 1 ? '' : 's'}`;
/** From log odds. */
const odds = (value: number) => percent(Math.exp(value) - 1);

type Said = readonly [number: (value: number) => string, sentence: string];

const ONE_MORE = 'With unemployment 1 point higher,';

/** # stands for the number. */
const SAID: Readonly<Record<string, Said>> = {
  company_default_output: [
    percent,
    'For each 1% that output falls below its trend, # of bank loans go bad.',
  ],
  profit_abroad_payout_share: [
    percent,
    'Of what a company owned abroad earns, # goes to its owners abroad within the year. The rest it puts back into the company here.',
  ],
  profit_abroad_reference: [
    percent,
    'In the 12 EU countries whose dividends set how much profit reaches households, owners abroad held # of the profits.',
  ],
  bank_rescue_threshold: [
    percent,
    'In past crises about # of all loans had gone bad at the peak. By our own rule the state begins to pay at half of that and pays everything at one and a half times that.',
  ],
  bank_rescue_cost_per_bad_loans: [
    value => percent(value / 100),
    'Each point of bad loans at their peak costs the state about # of a year of output to rescue the banks.',
  ],
  consumption_drop_job_loss: [
    percent,
    'In the first months out of work, with benefits, households spend # less.',
  ],
  consumption_drop_benefits_end: [
    percent,
    'When benefits run out, households spend a further # less.',
  ],
  consumption_drop_high_earners: [
    times,
    'The best paid cut their spending # as much as the average household when they lose their job.',
  ],
  unemployed_spending_ratio_food_service: [
    times,
    'Households out of work spend # as much on eating out as households in work.',
  ],
  unemployed_spending_ratio_hotels: [
    times,
    'Households out of work spend # as much on hotels and holidays as households in work.',
  ],
  unemployed_spending_ratio_arts_sport: [
    times,
    'Households out of work spend # as much on culture and sport as households in work.',
  ],
  tier_basic_share_food_service: [
    percent,
    'Of what households pay restaurants and cafes, # goes to the cheapest kind.',
  ],
  tier_basic_share_retail: [percent, 'Of what households pay shops, # goes to the cheapest kind.'],
  tier_jobs_ratio_food_service: [
    times,
    'A dollar at a dearer restaurant pays for # as many jobs as at a cheap one.',
  ],
  tier_jobs_ratio_retail: [
    times,
    'A dollar at a dearer shop pays for # as many jobs as at a cheap one.',
  ],
  trading_down_food_service: [
    points,
    'When people spend 1% less than they would have, # of restaurant sales move to the cheapest kind.',
  ],
  trading_down_retail: [
    points,
    'When people spend 1% less than they would have, # of shop sales move to the cheapest kind.',
  ],
  borrow_after_job_loss_unconstrained: [
    percent,
    'People with savings or good credit who lose their job borrow # of the pay they lose.',
  ],
  borrow_after_job_loss_constrained: [
    percent,
    'People without savings or good credit who lose their job pay back # of the pay they lose.',
  ],
  household_writeoff_rate_slump: [
    percent,
    'In a deep slump, lenders write off # of what households owe each year.',
  ],
  household_lending_tightening: [
    points,
    'For each point a year by which bad loans rise, the share of banks with stricter terms for home loans rises by #.',
  ],
  household_credit_supply: [
    value => points(value * 50),
    'When half of all banks tighten their terms for a year, household borrowing grows # less a year.',
  ],
  fiscal_debt_response: [
    points,
    'For each point of GDP that state debt rises, the state saves # more of GDP a year, by taxing more and spending less.',
  ],
  fiscal_balance_persistence: [
    percent,
    "States change course slowly: # of last year's budget balance carries over to this year.",
  ],
  energy_price_world_demand: [
    points,
    'When the world makes 1% less than it would have, oil, gas and coal get about # percent cheaper.',
  ],
  metal_price_world_demand: [
    points,
    'When the world makes 1% less than it would have, ores and metals get about # percent cheaper.',
  ],
  food_price_world_demand: [
    points,
    'When the world makes 1% less than it would have, food gets about # percent cheaper.',
  ],
  fuel_supply_by_price: [
    asPercent,
    'When oil, gas and coal get 1% cheaper, the world offers # less of them in the first year.',
  ],
  fuel_demand_by_price: [
    asPercent,
    'When oil, gas and coal get 1% cheaper, the world buys # more of them in the first year.',
  ],
  fuel_supply_by_price_years: [
    asPercent,
    'After many years with oil, gas and coal 1% cheaper, the world offers # less of them.',
  ],
  fuel_demand_by_price_years: [
    asPercent,
    'After many years with oil, gas and coal 1% cheaper, the world buys # more of them.',
  ],
  metals_supply_by_price: [
    asPercent,
    'When ores and metals get 1% cheaper, the world offers # less of them in the first year.',
  ],
  metals_demand_by_price: [
    asPercent,
    'When ores and metals get 1% cheaper, the world buys # more of them in the first year.',
  ],
  metals_supply_by_price_years: [
    asPercent,
    'After many years with ores and metals 1% cheaper, the world offers # less of them.',
  ],
  metals_demand_by_price_years: [
    asPercent,
    'After many years with ores and metals 1% cheaper, the world buys # more of them.',
  ],
  food_supply_by_price: [
    asPercent,
    'When food gets 1% cheaper, the world offers # less of it in the first year.',
  ],
  food_demand_by_price: [
    asPercent,
    'When food gets 1% cheaper, the world buys # more of it in the first year.',
  ],
  food_supply_by_price_years: [
    asPercent,
    'After many years with food 1% cheaper, the world offers # less of it.',
  ],
  food_demand_by_price_years: [
    asPercent,
    'After many years with food 1% cheaper, the world buys # more of it.',
  ],
  commodity_price_years: [
    years,
    'It takes about # until sellers and buyers of raw materials are half way to what they do in the end.',
  ],
  resource_revenue_price_pass: [
    points,
    'When oil, gas or ores get 1% cheaper, what the state earns from them falls by # percent.',
  ],
  early_retirement_y15_44: [
    percent,
    'Of people who lose a job when under 45, # are retired one to three years later (US survey).',
  ],
  disabled_after_job_loss_y15_44: [
    percent,
    'Of people who lose a job when under 45, # are too ill or disabled to work one to three years later (US survey).',
  ],
  early_retirement_y45_54: [
    percent,
    'Of people who lose a job when 45 to 54, # are retired one to three years later (US survey).',
  ],
  disabled_after_job_loss_y45_54: [
    percent,
    'Of people who lose a job when 45 to 54, # are too ill or disabled to work one to three years later (US survey).',
  ],
  early_retirement_y55_59: [
    percent,
    'Of people who lose a job when 55 to 59, # are retired one to three years later (US survey).',
  ],
  disabled_after_job_loss_y55_59: [
    percent,
    'Of people who lose a job when 55 to 59, # are too ill or disabled to work one to three years later (US survey).',
  ],
  early_retirement_y60_64: [
    percent,
    'Of people who lose a job when 60 to 64, # are retired one to three years later (US survey).',
  ],
  disabled_after_job_loss_y60_64: [
    percent,
    'Of people who lose a job when 60 to 64, # are too ill or disabled to work one to three years later (US survey).',
  ],
  early_retirement_y65: [
    percent,
    'Of people who lose a job when 65 or older, # are retired one to three years later (US survey).',
  ],
  disabled_after_job_loss_y65: [
    percent,
    'Of people who lose a job when 65 or older, # are too ill or disabled to work one to three years later (US survey).',
  ],
  output_scar_share: [
    percent,
    'Of the output a slump costs, # is still missing six or more years later. Studies disagree widely on this.',
  ],
  productivity_scar: [
    percent,
    'Of the output a slump costs, # is lost for good because each worker makes less.',
  ],
  employment_scar: [
    value => points(Math.abs(value)),
    'Six years after a slump, the share of working-age people at work is still # lower for each point it raised unemployment.',
  ],
  informal_output_per_worker: [
    percent,
    'Someone in informal work makes about # of what a worker in a registered job makes.',
  ],
  informal_output_in_gdp: [percent, 'Of what informal workers make, # is counted in GDP.'],
  informal_entry_added_output: [
    percent,
    'Someone who turns to informal work in a slump adds # of what an informal worker makes; the rest they take from those already there.',
  ],
  infant_deaths_income_girls: [
    plain,
    'In the poorer countries studied, for each 1% that income per person falls below its usual path, # more of every 1,000 baby girls die before their first birthday.',
  ],
  infant_deaths_income_boys: [
    plain,
    'In the poorer countries studied, for each 1% that income per person falls below its usual path, # more of every 1,000 baby boys die before their first birthday.',
  ],
  disability_pay_share: [
    percent,
    'Our assumption: a disability benefit pays # of what the unemployment benefit of the country pays.',
  ],
  infant_deaths_sample_mortality_girls: [
    percent,
    'In the surveys of that study, # of baby girls died before their first birthday.',
  ],
  infant_deaths_sample_mortality_boys: [
    percent,
    'In the surveys of that study, # of baby boys died before their first birthday.',
  ],
  infant_deaths_plain_share: [
    percent,
    'Where fewer babies die today than in that study, we take its numbers in proportion to the deaths of today. # of the way towards its numbers unchanged.',
  ],
  infant_deaths_largest_fall: [
    plain,
    "The study's large falls of income averaged #%. Beyond that we add no more deaths.",
  ],
  agreement_use: [
    percent,
    'Of the goods that could come in at the lower customs of an agreement, # do. For the rest the papers are too much trouble.',
  ],
  state_rate_debt_own_money: [
    plain,
    'For each further percent of GDP that a state owes in money of its own, lenders ask # points more interest for ten years.',
  ],
  state_rate_debt_other_money: [
    plain,
    'For each further percent of GDP that a state owes in money it can’t issue, lenders ask # points more interest for ten years.',
  ],
  rent_average_follows_new: [
    months,
    'What new leases cost reaches the average rent of all tenants after about #.',
  ],
  fiscal_saving_most_a_year: [
    points,
    'In a year a state seldom saves more than about # of GDP by higher taxes or less spending.',
  ],
  fiscal_saving_most: [
    points,
    'In one long effort of several years a state seldom saves more than about # of GDP.',
  ],
  rent_new_contract_income: [
    asPercent,
    'For each 1% that people in a place earn less, the rent of a new lease there falls by #, as long as no homes are built or empty.',
  ],
  bond_rate_policy_pass: [
    percent,
    'When the central bank keeps its rate higher, # of the rise reaches the rate on new long government debt, about half of it within a year.',
  ],
  bond_rate_per_debt: [
    plain,
    'Each point of public debt to GDP raises the rate on new long government debt by # of a point.',
  ],
  bond_extra_currency_union: [
    plain,
    'Where a state shares its money with others, each point of public debt to GDP raises the rate by # of a point more.',
  ],
  bond_extra_foreign_money: [
    plain,
    'If all of the debt were owed abroad in foreign money, each point of public debt to GDP would raise the rate by # of a point more.',
  ],
  bond_rate_per_debt_high: [
    plain,
    'Another study finds # of a point for each point of debt when debt is near 141% of GDP.',
  ],
  bond_rate_debt_threshold: [
    percent,
    'Another study finds that more debt raises the rate only once debt is above # of GDP.',
  ],
  fiscal_tax_share: [
    percent,
    'When a state saves, # of the saving comes from higher taxes and the rest from lower spending.',
  ],
  informal_absorption_share: [
    percent,
    'In Brazil, # of the people who lost formal jobs worked informally some years later. The model doesn’t use this number, it is tested against it.',
  ],
  automation_cost_share_robots: [
    percent,
    'A robot costs a company about # of the yearly pay of the work it takes over.',
  ],
  automation_cost_share_ai: [
    percent,
    'AI costs a company about # of the yearly pay of the work it takes over. This one is our estimate.',
  ],
  household_loan_years: [
    plain,
    'The loans of households run for # more years on average. Then they are repaid, and new ones are taken at the prices of the day.',
  ],
  ai_setup_cost: [
    dollars,
    'To build one AI system for one task, a company in the US pays about #. Subscribing to a ready one costs far less.',
  ],
  ai_upkeep_cost: [dollars, 'To keep one such AI system going, a company pays about # a year.'],
  ai_system_life: [years, 'Such an AI system lasts about # before it has to be built again.'],
  ai_seat_price: [dollars, 'AI by subscription costs a company about # a year for each person.'],
  software_rollout_multiple: [
    times,
    'Learning to use new software and changing the work for it costs about # the software itself.',
  ],
  robot_system_cost: [dollars, 'A robot costs about # until it is built in and works.'],
  robot_life: [years, 'An industrial robot works for about #.'],
  robot_price_fall: [percent, 'A complete robot system gets about # cheaper each year.'],
  ai_use_price_fall: [
    times,
    'Using AI that does equally well in a test got about # cheaper each year. The price of a seat did not.',
  ],
  fisher_consumption_elasticity: [
    plain,
    'When prices end up 1% lower than people expected, spending falls by about #%, because those who owe now owe more in real terms and they spend more of each dollar than those who are owed.',
  ],
  household_debt_payment_rate: [
    percent,
    'Households pay off about # of their debt each year, interest and principal together.',
  ],
  company_debt_payment_rate: [
    percent,
    'Companies pay off about # of their debt each year, interest and principal together.',
  ],
  nonwork_time_value: [
    percent,
    'Time for rest, care and work at home is worth about # of the pay before tax in a full-time job. Benefits come on top. So people take work only if it leaves them enough more.',
  ],
  informal_pay_gap: [
    percent,
    'The same person earns # less an hour in informal work than in a formal job.',
  ],
  informal_pay_crowding: [
    value => percent(Math.abs(value) * 0.1),
    'When a tenth more people work informally outside farming, informal pay falls by #, for as long as they are there. This was measured where their number grew by about half. A run can go far beyond that, and then the lowest and highest value say more than the middle one.',
  ],
  cost_price_pass_through: [
    percent,
    'When a business gets cheaper to run, # of the saving reaches the prices its buyers pay after some years.',
  ],
  cost_disease_relative_price: [
    value => points(Math.abs(value)),
    'For each point a year that a business gets more productive than the rest, its prices fall # against the others.',
  ],
  rate_cut_bank_strain: [
    value => points(Math.abs(value)),
    'While banks are under strain, the central bank keeps its rate # below what prices and jobs alone call for.',
  ],
  loan_spread_bad_loans: [
    points,
    'For each point of bank loans gone bad, home loans cost # more above the central bank rate.',
  ],
  household_net_repayment_slump: [
    percent,
    'In a deep slump, households pay back # of what they owe each year, besides what is written off.',
  ],
  ...Object.fromEntries(
    SPENDING_EFFECTS.map(([id, words, where]): [string, Said] => [
      id,
      [
        value => percent(value / 100),
        `When households in ${where} countries spend 1% less, they spend # less on ${words}.`,
      ],
    ]),
  ),
  ...Object.fromEntries(
    CUT_EFFECTS.map(([id, words, who]): [string, Said] => [
      id,
      [
        value => percent(value / 100),
        `When households in the ${who} half spend 1% less, they spend # less on ${words}.`,
      ],
    ]),
  ),
  ...Object.fromEntries(
    BUILD_EFFECTS.map(([id, words, against]): [string, Said] => [
      id,
      [
        value => percent(value / 100),
        `When ${against} is 1% lower, builders get # less work on ${words}.`,
      ],
    ]),
  ),
  early_retirement: [percent, '# of those who lose a job retire at once.'],
  exit_workforce: [percent, 'Each month, # of those out of work stop looking.'],
  cohort_job_finding_rate: [
    times,
    'In this kind of work, people who lose a job find a new one # as fast as other laid-off workers in the US.',
  ],
  cohort_exit_workforce: [
    times,
    'In this kind of work, # as many of those laid off stop looking as among other laid-off workers in the US.',
  ],
  cohort_early_retirement: [
    times,
    'In this kind of work, # as many of those laid off retire as among other laid-off workers in the US.',
  ],
  cohort_disabled_after_job_loss: [
    times,
    'In this kind of work, # as many of those laid off are too ill to work as among other laid-off workers in the US.',
  ],
  cohort_lasting_pay_loss: [
    times,
    'In this kind of work, a new job pays a fifth less or worse # as often as for other laid-off workers in the US.',
  ],
  cohort_downgrade_share: [
    times,
    'In this kind of work, # as many of those who find work again end up in another kind as among other laid-off workers in the US.',
  ],
  cohort_benefit_coverage: [
    times,
    'In this kind of work, # as many of those laid off get unemployment benefits as among other laid-off workers in the US.',
  ],
  cohort_self_employment_after_job_loss: [
    times,
    'In this kind of work, # as many of those laid off become their own boss as among other laid-off workers in the US.',
  ],
  cohort_moved_for_work: [
    times,
    'In this kind of work, # as many of those laid off move away for a job as among other laid-off workers in the US.',
  ],
  cohort_layoff_risk: [
    times,
    'People in this kind of work lose their job # as often as the average worker in the US.',
  ],
  informal_still_looking: [
    percent,
    '# of those who took informal work hold pay down like others who look. Nobody has measured it.',
  ],
  return_to_workforce: [percent, 'Each month, # of those who stopped looking start again.'],
  wage_curve: [
    value => percent(value / 10),
    'Where unemployment rises by a tenth, pay falls by #.',
  ],
  pay_adjust_months: [months, 'Pay needs about # to follow.'],
  moving_cost: [months, 'A move to another country costs about as much as # of pay.'],
  unemployment_floor: [percent, 'For pay, unemployment at the start counts as at least #.'],
  labour_demand_elasticity: [asPercent, 'Where pay falls by 1%, companies hire # more people.'],
  downgrade_share: [percent, '# of those who find work again change to another kind of work.'],
  upward_moves: [
    times,
    'After a layoff, moves to better paid work are # as common as moves to work that pays less.',
  ],
  reemployment_long_ratio: [
    times,
    'After eight months without work, the chance of a job is # what it was.',
  ],
  lasting_pay_loss: [percent, 'People who find work again earn # less than before, for years.'],
  mpc_by_band: [
    percent,
    'When people have less income, they spend less too, by # of what they lost. The poor more, the rich less.',
  ],
  consumption_drop_no_income: [percent, 'People without pay spend # less.'],
  consumption_drop_per_replacement: [
    value => points(value * 50),
    'Benefits that replace half of the pay soften the drop in spending by #.',
  ],
  jobs_per_sales: [asPercent, 'If customers want 1% less, companies cut # of their jobs.'],
  jobs_adjust_months: [months, 'Companies that sell less take about # to cut jobs.'],
  profit_payout: [percent, '# of a change in profits reaches the owners.'],
  profit_payout_months: [months, 'It takes about # until owners have got and spent most of it.'],
  profit_payout_households: [
    percent,
    '# of a change in company profits reaches households as dividends within two years.',
  ],
  mpc_dividends: [percent, 'Households spend # of a change in their dividends.'],
  precautionary_saving: [
    asPercent,
    'In a year in which unemployment rises by 1 point, people still in work save another # of their pay.',
  ],
  jobs_per_output_first_year: [
    asPercent,
    'If companies make 1% less, they cut # of their jobs within a year.',
  ],
  jobs_per_output_years: [
    asPercent,
    'If companies make 1% less for years, they cut # of their jobs after five years.',
  ],
  precautionary_saving_rise: [
    asPercent,
    'In a year in which unemployment rises by 1 point, households save another # of their income. That counts everyone, also people who lost their job and save less, so for those still in work it is rather too low.',
  ],
  precautionary_saving_rise_later: [
    asPercent,
    'For each point that unemployment rose one to five years before, households still save another # of their income.',
  ],
  precautionary_saving_ceiling: [
    asPercent,
    'However many lose their jobs, people still in work save at most another # of their pay.',
  ],
  worry_per_unemployment_rise: [
    plain,
    'If unemployment rose by 1 point over the year, worry about jobs rises by # points.',
  ],
  worry_per_unemployment_level: [
    signed,
    'At the same speed, each point of unemployment adds # points to worry about jobs.',
  ],
  expected_unemployment_per_worry: [
    plain,
    'Each point of worry means people expect # points more unemployment a year later.',
  ],
  large_purchases_per_worry: [
    asPercent,
    'With each point of worry, another # of people put off a large purchase.',
  ],
  use_half_years: [
    years,
    'A new technology goes from 10% to 50% of its users in # (US, since 1980).',
  ],
  robots_half_years: [years, 'Robots go from 10% to 50% of firms in #. A guess of ours.'],
  use_lag_years_rich: [years, 'A rich country starts to take up a new technology # after the US.'],
  use_lag_years_upper_middle: [years, 'An upper-middle-income country starts # after the US.'],
  use_lag_years_lower_middle: [years, 'A lower-middle-income country starts # after the US.'],
  use_lag_years_low: [years, 'A low-income country starts # after the US.'],
  ai_start_per_preparedness: [
    (value: number) => percent(1 - Math.exp(-0.1 * value)),
    'For each 0.1 less AI preparedness than the US, a country starts with # less of its work in firms that use AI.',
  ],
  ai_ability_growth: [
    percent,
    'In 2025 and 2026 AI got better by # a year, by the tasks that people were seen using it for.',
  ],
  ai_start_work_left: [
    percent,
    'With AI # of the work is left that a new business takes before its first sale. A guess of ours.',
  ],
  new_work_per_job_lost: [
    percent,
    'For each job that machines take, new tasks make # of a job elsewhere (US, 1987-2017).',
  ],
  new_work_years_later: [years, 'The new work comes # after the jobs are lost.'],
  new_work_pay: [percent, 'People who lost their jobs earn # of their old pay in the new work.'],
  jobs_per_time_saved: [
    percent,
    'While AI and robots do little of a job, # of the time they save costs jobs; companies use the rest to make more.',
  ],
  ai_use_firms_start: [percent, 'Today # of the work in US firms is in firms that already use AI.'],
  worry_output: [
    percent,
    'At the highest worry about jobs, people in work make # less, and less so below it. A guess of ours.',
  ],
  jobs_per_output_years_industry: [
    asPercent,
    'If industry makes 1% less for years, it cuts # of its jobs after five years.',
  ],
  jobs_per_output_years_building: [
    asPercent,
    'If building firms make 1% less for years, they cut # of their jobs after five years.',
  ],
  tax_elasticity: [
    asPercent,
    'If people earn 1% less, the state collects # less income tax. Used only where we don’t have the steps of the tax law.',
  ],
  illness_after_job_loss: [
    times,
    'Someone who loses a job is # as likely to become too ill to work.',
  ],
  illness_normal_entry: [
    percent,
    'Of similar people with a job, # become too ill within four years.',
  ],
  recovery_from_illness: [
    percent,
    'Each month, # of those too ill to work get well enough to look for work.',
  ],
  crime_entry: [times, 'Someone who loses a job is # as likely to be charged with a crime.'],
  crime_entry_duration: [months, 'That lasts for about # after the layoff.'],
  crime_benefit_offset: [
    times,
    'While someone gets benefits or support, the rise in crime is # as large.',
  ],
  support_counts_from: [
    percent,
    'Basic income support counts as an income from # of average pay after tax.',
  ],
  crime_involvement: [
    value => `${plain(value)} ${value === 1 ? 'person' : 'people'}`,
    'For each recorded theft we count # charged.',
  ],
  prison_stay_months: [months, 'Someone who turns to crime is away for about #.'],
  mortality_after_job_loss: [
    times,
    'In the first year after losing a job, people are # as likely to die.',
  ],
  mortality_after_job_loss_long: [
    times,
    'In later years, people who lost a job are still # as likely to die.',
  ],
  illness_cost: [times, 'Someone too ill to work costs the health system # the average.'],
  crime_property_unemployment: [percent, `${ONE_MORE} there is # more theft.`],
  crime_violent_unemployment: [percent, `${ONE_MORE} there are # more homicides.`],
  mortgage_arrears_without_work: [
    percent,
    '# of the home loans of people without any income fail. Benefits of half the pay halve that.',
  ],
  mortgage_default_unemployment: [
    percent,
    'A home that loses # of its worth to the owner leads to as many failed loans as a lost job.',
  ],
  almp_employment_short: [
    percent,
    'In the first year after training or help with the search, # more of the people have work.',
  ],
  almp_employment_medium: [
    percent,
    'One to two years after training or help with the search, # more of the people have work.',
  ],
  almp_employment_long: [
    percent,
    'More than two years after training or help with the search, # more of the people have work.',
  ],
  policy_hiring_credit: [
    percent,
    'For someone newly hired, the state pays # of what a worker costs the company in a year. We calculated that from a study in France.',
  ],
  hiring_cost_trained: [
    value => `${plain(value)} months`,
    'To fill one job for somebody with a trade or a diploma costs a company about # of pay.',
  ],
  hiring_cost_simple: [
    value => `${plain(value)} months`,
    'To fill one job that is learned on the spot costs a company about # of pay. We estimated that from one survey.',
  ],
  hiring_credit_jobs: [
    percent,
    'Of the hires that the state pays a part of, # are jobs that wouldn’t be there otherwise.',
  ],
  hiring_credit_lasting: [
    times,
    'Cheaper hiring that stays brings only # the jobs of a surprise that lasts one year, for the same money.',
  ],
  hiring_credit_anyway: [
    percent,
    'Of the hires that the state pays a part of, # would have come without the money.',
  ],
  hiring_credit_after: [
    percent,
    'When the money for cheaper hiring ends, # of the jobs it brought are still there.',
  ],
  hiring_credit_slump: [
    times,
    'Cheaper hiring brings # as many jobs when many people look for work as in normal times.',
  ],
  almp_displacement_rate: [
    percent,
    'With unemployment above about #, most jobs found thanks to training are taken from others.',
  ],
  almp_displacement: [
    percent,
    '# of the jobs that people find thanks to training, others without work would have got.',
  ],
  almp_cost_per_place: [percent, 'A place in training for a year costs # of a year’s average pay.'],
  public_jobs_crowding_out: [
    percent,
    'When the state creates jobs, companies have fewer, by # of that number.',
  ],
  public_jobs_after: [
    percent,
    'After a job created by the state, # fewer find other work than after training.',
  ],
  public_jobs_cost_per_place: [
    percent,
    'In the schemes there are, a job created by the state costs # of average pay.',
  ],
  stw_cost_per_place: [
    percent,
    'One person on shorter hours for a year costs the state # of a year’s average pay.',
  ],
  stw_jobs_saved: [
    percent,
    'Of the people on shorter hours, # keep a job that would have gone. The others would have kept theirs.',
  ],
  stw_after_end: [months, 'Saved jobs last # longer than the money for shorter hours.'],
  benefit_duration_search: [
    value => digits(value * 30, 0),
    'With one more month of benefits, people are out of work for # days longer.',
  ],
  benefit_level_search: [
    value => percent(value / 10),
    'Where benefits are a tenth higher, people are out of work for # longer.',
  ],
  profit_tax_investment: [
    percent,
    'With one more point of tax on profits, companies invest # less.',
  ],
  profit_tax_collected: [percent, 'Of a new tax on profits, # is really collected.'],
  cash_transfer_employment: [
    percent,
    'If everyone gets the same payment each year, # fewer people work.',
  ],
  policy_budget: [
    percent,
    'An answer to the job losses may cost up to # of GDP a year. We chose that.',
  ],
  policy_short_time_months: [months, 'The state pays for shorter hours in one job for at most #.'],
  policy_public_pay: [percent, 'A job from the state pays # of average pay. We chose that.'],
  policy_public_months: [months, 'A job from the state lasts about #.'],
  policy_benefit_floor: [
    percent,
    'Whoever lost a job gets # of their former pay for as long as they look for work. We chose that.',
  ],
  policy_profit_share: [percent, 'The state takes # of what profits have risen. We chose that.'],
  price_fall_alone: [
    percent,
    'Of those who still have work, # may also stop paying when their home loses value.',
  ],
  mortgage_default_unemployment_recourse: [
    percent,
    'Where borrowers still owe the rest, a home has to lose # to lead to as many failed loans as a lost job.',
  ],
  loan_default_unemployment: [
    asPercent,
    'For each 1% of the workforce left without any income, # more of all other loans fail.',
  ],
  house_price_unemployment: [percent, `${ONE_MORE} homes lose # of their value.`],
  house_price_adjust_months: [months, 'House prices need about # to follow.'],
  sales_expected_months: [
    months,
    'Companies need about # until they count on a change in their sales.',
  ],
  capital_gap_months: [
    months,
    'Where companies have more or fewer machines and buildings than their sales need, most of the gap is closed after about #.',
  ],
  investment_response_wait: [
    value => percent(value / 100),
    'While the economy stands 1% below what companies had come to expect, they put off # more of their investment; that part comes back as their expectation catches up.',
  ],
  investment_response_long: [
    value => percent(value / 100),
    'When the economy stays 1% smaller, companies invest # less for good, after the first years in which they cut more.',
  ],
  construction_homes_wait_months: [
    months,
    'Households who put off building a home after their income fell build it later: the extra cut is mostly gone after about #.',
  ],
  office_vacancy_jobs: [asPercent, 'With 1% fewer office jobs, # of the offices empty.'],
  office_loan_default_vacancy: [
    asPercent,
    'With another 1% of offices empty, # more of the loans on them fail.',
  ],
  bank_loss_given_default: [percent, 'Banks lose # of a loan that fails.'],
  credit_threshold: [points, 'Banks hold back once bad loans have risen by #.'],
  credit_tightening: [percent, 'Each further point of bad loans cuts investment by #.'],
  investment_response: [asPercent, 'If companies sell 1% less, they invest # less.'],
  resentment_without_work: [
    asPercent,
    `${ONE_MORE} # of those who still trust the state stop trusting it.`,
  ],
  resentment_pay: [
    asPercent,
    'With pay 1% lower, # of those who still trust the state stop trusting it.',
  ],
  resentment_inequality: [
    asPercent,
    'With inequality (Gini) one point higher, # of those who still trust the state stop trusting it.',
  ],
  owners_share: [percent, 'We spread what owners get from profits among # of the workforce.'],
  violence_in_policing: [
    percent,
    'Violence makes up # of what police and prisons cost, theft the rest.',
  ],
  profits_in_inequality: [
    percent,
    'About # of a change in profits shows up in published figures on inequality.',
  ],
  household_sharing: [
    percent,
    '# of a change in pay or jobs shows up between households, because they share.',
  ],
  unrest_base: [percent, 'Before the shock, the chance of serious unrest within a year is #.'],
  unrest_unemployment: [odds, `${ONE_MORE} the odds of unrest rise by #.`],
  unrest_inequality: [
    odds,
    'With inequality (Gini) one point higher, the odds of unrest rise by #.',
  ],
  unrest_output: [percent, 'Serious unrest leaves the economy # smaller a year and a half later.'],
  suicide_unemployment: [times, 'People without work are # as likely to take their own life.'],
  suicide_unemployment_population: [
    percent,
    'With unemployment one point higher, there are # more suicides.',
  ],
  alcohol_deaths_after_job_loss: [
    times,
    'Someone who loses a job is # as likely to die from alcohol.',
  ],
  overdose_unemployment: [
    percent,
    'With unemployment one point higher, # more people die from opioids.',
  ],
  mental_illness_unemployment: [
    plain,
    'Mental health falls by # of the usual distance between people.',
  ],
  lasting_pay_loss_high_unemployment: [
    times,
    'Where unemployment is above 8%, the lasting loss of pay is # as large.',
  ],
  consumption_drop_benefits: [percent, 'With benefits, people who lose their job spend # less.'],
  job_multiplier: [plain, 'One lost factory job takes # jobs nearby with it.'],
  fiscal_multiplier: [
    value => `$${value.toFixed(2)}`,
    'One more dollar of public spending adds # to the economy.',
  ],
  fertility_after_job_loss: [plain, 'A woman who loses her job has # fewer children.'],
  trait_commodity_dependent: [
    percent,
    'Where more than # of the goods a country sells abroad are raw materials, it is called commodity-dependent.',
  ],
  state_spending_elasticity_developing: [
    value => percent(value / 100),
    'When the economy shrinks by 1%, the state spends # less.',
  ],
  state_spending_elasticity_rich: [
    value => percent(value / 100),
    'When the economy shrinks by 1%, the state changes its spending by #.',
  ],
  cost_pass_through: [percent, 'Of what companies save on pay, # reaches the prices people pay.'],
  shortage_inflation: [
    points,
    'When 1% of what people want to buy cannot be had, yearly inflation rises by #.',
  ],
  phillips_slope: [
    value => points(Math.abs(value)),
    'When companies can’t sell 1% of what they could make, yearly inflation is # lower.',
  ],
  pay_never_cut: [
    percent,
    'Of the cuts in pay that a slump would bring, # never come: hardly anyone takes less money than the year before. Pay that only rises more slowly is no cut.',
  ],
  inflation_anchoring: [
    percent,
    'Of a change in inflation, people leave out # when they guess how prices will rise.',
  ],
  rate_rule_inflation: [
    points,
    'When yearly inflation rises by one point, the central bank raises its rate by #.',
  ],
  rate_rule_output_gap: [
    value => points(value),
    'For each point that GDP falls below what companies can make, the central bank lowers its rate by #.',
  ],
  rate_smoothing: [
    percent,
    'Each quarter the central bank keeps # of its rate as it was and moves only the rest.',
  ],
  rate_on_gdp_slump: [
    percent,
    'In a slump, a change of the interest rate does only # of what it does at other times.',
  ],
  rate_unemployment_fade: [
    value => points(value * 100),
    'Where inflation stands # above what people expect, the central bank cuts less for the jobless, and from twice that not at all.',
  ],
  bank_gap_unsure: [
    percent,
    'A central bank may be wrong by # of GDP about how much stays unsold. The nearer goods are to sold out, the less it cuts for the jobless.',
  ],
  rate_floor: [percent, 'The central bank sets its rate no lower than #.'],
  debt_abroad_premium: [
    points,
    'For net debt abroad as large as a year of GDP, investors ask # a year more on state bonds.',
  ],
  qe_points: [points, 'Buying bonds can stand in for at most # of cuts below that floor.'],
  rate_on_gdp: [
    value => percent(Math.abs(value)),
    'When the interest rate goes up by a point as a surprise and comes down again, GDP is # lower at its lowest.',
  ],
  wealth_effect_housing: [
    signedDollars,
    'When a home loses $1 of value, its owners spend # less each year.',
  ],
  wealth_effect_stocks: [
    signedDollars,
    'When shares lose $1 of value, their owners spend # less each year.',
  ],
  owners_patience: [percent, 'People value next year # less than this one.'],
  machines_replace_people: [
    asPercent,
    'When people get 1% dearer against machines, new places to work use # more machines for each person.',
  ],
  spending_put_off: [
    asPercent,
    'When saving pays one point more a year, people put off # of their spending to the next year.',
  ],
  rate_gap_lasts_months: [
    months,
    'When a central bank moves away from the others, the new distance lasts about # in all.',
  ],
  trade_price_years: [
    asPercent,
    'When the goods of one country get 1% cheaper than those of another, buyers take # more of them in the end.',
  ],
  trade_price_first_year: [
    asPercent,
    'When the goods of one country get 1% cheaper than those of another, buyers take # more of them within a year.',
  ],
  equity_flow_multiplier: [asPercent, 'When 1% of all shares are sold, share prices fall by #.'],
  sovereign_bond_flow_price: [
    asPercent,
    "When investors can hold 1% fewer of a state's bonds, their price rises by #.",
  ],
  forced_selling: [
    plain,
    'Funds that lose savers must sell, and what they sell becomes cheaper than the news would justify.',
  ],
  safe_haven_flight: [
    plain,
    'In a world slump, money moves into the bonds of a few safe states, and out of the rest.',
  ],
  remittance_host_income: [
    value => percent(value / 100),
    'When the countries where migrants work lose 1% of income, the money they send home falls by #.',
  ],
  capital_retrenchment: [
    plain,
    'In a crisis, foreigners pull their money out and people at home bring theirs back.',
  ],
  tourism_income_elasticity: [
    value => percent(value / 100),
    'When people earn 1% less, they spend # less on trips abroad.',
  ],
  trait_tourism_dependent: [
    percent,
    'Where tourism makes more than # of GDP, a country is called tourism-dependent.',
  ],
  trait_high_public_debt: [
    percent,
    'Where the state owes more than # of GDP, studies find that its spending adds little or nothing.',
  ],
  trait_deep_finance: [
    percent,
    'Where loans to people and companies are more than # of GDP, more lending stops helping growth.',
  ],
  fiscal_multiplier_high_debt: [
    signedDollars,
    'Where the state owes much, one more dollar of public spending adds # to the economy in two years.',
  ],
  fiscal_multiplier_low_debt: [
    signedDollars,
    'Where the state owes little, one more dollar of public spending adds # to the economy in two years.',
  ],
  fiscal_multiplier_by_exchange_rate: [
    plain,
    'Public spending adds to the economy under a fixed exchange rate, and hardly at all under a floating one.',
  ],
  state_spending_cyclicality: [
    plain,
    'In most poorer countries the state spends less in a slump. In most rich ones it does not.',
  ],
  mining_workers_per_output_small: [
    plain,
    'Digging by hand and small mines need # times as many workers as large company mines for the same gold.',
  ],
  mining_state_take: [
    percent,
    'The state takes # of what a large mine earns above normal profits.',
  ],
  mining_local_job_multiplier: [plain, 'Each job at a mine brings # other local jobs.'],
  small_mining_entry_price: [
    plain,
    'More people dig when the price of minerals rises, and some still do when it falls.',
  ],
  small_mining_entry_farm_shock: [
    plain,
    'When farming earns less, people start digging where they can.',
  ],
  mine_opening_local_work: [
    plain,
    'A new large mine moves men into skilled work and women into services or out of work.',
  ],
  informal_work_cyclicality: [
    plain,
    'Informal work grows in a slump, less where it is already common.',
  ],
};

/** The number of an effect as its sentence says it. */
export const effectNumber = (id: string, value: number) => (SAID[id]?.[0] ?? plain)(value);

/** Some records only say which way something goes. The model doesn't use them. */
export const hasNumber = (parts: readonly EffectRecord[]) =>
  parts.some(({ low, high, default: used }) => low !== 0 || high !== 0 || used !== 0);

export interface SaidEffect {
  readonly id: string;
  readonly sentence: string;
  /** "21% to 30%", or nothing when there is no range. */
  readonly range: string | undefined;
  /** Set by us and not by a study. */
  readonly ours: boolean;
  readonly effect: EffectRecord;
  /** The records of it: one, or one for each band of income. */
  readonly parts: readonly EffectRecord[];
}

/** The team is the source of its own rules. A study that replaces one brings its own source. */
export const isOurs = ({ sources }: EffectRecord) => sources.some(({ id }) => id === 'team_model');

/** One effect, or the same effect once for each band of income. */
export function sayEffect(parts: readonly EffectRecord[]): SaidEffect {
  const effect = parts[0]!;
  const { id, cause, outcome, note } = effect;
  const known = SAID[id];
  const [number, sentence] = known ?? [
    plain,
    `How far ${effectWords(cause)} moves ${effectWords(outcome)}: #.`,
  ];
  /** One row for all kinds of work: "this" kind would point at none of them. */
  const words =
    parts.length > 1
      ? sentence
          .replace(/^In this kind of work, /, 'Depending on the kind of work, ')
          .replace(/^People in this kind of work /, 'Depending on the kind of work, people ')
      : sentence;
  const join = (from: number, to: number) => {
    // Some effects are negative, so the smaller one isn't always written first.
    const [low, high] = Math.abs(from) <= Math.abs(to) ? [from, to] : [to, from];
    const [first, last] = [number(low), number(high)];
    // "1.5 to 2 times", with the unit said once.
    const unit = / [a-z]+$/.exec(last)?.[0];
    return first === last ? first : `${unit ? first.replace(/ [a-z]+$/, '') : first} to ${last}`;
  };
  const values = parts.map(part => part.default);
  const low = parts.map(part => part.low).reduce((a, b) => (Math.abs(b) < Math.abs(a) ? b : a));
  const high = parts.map(part => part.high).reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a));
  return {
    id,
    sentence: words.replace('#', () => join(Math.min(...values), Math.max(...values))),
    range: low === high ? undefined : join(low, high),
    ours: isOurs(effect),
    effect: { ...effect, note },
    parts,
  };
}

const DOT = 'The dot is the value we use, the line is how far off it could be.';
const WHERE: Readonly<Record<Where, string>> = {
  run: `How strongly one thing moves another in the model. ${DOT}`,
  answers: `The model uses this only in a run with an answer from “What could be done?”. ${DOT}`,
  scenario: `This shapes how fast jobs go in the curves of a new scenario. ${DOT}`,
  none: 'We looked this up, but the simulation doesn’t use it. No number in it moves with this one.',
};

/** For the sheet of one effect: its range, where it was measured, the study and what a second reading found. */
export const behindEffect = (
  { sentence, ours, effect, parts }: SaidEffect,
  where: Where,
): Explanation => ({
  title: sentence,
  what: WHERE[where],
  quality: ours ? 'estimated' : 'measured',
  steps: [],
  facts: [],
  effects: parts,
  causes: [],
  limits: ours
    ? 'We chose this value ourselves. Another one inside the range is just as possible.'
    : `It was measured in ${placesOf(effect)}. In another place or at another time it can be different.`,
});

/** Effects by ID, the bands of one effect together. */
export function groupEffects(effects: readonly EffectRecord[]): ReadonlyMap<string, SaidEffect> {
  const byId = new Map<string, EffectRecord[]>();
  effects.forEach(effect => byId.set(effect.id, [...(byId.get(effect.id) ?? []), effect]));
  return new Map(
    [...byId].filter(([, parts]) => hasNumber(parts)).map(([id, parts]) => [id, sayEffect(parts)]),
  );
}

const PLACES: Readonly<Record<string, string>> = {
  HIC: 'rich countries',
  UMC: 'middle income countries',
  LMC: 'poorer countries',
  LIC: 'the poorest countries',
  WLD: 'many countries',
  EU: 'the European Union',
  USA: 'the United States',
};

/** Where it was measured: "rich countries and middle income countries". */
export const placesOf = ({ appliesTo }: EffectRecord) =>
  appliesTo
    .split('|')
    .map(place => PLACES[place])
    .filter(place => place !== undefined)
    .join(' and ') || 'several countries';
