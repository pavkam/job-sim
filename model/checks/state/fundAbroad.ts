import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fundAbroad: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  )
    .own()
    .of({ 'ARE AZE BWA GUY KAZ KWT OMN TLS': 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. The first fund over both. The first doesn’t invest at home as a habit, and the second does',
    from.ifswfAre,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    ARE: [0.7845934379457917, -0.0008363566413760459, 2025, 0.7846, 2025],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “SOFAZ is not permitted to invest domestically”.',
    from.ifswfAze,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { AZE: [1, 0, 2025, 1, 2025] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “these external balances provide a buffer”. The fund is part of the reserves of the central bank, so it is counted there too',
    from.ifswfBwa,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BWA: [1, 0, 2025, 1, 2025] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “overnight deposits at the Federal Reserve Bank of New York”.',
    from.guyNrf2024,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { GUY: [1, 0, 2024, 1, 2024] }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Found again word for word in the saved page.',
  )
    .own()
    .of({ 'ISR SGP': 'whole' }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “invested in assets outside Israel”.',
    from.usIcs2025,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ISR: [1, 0, 2025, 1, 2025] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “billion US dollars of currency portfolio assets”. It is the part in foreign money. The page doesn’t say that all of it lies abroad',
    from.kazAssets2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { KAZ: [1, 0, 2026, 1, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “investments outside Kuwait based on an approved Strategic Asset Allocation”. It holds for the larger of the two funds. The other one also holds things at home',
    from.ifswfKwt,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { KWT: [1, 0, 2022, 1, 2022] }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read again in the saved page.',
  )
    .own()
    .of({ NOR: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “the fund should only be invested abroad”.',
    from.nbimFund,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { NOR: [1, 0, 2025, 1, 2025] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. The part that invests in the world over all. The rest is in companies at home',
    from.omnOia2025,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    OMN: [0.3726086956521739, 0.0023337767509179486, 2025, 0.3726, 2025],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “GIC does not invest domestically”.',
    from.usIcs2025,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { SGP: [1, 0, 2025, 1, 2025] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. The least that is abroad by this rule',
    from.ifswfTls,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TLS: [0.95, 0, 2025, 0.95, 2025] }),
];
