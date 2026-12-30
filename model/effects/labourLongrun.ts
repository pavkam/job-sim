/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const labourLongrun: readonly Effect[] = [
  effect({
    id: 'investment_response_long',
    cause: 'gdp',
    outcome: 'investment',
    form: 'elasticity',
    default: 1.2,
    low: 1.06,
    high: 1.34,
    unit: '% less investment of businesses per 1% less GDP, for good',
    lagMonths: 48,
    appliesTo: 'WLD',
    locator:
      'Our calculation (scripts/data/labour_longrun.mjs): investment of businesses (all fixed assets less dwellings, nama_10_an6 N11G less N111G, chain-linked volumes) on GDP (nama_10_gdp B1GQ, chain-linked volumes) and on how far GDP stands from its own slow average, within each of 37 European countries, 936 country years 1998-2024: 1.2 for good (standard error 0.07) and 1.3 more while GDP stands below its slow average (standard error 0.2). The average that fits best closes its gap over 4 years (3 to 5 fit within 1% as well). Low and high: two standard errors',
    confidence: 'medium',
    note: 'What is left for good when GDP stays lower: firms need fewer machines and buildings, about in step with what they make. The slump value investment_response fades to it over lag_months; at first both parts together are about 2.51, above the 1.5 that the model takes. Investment here includes the state’s own (roads, schools); dwellings are construction_cut_homes_*.',
    sources: [from.eurostatNamaAn6, from.eurostatNama],
  }),
  effect({
    id: 'investment_response_wait',
    cause: 'gdp',
    outcome: 'investment',
    form: 'elasticity',
    default: 1.11,
    low: 0.49,
    high: 1.72,
    unit: '% less investment of businesses per 1% that GDP stands below its own slow average, over and above investment_response_long',
    lagMonths: 48,
    appliesTo: 'WLD',
    locator:
      'Our calculation, as investment_response_long, with bad loans of banks (World Bank FB.AST.NPER.ZS) beside GDP, 36 countries, 580 country years 2000-2024: 1.11 (standard error 0.31); without bad loans in the same years NaN. Bad loans themselves -0.31 per 1 of their share (standard error 0.21). Low and high: two standard errors, as for a 95% confidence interval',
    confidence: 'low',
    note: 'The part of investment that waits: firms put off machines and buildings while sales are below what they had come to expect, and buy them later. Fades over lag_months. Measured with bad loans held apart, so that the model’s own credit_tightening is not counted twice.',
    sources: [from.eurostatNamaAn6, from.eurostatNama, from.wbNplGdp],
  }),
];
