// Which care work no law closes: where somebody read the rules and found that people may begin it without a diploma. closed_work_large.mjs and
// carers.mjs hold what is closed. Open is written down only where the state itself says so, in a law, a norm or guidance of its own.
// Each passage was read by hand. Run: node scripts/data/open_work.mjs
import { keep } from '../world/records.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const OPEN = 'work_open_by_law';
const METHOD = 'm_open_by_law';

/** Country, kind of work, year of the text, source, place in it, and what to keep in mind. */
const FOUND = [
  ['GBR', 'child_carers', 2026, 'gbr_early_years', 'Paragraph 1.4, PDF page 6: who holds no recognised diploma “can only work as an unqualified member of staff in an early years setting”', 'England. A nursery needs some staff with a diploma beside them. Scotland, Wales and Northern Ireland have rules of their own, which we have not read'],
  ['GBR', 'health_carers', 2026, 'gbr_care_staffing', 'Regulation 18 (1) and (2)(a), with its guidance: the employer deploys competent staff and trains them after they begin', 'England. The other three countries keep registers of carers, which we have not read'],
  ['JPN', 'health_carers', 2024, 'jpn_care_course', 'Page 2: “無資格でも介護施設で働くことはできます”, people can work in care homes also without a qualification', 'A basic course on dementia follows within a year. Who washes and dresses people at their own home first takes a course of 130 hours, less than a month'],
  ['KEN', 'child_carers', 2025, 'ken_care_policy', 'Section 2.4, PDF page 31: private child care “is not regulated by requirements such as mandatory registration, licensing”', 'For children under four, whom only private places and nannies care for. Teachers of kindergartens are another kind of work'],
  ['MEX', 'health_carers', 2012, 'mex_care_norm', 'NOM-031-SSA3-2012, section 6.4, PDF page 7: homes train their staff, “preferably once a year”', 'The norm for the whole country asks for no diploma of carers. The states may have rules of their own, which we have not read'],
];
const row = ([iso3, category]) => ({ iso3, indicator: OPEN, category });
const source = (source_id, title, publisher, url) => ({ source_id, title, publisher, url, accessed: READ, licence: 'quoted for single findings from a law or an official text' });

await keep({
  by: WHO,
  mine: fact => fact.indicator === OPEN,
  facts: FOUND.map(one => ({ ...row(one), value: 1, unit: 'share', year: one[2], source_id: one[3], locator: one[4], quality: 'measured', method_id: METHOD, note: one[5] })),
  checks: FOUND.map(one => ({ ...row(one), check: 'source_reread', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: WHO, checked_on: READ, note: 'The text itself, read twice by the same person' })),
  sources: [
    source('gbr_early_years', 'Early years qualification requirements and standards, July 2026', 'Department for Education, United Kingdom', 'https://assets.publishing.service.gov.uk/media/6a4bc9cbc5aa1b17abab40b5/Early_years_qualification_requirements_and_standards_document_July26.pdf'),
    source('gbr_care_staffing', 'Health and Social Care Act 2008 (Regulated Activities) Regulations 2014: Regulation 18, staffing', 'Care Quality Commission, England', 'https://www.cqc.org.uk/guidance-providers/regulations-enforcement/regulation-18-staffing'),
    source('jpn_care_course', 'The basic course on caring for people with dementia, in Japanese', 'Ishikawa Labour Bureau, Ministry of Health, Labour and Welfare of Japan', 'https://jsite.mhlw.go.jp/ishikawa-roudoukyoku/content/contents/001790771.pdf'),
    source('ken_care_policy', 'National Care Policy, 2025', 'State Department for Gender Affairs of Kenya, read at UN Women', 'https://africa.unwomen.org/sites/default/files/2026-04/national_care_policy-_reviewed_master_final_version_0.pdf'),
    source('mex_care_norm', 'Official norm NOM-031-SSA3-2012 for the care of adults and older people at risk, in Spanish', 'Ministry of Health of Mexico', 'https://platiica.economia.gob.mx/normalizacion/wp-content/uploads/sites/2/PDF_Normas_Publicas/031ssa32012.pdf'),
  ],
  methods: [
    {
      method_id: METHOD,
      title: 'Work that anybody may begin',
      explanation: 'Some work asks for a diploma before somebody may begin it, other work does not. We write a 1 where we read the rules of a country and they let people begin without one, also if the employer has to train them afterwards.\n\nWhat to keep in mind\nWhere there is no number, either the law closes the work or nobody has looked yet. Employers may still ask for more than the law does.',
      formula: '1 = the rules let people begin without a diploma or a licence',
      inputs: '',
    },
  ],
  formulas: [{ method_id: METHOD, formula_tex: 'o = 1', where: 'o: the work is open to anybody', numbers_tex: '', values: '' }],
});
