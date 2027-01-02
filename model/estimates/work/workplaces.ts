/** People at work outside farming and the state, by how many work in the same company or place. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.iloWorkplaceSize,
  'EMP_TEMP_SEX_ECO_EST_NB, BA:150, making, building, mines and power, and market services, {year}',
  {
    error: noneKnown,
    note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 4,210,769 in places with 1–4 people, 1,637,581 with 5–49 and 1,322,434 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 58.72% and 81.56%, and 10–49 between 0% and 22.84%. We exclude 1,445,781 with unknown size. The shares cover 7,170,784 with a known size.',
    method: method.workplaceSizeSplit,
  },
);

export const workplaces = {
  ARG: list.of({ middle: 0.1367, small: 0.6789 }, 2025).between(
    {
      middle: { low: 0, high: 0.2283684740748013 },
      small: { low: 0.5872118027819552, high: 0.8155802768567565 },
    },
    'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
  ),
  ARM: list
    .of({ middle: 0.1877, small: 0.5107 }, 2017, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:867, making, building, mines and power, and market services, 2017',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 126,964 in places with 1–4 people, 103,497 with 5–49 and 99,508 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 38.48% and 69.84%, and 10–49 between 0% and 31.37%. We exclude 72,437 with unknown size. The shares cover 329,969 with a known size. ILO flags 1–4 in mining and utilities as unreliable (U).',
    })
    .between(
      {
        middle: { low: 0, high: 0.3136567374510939 },
        small: { low: 0.3847755395203792, high: 0.698432276971473 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  IRN: list
    .of({ middle: 0.1209, small: 0.8158 }, 2024, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:675, making, building, mines and power, and market services, 2024',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 11,841,852 in places with 1–4 people, 3,256,332 with 5–49 and 1,020,716 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 73.47% and 93.67%, and 10–49 between 0% and 20.20%. We exclude 851,586 with unknown size. The shares cover 16,118,900 with a known size.',
    })
    .between(
      {
        middle: { low: 0, high: 0.20201949264527977 },
        small: { low: 0.734656335109716, high: 0.9366758277549957 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  JAM: list
    .of({ middle: 0.1879, small: 0.5867 }, 2024, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:65, making, building, mines and power, and market services, 2024',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 386,818 in places with 1–4 people, 263,598 with 5–49 and 189,309 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 46.06% and 77.46%, and 10–49 between 0% and 31.39%. We exclude 61,319 with unknown size. The shares cover 839,725 with a known size.',
    })
    .between(
      {
        middle: { low: 0, high: 0.3139099109827622 },
        small: { low: 0.46064842656822175, high: 0.7745583375509839 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  KGZ: list
    .of({ middle: 0.2741, small: 0.6547 }, 2023, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:496, making, building, mines and power, and market services, 2023',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 757,069 in places with 1–4 people, 736,440 with 5–49 and 114,427 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 47.08% and 92.88%, and 10–49 between 0% and 45.80%.',
    })
    .between(
      {
        middle: { low: 0, high: 0.4580033036140742 },
        small: { low: 0.47083279434007325, high: 0.9288360979541475 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  LAO: list
    .of({ middle: 0.1421, small: 0.7896 }, 2022, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:6651, making, building, mines and power, and market services, 2022',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 434,022 in places with 1–4 people, 148,460 with 5–49 and 42,694 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 69.42% and 93.17%, and 10–49 between 0% and 23.75%. We exclude 66,595 with unknown size. The shares cover 625,176 with a known size. ILO flags 50 or more in manufacturing as unreliable (U). ILO flags 50 or more in construction as unreliable (U). ILO flags 50 or more in mining and utilities as unreliable (U).',
    })
    .between(
      {
        middle: { low: 0, high: 0.23746912869335995 },
        small: { low: 0.6942397020998887, high: 0.9317088307932486 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  LSO: list
    .of({ middle: 0.116, small: 0.7891 }, 2024, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:13, making, building, mines and power, and market services, 2024',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 145,565 in places with 1–4 people, 39,682 with 5–49 and 19,404 with 50 or more. Only the large share is observed. All four activities lack the 5–9 count. The earlier 71.13% used only 1–4 for the smallest band. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 71.13% and 90.52%, and 10–49 between 0% and 19.39%. We exclude 66,997 with unknown size. The shares cover 204,651 with a known size. ILO flags 10–19, 20–49 in mining and utilities as unreliable (U).',
    })
    .between(
      {
        middle: { low: 0, high: 0.19390083605748323 },
        small: { low: 0.7112840885214341, high: 0.9051849245789173 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  NAM: list
    .of({ middle: 0.328, small: 0.4745 }, 2016, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:1468, making, building, mines and power, and market services, 2016',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 63,705 in places with 1–4 people, 137,232 with 5–49 and 49,460 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 25.44% and 80.25%, and 10–49 between 0% and 54.81%. We exclude 82,204 with unknown size. The shares cover 250,397 with a known size.',
    })
    .between(
      {
        middle: { low: 0, high: 0.5480576843971773 },
        small: { low: 0.2544159874119898, high: 0.8024736718091671 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  NCL: list
    .of({ middle: 0.2377, small: 0.4504 }, 2020, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:15961, making, building, mines and power, and market services, 2020',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 11,857 in places with 1–4 people, 16,190 with 5–49 and 12,713 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 29.09% and 68.81%, and 10–49 between 0% and 39.72%. We exclude 2,051 with unknown size. The shares cover 40,760 with a known size. ILO flags unknown size in manufacturing as unreliable (U). ILO flags unknown size in construction as unreliable (U). ILO flags 1–4, unknown size in mining and utilities as unreliable (U).',
    })
    .between(
      {
        middle: { low: 0, high: 0.39720314033366044 },
        small: { low: 0.29089793915603535, high: 0.6881010794896958 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  SUR: list
    .of({ middle: 0.2719, small: 0.5126 }, 2022, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BB:15691, making, building, mines and power, and market services, 2022',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 43,355 in places with 1–4 people, 59,651 with 5–49 and 28,307 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 33.02% and 78.44%, and 10–49 between 0% and 45.43%. We exclude 6,558 with unknown size. The shares cover 131,313 with a known size. ILO flags 50 or more in construction as unreliable (U). In mining and utilities the total differs from the counts shown by 474 people and the unknown group is blank. We leave that difference unassigned.',
    })
    .between(
      {
        middle: { low: 0, high: 0.45426576195806967 },
        small: { low: 0.3301653301653302, high: 0.7844310921233998 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
  UGA: list
    .of({ middle: 0.1211, small: 0.8242 }, 2021, {
      at: 'EMP_TEMP_SEX_ECO_EST_NB, BA:13047, making, building, mines and power, and market services, 2021',
      note: 'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small. Reported counts are 3,668,450 in places with 1–4 people, 998,646 with 5–49 and 270,185 with 50 or more. Only the large share is observed. We allocate 40.15% of the middle group to 5–9, the median of 77 surveys. Allocating none or all puts the 1–9 share between 74.30% and 94.53%, and 10–49 between 0% and 20.23%. We exclude 60,257 with unknown size. The shares cover 4,937,281 with a known size. ILO flags unknown size in manufacturing as unreliable (U). In mining and utilities the total differs from the counts shown by 1,357 people and the unknown group is blank. We leave that difference unassigned.',
    })
    .between(
      {
        middle: { low: 0, high: 0.2022663891319939 },
        small: { low: 0.7430101709827737, high: 0.9452765601147676 },
      },
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
    ),
} satisfies ByCountry;
