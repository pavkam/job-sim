/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const size = measures('people', from.worldBank, 'SP.POP.TOTL', { error: noneKnown });
export const ages = measures(
  'share',
  from.worldBank,
  { '0_14': 'SP.POP.0014.TO.ZS', '15_64': 'SP.POP.1564.TO.ZS', '65_plus': 'SP.POP.65UP.TO.ZS' },
  { error: noneKnown },
);
export const netMigration = models(
  'a year',
  from.wbNetMigration,
  'World Bank SM.POP.NETM over SP.POP.TOTL, mean of 2015-{year} (10 years)',
  { error: noneKnown, note: note.netMigrationRate, method: method.netMigrationRate },
);
export const middleAgeOfAdults = models(
  'years',
  from.unWpp2024Ages,
  'World Population Prospects 2024, medium variant, {year}, both sexes: PopulationByAge5GroupSex',
  { error: noneKnown, note: note.adultMiddleAge, method: method.lifeYears },
);
export const yearsLeftAtMiddleAge = models(
  'years',
  from.unWpp2024Ages,
  'World Population Prospects 2024, medium variant, {year}, both sexes: life expectancy at exact age, between the two nearest fifth birthdays',
  { error: noneKnown, note: note.yearsLeftAtMiddleAge, method: method.lifeYears },
);
export const yearsOfLife = models(
  'years',
  from.wbWdiLifeExpectancy,
  'World Bank WDI indicator SP.DYN.LE00.IN',
  { error: noneKnown, note: note.lifeExpectancy },
);
export const suicides = models(
  'per 100,000',
  from.wbWdiSuicide,
  'World Bank WDI indicator SH.STA.SUIC.P5',
  { error: noneKnown, note: note.suicideRate4 },
);
export const beliefs = models(
  'share',
  from.ciaFactbook2026,
  'The World Factbook, edition of January 2026, north-america/us, People and Society: Religions',
  {
    error: noneKnown,
    note: 'The Factbook lists: Evangelical 55%, Roman Catholic 33.4%, none 10.1%, unspecified 1.5% ({year} est.). We add up the groups it names into seven.',
    method: method.religionFactbookGroups,
  },
);
export const cameFrom = models(
  'share',
  from.undesaIms2024,
  'International Migrant Stock {year}, Table 1, both sexes, mid-{year}, destination {code}, origin {cell}',
  {
    error: noneKnown,
    note: 'Share of the people born abroad who live here that were born in {cell}',
  },
);
export const girlsLostInFirstYear = models(
  'share',
  from.worldBankBirths,
  'World Bank API, SP.DYN.IMRT.FE.IN, {year}',
  { error: noneKnown, note: note.infantMortalityGirls },
);
export const boysLostInFirstYear = models(
  'share',
  from.worldBankBirths,
  'World Bank API, SP.DYN.IMRT.MA.IN, {year}',
  { error: noneKnown, note: note.infantMortalityBoys },
);
export const births = models(
  'share',
  from.worldBankBirths,
  'World Bank API, SP.DYN.CBRT.IN, {year}',
  { error: noneKnown, note: note.birthRate },
);
export const boysPerGirl = models(
  'ratio',
  from.worldBankBirths,
  'World Bank API, SP.POP.BRTH.MF, {year}',
  { error: noneKnown, note: note.sexRatioAtBirth },
);
