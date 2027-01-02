import { check, type Check } from '../../kit/check';

export const benefitPaidMonths: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Recalculated in the January 2027 insurance update. A different reader must check the result.',
  )
    .own()
    .of({
      'ARG BHR BRA CHL CHN COL CPV DZA EGY IDN IRN LAO OMN PHL RUS THA TUN UKR UZB VNM ZAF':
        'whole',
    }),
];
