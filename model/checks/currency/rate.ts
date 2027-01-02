import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const rate: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was read.',
  )
    .own()
    .of({
      'ABW AGO AND ARE ATG AZE BEN BFA BHR BHS BIH BLR BLZ BRB BTN CAF CIV CMR COG COM CPV CUW DJI DMA ECU ERI FJI FSM GAB GMB GNB GNQ GRD GUY HND IRQ JOR KHM KIR KNA LCA LIE LSO MAC MDV MHL MLI MNE NAM NER NGA NIC NPL NRU OMN PAN PLW PNG QAT SEN SLE SLV SMR STP SWZ SXM TCD TGO TKM TLS TTO TUV VCT XKX':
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
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Standing facilities, 9 December 2026. One-week deposits rose from 4.75% to 5.00%.',
  )
    .own()
    .with(['saw', 'sawYear'], { BHR: [0.05, 2026] }),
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
    'researcher-1',
    '2026-12-31',
    'Between -1% and 100% a year. No second source read yet',
  )
    .own()
    .of({ 'GUM NCL PRI PYF': 'whole' }),
  check(
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'VDB Loi, August 2024 digest, p. 8. The rate rose to 9% on 1 September 2024. State Integrity reported the same rate on 15 October 2026.',
  )
    .own()
    .with(['saw', 'sawYear'], { MMR: [0.09, 2026] }),
  check(
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Dawn, 14 December 2026. Monetary policy decision to retain 12%.',
  )
    .own()
    .with(['saw', 'sawYear'], { PAK: [0.12, 2026] }),
  check(
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'WMC with TAP, 31 December 2026. Policy rate maintained at 7%.',
  )
    .own()
    .with(['saw', 'sawYear'], { TUN: [0.07, 2026] }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The press release raises the discount rate from 2% to 2.125% from 12月18日 (18 December), the same as the key indicators.',
    from.cbcTwPress,
  )
    .own()
    .with(['value', 'off'], { TWN: [0.02125, 0] }),
  check('range', 'agrees', 'researcher-3', '2026-12-30', 'Between 0 and 10%.')
    .own()
    .of({ TWN: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Between -1% and 100% a year. The bank itself is the only source that we have read',
  )
    .own()
    .of({ 'TZA UGA URY': 'whole' }),
];
