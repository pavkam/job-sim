/** How homes are assessed from Nebraska to Wyoming. See docs/research/home_tax_us_b.md. */
import type { AssessmentRecord } from '../../src/engine/model/homeAssessment';
import { page } from './page';
import { place, state } from './usKit';

const concord = [
  page('https://concordnh.gov/m/faq', 'Last citywide round'),
  page('https://concordnh.gov/2027/Citywide-Revaluation-Project', 'Notices of October 2026'),
];
const listOf2026 = page(
  'https://nj.gov/treasury/taxation/pdf/lpt/revaluation/2026RevalList.pdf#page=1',
  'List for 2026, page 1',
);
const southampton = page(
  'https://www.southamptonvillage.gov/DocumentCenter/View/3160/Village-News-Fall-2026-#page=4',
  'Autumn 2026, page 4',
);
const clackamas = [
  page('https://www.clackamas.us/at/measures-5-50', 'Measures 5 and 50'),
  page(
    'https://www.clackamas.us/news/2026-10-14/assessment-taxation-2026-press-release',
    'Release of 14 October 2026',
  ),
];
const pennsylvania = page(
  'https://www.pa.gov/content/dam/copapwp-pagov/en/pgc/documents/about-us/mediareportssurveys/documents/edited%20version_iec_economic%20impacts%20of%20pa%20state%20game%20lands_final_june2026.pdf#page=43',
  'Page 43, on reappraisals by county',
);
const nashville = page(
  'https://www.nashville.gov/sites/default/files/2026-07/Assessor_of_Property_Office_Audit_07202026.pdf#page=11',
  'Audit of July 2026, page 11',
);

