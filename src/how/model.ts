/** The model as one picture: twelve boxes, the links between them, and ten sentences that walk through it. */
export interface Box {
  readonly id: string;
  /** One or two lines. */
  readonly name: readonly string[];
  readonly column: number;
  readonly row: number;
}

export const BOX = { width: 164, height: 64, stepX: 236, stepY: 176 } as const;

export const BOXES = [
  { id: 'drawn', name: ['Your scenario'], column: 0, row: 0 },
  { id: 'jobs', name: ['Jobs'], column: 1, row: 0 },
  { id: 'jobless', name: ['People out of work'], column: 2, row: 0 },
  { id: 'health', name: ['Health, crime,', 'early deaths'], column: 3, row: 0 },
  { id: 'pay', name: ['Pay'], column: 1, row: 1 },
  { id: 'spending', name: ['What people', 'spend'], column: 2, row: 1 },
  { id: 'state', name: ['The state'], column: 3, row: 1 },
  { id: 'profits', name: ['Profits'], column: 0, row: 2 },
  { id: 'sales', name: ['What companies', 'sell'], column: 1, row: 2 },
  { id: 'investment', name: ['Investment'], column: 2, row: 2 },
  { id: 'homes', name: ['Homes and banks'], column: 3, row: 2 },
  { id: 'unrest', name: ['Resentment and', 'unrest'], column: 3, row: 3 },
] as const satisfies readonly Box[];

export type BoxId = (typeof BOXES)[number]['id'];

export interface ModelLink {
  readonly id: string;
  readonly from: BoxId;
  readonly to: BoxId;
  readonly path: string;
  /** Effects from data/effects that carry it. Without any it is plain counting. */
  readonly effects: readonly string[];
  /** What happens here where no effect says it. */
  readonly says: string;
}

