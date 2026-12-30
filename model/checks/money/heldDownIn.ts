import { check, every, type Check } from '../../kit/check';

export const heldDownIn: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The rate of the bank was near zero in every month between, by the list of the Bank for International Settlements',
  )
    .own()
    .of({ 'CHE CZE ISR JPN': every(2) }),
];
