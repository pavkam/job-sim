import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownTheirHome: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'SBT News from IBGE: 61.6% (47.7 million) owned and paid for in 2024, 6% (4.7 million) owned and still being paid',
  ).of({ BRA: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Agência Brasil, 22 August 2025, from the same PNAD Contínua release: owned and paid 61.6%, owned and still being paid 6%, rented 23%, lent 9.1%, other 0.2%. The parts add up to 99.9%. A second report of the same survey, not an independent survey',
    from.abrPnadHomes2024,
  ).with(['value', 'off'], { BRA: [0.676, 0] }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ 'DEU GHA SGP THA USA': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Same article, census 2011: 45.9%. A change over eleven years, not a difference between sources; no other source was opened',
    from.destatisWista202602,
  )
    .own()
    .with(['value', 'off'], { DEU: [0.459, 3.61] }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Read again in the WISTA 2/2026 PDF, p. 3: "Die Eigentumsquote der Wohnungen betrug im Jahr 2022 für Deutschland 44,3 % gegenüber 45,9 % im Jahr 2011"',
  )
    .own()
    .of({ DEU: 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    "EU-SILC 2022: 46.5% of people live in a home their household owns (47.2% in 2024 and 2025). It counts people, not dwellings: owners' households are larger than tenants', so the share of people is a little higher than the census share of dwellings. The two fit",
    from.eurostatIlcLvho02,
  )
    .own()
    .with(['value', 'off'], { DEU: [0.465, 4.97] }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second publisher found or opened for this number',
  )
    .own()
    .of({ GHA: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: Table 5.6, all locality types, owner-occupied 4,047,751 of 8,356,966 households, 48.4%; renting 34.6%.',
  )
    .own()
    .of({ GHA: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'General Household Survey panel wave 5, summary: 70.4 percent of households own their homes; rural 80.1, urban 49.1',
  ).of({ NGA: 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'EUAA quotes an asylum-office and NOIPolls survey: 24% own the home they live in, 26% in Lagos. A phone survey of other people, urban-heavy; the NBS household survey is national and the urban 49.1% is closer',
    from.euaaNga2026,
  ).with(['value', 'off'], { NGA: [0.24, -65.91] }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Saudi Gazette, 21 July 2025: Saudi household ownership rate reaches 65.4% in 2024',
  ).of({ SAU: 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'SAMA Financial Stability Report 2026, Box on real estate, p. 29: homeownership increased to over 66 percent by the end of 2025. A year later than our 65.4% (end of 2024); the rise fits the housing programme. Saudi households only in both',
    from.samaFsr2026,
  ).with(['value', 'off'], { SAU: [0.66, 0.92] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Same publisher, 2020 value (87.9%); the rise to 91.2% is reported as a change, not a difference',
    from.singstatGhs2025Hh,
  )
    .own()
    .with(['value', 'off'], { SGP: [0.879, -3.62] }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: "Home ownership rates increased from 87.9% in 2020 to 91.2% in 2025", key findings p. 1.',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'The 2020 census housing tables could not be found as a file we could read; 2010 is the latest opened',
  )
    .own()
    .of({ THA: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Survey of Consumer Finances 2022, all families, HOUSECL 1, weight WGT, worked out with my own code from SCFP2022.csv: 66.1%. Another survey, three years earlier',
    from.scf2022,
  )
    .own()
    .with(['value', 'off'], { USA: [0.661, 0.61] }),
];
