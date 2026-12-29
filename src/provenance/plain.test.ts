import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import type { EffectRecord, FactRecord, MethodRecord, SourceRecord } from '../contract';
import { effectNumber, sayEffect } from '../how/effects';
import { FEW, kindsOf, partName } from './groups';
import { originName, plainFormula, plainText, sourceName, UNREADABLE } from './plain';

/** `npm test` writes the data first. */
const read = (path: string) => JSON.parse(readFileSync(`public/data/${path}`, 'utf8')) as unknown;
const library = read('library.json') as {
  sources: Record<string, SourceRecord>;
  methods: Record<string, MethodRecord>;
};
const effects = read('effects.json') as EffectRecord[];
const wrong = (texts: readonly string[]) =>
  [...new Set(texts)].filter(text => UNREADABLE.test(text));

test('no source is named by its code, nor twice in one line', () => {
  const names = Object.values(library.sources).map(sourceName);
  expect(wrong(names)).toEqual([]);
  expect(
    names.filter(name => /\b[A-Z]{2,}\d*[._:][A-Z0-9]{2,}|::|dataflow|\(\)|, *$/.test(name)),
  ).toEqual([]);
  expect(sourceName(library.sources.wb_wdi_2!)).toBe('World Bank, World Development Indicators');
  expect(sourceName(library.sources.oecd_nrr!)).toBe('OECD, Net replacement rates in unemployment');
  expect(sourceName(library.sources.gruber_1994!)).toMatch(/^Jonathan Gruber/);
});

test('methods and effects are said without names of files or variables', () => {
  const methods = Object.values(library.methods);
  expect(wrong(methods.map(({ explanation }) => plainText(explanation)))).toEqual([]);
  expect(wrong(methods.map(({ formula }) => plainFormula(formula)))).toEqual([]);
  expect(wrong(effects.map(({ note }) => plainText(note)))).toEqual([]);
  expect(wrong(effects.map(effect => sayEffect([effect]).sentence))).toEqual([]);
});

test('what we worked out ourselves says how, and the world is not filled from similar countries', () => {
  const { sources, methods } = library;
  const namesIn = (iso3: string) => {
    const records = Object.values(
      read(`records/${iso3}.json`) as Record<
        string,
        { source?: string; method?: string; locator: string }
      >,
    );
    return new Set(
      records
        .filter(({ source }) => source === 'ours_fill')
        .map(({ source, method, locator }) =>
          originName({ source: sources[source!]!, method: methods[method!]!, locator }),
        ),
    );
  };
  const world = namesIn('WLD');
  expect(world).toContain(plainText(methods.m_world_weighted!.title));
  expect([...world].filter(name => name!.includes('similar'))).toEqual([]);
  expect(namesIn('AGO')).toContain(plainText(methods.m_fill_median!.title));
});

test('the notes and checks of every record are said in words', () => {
  type Noted = Record<string, { note?: string; checks?: readonly { note: string }[] }>;
  const files = [
    ...readdirSync('public/data/records').map(name => `records/${name}`),
    'episodes.json',
  ];
  const said = files.flatMap(name => {
    return Object.values(read(name) as Noted).flatMap(({ note = '', checks = [] }) => [
      note,
      ...checks.map(check => check.note),
    ]);
  });
  expect(said.length).toBeGreaterThan(10_000);
  expect(wrong([...new Set(said)].map(plainText))).toEqual([]);
}, 30_000);

test('what is said stays a sentence', () => {
  expect(plainText('Our judgement, awaiting a study.')).toBe('Our judgement.');
  expect(plainText('Estimated by method m_fill_median; it fills a gap.')).toBe(
    'Estimated; it fills a gap.',
  );
  expect(plainText('Kept. The rate is data/facts/society.csv job_finding_rate.')).toBe('Kept.');
  expect(effectNumber('crime_involvement', 1)).toBe('1 person');
});

test('many records of one kind become one entry that says how many and from where', () => {
  const record = (category: string, over: Partial<FactRecord> = {}) =>
    ({
      iso3: 'USA',
      key: `employment_by_group:${category}`,
      indicator: 'employment_by_group',
      category,
      label: `Share of jobs, ${category}`,
      value: 0.1,
      unit: 'share',
      year: 2025,
      quality: 'measured',
      source: library.sources.wb_wdi_2,
      locator: '',
      checks: [],
      note: '',
      ...over,
    }) as unknown as FactRecord;
  const [kind, ...others] = kindsOf([
    record('care'),
    record('office', { quality: 'estimated' }),
    record('services', { year: 2022 }),
    record('farming'),
  ]);
  expect(others).toEqual([]);
  expect(kind!.records.length).toBeGreaterThan(FEW);
  expect(kind!.line).toBe(
    '4 numbers, 1 our estimates, World Bank, World Development Indicators, 2022 to 2025',
  );
  expect(partName({ ...kind!, indicator: '', name: 'Share of jobs' }, kind!.records[0]!)).toBe(
    'care',
  );
});
