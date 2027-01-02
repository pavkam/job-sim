import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const childCareSales: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'All child care sold in 2022, billions of dollars, against child care (DCHCRC) and day care and nursery schools (DNSCRC) in what households use by the national accounts',
    from.beaNipaAnnual,
  )
    .own()
    .with(['value', 'off', 'compared'], { USA: [71, -2.7, 69.1] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    '2022. SAS revenue plus nonemployer receipts converted from thousands to millions, 6244 over 623 and 624.',
    from.censusSas2022,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { USA: [0.118, 0, 2022, 0.118, 2022] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The figure of one country. Others can be far from it',
  )
    .own()
    .of({ WLD: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    '2022. SAS revenue plus nonemployer receipts converted from thousands to millions, 6244 over 623 and 624. US proxy.',
    from.censusSas2022,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { WLD: [0.118, 0, 2022, 0.118, 2022] }),
];
