import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const nobodyElseEarns: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'The same guess comes to 34.6% in the United States, where the count gives 31.9%',
  )
    .own()
    .of({ 'BRA IND': every(4) }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Rebuilt the ILO adjustment for a second earner with the two observed controls and US job mix.',
    from.iloHouseholdWork,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    BRA: {
      level1: [0.341, 0, 2024, 0.341, 2024],
      level2: [0.338, 0, 2024, 0.338, 2024],
      level3: [0.332, 0, 2024, 0.332, 2024],
      level4: [0.334, 0, 2024, 0.334, 2024],
    },
    IND: {
      level1: [0.377, 0, 2024, 0.377, 2024],
      level2: [0.375, 0, 2024, 0.375, 2024],
      level3: [0.368, 0, 2024, 0.368, 2024],
      level4: [0.37, 0, 2024, 0.37, 2024],
    },
  }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Couples of which one or both work add up to all people in couples who work',
  )
    .own()
    .of({ DEU: every(4) }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Eurostat 2025. All working adults as denominator. Mixed couples contribute one worker each, larger homes estimated separately.',
    from.eurostatLfstHomes,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    DEU: {
      level1: [0.348, 0, 2025, 0.348, 2025],
      level2: [0.345, 0, 2025, 0.345, 2025],
      level3: [0.339, 0, 2025, 0.339, 2025],
      level4: [0.341, 0, 2025, 0.341, 2025],
    },
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Nobody else publishes this. The money at the bank in the same files comes to $10,500 for the middle home that has any, and to $10,080 in the table of the Census Bureau for 2023',
  )
    .own()
    .of({ USA: every(4) }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'SIPP 2023 and 2024. Pooled person-month weights, positive earners aged 18–64 in work with named jobs. Every member earning counts.',
    from.censusSipp2024,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      level1: [0.321, 0, 2023, 0.321, 2023],
      level2: [0.319, 0, 2023, 0.319, 2023],
      level3: [0.313, 0, 2023, 0.313, 2023],
      level4: [0.315, 0, 2023, 0.315, 2023],
    },
  }),
];