export const LINKS: readonly ModelLink[] = [
  {
    id: 'drawn-jobs',
    from: 'drawn',
    to: 'jobs',
    path: 'M168 32H232',
    effects: [],
    says: 'Your scenario says how many jobs go and come. Nothing is added to it.',
  },
  {
    id: 'jobs-jobless',
    from: 'jobs',
    to: 'jobless',
    path: 'M404 32H468',
    effects: ['exit_workforce', 'return_to_workforce', 'disability_pay_share'],
    says: 'Everyone who loses a job is counted, month by month, until they work again.',
  },
  {
    id: 'jobs-pay',
    from: 'jobs',
    to: 'pay',
    path: 'M318 68V172',
    effects: [
      'wage_curve',
      'pay_adjust_months',
      'unemployment_floor',
      'labour_demand_elasticity',
      'downgrade_share',
      'upward_moves',
      'reemployment_long_ratio',
      'lasting_pay_loss',
      'nonwork_time_value',
      'informal_pay_gap',
      'informal_pay_crowding',
      'informal_still_looking',
    ],
    says: 'People look for other work, or fall back on informal work for less pay. Where many crowd in, pay falls.',
  },
  {
    id: 'pay-spending',
    from: 'pay',
    to: 'spending',
    path: 'M404 208H468',
    effects: ['mpc_by_band'],
    says: 'People who earn less spend less.',
  },
  {
    id: 'jobless-spending',
    from: 'jobless',
    to: 'spending',
    path: 'M554 68V172',
    effects: [
      'consumption_drop_no_income',
      'consumption_drop_per_replacement',
      'precautionary_saving_rise',
      'precautionary_saving_rise_later',
      'precautionary_saving_ceiling',
      'phillips_slope',
      'pay_never_cut',
      'inflation_anchoring',
      'rate_rule_inflation',
      'rate_smoothing',
      'rate_floor',
      'qe_points',
      'rate_unemployment_fade',
      'bank_gap_unsure',
      'rate_on_gdp',
      'rate_on_gdp_slump',
    ],
    says: 'People without pay spend less. Those who still have work fear for their jobs and save more. Where the country has its own central bank, a lower rate softens the fall.',
  },
  {
    id: 'spending-sales',
    from: 'spending',
    to: 'sales',
    path: 'M512 244L366 348',
    effects: [],
    says: 'What people don’t spend, companies don’t sell. Each buys less from the others too, as the records on trade between kinds of business show.',
  },
  {
    id: 'sales-jobs',
    from: 'sales',
    to: 'jobs',
    path: 'M234 366C188 300 188 140 262 70',
    effects: [
      'jobs_per_output_first_year',
      'jobs_per_output_years',
      'jobs_per_output_years_industry',
      'jobs_per_output_years_building',
      'jobs_adjust_months',
      'worry_output',
    ],
    says: 'Companies that sell less need fewer people. People who fear for their jobs get a little less done.',
  },
  {
    id: 'sales-profits',
    from: 'sales',
    to: 'profits',
    path: 'M232 384H168',
    effects: [
      'profit_payout',
      'profit_payout_months',
      'profit_payout_households',
      'mpc_dividends',
      'profit_abroad_reference',
      'profit_abroad_payout_share',
    ],
    says: 'What companies save in pay becomes profit. A part reaches owners here as dividends. What belongs to owners abroad leaves the country.',
  },
  {
    id: 'spending-state',
    from: 'spending',
    to: 'state',
    path: 'M640 208H704',
    effects: ['tax_elasticity'],
    says: 'Less income and less spending bring in less tax.',
  },
  {
    id: 'jobless-state',
    from: 'jobless',
    to: 'state',
    path: 'M604 68L738 173',
    effects: ['support_counts_from'],
    says: 'The state pays benefits for as long as its own rules say, then basic income support to some, where it exists. What it lacks, it borrows.',
  },
  {
    id: 'jobless-health',
    from: 'jobless',
    to: 'health',
    path: 'M640 32H704',
    effects: [
      'illness_after_job_loss',
      'illness_normal_entry',
      'recovery_from_illness',
      'crime_entry',
      'crime_entry_duration',
      'crime_benefit_offset',
      'crime_involvement',
      'prison_stay_months',
      'mortality_after_job_loss',
      'mortality_after_job_loss_long',
    ],
    says: 'Some people fall ill, turn to crime or die earlier than they would have.',
  },
  {
    id: 'health-state',
    from: 'health',
    to: 'state',
    path: 'M790 68V172',
    effects: [
      'illness_cost',
      'crime_property_unemployment',
      'crime_violent_unemployment',
      'violence_in_policing',
    ],
    says: 'Hospitals, police and prisons cost more.',
  },
  {
    id: 'jobless-homes',
    from: 'jobless',
    to: 'homes',
    path: 'M640 52C684 96 664 300 706 362',
    effects: [
      'mortgage_arrears_without_work',
      'mortgage_default_unemployment',
      'price_fall_alone',
      'loan_default_unemployment',
      'house_price_unemployment',
      'house_price_adjust_months',
      'office_vacancy_jobs',
      'office_loan_default_vacancy',
      'bank_loss_given_default',
    ],
    says: 'Loans fail, homes lose value and offices stand empty.',
  },
  {
    id: 'homes-investment',
    from: 'homes',
    to: 'investment',
    path: 'M704 384H640',
    effects: ['credit_threshold', 'credit_tightening'],
    says: 'Banks with losses lend less.',
  },
  {
    id: 'investment-sales',
    from: 'investment',
    to: 'sales',
    path: 'M468 384H404',
    effects: [
      'sales_expected_months',
      'capital_gap_months',
      'rate_on_gdp',
      'rate_on_gdp_slump',
      'construction_cut_homes_new',
      'construction_cut_homes_new_wait',
      'construction_homes_wait_months',
      'construction_cut_homes_renovation',
    ],
    says: 'Machines and buildings that nobody orders are sales that nobody makes. Builders have four buyers: households build fewer new homes and repairs when they earn less, and put off part of the new homes for years; businesses follow investment; the state keeps its budget. A lower rate of the central bank holds back part of the fall.',
  },
  {
    id: 'jobless-unrest',
    from: 'jobless',
    to: 'unrest',
    path: 'M626 68C672 150 640 440 714 525',
    effects: [
      'resentment_without_work',
      'resentment_pay',
      'resentment_inequality',
      'household_sharing',
      'unrest_base',
      'unrest_unemployment',
      'unrest_inequality',
    ],
    says: 'Lost work, lost pay and a wider gap between people make resentment and unrest more likely.',
  },
  {
    id: 'unrest-sales',
    from: 'unrest',
    to: 'sales',
    path: 'M704 564C500 564 318 560 318 420',
    effects: ['unrest_output'],
    says: 'Unrest harms business.',
  },
];

/** Jobs, people out of work, what they spend, what companies sell, and back to jobs. */
export const LOOP: readonly string[] = [
  'jobs-jobless',
  'jobless-spending',
  'spending-sales',
  'sales-jobs',
];

export interface Sentence {
  readonly text: string;
  readonly links: readonly string[];
  /** The link whose effects are shown first. */
  readonly main: string;
}

/** Shortened from "The idea in ten lines" in docs/MODEL.md. */
export const SENTENCES: readonly Sentence[] = [
  {
    text: 'Your scenario says how many jobs disappear and appear in each group, year by year.',
    links: ['drawn-jobs'],
    main: 'drawn-jobs',
  },
  {
    text: 'Those who lose a job get benefits for as long as their country pays them. Then some get basic income support, where it exists, and the others nothing.',
    links: ['jobs-jobless', 'jobless-state'],
    main: 'jobless-state',
  },
  {
    text: 'They spend less. So companies sell less and let more people go.',
    links: ['jobless-spending', 'spending-sales', 'sales-jobs'],
    main: 'jobless-spending',
  },
  {
    text: 'Where the country has its own central bank, prices rise a little more slowly and the bank cuts its rate. That softens the fall in spending and investment. Where its money is tied to another, the rate comes from abroad and doesn’t move.',
    links: ['jobless-spending', 'investment-sales'],
    main: 'jobless-spending',
  },
  {
    text: 'People look for other work, usually paid less, or fall back on informal work. Where many crowd in, pay falls.',
    links: ['jobs-pay', 'pay-spending'],
    main: 'jobs-pay',
  },
  {
    text: 'If companies keep up their output with fewer people, what they save becomes profit.',
    links: ['sales-profits'],
    main: 'sales-profits',
  },
  {
    text: 'The state collects less tax and pays more support. It borrows the difference.',
    links: ['spending-state', 'jobless-state', 'health-state'],
    main: 'spending-state',
  },
  {
    text: 'Some people give up looking, fall ill, turn to crime or die early.',
    links: ['jobless-health', 'health-state'],
    main: 'jobless-health',
  },
  {
    text: 'Loans fail, homes lose value, offices stand empty. Banks lend less.',
    links: ['jobless-homes', 'homes-investment', 'investment-sales'],
    main: 'jobless-homes',
  },
  {
    text: 'Resentment grows, and with it the chance of unrest, which harms business again.',
    links: ['jobless-unrest', 'unrest-sales'],
    main: 'jobless-unrest',
  },
];

