import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import type { ComparedFigure, CrisisComparison, EffectRecord } from '../contract';
import { behindEffect, groupEffects, isOurs, sayEffect } from './effects';
import {
  behindJobs,
  behindReal,
  comparedNumber,
  comparedOf,
  modelNumber,
  placeOn,
  realBySeconds,
  rowsOf,
  scaleOf,
  verdictsOf,
} from './compared';
import { BOXES, LINKS, LOOP, SENTENCES } from './model';

const FOLDER = 'data/effects';
const ids = new Set(
  readdirSync(FOLDER)
    .filter(name => name.endsWith('.csv'))
    .flatMap(name => readFileSync(`${FOLDER}/${name}`, 'utf8').split('\n').slice(1))
    .map(line => /^[a-z0-9_]+(?=,)/.exec(line)?.[0])
    .filter(id => id !== undefined),
);

const effect = (over: Partial<EffectRecord>): EffectRecord => ({
  id: 'consumption_drop_no_income',
  cause: 'job_loss',
  outcome: 'consumption',
  form: 'share',
  default: 0.22,
  low: 0.21,
  high: 0.3,
  unit: '',
  lagMonths: 0,
  appliesTo: 'USA',
  sources: [],
  locator: '',
  confidence: 'medium',
  note: '',
  ...over,
});

test('the picture only names effects, boxes and links that exist', () => {
  const boxes = new Set<string>(BOXES.map(({ id }) => id));
  const links = new Set(LINKS.map(({ id }) => id));
  LINKS.forEach(link => {
    expect(boxes.has(link.from) && boxes.has(link.to), link.id).toBe(true);
    link.effects.forEach(id => expect(ids.has(id), id).toBe(true));
  });
  SENTENCES.forEach(sentence => {
    expect(sentence.links).toContain(sentence.main);
    sentence.links.forEach(id => expect(links.has(id), id).toBe(true));
  });
  expect(new Set(SENTENCES.flatMap(sentence => sentence.links))).toEqual(links);
});

test('the loop comes back to where it began', () => {
  const loop = LOOP.map(id => LINKS.find(link => link.id === id)!);
  loop.forEach((link, index) => expect(link.to).toBe(loop[(index + 1) % loop.length]!.from));
});

test('every effect is said in a sentence, none by its code', () => {
  [...ids].forEach(id => {
    const { sentence } = sayEffect([effect({ id, cause: 'a_b', outcome: 'c_d' })]);
    expect(sentence.startsWith('How far') && id !== 'reemployment_duration_decay', id).toBe(false);
    // "rises by 1.4 points points"
    expect(sentence).not.toMatch(/\b(\w+) \1\b/);
  });
});

test('a sentence holds the number that is used, and the range beside it', () => {
  expect(sayEffect([effect({})])).toMatchObject({
    sentence: 'People without pay spend 22% less.',
    range: '21% to 30%',
    ours: false,
  });
  expect(
    sayEffect([effect({ id: 'wage_curve', default: -0.1, low: -0.07, high: -0.2 })]),
  ).toMatchObject({
    sentence: 'Where unemployment rises by a tenth, pay falls by 1%.',
    range: '0.7% to 2%',
  });
  expect(
    sayEffect([
      effect({ id: 'mpc_by_band', default: 0.9, low: 0.7, high: 1 }),
      effect({ id: 'mpc_by_band', default: 0.4, low: 0.3, high: 0.5 }),
    ]),
  ).toMatchObject({
    sentence:
      'When people have less income, they spend less too, by 40% to 90% of what they lost. The poor more, the rich less.',
    range: '30% to 100%',
  });
});

test('a range says its unit once', () => {
  const ill = effect({ id: 'illness_after_job_loss', default: 1.5, low: 1.24, high: 2 });
  expect(sayEffect([ill]).range).toBe('1.24 to 2 times');
});

test('our own rules are told apart by their source', () => {
  const source = { title: '', publisher: '', url: '', accessed: '', licence: '' };
  const own = effect({ id: 'jobs_per_sales', sources: [{ ...source, id: 'team_model' }] });
  expect(isOurs(own)).toBe(true);
  expect(isOurs(effect({ sources: [{ ...source, id: 'gruber_1994' }] }))).toBe(false);
  expect([...groupEffects([own, effect({}), effect({})]).keys()]).toEqual([
    'jobs_per_sales',
    'consumption_drop_no_income',
  ]);
});

