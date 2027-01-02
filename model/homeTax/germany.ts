/** Germany's 16 states: eleven value homes by the federal law, five by laws of their own. See docs/research/home_tax_germany.md. */
import type { AssessmentRecord, AssessmentRound } from '../../src/engine/model/homeAssessment';
import { page } from './page';

const ministry = page(
  'https://www.bundesfinanzministerium.de/Content/DE/FAQ/faq-die-neue-grundsteuer.html',
  'Questions on the new property tax, 3 July 2026',
);
const valuationAct = page('https://www.gesetze-im-internet.de/bewg/__221.html', 'Section 221');

const population = 'Ordinary homes and their land, without farms and land ready to build on';
/** The first new bills came three years after the day of the values. That gap belonged to the start and isn't a rule. */
const first: AssessmentRound = {
  id: '2022',
  status: 'in force',
  assessed: '2022-01-01',
  firstBill: '2025',
  sets: { by: 'value' },
};
const nextFirstBill = 'First bill on the next general valuation';

type State = Pick<AssessmentRecord, 'id' | 'jurisdiction'>;
type Own = Omit<AssessmentRecord, 'iso3' | 'level' | 'population' | 'id' | 'jurisdiction'>;
const state = (id: string, jurisdiction: string, own: Own): AssessmentRecord => ({
  ...({ id, jurisdiction } satisfies State),
  iso3: 'DEU',
  level: 'state',
  population,
  ...own,
});

/** What a state may change about the federal tax is how much of the value counts, not when homes are valued. */
const federal = (id: string, jurisdiction: string, rate: string): AssessmentRecord =>
  state(id, jurisdiction, {
    base: 'Federal valuation of home and land',
    every: { revaluation: '7 years' },
    rounds: [
      first,
      { id: '2029', status: 'planned', assessed: '2029-01-01', sets: { by: 'value' } },
    ],
    rate,
    unknown: [nextFirstBill],
    sources: [ministry, valuationAct],
  });
const PLAIN = 'Federal rules, times the rate of the town';
const BY_TOWN = 'Federal valuation. Towns have wider powers over their rates';
const OWN = 'Multiplier of the state, times the rate of the town';

export const FEDERAL: readonly AssessmentRecord[] = [
  federal('DEU-BB', 'Brandenburg', PLAIN),
  federal('DEU-MV', 'Mecklenburg-Western Pomerania', PLAIN),
  federal('DEU-NW', 'North Rhine-Westphalia', BY_TOWN),
  federal('DEU-RP', 'Rhineland-Palatinate', BY_TOWN),
  federal('DEU-ST', 'Saxony-Anhalt', BY_TOWN),
  federal('DEU-SH', 'Schleswig-Holstein', BY_TOWN),
  federal('DEU-BE', 'Berlin', OWN),
  federal('DEU-HB', 'Bremen', OWN),
  federal('DEU-SL', 'Saarland', OWN),
  federal('DEU-SN', 'Saxony', OWN),
  federal('DEU-TH', 'Thuringia', `${OWN}, from 2027`),
];

export const OWN_METHOD: readonly AssessmentRecord[] = [
  state('DEU-BW', 'Baden-Württemberg', {
    base: 'Reference price of the land times its area. The building does not count',
    every: { revaluation: '7 years' },
    rounds: [
      first,
      {
        id: '2029',
        status: 'planned',
        assessed: '2029-01-01',
        sets: { by: 'prices', of: 'land' },
      },
    ],
    unknown: [nextFirstBill],
    sources: [
      page(
        'https://finanzamt-bw.fv-bwl.de/site/pbs-bw-new/get/documents/finanzaemter/Formulare/Einkommensteuer/Forstwirtschaft/Infos/Merkblatt%20LGrStG%20.pdf?attachment=true#page=1',
        'Leaflet on the state law, page 1',
      ),
      ministry,
    ],
  }),
  state('DEU-BY', 'Bavaria', {
    base: 'Area of land and building, times fixed amounts',
    rounds: [first],
    note: 'No general valuation repeats. A change in area or in the amounts can change one home.',
    sources: [
      page('https://www.gesetze-bayern.de/Content/Document/BayGrStG-6?view=Print', 'Article 6'),
      ministry,
    ],
  }),
  state('DEU-HH', 'Hamburg', {
    base: 'Area of land and building, with a reduction for the location of homes',
    rounds: [first],
    note: 'No general valuation repeats. The seven years in the instructions are for farms.',
    sources: [
      page(
        'https://www.hamburg.de/resource/blob/295670/dd08343cd759eb62ddb18575a9bc1b48/erlass-zur-anwendung-des-hmbgrstg-aehmbgrstg--data.pdf',
        'A B 266.1 and section 4',
      ),
      page(
        'https://www.hamburg.de/contentblob/16306092/35093aca3c29b896d4dbf0076874e219/data/anleitung-hauptvordruck-erklaerung-zur-feststellung-des-grundsteuerwerts-hmbgrst-1.pdf#page=2',
        'Instructions, page 2, on farms',
      ),
      ministry,
    ],
  }),
  state('DEU-HE', 'Hesse', {
    base: 'Area of land and building, times a factor for the location',
    rounds: [first, { id: '2036', status: 'planned', assessed: '2036', sets: { by: 'value' } }],
    note: 'Until then a new reference price of land leaves the factor as it is.',
    unknown: [nextFirstBill],
    sources: [
      page(
        'https://finanzamt.hessen.de/grundsteuer/grundsteuer-b-in-hessen',
        'Property tax B in Hesse, next general assessment',
      ),
      ministry,
    ],
  }),
  state('DEU-NI', 'Lower Saxony', {
    base: 'Area of land and building, times a factor for the location',
    every: { factor: '7 years' },
    rounds: [first],
    note: 'No general valuation repeats. New land prices can change the factor, and that can change a bill.',
    unknown: ['Day and first bill of the next factor'],
    sources: [
      page(
        'https://www.mf.niedersachsen.de/download/171281/Niedersaechsisches_Grundsteuergesetz_NGrStG_-_Urschrift-Fassung.pdf',
        'Sections 5, 8 and 9',
      ),
      ministry,
    ],
  }),
];
