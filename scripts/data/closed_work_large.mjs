// Which work the law closes to newcomers in eight large countries, and how many years its training takes. Each number is typed from the page that its
// locator names. Europe, Brazil, China, India and the United States are in licences_and_hiring.mjs.
// Run: node scripts/data/closed_work_large.mjs
import { keep } from '../world/records.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const FACT = 'training_years_by_law';
const NOT_SAID = 'It names no number of years.';

const BY_LAW = [
  ['JPN', 'doctors', 6, 'jpn_school_law', 'Article 87 (2): courses in medicine take six years', 'Only who has passed the state exam may practise, and only graduates of medicine may sit it (Medical Practitioners Act, Articles 11 and 17)'],
  ['JPN', 'nurses', 3, 'jpn_nurse_law', 'Article 21 (2): three years or more at a school that the minister names; Article 31: nobody else may nurse', 'Assistant nurses, whom another article covers, train for two years (Article 22)'],
  ['JPN', 'primary_teach', 2, 'jpn_teacher_law', 'Article 3 and table 1: the second class certificate asks for a degree of a junior college', 'A junior college takes two or three years (School Education Act, Article 108). The first class asks for a full degree of four'],
  ['JPN', 'teachers', 2, 'jpn_teacher_law', 'Article 3 and table 1: the second class certificate for primary and middle schools asks for a degree of a junior college', 'The shorter of the ways in. High schools ask for a full degree of four years'],
  ['GBR', 'doctors', 0, 'gbr_medical_act', 'Section 5; its subsection (2A) was taken out on 31 December 2020', `Only a doctor on the register may practise. ${NOT_SAID} Until 2020 the common law of Europe held here, with five years`],
  ['GBR', 'nurses', 3, 'gbr_nursing_standards', 'Part 3, standard 2.12, PDF page 9: at least three academic years and 4,600 hours', ''],
  ['GBR', 'primary_teach', 3, 'gbr_teacher_rules', 'Schedule 2, paragraph 7: a first degree and a course of teacher training', 'England, for schools of the state. The law names a degree, not years: 360 credits at 120 in a usual year (credit framework of the Quality Assurance Agency, PDF pages 15 and 29). Academies and private schools may take others'],
  ['GBR', 'teachers', 3, 'gbr_teacher_rules', 'Schedule 2, paragraph 7: a first degree and a course of teacher training', 'England, for schools of the state. The law names a degree, not years: 360 credits at 120 in a usual year (credit framework of the Quality Assurance Agency, PDF pages 15 and 29). Academies and private schools may take others'],
  ['TUR', 'doctors', 6, 'tur_health_courses', 'Article 3 (2): at least six years or 5,500 hours', ''],
  ['TUR', 'nurses', 4, 'tur_health_courses', 'Article 4 (2): at least four years or 4,600 hours', 'The law on nursing takes graduates of universities only (Law 6283, Article 1)'],
  ['TUR', 'primary_teach', 4, 'tur_teacher_law', 'Article 7 (2): at least a bachelor’s degree, then training at the academy of the ministry', 'A bachelor’s degree takes at least eight half-years (Law 2547, Article 3). The time at the academy comes on top and is not counted'],
  ['TUR', 'teachers', 4, 'tur_teacher_law', 'Article 7 (2): at least a bachelor’s degree, then training at the academy of the ministry', 'A bachelor’s degree takes at least eight half-years (Law 2547, Article 3). The time at the academy comes on top and is not counted'],
  ['MEX', 'doctors', 0, 'mex_professions', 'Second transitional article of the decree published on 2 January 1974: list of professions that need a title', `The law closes the work. ${NOT_SAID} It is the law of Mexico City; the states have their own`],
  ['MEX', 'nurses', 0, 'mex_nursing_norm', 'Sections 4.6, 4.13.1 and 5.5, PDF pages 6 to 8: a nurse has a degree and a licence that the state has registered', `The rule for the whole country. ${NOT_SAID} Technicians of nursing do part of the work with a diploma of upper secondary school`],
  ['MEX', 'primary_teach', 0, 'mex_professions', 'Second transitional article of the decree published on 2 January 1974: list of professions that need a title', `The law closes the work. ${NOT_SAID} It is the law of Mexico City; the states have their own`],
  ['MEX', 'teachers', 0, 'mex_professions', 'Second transitional article of the decree published on 2 January 1974: list of professions that need a title', `Teachers of the early years, of primary and of secondary schools. ${NOT_SAID} It is the law of Mexico City; the states have their own`],
  ['IDN', 'primary_teach', 4, 'idn_teacher_law', 'Article 9: a first degree or a diploma IV', 'Four years, as the name of the diploma says. A certificate as a teacher comes on top'],
  ['IDN', 'teachers', 4, 'idn_teacher_law', 'Article 9: a first degree or a diploma IV', 'Four years, as the name of the diploma says. A certificate as a teacher comes on top'],
  ['KEN', 'doctors', 6, 'ken_medicine_curriculum', 'PDF page 14: not less than six years', ''],
  ['KEN', 'nurses', 0, 'ken_nurses_act', 'Sections 13 and 19, PDF pages 11 and 15: a nurse has done the course that the council sets', `${NOT_SAID} We could not open what the council sets. The college of the state takes three years (Kenya Medical Training College, Department of Nursing)`],
  ['KEN', 'primary_teach', 0, 'ken_teacher_rules_news', 'What the commission for teachers said of Regulation 20 of its code', `A diploma replaced the shorter certificate in 2020. ${NOT_SAID} The site of the commission did not answer, so this is a newspaper that quotes it`],
  ['KEN', 'teachers', 0, 'ken_teacher_rules_news', 'What the commission for teachers said of Regulation 20 of its code', `Primary and secondary schools ask for a diploma. ${NOT_SAID} The site of the commission did not answer, so this is a newspaper that quotes it`],
  ['NGA', 'doctors', 4.5, 'nga_medical_standards', 'PDF page 94: not less than 54 months from direct entry', 'Who comes straight from school needs one more year before it'],
  ['NGA', 'nurses', 0, 'nga_nursing_act', 'Section 20, PDF page 12: who is not registered may not work as a nurse', `${NOT_SAID} The council of nurses sets the course, and its site did not answer`],
  ['NGA', 'primary_teach', 3, 'nga_teacher_standards', 'PDF page 12: at least three years', 'The certificate in education is the least that the council for teachers registers.'],
  ['NGA', 'teachers', 3, 'nga_teacher_standards', 'PDF page 12: at least three years', 'The certificate in education is the least that the council for teachers registers.'],
  ['ETH', 'doctors', 0, 'eth_health_exam', 'Article 2 (1), PDF page 2: an exam after the studies, for a licence', `${NOT_SAID} A university of the state takes six years (Arsi University)`],
  ['ETH', 'nurses', 0, 'eth_health_exam', 'Article 2 (1), PDF page 2: an exam after the studies, for a licence', `${NOT_SAID} Universities take four years (Wachemo University)`],
  ['ETH', 'primary_teach', 0, 'eth_teacher_profile', 'Section on professional standards: Directive 83 of 2013 on licences for teachers', `A licence asks for a degree and an exam. ${NOT_SAID} Not every teacher has one yet`],
  ['ETH', 'teachers', 0, 'eth_teacher_profile', 'Section on professional standards: Directive 83 of 2013 on licences for teachers', `A licence asks for a degree and an exam. ${NOT_SAID} Not every teacher has one yet`],
];
const facts = BY_LAW.map(([iso3, category, value, source_id, locator, note]) => ({
  iso3, indicator: FACT, category, value, unit: 'years', year: 2026, source_id, locator, quality: 'measured', method_id: 'm_training_by_law', note,
}));
const checks = BY_LAW.map(([iso3, category]) => ({
  iso3, indicator: FACT, category, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source',
  checked_by: WHO, checked_on: READ, note: 'Read in the law or in what the office in charge says of it. No second source was opened',
}));

