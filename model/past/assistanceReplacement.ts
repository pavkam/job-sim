/** Basic income support after unemployment benefits end, as a share of average pay after tax: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'modelled',
    from.oecdTaxbenNrr,
    'OECD TaxBEN DF_NRR, NHIDU, single, AW100, month 60, with social assistance and rent supplements, {year}',
    { note: 'No minimum income for a single adult of working age then' },
  ).of({ GRC: { 2008: 0 } }),
  ...past(
    'modelled',
    from.oecdTaxbenNrr,
    'OECD TaxBEN DF_NRR, NHIDU, single, AW100, month 60, with social assistance and rent supplements, {year}',
  ).of({ ESP: { 2007: 0.23 }, USA: { 2007: 0.06 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. First year, so nothing to compare it with.',
  ).of({ GRC: '2008', 'ESP USA': '2007' }),
];
