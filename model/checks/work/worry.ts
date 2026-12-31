import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const worry: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Last 12 months of question 7 in the Commission file; difference in points of the balance',
    from.ecfinConsumerSurvey,
  )
    .own()
    .with(['value', 'off'], {
      AUT: [0.405, 0],
      BEL: [0.067, 0],
      BGR: [0.236, 0],
      CYP: [0.164, 0],
      CZE: [0.207, 0],
      DEU: [0.373, 0],
      DNK: [0.182, 0],
      ESP: [0.2, 0],
      EST: [0.411, 0],
      FIN: [0.226, 0],
      FRA: [0.343, 0],
      GRC: [0.195, 0],
      HRV: [0.036, 0],
      HUN: [0.203, 0],
      IRL: [0.246, 0],
      ITA: [0.175, 0],
      LTU: [0.204, 0],
      LUX: [0.348, 0],
      LVA: [0.157, 0],
      MLT: [0.047, 0],
      NLD: [0.212, 0],
      POL: [0.239, 0],
      PRT: [0.247, 0],
      ROU: [0.569, 0],
      SVK: [0.316, 0],
      SVN: [0.22, 0],
      SWE: [0.12, 0],
    }),
];
