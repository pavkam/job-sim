import { describe, expect, it } from 'vitest';
import file from './marked.json' with { type: 'json' };
import {
  breakOf,
  coverageLost,
  type Edition,
  editionsFor,
  editionsOf,
  markOf,
  usable,
} from './surveys.ts';

const marked = file.marked as unknown as (Edition & { lost?: number; before?: Edition })[];
const refused = file.refused as unknown as Edition[];
const of = (iso3: string) => marked.find(one => one.iso3 === iso3)!;
const row = (source: string, time: string, classif1: string, obs_value: string, rest = {}) => ({
  ref_area: 'MDG',
  source,
  time,
  classif1: `HHT_AGGREGATE_${classif1}`,
  obs_value,
  obs_status: '',
  ...rest,
});

describe('the household surveys of the ILO', () => {
  it('stay apart by survey and year, and keep the mark of the ILO', () => {
    const all = editionsOf(
      [
        row('BA:7423', '2015', 'L', '444.483'),
        row('BX:220', '2022', 'L', '2.598', { obs_status: 'U' }),
      ],
      [
        row('BX:220', '2022', 'L', '51.347', {
          sex: 'SEX_T',
          classif2: 'CHL_AGET6_TOTAL',
          obs_status: 'U',
        }),
        row('BX:220', '2022', 'L', '', {
          sex: 'SEX_F',
          classif2: 'CHL_AGET6_TOTAL',
          obs_status: 'U',
        }),
      ],
    );
    expect(all.map(({ survey, year }) => `${survey} ${year}`)).toEqual([
      'BA:7423 2015',
      'BX:220 2022',
    ]);
    expect(all[1]!.people.L).toEqual({ value: 2.598, status: 'U' });
    expect(markOf(all[1]!.people.L)).toContain('unreliable');
    expect(markOf(all[0]!.people.L)).toBe('');
    // The ILO withheld it, so it stays a gap, also where an older survey has it.
    expect(Object.keys(all[1]!.atWork)).toEqual(['all|L']);
  });

  it('say that the newest one of Madagascar stands for 88% fewer people than the one before', () => {
    const { lost, before, ...now } = of('MDG');
    expect([now.survey, now.year, before!.survey, before!.year]).toEqual([
      'BX:220',
      2022,
      'BA:7423',
      2015,
    ]);
    expect([now, before!].map(({ people }) => people.TOTAL!.value)).toEqual([795.024, 6527.011]);
    expect(100 * coverageLost(now, before!)).toBeCloseTo(87.8, 1);
    expect(lost).toBe(0.878);
    expect(breakOf(now, before)).toContain('795,024 people');
    expect([now.people.L!.status, now.atWork['all|L']!.status]).toEqual(['U', 'U']);
    expect([now.atWork['women|L'], now.atWork['men|L']]).toEqual([undefined, undefined]);
  });

  it('give the older survey of Madagascar whole, for a comparison of 2015', () => {
    const { people, atWork } = of('MDG').before!;
    const percent = (share: number): string => (100 * share).toFixed(2);
    expect([people.K, people.L].map(one => percent(one!.value / people.TOTAL!.value))).toEqual([
      '57.70',
      '6.81',
    ]);
    expect(
      ['women|K', 'men|K', 'women|L', 'men|L'].map(key => percent(atWork[key]!.value)),
    ).toEqual(['91.09', '99.33', '96.34', '99.27']);
  });

  it('refuse the surveys of Finland and Norway', () => {
    expect(refused.map(({ iso3, survey, year }) => [iso3, survey, year])).toEqual([
      ['FIN', 'BA:2486', 2020],
      ['NOR', 'BA:2250', 2024],
    ]);
    for (const one of refused) {
      expect(usable(one), one.iso3).toBe(false);
      expect(editionsFor([one], one.iso3), one.iso3).toEqual({});
    }
  });

  it('mark the nine countries whose newest edition lost more than half of its people', () => {
    expect(marked.filter(({ lost }) => lost).map(({ iso3, lost }) => [iso3, lost])).toEqual([
      ['BWA', 0.838],
      ['GTM', 0.85],
      ['GUY', 0.58],
      ['KEN', 0.911],
      ['LTU', 0.846],
      ['MDG', 0.878],
      ['POL', 0.75],
      ['RWA', 0.822],
      ['TUN', 0.997],
    ]);
    expect(breakOf(of('AFG'), undefined)).toBe('');
  });
});