/** From "What we simplified, and what is lost" in docs/MODEL.md. */
export const LIMITS: readonly { readonly simple: string; readonly lost: string }[] = [
  {
    simple: 'Nothing grows or shrinks without the shock.',
    lost: 'Real growth, which would soften or hide the losses.',
  },
  {
    simple: 'All companies of one kind act as one.',
    lost: 'Who goes bankrupt, and what happens in one town or region.',
  },
  {
    simple:
      'The state rescues banks when many loans go bad. Otherwise its budget doesn’t react: it neither cuts nor raises taxes. The central bank moves where the country has its own money.',
    lost: 'The choice that decides many real crises.',
  },
  {
    simple:
      'Where we don’t know how a country’s money works, what companies save in pay doesn’t make their goods cheaper.',
    lost: 'Lower prices there, which would help those who still earn.',
  },
  {
    simple:
      'Spending on homes includes the rent that owners would pay themselves. It falls like all other spending.',
    lost: 'A few of the jobs lost because people spend less. Nobody works for that rent, so the model shows slightly too few.',
  },
  {
    simple:
      'What a country’s money is worth moves with interest, prices, trade and what the country owes abroad. But nobody flees into the dollar when the world is in trouble, and a money tied to another never breaks loose.',
    lost: 'Sudden falls of a money, which hit poor countries hardest.',
  },
  {
    simple:
      'A central bank whose rate was low at the start can hardly cut it. Others can, so its country’s money gets dearer and it sells less abroad. Countries tied to the dollar sell less too when the dollar rises.',
    lost: 'What such countries would do about it. Thailand and Jordan lose more here than we think is likely.',
  },
  {
    simple:
      'Where prices rose fast at the start, as in Turkey, the central bank keeps its rate high all the time.',
    lost: 'The cuts that would follow once prices calm down. Turkey loses too much here.',
  },
  {
    simple:
      'The nearer goods are to sold out, the less a central bank here cuts for people out of work. Once goods are short, it looks only at that.',
    lost: 'A steady course. Brazil, Colombia and some others go up and down in waves of about 1% that aren’t real.',
  },
  {
    simple:
      'Some countries buy far more abroad than they sell, or only pass on what others made. There trade doesn’t move what their money is worth.',
    lost: 'What would move it instead, such as money that migrants send home.',
  },
  {
    simple: 'The central bank’s rate doesn’t change what home loans cost.',
    lost: 'The help that a lower rate gives to people with a loan on their home.',
  },
  {
    simple: 'People stand alone, not as couples or families.',
    lost: 'Who is hit twice, and who is carried by a partner.',
  },
  {
    simple: 'Where a country has no study of its own, others speak for it, mostly rich ones.',
    lost: 'How family and informal work cushion a loss in poor countries.',
  },
  {
    simple: 'Jobs come back only if your scenario brings them, or if customers return.',
    lost: 'The recovery most countries see.',
  },
  {
    simple:
      'Those who lose a job take informal work if it leaves them more than their benefit or support. They find it sooner where more of all work is informal.',
    lost: 'Labour inspection, which keeps informal work small in some countries. And that its customers have less to spend in a slump too.',
  },
  {
    simple: 'Who gets how much comes from household surveys, after taxes and benefits.',
    lost: 'A part of what the richest get. Surveys miss the richest, so the highest tenth probably has more than we show.',
  },
  {
    simple: 'New jobs fill only as fast as people there usually find work.',
    lost: 'Companies that pay more, or people from abroad who come to work.',
  },
  {
    simple:
      'Of each extra dollar of profit, about a fifth reaches households here as dividends, and they spend about a third of that. What belongs to owners abroad is not spent here.',
    lost: 'How much really reaches households outside Europe. It was measured in 12 EU countries, from 13% to 59%. Where there are more family firms, more may reach them. Where people spend about as much as before, it decides whether that is a little more or a little less.',
  },
  {
    simple:
      'Early deaths, illness and crime rest on studies of people with steady jobs, mostly in rich countries.',
    lost: 'How short or informal jobs differ. In poorer countries the numbers are probably too high.',
  },
];
