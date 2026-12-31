// What happens to the rent of a tenant who stays: rent_running_rule, by rule.
//   Germany: shares of leases, IW short report 51/2025 (survey of 5,149 tenants in 2024), and the Civil Code (rent_level_months, rent_rise_cap_3y).
//   Others: our reading of the remarks in OECD Affordable Housing Database PH6.1 and of a box of the ECB. 1 = the rule for most leases.
// Countries on which the sources are silent are left out. Needs the downloads of economy_rents.mjs. RESUME=1 uses the saved ones.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/rents';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const URLS = {
  rules: ['PH6-1.xlsx', 'https://webfs.oecd.org/Els-com/Affordable_Housing_Database/PH6-1-Rental-regulation.xlsx'],
  ecb: ['ecb2019.html', 'https://www.ecb.europa.eu/pub/economic-bulletin/focus/2019/html/ecb.ebbox201904_05~79baf840ca.en.html'],
  iw: ['iw2025.pdf', 'https://www.iwkoeln.de/fileadmin/user_upload/Studien/Kurzberichte/PDF/2025/IW-Kurzbericht_2025-Indexmieten.pdf'],
  law: ['bgb558.html', 'https://www.gesetze-im-internet.de/bgb/__558.html'],
};
mkdirSync(RAW, { recursive: true });
const get = (id) => {
  const [name, url] = URLS[id];
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, '-o', path, url]);
  }
  return path;
};
const squeeze = (t) => t.replace(/\s+/g, ' ').trim();
const page = (id) => squeeze(new TextDecoder(id === 'law' ? 'latin1' : 'utf-8').decode(readFileSync(get(id))).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/&[a-z]+;/g, ' '));
const says = (text, who, words) => {
  if (!text.includes(words)) {
    throw new Error(who + ' does not say: ' + words);
  }
  return words;
};
const facts = [];
const checks = [];
const put = (iso3, indicator, category, value, unit, year, source_id, locator, quality, method_id, note, second) => {
  facts.push({ iso3, indicator, category, value, unit, year, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-3', checked_on: READ, note: 'No second source was found.', second_year: '', ...second });
};

// Germany
const iw = squeeze(pdfText(get('iw')));
says(iw, 'IW', 'geben nur 2,6 bzw. 3,0 % an, einen Index- bzw. Staffelmietvertrag abgeschlossen');
says(iw, 'IW', 'mit 92,0 % der unbefristete Mietvertrag dar, der eine Anhebung der Miethöhe bis zur ortsüblichen');
says(iw, 'IW', 'Bei den restlichen 2,4 %');
const GERMAN = { prices: [0.026, 'Leases tied to the consumer price index.'], steps: [0.03, 'Leases with fixed steps.'], local_level: [0.92, 'Open-ended leases. The rent may be raised up to what is usual for similar homes in the area. The law gives no right to a cut.'], other: [0.024, 'Leases for a fixed time, other kinds, or no answer.'] };
for (const [rule, [v, note]] of Object.entries(GERMAN)) {
  put('DEU', 'rent_running_rule', rule, v, 'share', '2024', 'iw_index_leases_2025', 'IW short report 51/2025, page 2, survey of 5,149 tenants in 2024', 'measured', '', note);
}
const law = page('law');
says(law, 'Civil Code', 'in den letzten sechs Jahren vereinbart oder');
says(law, 'Civil Code', 'innerhalb von drei Jahren');
says(law, 'Civil Code', 'nicht um mehr als 20 vom Hundert erhöhen');
says(law, 'Civil Code', 'beträgt 15 vom Hundert');
const LAW = { result: 'agrees', check: 'source_reread', note: 'The text of the law was read twice.' };
put('DEU', 'rent_level_months', '', 72, 'months', '2026', 'de_civil_code_rent', 'Civil Code, section 558, paragraph 2', 'measured', '', 'The usual rent of an area is made of rents agreed or changed in the last six years.', LAW);
put('DEU', 'rent_rise_cap_3y', '', 0.2, 'share', '2026', 'de_civil_code_rent', 'Civil Code, section 558, paragraph 3', 'measured', '', '15% where homes are short and the state has named the area.', LAW);

// Other countries, by the words of the source
const names = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, c.name]));
names.set('CZE', 'Czechia').set('TUR', 'Türkiye').set('GBR', 'United Kingdom (England)').set('USA', 'United States');
const text = (c) => squeeze(String(c ?? ''));
const remarks = new Map(readXlsx(get('rules'), 'xl/worksheets/sheet1.xml').map((r) => [text(r[0]), r.slice(4, 7).map(text).join(' ')]));
const lengths = new Map(readXlsx(get('rules'), 'xl/worksheets/sheet2.xml').map((r) => [text(r[0]), text(r[2])]));
const RULES = {
  prices: { BEL: 'Rent usually increases with health index', BRA: 'Rent increases are tied to the IGP-M index', CHL: 'Rent readjusted based on CPI', COL: 'Rent readjusted based on the CPI', CRI: 'Rent can be adjusted based on the interannual price index', DNK: 'Annual rent increases are calculated based on the Net Price Index', ISL: 'Rent levels are often calculated based on CPI', IRL: 'Rent increases cannot exceed general inflation rate', MEX: 'The increases are usually aligned with the annual inflation rate', NLD: 'Rent increases can equal inflation +1% at maximum', NOR: 'Rent may be index regulated yearly', PRT: 'General rents are increased with national price index', ESP: 'the rent cannot be increased annually above the variation of the general price index', TUR: 'Rent increases with CPI' },
  local_level: { SWE: 'shall not exceed rent of comparable units by too far' },
  landlord: { AUS: 'landlords may increase the rent once every 6 or 12 months', CAN: 'rent for sitting tenants can by increased by a designated amount once or twice per year', CZE: 'Landlords can increase rent levels by up to 20% within a 3-year period', NZL: 'Landlords can increase the rent freely', POL: 'Rent increases cannot take place more often than once in six months' },
  costs: { CHE: 'Rent increases are based on changes in the average mortgage rate or other costs' },
};
for (const [rule, list] of Object.entries(RULES)) {
  for (const [iso3, words] of Object.entries(list)) {
    says(remarks.get(names.get(iso3)) ?? '', names.get(iso3), words);
    put(iso3, 'rent_running_rule', rule, 1, 'share', '2023', 'oecd_ph61', 'PH6.1, table PH6.1.1, ' + names.get(iso3) + ', remark', 'estimated', 'm_rent_running_rule', 'The OECD: "' + words + '".');
  }
}
const ecb = page('ecb');
const EURO = says(ecb, 'ECB', 'In France and Italy, rent increases cannot usually exceed, respectively, a rent reference index');
for (const iso3 of ['FRA', 'ITA']) {
  put(iso3, 'rent_running_rule', 'prices', 1, 'share', '2019', 'ecb_rents_2019', 'Economic Bulletin 4/2019, box 5', 'estimated', 'm_rent_running_rule', 'The European Central Bank: "' + EURO + '", both based on consumer prices.');
}
for (const iso3 of ['USA', 'GRC', 'ISR', 'MLT', 'FIN', 'GBR']) {
  const said = lengths.get(names.get(iso3));
  if (!/^\d+ (?:months|years)/.test(said ?? '')) {
    throw new Error(iso3 + ': no fixed length: ' + said);
  }
  put(iso3, 'rent_running_rule', 'contract_end', 1, 'share', '2023', 'oecd_ph61', 'PH6.1, table PH6.1.2, ' + names.get(iso3) + ', typical minimum duration', 'estimated', 'm_rent_running_rule', 'No rule for the rent within a lease is named, and a lease typically runs ' + said + '. So we take the rent as set anew at its end.');
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_rent_rules.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'iw_index_leases_2025', title: 'Index leases stay rare, except in new buildings and big cities (in German)', publisher: 'German Economic Institute (IW)', url: URLS.iw[1], accessed: READ, licence: 'quoted for findings; the publisher keeps all rights' },
  { source_id: 'de_civil_code_rent', title: 'German Civil Code, raising the rent up to what is usual in the area (in German)', publisher: 'Federal Ministry of Justice', url: URLS.law[1], accessed: READ, licence: 'quoted for single figures; German law texts are free of copyright (Copyright Act, section 5)' },
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_rent_running_rule', title: 'What happens to the rent of a tenant who stays', explanation: 'We read what the ministries told the OECD, or what the European Central Bank wrote, and put each country under the one rule that its words name for most leases. The number 1 stands for that rule. It is our reading, not a count of leases: other kinds of lease exist beside it. Where the source names no rule and leases run for a fixed time, we take it that the rent is set anew when the lease ends. Countries on which the sources are silent are left out.', formula: '1 = the rule that the source names for most leases', inputs: 'rent_running_rule' },
]);
console.log(facts.map((f) => f.iso3 + ' ' + f.indicator + ' ' + f.category + ' ' + f.value).join(', '));
await save();
