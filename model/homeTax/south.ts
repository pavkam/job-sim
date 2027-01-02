/** Greece, Spain and Italy. See docs/research/home_tax_south.md. */
import type { AssessmentRecord } from '../../src/engine/model/homeAssessment';
import { page } from './page';

const cadastre = (article: string, at: string) =>
  page(`https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163#${article}`, at);
const localFinance = page(
  'https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214&p=20260603&tn=1#a67',
  'Articles 67 and 68',
);
const REDUCTION =
  'For rises that qualify, a reduction over nine years: 90% of the difference in the first, 10 points less in each later one';

export const SOUTH: readonly AssessmentRecord[] = [
  {
    id: 'GRC',
    iso3: 'GRC',
    jurisdiction: 'Greece',
    level: 'country',
    population: 'Buildings under the yearly property tax (ENFIA)',
    base: 'Price of the zone on 1 January of the tax year, with adjustments for the building',
    rounds: [
      {
        id: '2022',
        status: 'in force',
        prices: 'Zone prices of decision 57732 of 2021',
        notified: '2021',
        assessed: '2022-01-01',
        firstBill: '2022',
        sets: { by: 'value' },
      },
      {
        id: 'automatic',
        status: 'planned',
        expected: '2027',
        sets: { by: 'value' },
      },
    ],
    note: 'The price of the zone is read each year. That does not say when it was last set. The old two years no longer hold.',
    unknown: ['New price and first tax year of any zone in the update planned for 2027'],
    sources: [
      page('https://api.et.gr/apiLAW/1/2025/5219/pdf', 'Articles 4 and 11(A)'),
      page('https://api.et.gr/apiFEK/1/2019/201/pdf#page=24', 'Law 4646/2019, article 51'),
      page('https://api.et.gr/apiFEK/2/2021/2375/pdf#page=4', 'Decision 57732, article 3'),
      page('https://api.et.gr/apiLAW/1/2022/5000/pdf#page=38', 'Article 51, on single places'),
      page(
        'https://ec.europa.eu/eurostat/documents/7590317/20685124/Report-compliance-monitoring-housing-price-statistics-Greece-2026-EN.pdf/e0622b63-3a29-680f-e2d0-5890ab1dbe74?t=1785842496281#page=6',
        'Footnote 10',
      ),
    ],
  },
  {
    id: 'ESP',
    iso3: 'ESP',
    jurisdiction: 'Spain, without the Basque Country and Navarre',
    level: 'country',
    population: 'Homes in the common cadastre',
    base: 'Cadastral value by the schedule of the town',
    every: { revaluation: '10 years' },
    rounds: [],
    cap: REDUCTION,
    note: 'A town may begin after 5 years and has to after 10, from the day its last general values took effect. Partial and simplified procedures are separate.',
    unknown: ['Last schedule of each town'],
    sources: [cadastre('a28', 'Article 28'), cadastre('a29', 'Article 29(5)'), localFinance],
  },
  {
    id: 'ESP-barcelona',
    iso3: 'ESP',
    jurisdiction: 'Barcelona',
    level: 'locality',
    population: 'Homes in the general valuation of 2017',
    base: 'Cadastral value by the schedule of the town',
    rounds: [
      {
        id: '2018',
        status: 'in force',
        notified: '2017-07',
        firstBill: '2018-01-01',
        sets: { by: 'value' },
      },
    ],
    next: { may: '2023-01-01', must: '2028-01-01' },
    cap: REDUCTION,
    unknown: ['Day of the prices behind the schedule', 'Whether a new valuation has begun'],
    sources: [
      page(
        'https://ajuntament.barcelona.cat/hisenda/sites/default/files/2020-11/2017_06_08NPCadastre.pdf',
        'Notice of 8 June 2017',
      ),
      page(
        'https://ajuntament.barcelona.cat/premsa/2026/09/18/el-govern-municipal-proposa-apujar-la-fiscalitat-turistica/',
        'Statement of 18 September 2026, on the revision of 2018',
      ),
      cadastre('a28', 'Article 28'),
      localFinance,
    ],
  },
  {
    id: 'ITA',
    iso3: 'ITA',
    jurisdiction: 'Italy',
    level: 'country',
    population: 'Homes that pay IMU, group A without A/10',
    base: 'Cadastral income by the tariffs of the class',
    rounds: [
      {
        id: 'tariffs',
        status: 'in force',
        prices: 'Those of 1988 and 1989',
        priceDay: '1988',
        assessed: '1990',
        firstBill: '1992-01-01',
        sets: { by: 'value' },
      },
    ],
    rate: 'Cadastral income with 5% on top, times 160, times the rate of the town. The 160 turns income into a tax base and is no selling price',
    note: 'The law speaks of a revision every ten years, and needs a decree for it. Works on one building can give it another class, from the day they end or the home is used.',
    unknown: ['Any later general revision of the tariffs for buildings'],
    sources: [
      page('https://documenti.camera.it/leg15/dossier/testi/FI0031D.htm', 'Note 47'),
      page(
        'https://www.camera.it/application/xmanager/projects/leg18/attachments/upload_file_doc_acquisiti/pdfs/000/004/532/01_Memoria_Banca_d_Italia.pdf#page=32',
        'Page 31',
      ),
      page(
        'https://documenti.camera.it/leg18/resoconti/commissioni/stenografici/pdf/31/indag/c31_immobiliare/2020/02/20/leg.18.stencomm.data20200220.U1.com31.indag.c31_immobiliare.0014.pdf#page=101',
        'Page 101',
      ),
      page(
        'https://www.comune.bologna.it/myportal/C_A944/api/content/download?id=69b3f3f5088eea00a542b590',
        'Guide for 2026, pages 2 and 3',
      ),
    ],
  },
];
