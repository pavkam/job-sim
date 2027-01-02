import { test, expect } from 'vitest';
import { coverage, observation, surveys, workplaceSurvey } from '../data/lib/workplace-bands.mjs';

// Count people here and interpret the original file in thousands.
// Selected cells from ILOSTAT EMP_TEMP_SEX_ECO_EST_NB_A (CC BY 4.0).
const header = 'ref_area,source,time,sex,classif1,classif2,obs_value,obs_status';
const bands = ['S1', 'S2-4', 'S5-9', 'S10-19', 'S20-49', 'SGE50', 'X', 'TOTAL'];
const broad = ['S1-4', 'S5-49', 'SGE50', 'X', 'TOTAL'];
function activity(place: string, group: string, values: (number | string | null)[], wide = false) {
  return values.flatMap((value, i) => {
    if (value === null) {
      return [];
    }
    const kind = wide ? 'AGGREGATE' : 'DETAILS';
    const band = (wide ? broad : bands)[i];
    const flag = typeof value === 'string' ? 'U' : '';
    const quantity = value === '' ? '' : String(Number(value) / 1000);
    return [
      `${place},BA:13,2024,SEX_T,ECO_AGGREGATE_${group},EST_${kind}_${band},${quantity},${flag}`,
    ];
  });
}
test('a zero, a missing line, an empty cell and an unreliable count have distinct meanings', () => {
  expect(observation('0')).toMatchObject({ state: 'reported', people: 0 });
  expect(observation()).toEqual({ state: 'absent' });
  expect(observation('', 'U')).toEqual({ state: 'blank', flag: 'U' });
  expect(observation('1.234', 'U')).toEqual({ state: 'flagged', flag: 'U', people: 1234 });
  expect(() => observation('invalid')).toThrow();
});
test('Lesotho BA:13 falls back to the broad counts even when the detailed totals agree', () => {
  const rows = [
    header,
    ...activity('LSO', 'MAN', [21120, 4186, null, 2079, 1660, 3194, 31350, 63590]),
    ...activity('LSO', 'CON', [9517, 11664, null, 5726, 8904, 6743, 6494, 49047]),
    ...activity('LSO', 'MEL', [1372, 859, null, '281', '525', 935, 17853, 21826]),
    ...activity('LSO', 'MKT', [62354, 34492, null, 9797, 10710, 8532, 11300, 137185]),
    ...activity('LSO', 'MAN', [25306, 3740, 3194, 31350, 63590], true),
    ...activity('LSO', 'CON', [21181, 14629, 6743, 6494, 49047], true),
    ...activity('LSO', 'MEL', [2232, 806, 935, 17853, 21826], true),
    ...activity('LSO', 'MKT', [96846, 20507, 8532, 11300, 137185], true),
  ];
  expect(() => workplaceSurvey(rows.join('\n'))).toThrow(/No observed split/);
  // Represent the median donor by its totals in the two relevant bands.
  rows.push(...activity('TON', 'MAN', [0, 0, 2789, 4157, 0, 1]));
  const { choices, pool, median } = workplaceSurvey(rows.join('\n'));
  const item = choices.LSO!;
  expect(item.split).toBe(true);
  expect(item.part).toMatchObject({
    known: 204651,
    unknown: 66997,
    small: 145565,
    middle: 39682,
    large: 19404,
  });
  expect(Object.values(item.shares).map(x => Number(x.toPrecision(4)))).toEqual([
    0.7891, 0.116, 0.09482,
  ]);
  expect(item.range?.small).toEqual([145565 / 204651, 185247 / 204651]);
  expect(coverage(item, pool, median)).toContain(
    '10–19, 20–49 in mining and utilities as unreliable',
  );
});
test.each(['GNB', 'LBR', 'MDV', 'SWZ', 'TGO', 'WSM'])(
  '%s keeps other activities when just one lacks 5–9',
  iso => {
    const gap = iso === 'LBR' ? 'CON' : 'MEL';
    const absent = iso === 'MDV';
    const rows = ['MAN', 'CON', 'MEL', 'MKT'].flatMap(group =>
      activity(iso, group, [
        100,
        100,
        group === gap ? (absent ? null : '') : 50,
        20,
        10,
        5,
        0,
        285,
      ]),
    );
    const item = workplaceSurvey([header, ...rows].join('\n')).choices[iso]!;
    expect(item.split).toBe(false);
    expect(item.part.byActivity[gap]?.cells['S5-9']?.state).toBe(absent ? 'absent' : 'blank');
    expect(item.part.byActivity[gap]?.residual).toBe(50);
    expect(item.part.small).toBe(950);
    expect(item.part.known).toBe(1090);
  },
);
test('the unknown group stays blank in Suriname and Uganda and Korea retains a gap in its comparison', () => {
  const result = surveys(
    [
      header,
      ...activity('SUR', 'MEL', [4064, 7139, 4976, '', 16653], true),
      ...activity('UGA', 'MEL', [20283, 44631, 16452, '', 82723], true),
      ...activity('KOR', 'MEL', [null, '', '11669', '13052', 32747, 157961, 45561, 265247]),
    ].join('\n'),
  );
  expect(result.SUR?.[0]?.wide.byActivity.MEL?.residual).toBe(474);
  expect(result.UGA?.[0]?.wide.byActivity.MEL?.residual).toBe(1357);
  const korea = result.KOR?.[0]?.detailed.byActivity.MEL;
  expect(korea?.cells['S2-4']).toMatchObject({ state: 'blank', flag: 'U' });
  expect(korea?.residual).toBe(4257);
});
