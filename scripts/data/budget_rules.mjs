// Rules that limit a state's debt, deficit or spending, read from the laws and reports themselves.
// Each number below stands with the words of its source, and every run checks that the source still says them.
// Which countries have a rule at all: a World Bank copy of the IMF's list, as of 2021. The IMF's own page refuses programs.
// Run: node scripts/data/budget_rules.mjs (RESUME=1 reuses the downloads in data/raw/budget_rules)
import { countries as ECCU, debt, sourceCells } from './lib/bank-publications.mjs';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { budgetSources, debtRule } from './lib/work-rules.mjs';
import { quote } from './lib/csv.mjs';
import { pdfText } from './lib/pdf.mjs';
import { readStata } from './lib/stata.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/budget_rules/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '600', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const places = readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD');
const COUNTRIES = new Set(places.map((c) => c.iso3));
const EU = 'AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE'.split(' ');
const CEMAC = ['CMR', 'CAF', 'TCD', 'COG', 'GNQ', 'GAB'];

/** id: [title, publisher, address, file, latin1, extra arguments] */
const SOURCES = {
  eu_protocol_12: ['Protocol (No 12) on the excessive deficit procedure, Treaty on European Union', 'European Union (copy of the UK National Archives)', 'https://www.legislation.gov.uk/eut/teu/attachment/13/data.htm?view=plain', 'protocol12.html'],
  eu_2024_1263: ['Regulation (EU) 2024/1263 on the coordination of economic policies and budgetary surveillance', 'Publications Office of the European Union', 'http://publications.europa.eu/resource/celex/32024R1263', 'eu1263.html', ['-H', 'Accept: application/xhtml+xml', '-H', 'Accept-Language: eng']],
  eu_2024_1264: ['Regulation (EU) 2024/1264 on the excessive deficit procedure', 'Publications Office of the European Union', 'http://publications.europa.eu/resource/celex/32024R1264', 'eu1264.html', ['-H', 'Accept: application/xhtml+xml', '-H', 'Accept-Language: eng']],
  rou_law_69_2010: ['Legea responsabilității fiscal-bugetare nr. 69/2010, republished in Monitorul Oficial 330/2015', 'Parliament of Romania (copy of legeaz.net)', 'https://legeaz.net/monitorul-oficial-330-2015/legeaa-69-2010-responsabilitatii-fiscal-bugetare', 'rou.html'],
  rou_ceilings_2026: ['Expunere de motive: Legea plafoanelor 2026', 'Government of Romania, on the site of the Senate', 'https://www.senat.ro/PAGINI/Buget/2026%5CLege%20plafoane%202026%5C/Expunere%20de%20motive%20.pdf', 'rou2026.pdf'],
  deu_basic_law: ['Grundgesetz, Artikel 109 und 115', 'Bundesministerium der Justiz', 'https://www.gesetze-im-internet.de/gg/art_109.html', 'deu109.html'],
  deu_basic_law_115: ['Grundgesetz, Artikel 115', 'Bundesministerium der Justiz', 'https://www.gesetze-im-internet.de/gg/art_115.html', 'deu115.html'],
  nor_innst_418: ['Innst. 418 S (2025–2026): Statens pensjonsfond 2026', 'Stortinget, Finanskomiteen', 'https://stortinget.no/globalassets/pdf/innstillinger/stortinget/2025-2026/inns-202526-418s.pdf', 'nor.pdf'],
  swe_framework: ['The fiscal policy framework, Skr. 2025/26:76', 'Government of Sweden', 'https://www.government.se/contentassets/afd79a1ff8954c78b7681f6a8fa6c8e1/the-fiscal-policy-framework-skr.-20252676.pdf', 'swe.pdf'],
  gbr_charter: ['Charter for Budget Responsibility, February 2026', 'HM Treasury', 'https://assets.publishing.service.gov.uk/media/699c2194d2b9c6ec5b6fbb7d/260220_-_Updated_Charter_-_February_2026.pdf', 'gbr.pdf'],
  bra_lcp_200: ['Lei Complementar 200/2023: regime fiscal sustentável', 'Presidência da República do Brasil', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp200.htm', 'bra.html'],
  ind_frbm_2026: ['Statements of fiscal policy as required under the Fiscal Responsibility and Budget Management Act, 2003', 'Ministry of Finance, Government of India', 'https://www.indiabudget.gov.in/doc/frbm1.pdf', 'ind.pdf'],
  nga_fra_2007: ['Fiscal Responsibility Act, 2007', 'National Assembly of Nigeria (copy of the Natural Resource Governance Institute)', 'https://s3.amazonaws.com/rgi-documents/5ebfe9fed1a293a5261b0d44dff4c46d1a359aa4.pdf', 'nga.pdf'],
  ken_senate_2025: ['Report on the 2025 Medium Term Debt Management Strategy', 'Parliament of Kenya, Senate, Committee on Finance and Budget', 'https://www.parliament.go.ke/sites/default/files/2025-03/Standing%20Committee%20on%20Finance%20and%20Budget%20Report%20on%20the%202025%20Medium%20Term%20Debt%20Management%20Strategy.pdf', 'ken.pdf'],
  cemac_2024: ['Rapport de Surveillance Multilatérale 2024 et Perspectives 2025 et 2026', 'Commission de la CEMAC', 'https://cemac.int/wp-content/uploads/2025/12/Rapport-de-Surveillance-Multilaterale-2024-et-Perspectives-2025-et-2026.pdf', 'cemac.pdf'],
};
const entity = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const texts = {};
const textOf = (id) => {
  if (texts[id] === undefined) {
    const [, , url, name, extra] = SOURCES[id];
    const path = fetchTo(url, name, extra);
    const raw = name.endsWith('.pdf') ? pdfText(path) : entity(entity(readFileSync(path, id === 'bra_lcp_200' ? 'latin1' : 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')));
    texts[id] = raw.normalize('NFC').replace(/\s+/g, ' ');
  }
  return texts[id];
};
const says = (id, words) => {
  if (!textOf(id).includes(words)) {
    throw new Error(id + ' does not say: ' + words);
  }
  return '"' + words + '"';
};

const facts = [];
const checks = [];
const numbered = new Set();
/** One limit: its countries, level (national or union), rule, value, source, place in it, the words, a note, and the second look. */
const limit = (indicator, unit, isos, category, value, year, id, place, words, note, second) => {
  const locator = place + ': ' + says(id, words);
  for (const iso of isos) {
    if (!COUNTRIES.has(iso)) {
      continue;
    }
    numbered.add(iso);
    facts.push([iso, indicator, category, value, unit, year, id, locator, 'measured', 'm_budget_rules', note]);
    checks.push([iso, indicator, category, second ? 'second_source' : 'range', second?.[0] ?? '', second ? value : '', second ? 0 : '', second ? 'agrees' : 'no_second_source', WHO, READ, second ? says(second[0], second[1]) : 'The words of the source were compared with the number. No second source was read', '', '']);
  }
};
const share = (...args) => limit('budget_rule_limit', 'share_of_gdp', ...args);
const years = (...args) => limit('budget_rule_years', 'years', ...args);

// ---- the European Union
share(EU, 'union|debt', 0.6, 2026, 'eu_protocol_12', 'Article 1', '60 % for the ratio of government debt to gross domestic product at market prices', 'A reference value: a country above it must bring its debt down, not at once', ['eu_2024_1263', 'government debt not exceeding 60 % of GDP']);
share(EU, 'union|deficit', 0.03, 2026, 'eu_protocol_12', 'Article 1', '3 % for the ratio of the planned or actual government deficit to gross domestic product at market prices', 'A reference value. A country above it gets a procedure and a date', ['eu_2024_1264', 'reference value of 3 % of the GDP']);
share(EU, 'union|debt_fall_high', 0.01, 2026, 'eu_2024_1263', 'Article 7', '1 percentage point of GDP as long as the general government debt-to-GDP ratio exceeds 90 %', 'How much debt must fall a year, on average over the plan, when it is above 90% of GDP');
share(EU, 'union|debt_fall', 0.005, 2026, 'eu_2024_1263', 'Article 7', '0,5 percentage points of GDP as long as the general government debt-to-GDP ratio remains between 60 % and 90 %', 'How much debt must fall a year, on average over the plan, when it is between 60 and 90% of GDP');
share(EU, 'union|deficit_cut', 0.005, 2026, 'eu_2024_1264', 'On the recommendations of the Council under Article 126(7) of the treaty', 'minimum annual structural adjustment of at least 0,5 % of GDP as a benchmark', 'How much a country in the procedure must cut its deficit a year, leaving the business cycle out. From 2025 to 2027 the Commission may count the rise of interest');
years(EU, 'union|plan', 4, 2026, 'eu_2024_1263', 'Article 5', 'covering an adjustment period of four years and its possible extension by up to three years', 'Years to bring debt onto a path down');
years(EU, 'union|plan_longest', 7, 2026, 'eu_2024_1263', 'Article 5', 'covering an adjustment period of four years and its possible extension by up to three years', 'Four years and three more, for a country that commits to reforms and investment');

// ---- countries
share(['ROU'], 'national|debt', 0.6, 2015, 'rou_law_69_2010', 'Art. 9', 'Datoria publică, conform metodologiei Uniunii Europene, nu va depăși 60% din produsul intern brut', 'Above it the government must bring debt down (Art. 10) and act by law within the next half-year (Art. 13.4). The government wrote in 2026 that parts of this law are being changed to fit the new European rules', ['rou_ceilings_2026', 'în situația depășirii pragului de 60% din PIB, Guvernul are obligația de a iniția un program de reducere a datoriei']);
share(['ROU'], 'national|freeze_pay', 0.5, 2015, 'rou_law_69_2010', 'Art. 13.2', 'înghețarea cheltuielilor totale privind salariile din sectorul public', 'A step by the level of debt: above 50% of GDP a law must freeze the total pay of the public sector, at the latest in the half-year after. The law names no end: it holds while debt is above the step. It does not apply in extraordinary circumstances (Art. 13.5)');
share(['ROU'], 'national|freeze_social', 0.55, 2015, 'rou_law_69_2010', 'Art. 13.3', 'înghețarea cheltuielilor totale privind asistența socială din sistemul public', 'A step by the level of debt: above 55% of GDP a law must also freeze the total of social assistance, at the latest in the half-year after. The law names no end: it holds while debt is above the step. It does not apply in extraordinary circumstances (Art. 13.5)');
share(['ROU'], 'national|structural_deficit', 0.005, 2015, 'rou_law_69_2010', 'Art. 7', 'al administrației publice de -0,5% din produsul intern brut la prețurile pieței', 'Leaving the business cycle out. 1% when debt is far below 60% of GDP');
share(['DEU'], 'national|structural_deficit', 0.0035, 2026, 'deu_basic_law_115', 'Art. 115(2)', 'wenn die Einnahmen aus Krediten 0,35 vom Hundert im Verhältnis zum nominalen Bruttoinlandsprodukt nicht überschreiten', 'The federal state, leaving the business cycle out. Defence, civil protection, secret services and cyber security above 1% of GDP do not count. Parliament can lift it in an emergency', ['deu_basic_law', 'wenn die Einnahmen aus Krediten 0,35 vom Hundert im Verhältnis zum nominalen Bruttoinlandsprodukt nicht überschreiten']);
share(['DEU'], 'national|structural_deficit_regions', 0.0035, 2026, 'deu_basic_law', 'Art. 109(3)', 'Die Gesamtheit der Länder entspricht Satz 1, wenn die durch sie erzielten Einnahmen aus Krediten 0,35 vom Hundert im Verhältnis zum nominalen Bruttoinlandsprodukt nicht überschreiten', 'All federal states (Länder) together, on top of the federation');
share(['SWE'], 'national|debt', 0.35, 2026, 'swe_framework', 'Summary', 'The debt anchor of 35% of GDP is a benchmark', 'A benchmark, not a ceiling');
share(['SWE'], 'national|structural_deficit', 0, 2027, 'swe_framework', 'Summary', 'From 2027 onwards, the target is to achieve balance over a business cycle', 'Balance over the business cycle from 2027. Until 2026 a surplus of a third of 1% of GDP');
share(['IND'], 'national|debt', 0.6, 2026, 'ind_frbm_2026', 'Introduction', 'limit the General Government Debt to 60 per cent of GDP and the Central Government Debt to 40 per cent of GDP, by 31st March, 2025', 'The centre and the states together; 40% for the centre alone. The date has passed. The government now aims at 50% for the centre by 2030-31, give or take a point');
share(['IND'], 'national|deficit', 0.03, 2026, 'ind_frbm_2026', 'Introduction', 'limit the Fiscal Deficit upto three per cent of Gross Domestic Product by 31st March, 2021', 'The centre alone. It was missed: the same paper plans 4.3% for 2026-27');
share(['NGA'], 'national|deficit', 0.03, 2007, 'nga_fra_2007', 'Section 12(1)', 'a deficit, not exceeding three per cent of the estimated Gross Domestic Product or any sustainable percentage as may be determined by the national Assembly', 'The federal government. Parliament may set another share, and the president may go above it for national security');
share(['KEN'], 'national|debt', 0.55, 2025, 'ken_senate_2025', 'Recommendations', 'threshold of 55%', 'Debt in present value, which is below its face value for cheap loans. It stood at 63% in June 2024, says the same report');
share(CEMAC, 'union|debt', 0.7, 2025, 'cemac_2024', 'Results of the surveillance', 'plafond communautaire de 70% du PIB', 'Debt at home and abroad');
share(CEMAC, 'union|deficit', 0.015, 2025, 'cemac_2024', 'Criteria', 'Ce critère est respecté lorsque le solde budgétaire de référence est supérieur ou égal à -1,5 % du PIB', 'The reference balance, which evens out what comes in from oil over the years. For the Central African Republic the balance with grants');
// The two publications describe a regional objective. The national limits have separate rows.
for (const iso of ECCU) {
  if (!COUNTRIES.has(iso)) {
    continue;
  }
  numbered.add(iso);
  facts.push([iso, 'budget_rule_limit', 'union|debt', 0.6, 'share_of_gdp', 2026, debt.source, debt.locator, 'measured', 'm_budget_rules', debt.note]);
  checks.push([iso, 'budget_rule_limit', 'union|debt', 'second_source', 'atg_budget_2023', 0.6, 0, 'agrees', 'lead', '2027-01-02', debt.locator, '2023', '']);
}

// ---- spending rules
const spend = (iso, part, value, id, place, words, note) => {
  numbered.add(iso);
  facts.push([iso, 'spending_growth_limit', part, value, 'share', 2023, id, place + ': ' + says(id, words), 'measured', 'm_budget_rules', note]);
  checks.push([iso, 'spending_growth_limit', part, 'range', '', '', '', 'no_second_source', WHO, READ, 'The words of the source were compared with the number. No second source was read', '', '']);
};
spend('BRA', 'of_revenue_growth', 0.7, 'bra_lcp_200', 'Art. 5, I', '70% (setenta por cento)', 'Spending may grow by this share of the growth of revenue, both without the rise of prices. 50% in the year after a missed target');
spend('BRA', 'lowest', 0.006, 'bra_lcp_200', 'Art. 5, §1', '0,6% a.a. (seis décimos por cento ao ano)', 'Spending may always grow this much a year, without the rise of prices');
spend('BRA', 'highest', 0.025, 'bra_lcp_200', 'Art. 5, §1', '2,5% a.a. (dois inteiros e cinco décimos por cento ao ano)', 'Spending may never grow more than this a year, without the rise of prices');

// ---- what kind of answer each country has
const state = (iso, kind, year, id, locator, note, method = 'm_budget_rules') => {
  facts.push([iso, 'budget_rule_state', kind, 1, 'share', year, id, locator, 'measured', method, note]);
  checks.push([iso, 'budget_rule_state', kind, 'range', '', '', '', 'no_second_source', WHO, READ, 'Read once', '', '']);
};
state(...debtRule());
const WITHOUT = {
  GBR: ['gbr_charter', 'Paragraph 3.6', 'the current budget must then remain in balance or in surplus from the third year of the rolling forecast periods', 'Day-to-day spending must be covered by revenue in the third year ahead, and debt must fall as a share of the economy by then. No number for debt'],
  NOR: ['nor_innst_418', 'Summary', 'Handlingsregelen knytter bruken av fondsmidler over tid til forventet realavkastning av SPU', "No limit on debt or deficit as a share of GDP. Over time the state may take from its fund what the fund earns above prices, put at 3% a year: see the fund's rule (swf_withdrawal_rate)"],
};
for (const iso of [...numbered].sort()) {
  const first = facts.find((f) => f[0] === iso);
  state(iso, 'number', first[5], first[6], first[7], ECCU.includes(iso) ? debt.note : 'Its limits are in budget_rule_limit, budget_rule_years or spending_growth_limit');
}
for (const [iso, [id, place, words, note]] of Object.entries(WITHOUT)) {
  state(iso, 'no_number', 2026, id, place + ': ' + says(id, words), note);
}
const zip = fetchTo('https://reproducibility.worldbank.org/catalog/111/download/290/RR_WLD_2024_84-v03.zip', 'package.zip');
const inside = execFileSync('unzip', ['-Z1', zip], { encoding: 'utf8' }).split('\n').find((n) => n.endsWith('LU_Fiscal_Rules_Thru_2022.dta'));
execFileSync('unzip', ['-o', '-q', '-j', zip, inside, '-d', RAW]);
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z]/g, '');
const byName = new Map(places.map((c) => [norm(c.name ?? c.country), c.iso3]));
const OTHER = { bahamasthe: 'BHS', congorepublicof: 'COG', costarica: 'CRI', cotedivoire: 'CIV', czechrepublic: 'CZE', hongkongsar: 'HKG', montenegrorepof: 'MNE', russia: 'RUS', slovakia: 'SVK', srilanka: 'LKA', vietnam: 'VNM', iran: 'IRN', tanzania: 'TZA', stkittsandnevis: 'KNA', stlucia: 'LCA', stvincentandthegrenadines: 'VCT', guineabissau: 'GNB', caboverde: 'CPV', unitedstates: 'USA', unitedkingdom: 'GBR', timorleste: 'TLS', kosovo: 'XKX' };
const KINDS = { erexpenditurerule: 'spending', rrrevenuerule: 'revenue', bbrbudgetbalancerule: 'balance', drdebtrule: 'debt' };
const lost = [];
let unread = 0;
for (const row of readStata(RAW + 'LU_Fiscal_Rules_Thru_2022.dta').rows.filter((r) => r.year === 2021)) {
  const iso = OTHER[norm(row.country)] ?? byName.get(norm(row.country));
  if (!iso || !COUNTRIES.has(iso)) {
    lost.push(row.country);
    continue;
  }
  const kinds = Object.entries(KINDS).filter(([k]) => row[k] === 1).map(([, name]) => name);
  if (kinds.length === 0) {
    continue;
  }
  const own = checks.find((c) => c[0] === iso && c[1] === 'budget_rule_state');
  if (own) {
    own[3] = 'second_source';
    own[4] = 'imf_fiscal_rules_wb';
    own[5] = 1;
    own[6] = 0;
    own[7] = 'agrees';
    own[10] = "The IMF's list of 2021 has rules on " + kinds.join(', ') + ' for this country';
    own[11] = 2021;
    continue;
  }
  unread++;
  state(iso, 'unread', 2021, 'imf_fiscal_rules_wb', 'LU_Fiscal_Rules_Thru_2022.dta, ' + row.country + ', 2021', 'It has rules on ' + kinds.join(', ') + '. We have not read their numbers');
}

const order = (rows) => rows.sort((a, b) => (a[1] + a[0] + a[2] < b[1] + b[0] + b[2] ? -1 : 1));
const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_budget_rules.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...order(facts)]));
writeFileSync('data/checks/economy_budget_rules.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...order(checks)]));
writeFileSync(
  'data/sources/budget_rules.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ...[debt.source, 'atg_budget_2023', 'lca_strategy_dates'].map(sourceCells),
    ...budgetSources.map(s=>[s.source_id,s.title,s.publisher,s.url,s.accessed,s.licence]),
    ...Object.entries(SOURCES).map(([id, [title, publisher, url]]) => [id, title, publisher, url, READ, 'quoted for single figures from a law or an official report']),
    ['imf_fiscal_rules_wb', "Fiscal Rules during Global Crises: copy of the IMF's Fiscal Rules Dataset 1985-2021", 'World Bank, Reproducible Research Repository', 'https://reproducibility.worldbank.org/catalog/111', READ, 'quoted for the yes or no of each kind of rule'],
  ]),
);
writeFileSync(
  'data/methods/budget_rules.csv',
  csv([
    ['method_id', 'title', 'explanation', 'formula', 'inputs'],
    ['m_budget_rules', "What limits a state's budget", "We read the law, or an official report on it, and write down its numbers as shares of GDP or as years. The words stand in each record.\n\nA country can have a rule of its own and one of a union of countries. We keep both, because which one binds first can change.\n\nFour answers are kept apart. A rule with a number that we read. A rule without a number for debt or deficit. A rule on the IMF's list of 2021 whose number we have not read. And no answer: the country is not on that list, which does not prove that it has no rule.\n\nA rule on paper is not a rule that is kept. Many of these limits are passed today.", 'the number in the text of the rule', ''],
  ]),
);
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
if (!have.includes('\nm_budget_rules,')) {
  writeFileSync(FORMULAS, have + csv([['m_budget_rules', 'x = x_{\\text{law}}', 'x: the limit | x_law: the number in the text of the rule', '', '']]));
}
const count = {};
for (const f of facts) {
  count[f[1]] = (count[f[1]] ?? 0) + 1;
}
console.log(JSON.stringify({ count, numbered: numbered.size, unread, lost }));
await save();
