import { check, type Check } from '../../kit/check';

export const borrowingFromAbroad: readonly Check[] = [
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Checked the two instruments against the same year in nasa_10_f_bs and the bond residual against S2. All lenders together hold the two liabilities.',
  )
    .own()
    .with(['value', 'off'], {
      AUT: [0.23925726670877276, 0],
      BEL: [0.34990976422714776, 0],
      BGR: [0.29489977667875195, 0],
      CYP: [0.5668164985254953, 0],
      DEU: [0.297698130129235, 0],
      DNK: [0.25706639897052475, 0],
      ESP: [0.3014098983092478, 0],
      EST: [0.26210294780384574, 0],
      FIN: [0.293761970931761, 0],
      FRA: [0.2001384602622828, 0],
      GRC: [0.31259596063776013, 0],
      HRV: [0.30878773974876467, 0],
      HUN: [0.3583390959299789, 0],
      ITA: [0.23604675689520493, 0],
      LTU: [0.20128460940278625, 0],
      LUX: [0.4549628095058729, 0],
      LVA: [0.2630181887649939, 0],
      MLT: [0.0933968404236435, 0],
      NLD: [0.3502957596033697, 0],
      POL: [0.3812546446395694, 0],
      PRT: [0.27388571097369036, 0],
      ROU: [0.43615762854460244, 0],
      SVK: [0.30064262745609704, 0],
      SVN: [0.29449429911213726, 0],
      SWE: [0.2801317657188886, 0],
    }),
];
