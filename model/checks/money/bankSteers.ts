import { check, type Check } from '../../kit/check';

export const bankSteers: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Every row and column of the table adds up to its printed count',
  )
    .own()
    .of({
      'AFG AGO ARG AZE BDI BGD BLR BOL CHN COD DZA ETH GIN GMB HTI KGZ LAO LBR MDG MMR MOZ MRT MWI NGA PAK PNG RWA SDN SLB SLE SOM SSD SUR SYC TJK TON TUN VEN VUT WSM YEM ZWE':
        'whole',
    }),
];