const LEGAL = 'quoted for single figures from a law or an official report';
const source = (source_id, title, publisher, url, licence = LEGAL) => ({ source_id, title, publisher, url, accessed: READ, licence });
const EGOV = 'https://laws.e-gov.go.jp/api/1/lawdata/';
const sources = [
  source('jpn_school_law', 'School Education Act (Act 26 of 1947), in Japanese', 'Government of Japan, e-Gov', `${EGOV}322AC0000000026`),
  source('jpn_nurse_law', 'Act on Public Health Nurses, Midwives and Nurses (Act 203 of 1948), in Japanese', 'Government of Japan, e-Gov', `${EGOV}323AC0000000203`),
  source('jpn_teacher_law', 'Educational Personnel Certification Act (Act 147 of 1949), in Japanese', 'Government of Japan, e-Gov', `${EGOV}324AC0000000147`),
  source('gbr_medical_act', 'Medical Act 1983', 'UK legislation, The National Archives', 'https://www.legislation.gov.uk/ukpga/1983/54/section/5'),
  source('gbr_nursing_standards', 'Standards for pre-registration nursing programmes, 2023', 'Nursing and Midwifery Council, United Kingdom', 'https://www.nmc.org.uk/globalassets/sitedocuments/standards/2023-pre-reg-standards/part-3-updated-standards-for-pre-registration-nursing-programmes-2023.pdf'),
  source('gbr_teacher_rules', 'The Education (School Teachers’ Qualifications) (England) Regulations 2003', 'UK legislation, The National Archives', 'https://www.legislation.gov.uk/uksi/2003/1662/schedule/2'),
  source('tur_health_courses', 'Regulation on the least training of doctors, nurses, midwives, dentists, vets, pharmacists and architects, in Turkish', 'Council of Higher Education, Türkiye, read at the University of Health Sciences', 'https://sbu.edu.tr/uploads/3d06468d-523d-f67a-3a3f-3a0814c819c9/hemfakultemevzuatasegitimkosul.pdf'),
  source('tur_teacher_law', 'Law 7528 on the profession of teachers, in Turkish', 'Presidency of Türkiye, legislation system', 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.7528.htm'),
  source('mex_professions', 'Law on Article 5 of the Constitution, on the exercise of professions, in Spanish', 'Ministry of the Interior of Mexico, Orden Jurídico Nacional', 'https://www.ordenjuridico.gob.mx/Documentos/Federal/html/wo94137.html'),
  source('mex_nursing_norm', 'Official norm NOM-019-SSA3-2013 for the practice of nursing, in Spanish', 'Ministry of Health of Mexico', 'https://platiica.economia.gob.mx/wp-content/uploads/sites/2/PDF_Normas_Publicas/019ssa32013.pdf'),
  source('idn_teacher_law', 'Law 14 of 2005 on teachers and lecturers, in Indonesian', 'Ministry of Finance of Indonesia, legal documents', 'https://jdih.kemenkeu.go.id/fulltext/2005/14TAHUN2005UU.htm'),
  source('ken_medicine_curriculum', 'Bachelor of Medicine and Bachelor of Surgery: core curriculum, 2022', 'Kenya Medical Practitioners and Dentists Council', 'https://kmpdc.go.ke/resources/training_curriculums/2025/KMPDC_Curriculum_MBChB_Final_WEB.pdf'),
  source('ken_nurses_act', 'Nurses and Midwives Act, chapter 257, revised 2017', 'Republic of Kenya, read at the World Health Organization', 'https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_The-Nurses-and-Midwives-Act_1983asof2017.pdf'),
  source('ken_teacher_rules_news', 'TSC eases teacher entry rules, expands recognised qualifications', 'The Standard, Kenya', 'https://standardmedia.co.ke/education/article/2001563462/tsc-eases-teacher-entry-rules-expands-recognised-qualifications', 'quoted for a finding'),
  source('nga_medical_standards', 'Guidelines on minimum standards of medical and dental education in Nigeria (the Red Book), 2006', 'Medical and Dental Council of Nigeria, read at Nigeria Health Watch', 'https://nigeriahealthwatch.com/wp-content/themes/NigeriaHealthWatch/resources/462.pdf'),
  source('nga_nursing_act', 'Nursing and Midwifery (Registration, etc.) Act', 'Federal Republic of Nigeria, read at the Policy and Legal Advocacy Centre', 'https://placng.org/lawsofnigeria/laws/N143.pdf'),
  source('nga_teacher_standards', 'Nigeria Certificate in Education: minimum standards for general education courses, 2012', 'National Commission for Colleges of Education, Nigeria', 'https://ncce.gov.ng/NCCE-Digitization/minstandard/new_cul_pdf/general_edu.pdf'),
  source('eth_health_exam', 'Directive 1124 of 2026 on the licensing exam of health professions', 'Ministry of Health, Ethiopia', 'https://www.moh.gov.et/sites/default/files/2026-03/1124_2026_Health_Profession_Licensing_Exam_Implementation_Directive1.pdf'),
  source('eth_teacher_profile', 'Ethiopia: school leadership', 'UNESCO, Global Education Monitoring Report, PEER profiles', 'https://education-profiles.org/node/1438', 'quoted for a finding'),
];

const PLACES = new Set(BY_LAW.map(([iso3]) => iso3));
/** What carers.mjs brings. */
const BY_ANOTHER = new Set(['child_carers', 'health_carers']);
await keep({ by: WHO, mine: row => row.indicator === FACT && PLACES.has(row.iso3) && !BY_ANOTHER.has(row.category), facts, checks, sources });
for (const [iso3, rows] of Map.groupBy(facts, row => row.iso3)) {
  console.log(iso3, rows.map(row => `${row.category} ${row.value}`).join(', '));
}
