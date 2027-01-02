import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const decidedBy: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The law or the bank itself is the only source that we have read',
  )
    .own()
    .of({ CHN: 'government', 'MMR NGA': 'bank' }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “to the State Council for approval”. The text is from 2003, and the bank may act otherwise today.',
    from.chinaBankLaw,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    CHN: { government: [1, 0, 2003, 1, 2003] },
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “the Central Bank shall have autonomy”. The text is from 2013, and the bank may act otherwise today.',
    from.myanmarBankLaw,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { MMR: { bank: [1, 0, 2013, 1, 2013] } }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “The MPC shall have responsibility within the Bank”. The text is from 2007, and the bank may act otherwise today.',
    from.nigeriaBankLaw,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { NGA: { bank: [1, 0, 2007, 1, 2007] } }),
];
