/** Denmark, Estonia, Ireland and Sweden. See docs/research/home_tax_dates.md. */
import type { AssessmentRecord } from '../../src/engine/model/homeAssessment';
import { page } from './page';

export const NORTH: readonly AssessmentRecord[] = [
  {
    id: 'DNK',
    iso3: 'DNK',
    jurisdiction: 'Denmark',
    level: 'country',
    population: 'Ordinary owner-occupied homes that did not change',
    base: 'Assessed value of home and land',
    every: { revaluation: '2 years' },
    rounds: [
      {
        id: '2022',
        status: 'provisional',
        assessed: '2022-01-01',
        firstBill: '2024',
        sets: { by: 'value' },
      },
      {
        id: '2024',
        status: 'provisional',
        prices: 'Those of 2022, moved on by an index',
        priceDay: '2022-01-01',
        assessed: '2024-01-01',
        firstBill: '2025',
        sets: { by: 'index' },
      },
      {
        id: '2026',
        status: 'provisional',
        prices: 'Those of 2022, moved on by an index',
        priceDay: '2022-01-01',
        assessed: '2026-01-01',
        firstBill: '2027',
        sets: { by: 'index' },
      },
    ],
    note: 'Some bills already rest on a final value, others still on a provisional one. Final values and corrections can come in 2027.',
    unknown: ['How many bills rest on a provisional value'],
    sources: [
      page('https://www.retsinformation.dk/eli/lta/2023/1510/pdf', 'Sections 5, 6 and 87b'),
      page('https://www.retsinformation.dk/eli/lta/2026/615/pdf#page=3', 'Section 87c'),
      page(
        'https://www.vurderingsportalen.dk/ejerbolig/vurdering/du-faar-flere-vurderinger-de-gaelder-for-forskellige-skatteaar/',
        'Which assessment goes with which tax year',
      ),
    ],
  },
  {
    id: 'EST',
    iso3: 'EST',
    jurisdiction: 'Estonia',
    level: 'country',
    population: 'Land, also under homes',
    base: 'Assessed value of land',
    every: { revaluation: '4 years' },
    rounds: [
      {
        id: '2022',
        status: 'in force',
        assessed: '2022',
        firstBill: '2024-01-01',
        sets: { by: 'value' },
      },
      {
        id: '2026',
        status: 'decided',
        assessed: '2026',
        notified: '2026-10-30',
        firstBill: '2028',
        sets: { by: 'value' },
      },
    ],
    note: 'The valuation before 2022 was in 2001. Towns have 2027 to look at the new results.',
    sources: [
      page('https://www.riigiteataja.ee/akt/110032022029?leiaKehtiv=', 'Section 4¹'),
      page('https://maaruum.ee/en/regular-assessment-land', 'History of the valuations'),
      page('https://maaruum.ee/korralise-hindamise-tulemused-2022', 'Values of 2022'),
      page(
        'https://maaruum.ee/uudised/eesti-maa-vaartus-44-miljardit-eurot',
        'Results, 30 October 2026',
      ),
      page(
        'https://maaruum.ee/sites/default/files/documents/2026-10/Maa%20v%C3%A4%C3%A4rtused_2026.html',
        'First tax year of the values of 2026',
      ),
    ],
  },
  {
    id: 'IRL',
    iso3: 'IRL',
    jurisdiction: 'Ireland',
    level: 'country',
    population: 'Homes that were there before and stay liable',
    base: 'Market value of the home',
    every: { revaluation: '5 years' },
    rounds: [
      {
        id: '2021',
        status: 'in force',
        assessed: '2021-11-01',
        firstBill: '2022',
        sets: { by: 'prices', of: 'home' },
      },
      {
        id: '2025',
        status: 'in force',
        assessed: '2025-11-01',
        firstBill: '2026',
        sets: { by: 'prices', of: 'home' },
      },
      {
        id: '2030',
        status: 'planned',
        assessed: '2030-11-01',
        firstBill: '2031',
        sets: { by: 'prices', of: 'home' },
      },
    ],
    rate: 'Each council makes its own choice of rate',
    note: 'The value of 2025 holds for 2026 to 2030.',
    sources: [
      page(
        'https://revisedacts.lawreform.ie/eli/2012/act/52/section/13/revised/en/html',
        'Section 13',
      ),
      page('https://www.irishstatutebook.ie/eli/2025/act/6/enacted/en/pdf', 'Section 6'),
      page(
        'https://assets.gov.ie/static/documents/30247f42/Final_LPT_Allocations_2027.pdf#page=1',
        'Page 1, on the values of November 2025 and the choices of councils',
      ),
    ],
  },
  {
    id: 'SWE',
    iso3: 'SWE',
    jurisdiction: 'Sweden',
    level: 'country',
    population: 'Small houses. Blocks of flats have a timetable of their own',
    base: 'Assessed value, meant to be 75% of the likely price in the area',
    every: { revaluation: '3 years' },
    rounds: [
      {
        id: '2024',
        status: 'in force',
        assessed: '2024',
        firstBill: '2024',
        sets: { by: 'value' },
      },
      {
        id: '2027',
        status: 'planned',
        prices: 'Sales of 2023 to 2025 at the prices of 2025',
        priceDay: '2025',
        assessed: '2027',
        firstBill: '2027',
        sets: { by: 'value' },
      },
      { id: '2030', status: 'planned', assessed: '2030', firstBill: '2030', sets: { by: 'value' } },
    ],
    rate: 'Municipal fee of 0.75% of the value of the same year',
    cap: 'At most 10,824 kronor a home in 2027, and 10,425 in 2026',
    unknown: ['Which prices the simplified rounds of 2024 and 2030 go by'],
    sources: [
      page(
        'https://www.skatteverket.se/privat/fastigheterochbostad/fastighetstaxering/deklarerasmahus.4.76a43be412206334b8980001091.html',
        'Calendar of the rounds',
      ),
      page(
        'https://www.skatteverket.se/privat/fastigheterochbostad/fastighetstaxering/taxeringsvardesmahus.4.515a6be615c637b9aa4153a6.html',
        'Prices behind the values of 2027',
      ),
      page(
        'https://www.skatteverket.se/privat/fastigheterochbostad/fastighetsavgiftochfastighetsskatt.4.69ef368911e1304a625800013531.html',
        'Fee and its ceiling, income years 2026 and 2027',
      ),
    ],
  },
];