const gdp = {
  id: 'gdp',
  name: 'GDP',
  kind: 'change',
  of: 'GDP in the first year',
  real: -0.26996,
  model: -0.1196,
  modelOutputKept: -0.0726,
  fitted: false,
  records: [],
} as const satisfies ComparedFigure;

test('a compared number says its direction and what it is a part of', () => {
  expect(comparedNumber('change', gdp.real)).toBe('−27');
  expect(comparedNumber('change', 0.0096)).toBe('+1.0');
  expect(comparedNumber('change', -0.0002)).toBe('0.0');
  expect(comparedNumber('level', 0.0925)).toBe('9.3');
  expect(modelNumber(gdp)).toBe('−12 to −7.3');
  expect(modelNumber({ ...gdp, model: 0.157, modelOutputKept: 0.148 })).toBe('+15 to +16');
  expect(modelNumber({ ...gdp, model: 0.0633, modelOutputKept: 0.06326 })).toBe('+6.3');
  expect(comparedOf(gdp)).toBe('in %');
  expect(comparedOf({ ...gdp, id: 'investment' })).toBe('in % of GDP in the first year');
  expect(comparedOf({ ...gdp, id: 'badLoans', of: 'all loans' })).toBe(
    'points, share of all loans',
  );
});

test('all crises share one scale, with zero on it', () => {
  const crisis = (real: number): CrisisComparison => ({
    iso3: 'GRC',
    name: 'Greece',
    from: 2008,
    to: 2013,
    jobs: -0.24,
    jobRecords: [],
    figures: [{ ...gdp, real }],
    ofToday: [],
  });
  const scale = scaleOf([crisis(-0.27), crisis(-0.02)], 'change');
  expect(placeOn(scale, 0)).toBeLessThan(100);
  expect(placeOn(scale, -0.27)).toBeGreaterThan(0);
  expect(scaleOf([crisis(-0.27)], 'level')).toEqual({ from: 0, to: 1 });
});

test('a figure that one country has no record of still has its row, whoever comes first', () => {
  const crisis = (...figures: ComparedFigure[]) => ({ figures }) as unknown as CrisisComparison;
  const loans: ComparedFigure = { ...gdp, id: 'badLoans', name: 'Loans not paid back' };
  const rows = [crisis(gdp), crisis(loans, gdp), crisis(gdp)];
  expect(rowsOf(rows, 'change').map(({ id }) => id)).toEqual(['badLoans', 'gdp']);
  expect(rowsOf(rows, 'level')).toEqual([]);
});

test('what fits follows from the numbers', () => {
  const crisis = (iso3: string, name: string, figures: readonly ComparedFigure[]) =>
    ({
      iso3,
      name,
      from: 2008,
      to: 2013,
      jobs: -0.05,
      jobRecords: [],
      figures,
      ofToday: [],
    }) as CrisisComparison;
  const inequality = {
    ...gdp,
    id: 'inequality',
    name: 'Inequality',
    of: 'the scale',
  } as unknown as ComparedFigure;
  const verdicts = verdictsOf([
    crisis('USA', 'United States', [
      { ...gdp, real: -0.025, model: -0.02, modelOutputKept: -0.012 },
      { ...inequality, real: -0.002, model: 0.004, modelOutputKept: 0.004 },
    ]),
    crisis('ESP', 'Spain', [
      { ...gdp, real: -0.09, model: -0.1, modelOutputKept: -0.06, fitted: true },
    ]),
    crisis('GRC', 'Greece', [{ ...gdp, real: undefined }]),
  ]);
  // The tester found both of these on the wrong side.
  expect(verdicts.map(({ text, fits }) => [fits, text])).toEqual([
    [
      false,
      'Inequality in the United States: really 0.2 points lower, in the model 0.4 points higher.',
    ],
    [false, 'GDP in the United States: really 2.5% lower, in the model 1.2 to 2.0% lower.'],
    [true, 'GDP in Spain: really 9.0% lower, in the model 6.0 to 10% lower.'],
  ]);
  expect(verdicts.map(({ isOpposite }) => isOpposite)).toEqual([true, false, false]);
  expect(verdicts.map(({ fitted }) => fitted)).toEqual([false, false, true]);
});