export const US_B: readonly AssessmentRecord[] = [
  state('NE', 'Nebraska', {
    every: { value: '1 year', visit: '6 years' },
    note: 'Between visits the county looks at each class of homes and adjusts it where needed.',
    sources: [
      page(
        'https://revenue.nebraska.gov/sites/default/files/doc/legal/regs/pad/Chapter50_Assessment_Process.pdf#page=6',
        'Rule 002.01B',
      ),
    ],
  }),
  state('NV', 'Nevada', {
    every: { revaluation: '5 years' },
    note: 'At least. In between a factor moves the value of the building with the cost of building, not with the price of homes.',
    sources: [
      page(
        'https://tax.nv.gov/wp-content/uploads/2024/05/2025-2026-Improvement-Factors.pdf#page=7',
        'Factors for 2025–26, page 7',
      ),
    ],
  }),
  state('NH', 'New Hampshire', {
    every: { revaluation: '5 years' },
    only: 'Concord',
    note: 'At least.',
    sources: concord,
  }),
  place('NH', 'concord', 'Concord', {
    every: { revaluation: '5 years' },
    rounds: [
      { id: '2021', status: 'decided', assessed: '2021', sets: { by: 'value' } },
      { id: '2026', status: 'planned', notified: '2026-10', sets: { by: 'value' } },
    ],
    unknown: ['First bill of either round'],
    sources: concord,
  }),
  state('NJ', 'New Jersey', {
    every: { value: '1 year' },
    note: 'The duty is yearly. Many towns keep a base year and adjust new buildings to it.',
    unknown: ['Base year of each town'],
    sources: [
      page(
        'https://www.nj.gov/treasury/taxation/pdf/assessorshandbook.pdf#page=593',
        'Manual, section 901.08',
      ),
      listOf2026,
    ],
  }),
  place('NJ', 'allendale', 'Allendale', {
    rounds: [{ id: '2026', status: 'decided', assessed: '2026', sets: { by: 'value' } }],
    unknown: ['First bill by the new values'],
    sources: [listOf2026],
  }),
  state('NM', 'New Mexico', {
    every: { revaluation: '2 years' },
    options: [
      'A county may value each year instead. To change its cycle it needs written approval',
    ],
    cap: 'Homes have a cap on rises, in a rule of its own',
    sources: [
      page(
        'https://www.tax.newmexico.gov/businesses/wp-content/uploads/sites/4/2024/04/2024-Protest-Pamphlet.pdf#page=4',
        'Rule 3.6.5.23(C)',
      ),
      page(
        'https://www.santafecountynm.gov/assessor/uploads/documents/2026_Help_Guide.pdf#page=1',
        'Cap on homes',
      ),
    ],
  }),
  state('NY', 'New York', {
    only: 'Southampton Village',
    note: 'The law asks that all homes stand in the same relation to the market, and names no years.',
    unknown: ['Last general round of each place'],
    sources: [southampton],
  }),
  place('NY', 'southampton-village', 'Southampton Village', {
    rounds: [{ id: '1992', status: 'decided', assessed: '1992', sets: { by: 'value' } }],
    unknown: ['First bill by the values of 1992'],
    sources: [southampton],
  }),
  state('NC', 'North Carolina', {
    every: { revaluation: '8 years' },
    options: ['A county may move the date forward'],
    note: 'At least. From 75,000 people on, a county whose values stray too far from sales has to act earlier.',
    unknown: ['Last round of each county'],
    sources: [
      page(
        'https://www.ncdor.gov/documents/manuals/tax-administration-north-carolina-course-section-31-real-and-personal-property-appraisal/open#page=25',
        'Page 25',
      ),
      page(
        'https://www.ncdor.gov/documents/manuals/tax-administration-north-carolina-course-section-71-reappraisal/open#page=8',
        'Page 8',
      ),
    ],
  }),
  state('ND', 'North Dakota', {
    every: { value: '1 year' },
    note: 'On 1 February.',
    sources: [
      page(
        'https://www.tax.nd.gov/sites/www/files/documents/guidelines/property-tax/property-tax-assessment-process.pdf#page=1',
        'Page 1',
      ),
    ],
  }),
  state('OH', 'Ohio', {
    every: { revaluation: '6 years', value: '3 years' },
    note: 'Reappraised every six years, and updated in the third. Counties follow different schedules.',
    unknown: ['Year of each county'],
    sources: [page('https://tax.ohio.gov/government/real-state/countyportal', 'By county')],
  }),
  state('OK', 'Oklahoma', {
    every: { value: '1 year', visit: '4 years' },
    sources: [
      page(
        'https://oklahoma.gov/content/dam/ok/en/tax/documents/resources/rules-and-policies/agency-rules/2026/eme/EME%20Approved%20Version%20-%20Chapter%2010%20Ad%20Valorem%202026.pdf#page=80',
        'Chapter 10, page 80',
      ),
    ],
  }),
  state('OR', 'Oregon', {
    every: { value: '1 year' },
    only: 'Clackamas County',
    cap: 'The lower of market value and a maximum that usually rises by at most 3% a year',
    sources: clackamas,
  }),
  place('OR', 'clackamas', 'Clackamas County', {
    every: { value: '1 year' },
    rounds: [{ id: '2026–27', status: 'decided', assessed: '2026-01-01', sets: { by: 'value' } }],
    unknown: ['Day of the first bill'],
    sources: clackamas,
  }),
  state('PA', 'Pennsylvania', {
    note: 'The state names no years for a countywide reappraisal. Single homes still change.',
    unknown: ['Base year of each county'],
    sources: [pennsylvania],
  }),
  place('PA', 'allegheny', 'Allegheny County', {
    rounds: [{ id: '2012', status: 'decided', assessed: '2012-01-01', sets: { by: 'value' } }],
    note: 'Still its base date.',
    unknown: ['First bill by that base'],
    sources: [page('https://realestate.alleghenycounty.us/help.html', 'Base date'), pennsylvania],
  }),
  state('RI', 'Rhode Island', {
    every: { revaluation: '9 years', value: '3 years' },
    only: 'Providence',
    note: 'A full round every nine years, and an update by statistics every three.',
    sources: [page('https://www.providenceri.gov/tax-assessor/faqs/', 'Questions to the assessor')],
  }),
  state('SC', 'South Carolina', {
    every: { revaluation: '5 years' },
    options: [
      'A county may put off the use of new values by one tax year. The cycle goes on as before',
    ],
    note: 'Valued by December of the fourth year, used in the fifth.',
    unknown: ['Year of each county'],
    sources: [page('https://www.scstatehouse.gov/code/t12c043', 'Section 12-43-217')],
  }),
  state('SD', 'South Dakota', {
    every: { value: '1 year' },
    rounds: [
      {
        id: '2026',
        status: 'decided',
        priceDay: '2025-11-01',
        assessed: '2026',
        firstBill: '2027',
        sets: { by: 'value' },
      },
    ],
    note: 'The whole state: each year by the value of 1 November before it, and due a year later.',
    sources: [page('https://dor.sd.gov/media/oeqheqmi/property-tax-101.pdf#page=2', 'Page 2')],
  }),
  state('TN', 'Tennessee', {
    every: { revaluation: '6 years' },
    options: [
      'Cycles of four or five years',
      'Shorter plans, each with approval of its own. Visits are separate',
    ],
    note: 'Six years is the longest of the usual cycles.',
    unknown: ['Cycle and year of each county'],
    sources: [
      page(
        'https://comptroller.tn.gov/office-functions/pa/property-taxes/tennessee-property-assessment-glossary.html',
        'Cycles',
      ),
      page(
        'https://www.ctas.tennessee.edu/news/reappraisal-options-expanded-county-assessors',
        'Shorter plans',
      ),
    ],
  }),
  place('TN', 'nashville', 'Nashville', {
    rounds: [{ id: '2025', status: 'decided', assessed: '2025', sets: { by: 'value' } }],
    options: ['Three years to the next round are proposed, not decided'],
    unknown: ['First bill by the values of 2025'],
    sources: [nashville],
  }),
  state('TX', 'Texas', {
    every: { value: '1 year', revaluation: '3 years' },
    note: 'Market value on 1 January. Each home is reappraised at least once in three years.',
    sources: [
      page(
        'https://comptroller.texas.gov/taxes/property-tax/valuing-property.php?os=avefgi',
        'Tax Code, section 25.18',
      ),
    ],
  }),
  state('UT', 'Utah', {
    every: { value: '1 year', visit: '5 years' },
    only: 'Weber County',
    sources: [page('https://www.webercountyutah.gov/Assessor/rpfaq.php', 'Questions on homes')],
  }),
  state('VT', 'Vermont', {
    every: { revaluation: '6 years' },
    options: ['A longer time, with approval'],
    changes: [
      { from: '2025-01', what: 'A full reappraisal every six years' },
      { from: '2031', what: 'Rules by region, under Act 170' },
    ],
    unknown: ['Last round of each town'],
    sources: [
      page(
        'https://tax.vermont.gov/reappraisal-redistricting-requirements-vermont-municipalities',
        'Requirements for towns',
      ),
    ],
  }),
  state('VA', 'Virginia', {
    note: 'Cities and counties have rules of their own. Each may also value every year or every second year.',
    unknown: ['Choice of each city and county'],
    sources: [
      page(
        'https://law.lis.virginia.gov/vacode/title58.1/chapter32/section58.1-3250/',
        'Section 58.1-3250, cities',
      ),
      page(
        'https://law.lis.virginia.gov/vacode/title58.1/chapter32/section58.1-3252/',
        'Section 58.1-3252, counties',
      ),
    ],
  }),
  place('VA', 'cities', 'Cities of Virginia', {
    every: { revaluation: '2 years' },
    options: ['Four years in cities of up to 30,000 people'],
    sources: [
      page(
        'https://law.lis.virginia.gov/vacode/title58.1/chapter32/section58.1-3250/',
        'Section 58.1-3250',
      ),
    ],
  }),
  place('VA', 'counties', 'Counties of Virginia', {
    every: { revaluation: '4 years' },
    options: [
      'Three years in any county',
      'Five or six years in counties of up to 50,000 people, and in Augusta and Bedford',
    ],
    sources: [
      page(
        'https://law.lis.virginia.gov/vacode/title58.1/chapter32/section58.1-3252/',
        'Section 58.1-3252',
      ),
    ],
  }),
  place('VA', 'fairfax', 'Fairfax County', {
    every: { value: '1 year' },
    sources: [
      page(
        'https://www.fairfaxcounty.gov/taxes/real-estate/understanding-real-estate-assessments',
        'Yearly review',
      ),
    ],
  }),
  state('WA', 'Washington', {
    every: { value: '1 year', visit: '6 years' },
    sources: [
      page(
        'https://dor.wa.gov/about/statistics-reports/tax-manuals/tax-reference-manual/property-tax',
        'Reference manual',
      ),
    ],
  }),
  state('WV', 'West Virginia', {
    every: { value: '1 year' },
    note: 'On 1 July. Counties plan their valuations for three years. Visits and yearly adjustments are separate.',
    sources: [
      page('https://code.wvlegislature.gov/email/11-3-1/', 'Section 11-3-1'),
      page('https://code.wvlegislature.gov/11-1C-7/', 'Section 11-1C-7'),
      page(
        'https://tax.wv.gov/Documents/Legal/TaxLawReports/TaxLawReport.52.pdf#page=93',
        'Page 93',
      ),
    ],
  }),
  state('WI', 'Wisconsin', {
    every: { value: '1 year' },
    only: 'Somers',
    note: 'On 1 January. At least once in five years the sum has to come within 10% of what the state reckons. That tests the level of all homes together.',
    sources: [page('https://www.somerswi.gov/departments/assessments/', 'Assessments')],
  }),
  state('WY', 'Wyoming', {
    every: { value: '1 year', visit: '6 years' },
    sources: [
      page(
        'https://www.sublettecountywy.gov/DocumentCenter/View/3816/County-Commissioner-Handbook-2025-2026-WCCA-?bidId=#page=22',
        'Handbook, page 22',
      ),
    ],
  }),
];
