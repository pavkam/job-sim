import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const mayLeave: readonly Check[] = [
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'The report is older than the notice and speaks of a lack of foreign money. Both hold money back',
    from.usStateClimateAgo,
  )
    .own()
    .with(['year'], { AGO: { limit: [2025] } }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'This report is the only text that we have read',
  )
    .own()
    .of({
      'AZE GMB HTI KGZ SLE': 'free',
      'BDI BOL GIN LAO MRT MWI TJK': 'rationed',
      'BGD MMR TUN WSM': 'permit',
      'PNG RWA': 'limit',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The report says that people need the approval of the State Administration of Foreign Exchange',
    from.usStateClimateChn,
  )
    .own()
    .with(['year'], { CHN: { permit: [2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'The report sees no ban on investing abroad, but says that the way to foreign money is a barrier. The rule itself asks for an approval',
    from.usStateClimateDza,
  )
    .own()
    .with(['year'], { DZA: { permit: [2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The report names the same sum',
    from.usStateClimateMoz,
  )
    .own()
    .with(['year'], { MOZ: { limit: [2025] } }),
];