test('the sheet of a comparison says how the model came to its number, and brings the records', () => {
  const crisis = {
    iso3: 'GRC',
    name: 'Greece',
    from: 2008,
    to: 2013,
    jobs: -0.24,
    jobRecords: [],
    figures: [],
    ofToday: [],
  } as CrisisComparison;
  const { steps, what } = behindReal(crisis, { ...gdp, real: -0.27, fitted: true });
  expect(what).toMatch(
    /^From 2008 to 2013: 27% lower in reality, .* in the model\. The table writes this as −27 and /,
  );
  expect(steps[1]?.text).toContain('followed the real one up to 2013');
  expect(steps.at(-1)?.text).toContain('proves nothing');
  expect(behindJobs(crisis).what).toContain('In 2013, 24% fewer people had work');
});

test('the sheet of an effect holds all its bands', () => {
  const own = effect({ id: 'mpc_by_band' });
  const said = groupEffects([own, own]).get('mpc_by_band')!;
  expect(behindEffect(said, 'run').effects).toHaveLength(2);
  expect(behindEffect(said, 'none').what).toContain('doesn’t use it');
});

test('a second source that leads to another verdict is named beside it', () => {
  const record = (year: number, value: number, secondValue: number) =>
    ({
      indicator: 'gini',
      year,
      value,
      checks: [
        {
          check: 'second_source',
          secondValue,
          secondSource: { id: 'eurostat', publisher: 'Eurostat' },
        },
      ],
    }) as unknown as ComparedFigure['records'][number];
  const gini = (second: number, real = 0.025): ComparedFigure => ({
    ...gdp,
    id: 'gini',
    name: 'Inequality (Gini)',
    of: 'the scale from 0 (all equal) to 100',
    real,
    model: 0.032,
    modelOutputKept: 0.023,
    records: [record(2008, 0.336, 0.334), record(2013, 0.361, second)],
  });
  const verdict = (figure: ComparedFigure) =>
    verdictsOf([
      {
        iso3: 'GRC',
        name: 'Greece',
        from: 2008,
        to: 2013,
        figures: [figure],
      } as unknown as CrisisComparison,
    ])[0]!;
  expect(verdict(gini(0.344))).toMatchObject({
    fits: true,
    fitsSecond: false,
    other: 'Eurostat says 1.0 points higher. By that measure the model is too high.',
  });
  expect(verdict(gini(0.359))).toMatchObject({ fits: true, fitsSecond: true });
  expect(verdict(gini(0.359)).other).toBeUndefined();
  expect(verdict(gini(0.359, 0.01)).other).toBe(
    'Eurostat says 2.5 points higher. By that measure the model fits.',
  );
});

test('a second source counts only where it has both years, and every one of them has to fit', () => {
  const check = (id: string, publisher: string, secondValue?: number) => ({
    check: 'second_source',
    secondValue,
    secondSource: { id, publisher },
  });
  const crisis = { from: 2008, to: 2013 };
  const figure = (first: object[], last: object[]) =>
    ({
      ...gdp,
      records: [
        { indicator: 'gdp', year: 2008, value: 100, checks: first },
        { indicator: 'gdp', year: 2013, value: 73, checks: last },
      ],
    }) as unknown as ComparedFigure;
  const [eurostat, imf] = ['eurostat', 'imf'];
  // The IMF compared the growth of one year, so it has no value of its own.
  expect(
    realBySeconds(
      figure(
        [check(imf, 'International Monetary Fund'), check(eurostat, 'Eurostat', 100)],
        [check(imf, 'International Monetary Fund', 70), check(eurostat, 'Eurostat', 74)],
      ),
      crisis,
    ),
  ).toEqual([{ who: 'Eurostat', value: expect.closeTo(-0.26) as number }]);
  expect(
    realBySeconds(figure([check(imf, 'IMF', 100)], [check(eurostat, 'Eurostat', 74)]), crisis),
  ).toEqual([]);
});
