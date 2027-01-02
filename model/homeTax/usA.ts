/** How homes are assessed from Alabama to Montana, with the District of Columbia. See docs/research/home_tax_us_a.md. */
import type { AssessmentRecord } from '../../src/engine/model/homeAssessment';
import { page } from './page';
import { place, state } from './usKit';

export const US_A: readonly AssessmentRecord[] = [
  state('AL', 'Alabama', {
    every: { value: '1 year', visit: '4 years' },
    cap: 'A rise of at most 7% a year for homes that qualify, for a time',
    changes: [
      {
        from: '2028-10-01',
        what: 'The 7% cap ends after the tax year that begins in October 2027',
      },
    ],
    note: 'Assessors look at a quarter of each county a year.',
    sources: [
      page(
        'https://www.revenue.alabama.gov/faq-categories/real-property/page/2/',
        'Yearly equalisation',
      ),
      page(
        'https://www.revenue.alabama.gov/property-tax/7-cap-information-hb73-act-2024-344/',
        'Act 2024-344',
      ),
    ],
  }),
  state('AK', 'Alaska', {
    every: { value: '1 year' },
    only: 'Juneau',
    sources: [juneau()],
  }),
  place('AK', 'juneau', 'Juneau', {
    every: { value: '1 year' },
    rounds: [{ id: '2026', status: 'decided', assessed: '2026-01-01', sets: { by: 'nothing' } }],
    note: 'The report for 2026 found most homes worth the same and moved nothing for all.',
    unknown: ['First bill by the values of 2026'],
    sources: [juneau()],
  }),
  state('AZ', 'Arizona', {
    every: { value: '1 year' },
    only: 'Maricopa County',
    cap: 'Limited value may rise by 5% a year, and never above the full cash value',
    note: 'The notice comes a year before the tax. Large changes to a home follow another rule.',
    sources: [
      page(
        'https://www.mcassessor.maricopa.gov/home/understandinglpv/',
        'Limited property value, rules A and B',
      ),
      page('https://www.mcassessor.maricopa.gov/news/', 'Yearly notices'),
    ],
  }),
  state('AR', 'Arkansas', {
    every: { revaluation: '4 years' },
    note: 'Since Act 139 of 2023. Before, counties took three or five years. They don’t all start in the same year.',
    unknown: ['Year of each county'],
    sources: [
      page(
        'https://www.dfa.arkansas.gov/wp-content/uploads/AACD_AnnualReport_2025.pdf#page=13',
        'Page 13',
      ),
    ],
  }),
  state('CA', 'California', {
    base: 'Value when bought or built, moved on each year',
    every: { value: '1 year' },
    cap: 'The base value rises with inflation, by at most 2% a year',
    options: [
      'A lower market value on 1 January can lower the assessment for a time. It is looked at again each year',
    ],
    sources: [
      page('https://boe.ca.gov/proptaxes/decline-in-value/', 'Decline in value, Proposition 8'),
    ],
  }),
  state('CO', 'Colorado', {
    every: { revaluation: '2 years' },
    only: 'Denver',
    sources: [denver()],
  }),
  place('CO', 'denver', 'Denver', {
    every: { revaluation: '2 years' },
    rounds: [
      {
        id: '2025',
        status: 'decided',
        prices: 'Sales in the two years to 30 June 2024',
        priceDay: '2024-06-30',
        assessed: '2025',
        sets: { by: 'value' },
      },
    ],
    note: 'In odd years.',
    unknown: ['First bill by the values of 2025'],
    sources: [denver()],
  }),
  state('CT', 'Connecticut', {
    every: { revaluation: '5 years' },
    note: 'To 1 October. The schedule by town has exceptions.',
    unknown: ['Whether a town kept to the schedule'],
    sources: [
      page(
        'https://portal.ct.gov/opm/igpp/publications/revaluation-date-by-municipality?language=en_US',
        'Dates by town',
      ),
      townsOfConnecticut(),
    ],
  }),
  place('CT', 'bridgeport', 'Bridgeport', {
    every: { revaluation: '5 years' },
    rounds: [{ id: '2025', status: 'planned', assessed: '2025-10-01', sets: { by: 'value' } }],
    unknown: ['Whether it was done, and its first bill'],
    sources: [townsOfConnecticut()],
  }),
  place('CT', 'hartford', 'Hartford', {
    every: { revaluation: '5 years' },
    rounds: [{ id: '2026', status: 'planned', assessed: '2026-10-01', sets: { by: 'value' } }],
    unknown: ['Whether it was done, and its first bill'],
    sources: [townsOfConnecticut()],
  }),
  state('DE', 'Delaware', {
    every: { revaluation: '5 years' },
    note: 'At least. The years count from the day the county board certifies the last general reassessment.',
    unknown: ['Day of certification in each county'],
    sources: [
      page('https://delcode.delaware.gov/title9/title9.pdf#page=308', 'Title 9, section 8306'),
    ],
  }),
  state('DC', 'District of Columbia', {
    every: { value: '1 year' },
    note: 'The value of 1 January counts for the tax year after it.',
    sources: [
      page(
        'https://otr.cfo.dc.gov/sites/default/files/dc/sites/otr/publication/attachments/RPTA%20Brochure%20revised%20January%202019.pdf#page=1',
        'Page 1',
      ),
    ],
  }),
  state('FL', 'Florida', {
    every: { value: '1 year' },
    cap: 'For a home that its owner stays in, a rise of 3% or inflation, whichever is lower',
    note: 'Market value on 1 January.',
    sources: [
      page('https://www.floridarevenue.com/property/pages/taxpayers.aspx', 'For taxpayers'),
    ],
  }),
  state('GA', 'Georgia', {
    every: { value: '1 year' },
    note: 'Looked at on 1 January. The state names no years for a full revaluation.',
    sources: [
      page(
        'https://dor.georgia.gov/property-tax-real-and-personal-property-faq',
        'Questions on property tax',
      ),
    ],
  }),
  state('HI', 'Hawaii', {
    every: { value: '1 year' },
    only: 'Honolulu',
    note: 'Value of 1 October for the tax year that begins in July.',
    sources: [
      page(
        'https://realproperty.honolulu.gov/media/vr3cpu4s/appeal-brochure-051326.pdf#page=1',
        'Page 1',
      ),
    ],
  }),
  state('ID', 'Idaho', {
    every: { value: '1 year', visit: '5 years' },
    only: 'Canyon County',
    sources: [
      page('https://www.canyoncounty.id.gov/assessor/assessor-faq/', 'Questions to the assessor'),
    ],
  }),
  state('IL', 'Illinois', {
    every: { revaluation: '4 years' },
    note: 'Three years in Cook County. Values can be adjusted in between.',
    unknown: ['Year of each county'],
    sources: [page('https://tax.illinois.gov/questionsandanswers/answer.311.html', 'Answer 311')],
  }),
  state('IN', 'Indiana', {
    every: { value: '1 year', visit: '4 years' },
    note: 'The visits that began in July 2026 take about a quarter a year. Sales are looked at each year.',
    sources: [
      page(
        'https://www.in.gov/dlgf/assessments/statewide-cyclical-reassessment/',
        'Cyclical reassessment',
      ),
      page('https://www.in.gov/dlgf/assessments/overview/', 'Yearly review of sales'),
    ],
  }),
  state('IA', 'Iowa', {
    every: { value: '1 year', revaluation: '2 years' },
    note: 'General reappraisal on 1 January of odd years. Corrections can come between.',
    sources: [page('https://www.legis.iowa.gov/docs/code/2026/428.pdf#page=1', 'Section 428.4')],
  }),
  state('KS', 'Kansas', {
    every: { value: '1 year', visit: '6 years' },
    only: 'Johnson County',
    sources: [
      page(
        'https://www.jocogov.org/department/appraiser/property-information/notices-appraised-value',
        'Notices of value',
      ),
    ],
  }),
  state('KY', 'Kentucky', {
    every: { value: '1 year', visit: '4 years' },
    sources: [
      page(
        'https://revenue.ky.gov/PVANetwork/PublishingImages/Pages/PVA-Education-Program/Administrative%20Manual%202022%20updates%20final.pdf#page=79',
        'Page 79, KRS 132.690',
      ),
    ],
  }),
  state('LA', 'Louisiana', {
    every: { revaluation: '4 years' },
    only: 'Orleans Parish',
    note: 'At most. The prices are those of a day a year before the round.',
    sources: [orleans()],
  }),
  place('LA', 'orleans', 'Orleans Parish', {
    every: { revaluation: '4 years' },
    rounds: [
      {
        id: '2020',
        status: 'in force',
        priceDay: '2019-01-01',
        assessed: '2020',
        firstBill: '2020',
        sets: { by: 'value' },
      },
      {
        id: '2024',
        status: 'in force',
        priceDay: '2023-01-01',
        assessed: '2024',
        firstBill: '2024',
        sets: { by: 'value' },
      },
    ],
    note: 'The first held for 2020 to 2023.',
    sources: [orleans()],
  }),
  state('ME', 'Maine', {
    every: { value: '1 year' },
    note: 'On 1 April. The ten years of the constitution are for a check that all are treated alike, and that can leave the roll as it is.',
    sources: [
      page(
        'https://www11.maine.gov/revenue/sites/maine.gov.revenue/files/inline-files/pt101_text.pdf#page=8',
        'Page 8',
      ),
    ],
  }),
  state('MD', 'Maryland', {
    every: { revaluation: '3 years' },
    cap: 'A rise counts in three yearly steps. A lower value counts at once and in full',
    note: 'Values of 1 January just before the first tax year.',
    unknown: ['Which third of the homes is due in which year'],
    sources: [
      page(
        'https://mgaleg.maryland.gov/mgawebsite/laws/StatuteText?article=gtp&section=8-104',
        'Section 8-104',
      ),
      page('https://mgaleg.maryland.gov/2026RS/Statute_Web/gtp/8-103.pdf#page=1', 'Section 8-103'),
    ],
  }),
  state('MA', 'Massachusetts', {
    every: { value: '1 year' },
    only: 'Cambridge',
    note: 'The state looks at all of a town’s values every five years.',
    sources: [cambridge()],
  }),
  place('MA', 'cambridge', 'Cambridge', {
    every: { value: '1 year' },
    rounds: [
      {
        id: 'fiscal 2027',
        status: 'decided',
        prices: 'Sales in 2025',
        assessed: '2026-01-01',
        sets: { by: 'value' },
      },
    ],
    unknown: ['Day of the first bill of fiscal 2027'],
    sources: [cambridge()],
  }),
  state('MI', 'Michigan', {
    every: { value: '1 year' },
    only: 'Ann Arbor',
    cap: 'Taxable value rises with inflation, by at most 5% a year. A sale can set it anew',
    sources: [
      page(
        'https://www.a2gov.org/finance-and-administrative-services/assessing/property-taxes/',
        'Taxable value',
      ),
    ],
  }),
  state('MN', 'Minnesota', {
    every: { revaluation: '5 years', visit: '5 years' },
    note: 'At least a fifth of the homes a year, by values of 2 January.',
    sources: [
      page('https://www.revisor.mn.gov/statutes/cite/273.01', 'Section 273.01'),
      page('https://www.revenue.state.mn.us/estimated-market-value', 'Visits'),
    ],
  }),
  state('MS', 'Mississippi', {
    every: { revaluation: '4 years' },
    note: 'At least.',
    sources: [
      page('https://www.dor.ms.gov/county-services/local-property-appraisal', 'Local appraisal'),
    ],
  }),
  state('MO', 'Missouri', {
    every: { revaluation: '2 years' },
    note: 'On 1 January of odd years. The value usually stays for the year after.',
    sources: [
      page(
        'https://revisor.mo.gov/main/OneSection.aspx?bid=57476&section=137.115',
        'Section 137.115',
      ),
    ],
  }),
  state('MT', 'Montana', {
    every: { revaluation: '2 years' },
    sources: [page('https://revenue.mt.gov/property/residential/', 'Homes')],
  }),
];

function juneau() {
  return page(
    'https://juneau.org/wp-content/uploads/2026/03/2026-Assessment-Report-Residential-Final.pdf#page=3',
    'Report for 2026, page 3',
  );
}
function denver() {
  return page(
    'https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Department-of-Finance/Our-Divisions/Assessors-Office/Assessment-FAQ',
    'Questions on assessments',
  );
}
function townsOfConnecticut() {
  return page(
    'https://portal.ct.gov/-/media/OPM/IGPP-Data-Grants-Mgmt/Revaluation/Revaluation-Schedule.pdf#page=1',
    'Schedule, page 1',
  );
}
function orleans() {
  return page(
    'https://lla.la.gov/publicreports.nsf/0/f74bf8c6ffebdf7f86258a8d00657f6c/%24file/000037d0b.pdf#page=9',
    'Legislative auditor, page 9',
  );
}
function cambridge() {
  return page(
    'https://www.cambridgema.gov/-/media/files/financedepartment/propertytaxnewsletters/fy27/fy27propertytaxupdates10understandingyourtaxes.pdf#page=4',
    'Newsletter for fiscal 2027, page 4',
  );
}
