/** The model as one picture: twelve boxes, the links between them, and nine sentences that walk through it. */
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
    effects: ['early_retirement', 'exit_workforce', 'return_to_workforce'],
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
    ],
    says: 'People look for other work, and where many crowd in, pay falls.',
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
      'precautionary_saving',
      'worry_per_unemployment_rise',
    ],
    says: 'People without pay spend less. Those who still have work fear for their jobs and save more.',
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
    effects: ['jobs_per_output_first_year', 'jobs_per_output_years', 'jobs_adjust_months'],
    says: 'Companies that sell less need fewer people.',
  },
  {
    id: 'sales-profits',
    from: 'sales',
    to: 'profits',
    path: 'M232 384H168',
    effects: ['profit_payout', 'profit_payout_months'],
    says: 'What companies save in pay becomes profit.',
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
    effects: ['investment_response'],
    says: 'Machines and buildings that nobody orders are sales that nobody makes.',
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
    text: 'People look for other work, usually paid less. Where many crowd in, pay falls.',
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
    simple: 'The state doesn’t react. It neither cuts nor rescues.',
    lost: 'The choice that decides many real crises.',
  },
  {
    simple: 'What companies save in pay doesn’t make their goods cheaper.',
    lost: 'Lower prices, which would help those who still earn.',
  },
  {
    simple:
      'Spending on homes includes the rent that owners would pay themselves. It falls like all other spending.',
    lost: 'A few of the jobs lost because people spend less. Nobody works for that rent, so the model shows slightly too few.',
  },
  {
    simple:
      'Exchange rates stand still, and the central bank’s rate doesn’t change what home loans cost.',
    lost: 'The cushion of a cheaper currency or, for poor countries, one more shock.',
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
      'Some of those who lose a job take informal work for less pay, more of them where more of all work is informal.',
    lost: 'How many really do in each country. It was measured in Brazil, and we carry that over to the others.',
  },
  {
    simple: 'Who gets how much comes from household surveys, after taxes and benefits.',
    lost: 'A part of what the richest get. With tax data, the highest tenth has clearly more in almost every country.',
  },
  {
    simple: 'New jobs fill only as fast as people there usually find work.',
    lost: 'Companies that pay more, or people from abroad who come to work.',
  },
  {
    simple: 'Half of any extra profit reaches the owners of companies, who spend half of that.',
    lost: 'How much really reaches them. That is our own guess, and it could be 30% or 80%. Where people spend about as much as before, it decides whether that is a little more or a little less.',
  },
  {
    simple:
      'Early deaths, illness and crime rest on studies of people with steady jobs, mostly in rich countries.',
    lost: 'How short or informal jobs differ. In poorer countries the numbers are probably too high.',
  },
];
