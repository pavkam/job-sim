/** People at work outside farming and the state, by how many work in the same company or place. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.iloWorkplaceSize,
  'EMP_TEMP_SEX_ECO_EST_NB, BA:150, making, building, mines and power, and market services, {year}',
  { error: noneKnown, note: note.peopleByWorkplaceSize4, method: method.workplaceSizeSplit },
);

export const workplaces = {
  ARG: list.of({ small: 0.6789, middle: 0.1367 }, 2025),
  ARM: list.of({ small: 0.5107, middle: 0.1877 }, 2017, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:867, making, building, mines and power, and market services, 2017',
  }),
  IRN: list.of({ small: 0.8158, middle: 0.1209 }, 2024, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:675, making, building, mines and power, and market services, 2024',
  }),
  JAM: list.of({ small: 0.5867, middle: 0.1879 }, 2024, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:65, making, building, mines and power, and market services, 2024',
  }),
  KGZ: list.of({ small: 0.6547, middle: 0.2741 }, 2023, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:496, making, building, mines and power, and market services, 2023',
  }),
  LAO: list.of({ small: 0.7896, middle: 0.1421 }, 2022, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:6651, making, building, mines and power, and market services, 2022',
  }),
  NAM: list.of({ small: 0.4745, middle: 0.328 }, 2016, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1468, making, building, mines and power, and market services, 2016',
  }),
  NCL: list.of({ small: 0.4504, middle: 0.2377 }, 2020, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:15961, making, building, mines and power, and market services, 2020',
  }),
  SUR: list.of({ small: 0.5126, middle: 0.2719 }, 2022, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BB:15691, making, building, mines and power, and market services, 2022',
  }),
  UGA: list.of({ small: 0.8242, middle: 0.1211 }, 2021, {
    at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:13047, making, building, mines and power, and market services, 2021',
  }),
} satisfies ByCountry;
