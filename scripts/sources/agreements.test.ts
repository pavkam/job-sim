import { expect, test } from 'vitest';
import { accessions, memberDate, pairYear } from '../data/lib/agreement-years.mjs';

test('later membership opinions do not add countries to the six founders', () => {
  const text =
    '01-07-2013 Croatia 01-01-2007 Bulgaria and Romania 01-05-2004 Czech Republic 01-01-1958 France European Commission Opinions Bulgaria Romania Croatia Czech Republic';
  const names = new Map([
    ['France', 'FRA'],
    ['Croatia', 'HRV'],
    ['Bulgaria', 'BGR'],
    ['Romania', 'ROU'],
  ]);
  expect(Object.fromEntries(accessions(text, names))).toEqual({
    FRA: 1958,
    CZE: 2004,
    HRV: 2013,
    BGR: 2007,
    ROU: 2007,
  });
});

test('provisional EEA application, retroactive Korean protocol and a later Andean partner', () => {
  const eea = 'european_economic_area';
  expect(memberDate('HRV', eea, 2013, 1994).year).toEqual(2014);
  expect(memberDate('BGR', eea, 2007, 1994).year).toEqual(2007);
  expect(memberDate('HRV', 'eu_korea', 2013, 2011).year).toEqual(2013);
  const bloc = memberDate('CZE', 'eu_colombia_ecuador_and_peru', 2004, 2013).year;
  expect(pairYear(bloc, 2013)).toEqual(2013);
  expect(pairYear(bloc, 2017)).toEqual(2017);
  expect(() => pairYear(bloc, Number.NaN)).toThrow();
});
