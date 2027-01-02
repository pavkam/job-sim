import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const mixWeights: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The weights add up to the whole. No second source read yet',
  )
    .own()
    .of({ 'BWA MAR': every(2) }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the shares again: “50:50 South African rand and IMF Special Drawing Rights”. They add up to one',
    from.bobReview202608,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    BWA: { XDR: [0.5, 0, 2026, 0.5, 2026], ZAR: [0.5, 0, 2026, 0.5, 2026] },
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the shares again: “à hauteur respectivement de 60% et 40%”. They add up to one',
    from.bkamRegime,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    MAR: { EUR: [0.6, 0, 2026, 0.6, 2026], USD: [0.4, 0, 2026, 0.4, 2026] },
  }),
];
