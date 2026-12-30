import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const rate: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The IMF has no value of 2024 or later',
    from.imfMfsIrLoans,
  )
    .own()
    .of({ 'BDI DZA ETH GIN LAO MMR MOZ PAK SLB TJK TUN': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The IMF files the Bank Rate, another rate',
    from.imfMfsIrLoans,
  )
    .own()
    .with(['value', 'off', 'year'], { BGD: [0.04, 137.5, 2026] }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    "We found no rate that programs can read on the central bank's own page",
  )
    .own()
    .of({ 'BOL MWI RWA VUT': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The IMF has {a}-M{b}; the central bank changed it since',
    from.imfMfsIrLoans,
  )
    .own()
    .with(['value', 'off', 'year', 'a', 'b'], {
      COD: [0.135, -7.41, 2026, 2026, '06'],
      KGZ: [0.09, 33.33, 2024, 2024, 11],
    }),
  check(
    'range',
    'no_second_source',
    'model-architect-2',
    '2026-12-29',
    'Between -1% and 100% a year; compared with no second source yet',
  ).of({
    'ARG AUS AUT BEL BGR BRA CAN CHE CHL CHN COL CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HKG HRV HUN IDN IND IRL ISL ISR ITA JPN KOR KWT LTU LUX LVA MAR MEX MKD MLT MYS NLD NOR NZL PER PHL POL PRT ROU RUS SAU SRB SVK SVN SWE THA TUR USA ZAF':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was read.',
  ).of({
    'AGO AZE BHS BLR BLZ CPV FJI GMB GUY HND JOR NGA NPL PNG QAT SLE STP TTO ATG DMA GRD KNA LCA VCT MDV SWZ NAM BEN BFA CAF CIV CMR COG GAB GNB GNQ MLI NER SEN TCD TGO ARE BHR ABW AND BIH BRB BTN COM CUW DJI ECU ERI FSM IRQ KHM KIR LIE LSO MAC MHL MNE NIC NRU OMN PAN PLW SLV SMR SXM TKM TLS TUV XKX':
      'whole',
  }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'Between -1% and 100% a year; no second source read yet',
  )
    .own()
    .of({ 'ALB ARM CRI DOM EGY GEO GHA GTM JAM KAZ KEN LKA MDA MNG MUS UKR UZB': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The press release raises the discount rate from 2% to 2.125% from 12月18日 (18 December), the same as the key indicators.',
    from.cbcTwPress,
  ).with(['value', 'off'], { TWN: [0.02125, 0] }),
  check('range', 'agrees', 'researcher-3', '2026-12-30', 'Between 0 and 10%.').of({ TWN: 'whole' }),
];
