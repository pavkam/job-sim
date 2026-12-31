import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const payInRate: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ 'GHA SGP': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'SSNIT Omnibus p. 1: 18.5% in all, 13.5% to SSNIT and 5% to a second-tier scheme',
    from.ssnitOmnibus,
  )
    .own()
    .with(['value', 'off'], { GHA: [0.185, 0] }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: "total contribution rate is 18.5 per cent of basic salary: 13.5 per cent to SSNIT Tier One, five per cent to Tier Two, and 2.5 per cent to the National Health Insurance Scheme". The 2.5 for health is part of the 13.5, as the fact note says from the SSNIT leaflet.',
  )
    .own()
    .of({ GHA: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pension Reform Act 2014 (PenCom copy, characters shifted by 16 in the PDF text and shifted back), section 4 (1): a minimum of ten per cent by the employer and a minimum of eight per cent by the employee',
  ).of({ NGA: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'The gazetted copy (ngf_pra_2014_gazetted.pdf) has no text layer and the PenCom web pages came back empty, so no second copy was read',
  ).of({ NGA: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second publisher found or opened for this number',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: CPF table from 1 January 2026, age 55 and below, wages above $750: employer 17, employee 20, total 37.',
  )
    .own()
    .of({ SGP: 'whole' }),
];
