/**
 * Taxes of Lebanon in 2024 as its ministry of finance prints them, beside the record of the IMF that the model uses. They don't fit, and
 * nothing here changes the model. docs/research/unallocated_income.md says what is open.
 */
import type { Read } from '../pay/slices.ts';

export const LEBANON_SOURCE: Read = {
  title: 'Public Finance Annual Review 2024',
  url: 'https://finance.gov.lb/en-us/Finance/Rep-Pub/DRI-MOF/PFR/Public%20Finance%20Monitor/Annual%202024.pdf',
  place: 'Table 3: Tax Revenues, January to December 2024',
  read: '2027-01-02',
};

/** Thousand million pounds. */
export const MINISTRY = {
  all: 253_636,
  /** GDP of 2024 in footnote 2, the IMF's estimate of April 2025. */
  gdp: 2_532_499,
  incomeTaxes: 35_262,
  profits: 18_829,
  wages: 10_283,
  gainsAndDividends: 3434,
  interest: 2263,
  penalties: 453,
  property: 17_818,
} as const;

/** Parts of all taxes that two lines of the ministry make. Wages are only a part of what people pay on their income. */
export const ofAllTaxes = {
  wages: MINISTRY.wages / MINISTRY.all,
  profits: MINISTRY.profits / MINISTRY.all,
  /** All of what people may pay: wages, gains, dividends and interest. Companies pay some of the last three, too. */
  atMostPeople: (MINISTRY.wages + MINISTRY.gainsAndDividends + MINISTRY.interest) / MINISTRY.all,
};
