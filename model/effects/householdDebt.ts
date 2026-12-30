/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const householdDebt: readonly Effect[] = [
  effect({
    id: 'borrow_after_job_loss_unconstrained',
    cause: 'job_loss',
    outcome: 'household_debt',
    form: 'share',
    default: 0.1,
    low: 0.05,
    high: 0.15,
    unit: 'share of the earnings lost after a job loss that is borrowed (negative: paid back)',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Braxton, Herkenhoff and Phillips, section 1.4: "Individuals in the fourth credit score quintile replace 9 percent of their lost earnings by borrowing, while individuals in the highest credit score quintile replace 15 percent"; Sullivan, abstract: "increasing unsecured debt on average by 10 cents for each dollar of earnings lost"',
    confidence: 'medium',
    note: 'People with savings or good credit who lose their job borrow about a tenth of what they no longer earn, on cards and overdrafts. Measured in the United States; low and high are the two top credit-score fifths and half of the default.',
    sources: [from.bhp2020W27026, from.sullivan2002],
  }),
  effect({
    id: 'borrow_after_job_loss_constrained',
    cause: 'job_loss',
    outcome: 'household_debt',
    form: 'share',
    default: -0.02,
    low: -0.02,
    high: 0,
    unit: 'share of the earnings lost after a job loss that is borrowed (negative: paid back)',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Braxton, Herkenhoff and Phillips, section 1.4: "Individuals in the lowest credit score quintile reduce their credit balances by 2.1% of lost earnings"; Sullivan, abstract: "households with low initial wealth do not use unsecured debt to supplement lost earnings"; Hundtofte, Olafsson and Pagel, abstract: "unemployment does not induce a borrowing response at the individual level"',
    confidence: 'low',
    note: 'People without savings or good credit do not borrow when they lose their job; if anything they pay a little back or default. On average over everyone who loses a job, borrowing is about zero.',
    sources: [from.bhp2020W27026, from.sullivan2002, from.hop2019W26354],
  }),
  effect({
    id: 'household_writeoff_rate_slump',
    cause: 'slump',
    outcome: 'household_debt',
    form: 'rate',
    default: 0.018,
    low: 0.005,
    high: 0.025,
    unit: 'share of all household debt written off by lenders in a year of a deep slump',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'New York Fed, Current Issues 19-2, p. 5: "charge-offs on mortgage debt total around $1.3 trillion from 2007 through 2011", over household debt of 14.2 trillion dollars at the end of 2007 (BIS total credit to households), over five years',
    confidence: 'low',
    note: 'In the United States 2007-2011 lenders wrote off about 1.8% of all household debt a year, mostly home loans. That is gross: lenders got part back by selling the homes. Where borrowers stay liable for the whole loan, as in Spain, far less is written off; the low end is our judgement for those countries, not a measurement.',
    sources: [from.nyfedCi192],
  }),
  effect({
    id: 'household_net_repayment_slump',
    cause: 'slump',
    outcome: 'household_debt',
    form: 'rate',
    default: 0.01,
    low: 0,
    high: 0.02,
    unit: 'share of all household debt paid down in a year of a deep slump, beyond new borrowing and write-offs',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'New York Fed, Current Issues 19-2, p. 6: "by 2010 consumers reduced their cash flows by $138 billion to reduce this debt", against about 13.8 trillion dollars of household debt (BIS, end of 2010); before the crisis borrowing had added about $350 billion a year',
    confidence: 'low',
    note: 'In a deep slump households as a whole stop borrowing and pay down about 1% of what they owe each year, besides what is written off. One country and one slump; high and low are our range around it.',
    sources: [from.nyfedCi192],
  }),
];
