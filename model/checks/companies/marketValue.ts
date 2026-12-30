import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const marketValue: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 0 and 20 times GDP; Hong Kong, where many companies from mainland China are listed, is the highest at about 14 times',
  )
    .own()
    .of({
      'ARE ARG ARM AUS AUT AZE BEL BGD BGR BHR BLR BMU BRA BRB BWA CAN CHE CHL CHN CIV COL CRI CYM CYP CZE DEU DZA EGY ESP FRA GBR GHA GRC HKG HRV HUN IDN IRL IRN ISR JAM JOR JPN KAZ KEN KOR KWT LBN LKA LUX MAR MEX MLT MUS MYS NAM NGA NLD NOR NZL OMN PAK PAN PER PHL PNG POL PRT PSE QAT ROU RUS RWA SAU SGP SVN SYC THA TUN TUR TZA UKR USA UZB VNM WLD ZAF ZMB':
        'whole',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The exchanges themselves are the only publisher; no independent count was opened',
  )
    .own()
    .of({
      'ARE ARG ARM AUS AUT AZE BEL BGD BGR BHR BLR BMU BRA BRB BWA CAN CHE CHL CHN CIV COL CRI CYM CYP CZE DEU DZA EGY ESP FRA GBR GHA GRC HKG HRV HUN IDN IRL IRN ISR JAM JOR JPN KAZ KEN KOR KWT LBN LKA LUX MAR MEX MLT MUS MYS NAM NGA NLD NOR NZL OMN PAK PAN PER PHL PNG POL PRT PSE QAT ROU RUS RWA SAU SGP SVN SYC THA TUN TUR TZA UKR USA UZB VNM WLD ZAF ZMB':
        'whole',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'WDI CM.MKT.LCAP.GD.ZS 2025 is 270%, twice the NSE ratio: the World Federation of Exchanges counts both exchanges, NSE and BSE, which list mostly the same companies',
    from.worldBank,
  )
    .own()
    .with(['value', 'off'], { IND: [2.70138, -50] }),
];
