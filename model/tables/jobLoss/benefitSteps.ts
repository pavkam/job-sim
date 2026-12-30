/** Unemployment benefits as a share of earlier pay, from each month in which that share changes. */
import { modelled, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'm1',
  'm6',
  'm7',
  'm8',
  'm9',
  'm10',
  'm11',
  'm12',
  'm13',
  'm14',
  'm15',
  'm16',
  'm17',
  'm18',
  'm19',
  'm20',
  'm21',
  'm22',
  'm23',
  'm24',
  'm25',
] as const;

export const benefitSteps = {
  ITA: modelled(
    share(
      row(columns)([
        0.61, 0.6, 0.58, 0.57, 0.56, 0.54, 0.53, 0.52, 0.51, 0.5, 0.48, 0.47, 0.45, 0.44, 0.42,
        0.41, 0.39, 0.37, 0.31, 0.29, 0,
      ]),
    ),
    from.oecdNrr.at(
      words(
        'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ',
        {
          m1: '1',
          m6: '6',
          m7: '7',
          m8: '8',
          m9: '9',
          m10: '10',
          m11: '11',
          m12: '12',
          m13: '13',
          m14: '14',
          m15: '15',
          m16: '16',
          m17: '17',
          m18: '18',
          m19: '19',
          m20: '20',
          m21: '21',
          m22: '22',
          m23: '23',
          m24: '24',
          m25: '25',
        },
      ),
      2025,
    ),
    method.benefitStepsOecd,
  ),
} satisfies ByCountry;
