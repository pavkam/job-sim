// The rules of the funds in which states save what oil, gas and ores bring in: what goes in, what may come out, how much of them is abroad.
//   swf_in_rule and swf_out_rule: which rule holds. swf_withdrawal_rate, swf_return_share, swf_loan_limit: its number, where it has one.
//   swf_out_per_in: what the budget took out for each dollar of oil income that went in. swf_abroad_share: how much is held abroad.
// Each record stands with the words of its source, and every run checks that the source still says them.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/fund_rules/';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
mkdirSync(RAW, { recursive: true });

const ownWords = (iso, name) => ['Self-assessment ' + iso.year + ': ' + name, 'International Forum of Sovereign Wealth Funds', 'https://www.ifswf.org/assessment/' + iso.id + '-' + iso.year, 'quoted for single sentences; we found no terms that could be read on its site'];
const NEWS = 'quoted for single sentences; the publisher keeps the copyright';
/** id: [title, publisher, address, licence] */
const SOURCES = {
  nbim_about: ['About the fund', 'Norges Bank Investment Management', 'https://www.nbim.no/en/about-us/about-the-fund/', 'quoted for single sentences; its site allows copies for personal non-commercial use only'],
  nor_budget_2026: ['National Budget 2026, chapter 3.1, English translation', 'Norwegian Ministry of Finance', 'https://www.regjeringen.no/contentassets/6b87b3bf3f2d43cc813e09630547cc9c/engelsk_kap_3.1.pdf', 'quoted for single figures; a public document of the state of Norway'],
  ifswf_kwt: ownWords({ id: 'kia', year: 2022 }, 'Kuwait Investment Authority'),
  ifswf_are: ownWords({ id: 'adia', year: 2025 }, 'Abu Dhabi Investment Authority'),
  ifswf_qat: ownWords({ id: 'qia', year: 2025 }, 'Qatar Investment Authority'),
  ifswf_aze: ownWords({ id: 'sofaz', year: 2025 }, 'State Oil Fund of the Republic of Azerbaijan'),
  ifswf_bwa: ownWords({ id: 'pula', year: 2025 }, 'Pula Fund'),
  ifswf_tls: ownWords({ id: 'tlpf', year: 2025 }, 'Petroleum Fund of Timor-Leste'),
  ifswf_nga: ownWords({ id: 'nsia', year: 2025 }, 'Nigeria Sovereign Investment Authority'),
  ifswf_omn: ownWords({ id: 'oia', year: 2025 }, 'Oman Investment Authority'),
  ifswf_lby: ownWords({ id: 'lia', year: 2025 }, 'Libyan Investment Authority'),
  ifswf_sgp: ownWords({ id: 'gic', year: 2025 }, 'GIC'),
  sgp_nirc: ['Net Investment Returns Contribution', 'Ministry of Finance, Singapore', 'https://www.mof.gov.sg/policies/reserves/net-investment-returns-contribution/', 'quoted for single sentences; the ministry keeps the copyright'],
  kwt_decree_2026: ['Kuwaiti government to borrow from Future Generations Fund, 2 September 2026', 'Arab News', 'https://www.arabnews.pk/business/kuwaiti-government-to-borrow-from-future-generations-fund-3000122', NEWS],
  kwt_decree_2026_b: ['Kuwait allows borrowing from Future Generations Fund, 7 September 2026', 'AGBI', 'https://www.agbi.com/economy/2026/09/kuwait-allows-borrowing-from-future-generations-fund/', NEWS],
  sofaz_2025: ['Revenue and expenditure statement for January to December 2025', 'State Oil Fund of the Republic of Azerbaijan', 'https://oilfund.az/en/fund/press-room/news-archive/1759', 'quoted for single figures; the fund keeps the copyright'],
  kaz_plan_2027: ['Foreign-currency assets of the National Fund to increase to USD 70.6 billion by 2029, 25 August 2026', 'Ministry of National Economy of the Republic of Kazakhstan', 'https://www.gov.kz/memleket/entities/economy/press/news/details/1279482?lang=en', 'quoted for single figures; a public notice of the government of Kazakhstan'],
  kaz_oil_2027: ['What Kazakhstan expects to earn from oil in 2027, 15 October 2026', 'The Astana Times', 'https://astanatimes.com/2026/10/what-kazakhstan-expects-to-earn-from-oil-in-2027/', NEWS],
  kaz_transfers: ["The transfer trap: why high oil prices aren't saving Kazakhstan's wealth fund, 15 April 2026", 'Kursiv Media', 'https://kz.kursiv.media/en/2026-04-15/engk-yeri-the-transfer-trap-why-high-oil-prices-arent-saving-kazakhstans-wealth-fund/', NEWS],
  kaz_assets_2026: ["Kazakhstan's National Fund earns KZT 10.2 trillion in 2025, 29 January 2026", 'Kazinform', 'https://qazinform.com/news/kazakhstans-national-fund-earns-kzt102tn-in-2025-driven-by-return-on-investment-7f474c', NEWS],
  rus_rule_2026: ['Russia pauses budget rule changes as oil price spike eases pressure, 24 March 2026', 'The Moscow Times', 'https://www.themoscowtimes.com/2026/03/24/russia-pauses-budget-rule-changes-as-oil-price-spike-eases-pressure-reuters-a92320', NEWS],
  tto_hsf: ['Central government fiscal balance, Consolidated Fund and Heritage and Stabilisation Fund', 'Ministry of Finance, Trinidad and Tobago', 'https://www.finance.gov.tt/wp-content/uploads/2026/07/Central-Govt-Fiscal-Balance-Consolidate-and-HS-Funds.pdf', 'quoted for single sentences; a public document of the ministry'],
  guy_nrf_2024: ['Natural Resource Fund, annual report 2024', 'Ministry of Finance, Guyana', 'https://finance.gov.gy/wp-content/uploads/2025/11/2024_NRF_Annual_Report_Final_Draft-JD0715_GE1507-Final-Print.pdf', 'quoted for single figures; a public report of the ministry'],
  dza_frr: ['Budget Algérie : le solde du FRR à un dinar, bientôt une tradition, 14 October 2025', 'Maghreb Émergent', 'https://maghrebemergent.news/fr/budget-algerie-le-solde-du-frr-a-un-dinar-bientot-une-tradition/', NEWS],
  omn_oia_2025: ['OIA posts record OMR 2.9 billion profit in 2025', 'Times of Oman', 'https://timesofoman.com/article/171978-oia-posts-record-omr29-billion-profit-in-2025-ranks-3rd-globally', NEWS],
  irq_no_fund: ['Report on public finances in Iraq, 11 May 2026', 'The National', 'https://thenationalnews.com/business/energy/2026/05/11/iraqs-pm-designate-confronts-worst-fiscal-crisis-in-decade-after-iran-war-oil-shock/', NEWS],
};
const entity = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&nbsp;/g, ' ').replace(/&rsquo;/g, '’').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const texts = {};
const textOf = (id) => {
  if (texts[id] === undefined) {
    const url = SOURCES[id][2];
    const path = RAW + id + (url.endsWith('.pdf') ? '.pdf' : '.html');
    if (process.env.RESUME !== '1' || !existsSync(path)) {
      curl(['-s', '-f', '-L', '--compressed', '-m', '120', '-A', UA, '-o', path, url]);
    }
    let raw;
    if (path.endsWith('.pdf')) {
      raw = pdfText(path);
    } else {
      const page = readFileSync(path, 'utf8');
      // The forum's pages carry their text as data for a script. It is read here, not run.
      raw = id.startsWith('ifswf_')
        ? [...page.matchAll(/\\"text\\":\\"((?:[^"\\]|\\\\.|\\(?!"))*)\\"/g)].map((m) => m[1]).join(' ')
        : entity(page.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '));
    }
    texts[id] = raw.normalize('NFC').replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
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
const put = (iso3, indicator, category, value, year, source_id, place, words, note, more = {}) => {
  const locator = place + ': ' + [words].flat().map((w) => says(source_id, w)).join('; ') + (more.also ? '; ' + SOURCES[more.also[0]][1] + ': ' + says(...more.also) : '');
  facts.push({ iso3, indicator, category, value: Number(value.toPrecision(4)), unit: more.unit ?? 'share', year, source_id, locator, quality: more.quality ?? 'measured', method_id: more.method ?? 'm_fund_rule', note });
  checks.push({ iso3, indicator, category, check: more.second ? 'second_source' : 'source_reread', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-3', checked_on: READ, note: 'Read once, by one person.', second_year: '', ...more.second });
};
const agrees = (second_source_id, second_value, second_year, note) => ({ second_source_id, second_value, second_year, difference_pct: 0, result: 'agrees', note });
const goesIn = (iso3, rule, ...rest) => put(iso3, 'swf_in_rule', rule, 1, ...rest);
const comesOut = (iso3, rule, ...rest) => put(iso3, 'swf_out_rule', rule, 1, ...rest);

goesIn('NOR', 'all', 2026, 'nbim_about', 'How the fund grows', 'revenue from oil and gas production is transferred to the fund', "What the state gets from oil and gas after its own costs. The oil companies' own share stays with them.");
comesOut('NOR', 'return', 2026, 'nbim_about', 'How the savings are spent', 'the government is to spend only the equivalent of the real return on the fund', 'On average over the years. The number is in swf_withdrawal_rate.');
goesIn('KWT', 'surplus', 2022, 'ifswf_kwt', 'Principle 4', 'so as to become a transfer only when there is a surplus in the budget', 'Until 2020 a tenth of all income of the state went in every year, by the law of 1976.');
comesOut('KWT', 'loan', 2026, 'kwt_decree_2026', 'Text', 'any loan taken from the fund must be repaid once the state budget posts a surplus', 'Future Generations Fund. Before September 2026 nothing could be taken out without a law for it. Loans in a year may not be more than the usual return of a year.');
put('KWT', 'swf_loan_limit', '', 0.1, 2026, 'kwt_decree_2026', 'Borrowing limits', "the outstanding balance of accumulated loans cannot exceed 10 percent of the reserve's net asset value", 'Future Generations Fund: all loans together.', { second: (says('kwt_decree_2026_b', 'Total loans must not exceed 10 percent of the net asset value of the fund'), agrees('kwt_decree_2026_b', 0.1, 2026, 'Another paper reports the same limit from the same decree.')) });
goesIn('ARE', 'surplus', 2025, 'ifswf_are', 'Principle 4', 'provides ADIA with funds that are allocated for investment and surplus to its budgetary requirements', 'Abu Dhabi, which has nearly all of the oil. The other emirates have budgets of their own.');
comesOut('ARE', 'need', 2025, 'ifswf_are', 'Principle 4', 'make available, as needed, to the Government of the Emirate of Abu Dhabi the necessary financial resources', 'No number is published. The fund wrote in 2016 that this happened rarely.');
goesIn('QAT', 'surplus', 2025, 'ifswf_qat', 'Principle 4', 'QIA is assigned, from time to time, fiscal surpluses by the Supreme Council', 'How much is decided each time.');
comesOut('QAT', 'emergency', 2025, 'ifswf_qat', 'Principle 4', ['Withdrawals would be limited to cases of emergency expenditures', 'there has been no withdrawal of assets by the Government'], 'By a decision of the Amir.');
goesIn('AZE', 'all', 2025, 'sofaz_2025', 'Budget revenues', "SOFAZ's revenue from oil and gas agreements totaled 10 266.3 million manats", "The state's part under the agreements with oil companies. Taxes that the state's own oil company pays go to the budget and are not in it.");
comesOut('AZE', 'budget', 2025, 'ifswf_aze', 'Principle 2', 'within the framework of the fiscal rule the Ministry of Finance determines the upper expenditure limit for SOFAZ', 'The limit is set anew each year.');
goesIn('KAZ', 'all', 2026, 'kaz_transfers', 'Text', ['the primary beneficiary of rising oil prices was the National Fund, which collects taxes from oil companies', 'The state budget itself received only export duties'], 'Duties on exports go to the budget and not to the fund.');
comesOut('KAZ', 'budget', 2026, 'kaz_plan_2027', 'Text', ['The amount of the guaranteed transfer to the republican budget has been determined in accordance with the applicable budget rules', 'a targeted transfer from the National Fund is envisaged'], 'One transfer follows a rule tied to a careful oil price, and one for projects comes on top.');
goesIn('RUS', 'above_price', 2026, 'rus_rule_2026', 'Text', 'above which excess revenues are saved', 'The price is 59 dollars a barrel in 2026.');
comesOut('RUS', 'shortfall', 2026, 'rus_rule_2026', 'Text', 'below which reserves are used to cover budget shortfalls', 'All that is missing below that price, as long as the part of the fund that can be sold lasts.');
goesIn('SGP', 'surplus', 2025, 'ifswf_sgp', 'Principle 4', "Government surpluses and proceeds from the Government's land sales", 'Singapore has no oil. What was borrowed from its pension system is invested too.');
comesOut('SGP', 'return', 2025, 'sgp_nirc', 'Text', 'allowed the Government to spend up to 50% of the expected long-term real return', 'By the constitution. What was saved before the present government may only be used if the president agrees.');
put('SGP', 'swf_return_share', '', 0.5, 2025, 'sgp_nirc', 'Text', 'allowed the Government to spend up to 50% of the expected long-term real return', 'On what GIC, the central bank and Temasek invest.', { second: (says('ifswf_sgp', 'The spending rule allows up to 50% of the long-term expected real return'), agrees('ifswf_sgp', 0.5, 2025, 'The fund itself says the same.')) });
goesIn('TLS', 'all', 2025, 'ifswf_tls', 'Principle 4', 'All petroleum revenues initially enter the Fund before any transfers are made to the State Budget', 'Oil production ended in 2025, so little comes in.');
comesOut('TLS', 'return', 2025, 'ifswf_tls', 'Principle 4', ['Withdrawals are guided by the ESI', 'The National Parliament may approve an excess transfer'], 'A guide and no limit: parliament may take out more.');
put('TLS', 'swf_withdrawal_rate', '', 0.03, 2025, 'ifswf_tls', 'Principle 2', "3% of the sum of the value of the Fund's holdings and the net present value of expected petroleum revenue", 'Of the fund and of the oil still in the ground. Parliament may take out more.');
goesIn('GUY', 'all', 2024, 'guy_nrf_2024', 'Section 4.3', 'requires all petroleum revenues to be paid directly into an account denominated in United States dollars', 'Profit oil and royalties.');
comesOut('GUY', 'ceiling', 2024, 'guy_nrf_2024', 'Section 4.3', '100 percent of the first one billion United States dollars paid into the Fund in the immediately preceding fiscal year', 'Less of each further billion: 95, 90, 85 and 50%, then a tenth.');
goesIn('TTO', 'above_price', 2025, 'tto_hsf', 'Heritage and Stabilisation Fund', 'to deposit excess petroleum revenue', 'What oil and gas bring in above what the budget counted on.');
comesOut('TTO', 'shortfall', 2025, 'tto_hsf', 'Heritage and Stabilisation Fund', 'where the petroleum revenues collected in any financial year fall below the estimated petroleum revenues for that financial year by at least ten per cent', 'The smaller of 60% of what is missing and a quarter of the fund. Since 2020 more in an emergency.');
put('TTO', 'swf_withdrawal_rate', '', 0.25, 2025, 'tto_hsf', 'Heritage and Stabilisation Fund', 'twenty-five per cent of the balance standing to the credit of the Fund at the beginning of that year', 'The most in a year, and never more than 60% of what oil brings in less than planned.');
goesIn('BWA', 'surplus', 2025, 'ifswf_bwa', 'Principle 4', 'the Pula Fund acts as a residual fund', 'What the central bank holds above the reserves it needs for imports.');
comesOut('BWA', 'budget', 2025, 'ifswf_bwa', 'Principle 4', 'The Government cannot withdraw more than its share of the Pula Fund', 'The rest backs the money of the country.');
goesIn('NGA', 'above_price', 2025, 'ifswf_nga', 'Principle 4', 'subsequent funding is derived from amounts exceeding the Budgetary Smoothing Amount', 'What comes in above what the budget counted on, by law every month.');
comesOut('NGA', 'emergency', 2025, 'ifswf_nga', 'Principle 2', 'the Federal Ministry of Finance may request withdrawals from the Fund', 'Only from the smallest of its three funds, in hard times.');
goesIn('OMN', 'surplus', 2025, 'ifswf_omn', 'Principle 4', "Surplus realized at the end of any fiscal year in the state's general budget", 'And what the budget of the year gives it.');
comesOut('OMN', 'budget', 2025, 'ifswf_omn', 'Principle 4', 'The withdrawals from OIA are dictated by the government and outlined in the National Budget', 'In 2025 it was 800 million rials.');
goesIn('LBY', 'surplus', 2025, 'ifswf_lby', 'Principle 4', 'surpluses from the general budget', 'Much of the fund is frozen by the United Nations. We found no rule for taking money out.');
goesIn('DZA', 'above_price', 2025, 'dza_frr', 'Text', 'alimenter le fonds lorsque le prix réel du baril dépasse le prix de référence', 'Above the price that the budget counts on.');
comesOut('DZA', 'shortfall', 2025, 'dza_frr', 'Text', ['le mobiliser lorsque les cours retombent', "affichera un solde symbolique d'un (1) dinar"], 'The draft budget for 2026 left the fund empty.');
goesIn('IRQ', 'none', 2026, 'irq_no_fund', 'Text', 'Baghdad has no such cushion', 'The state spends what oil brings in.');

// How much of the fund is abroad
put('AZE', 'swf_abroad_share', '', 1, 2025, 'ifswf_aze', 'Principle 2', 'SOFAZ is not permitted to invest domestically', 'State Oil Fund.');
put('BWA', 'swf_abroad_share', '', 1, 2025, 'ifswf_bwa', 'Principle 3', 'Investments in the Pula Fund are all in foreign markets', 'Pula Fund.');
put('GUY', 'swf_abroad_share', '', 1, 2024, 'guy_nrf_2024', 'Investment mandate', 'the funds be maintained in overnight deposits at the Federal Reserve Bank of New York', 'Natural Resource Fund.');
put('KWT', 'swf_abroad_share', '', 1, 2022, 'ifswf_kwt', 'Principle 18', 'FGF consists of investments outside Kuwait', 'Future Generations Fund, by far the larger of the two. The other also holds things at home, and nobody publishes how much. So the true share is a little lower.', { quality: 'estimated', method: 'm_fund_abroad_read' });
put('KAZ', 'swf_abroad_share', '', 1, 2026, 'kaz_assets_2026', 'Text', '63.9 billion US dollars of currency portfolio assets', "Our size of the fund, 66.9 billion dollars in October 2026, is this part in foreign money. The state's bonds, shares, loans and deposits abroad were 63 billion at the end of 2025, about as much.", { quality: 'estimated', method: 'm_fund_abroad_read' });
put('TLS', 'swf_abroad_share', '', 0.95, 2025, 'ifswf_tls', 'Principle 2', ["The Petroleum Fund's assets are invested primarily overseas", 'subject to a 5% exposure limit'], 'At least this much: up to 5% may be in oil projects, at home or abroad.', { quality: 'estimated', method: 'm_fund_abroad_read' });
put('ARE', 'swf_abroad_share', '', 1100 / (1100 + 302), 2025, 'ifswf_are', 'Principle 2', 'ADIA, as a matter of practice, generally does not invest in the UAE', 'At least this much: the first of its two funds has 1,100 of 1,402 billion dollars, as the US State Department reports them. The second invests at home as well.', { quality: 'estimated', method: 'm_fund_abroad_read' });
put('OMN', 'swf_abroad_share', '', 8.57 / 23, 2025, 'omn_oia_2025', 'Text', ['assets reached about OMR23 billion', "The portfolio's value reached OMR8.57 billion"], 'Generations Portfolio, all outside Oman. The rest is in companies at home.', { method: 'm_fund_abroad_part' });

// What came out for each dollar of oil income that went in
const flow = (iso3, year, out, into, ...rest) => put(iso3, 'swf_out_per_in', '', out / into, year, ...rest);
flow('NOR', 2026, 452.2, 521.3, 'nor_budget_2026', 'Table 3.5', ['Net cash flow from petroleum activities 702,2 663,6 521,3', '+ Transfer from the Government Pension Fund Global 346,5 487,6 452,2'], 'Billion kroner, planned. In 2025 it was 0.73.', { unit: 'ratio', method: 'm_fund_out_in' });
flow('AZE', 2025, 14481.0, 10266.3, 'sofaz_2025', 'Budget revenues and expenditures', ['revenue from oil and gas agreements totaled 10 266.3 million manats', 'a total of 14 481.0 million manats were transferred into the state budget'], 'More went out than oil brought in. What the fund earns covered the rest.', { unit: 'ratio', method: 'm_fund_out_in' });
flow('KAZ', 2027, 4.4, 3.78, 'kaz_plan_2027', 'Text', ['will amount to KZT 2.4 trillion annually in 2027 and 2028', 'in the amount of KZT 2 trillion in 2027'], 'Trillion tenge, planned.', { unit: 'ratio', method: 'm_fund_out_in', also: ['kaz_oil_2027', 'expects to receive nearly 3.78 trillion tenge'],
  second: (says('kaz_transfers', 'received 784 billion tenge'), says('kaz_transfers', '800 billion tenge withdrawn from the fund'), { second_source_id: 'kaz_transfers', second_value: 1.02, second_year: 2026, difference_pct: -12.3, result: 'differs_explained', note: 'What happened in the first three months of 2026: 800 billion tenge out, 784 billion in. Ours is the plan for all of 2027.' }) });
flow('GUY', 2024, 1586.0, 2567.96, 'guy_nrf_2024', 'Section 5', ['(US$2,567.96 million) for the year 2024', 'withdrawals from the Fund amounted to US$1,586.0 million in 2024'], 'Million dollars.', { unit: 'ratio', method: 'm_fund_out_in' });

const seen = new Set();
for (const f of facts) {
  const key = [f.iso3, f.indicator, f.category].join('|');
  if (seen.has(key)) {
    throw new Error('twice: ' + key);
  }
  seen.add(key);
}
const out = (kind, head, list) => writeFileSync('data/' + kind + '/economy_fund_rules.csv', toCsv(head, list));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], Object.entries(SOURCES).map(([source_id, [title, publisher, url, licence]]) => ({ source_id, title, publisher, url, accessed: READ, licence })));
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_fund_rule', title: 'What the rules of a state fund say', explanation: "We read the law, the budget or the fund's own account of itself, and sorted what it says into a few kinds: which income goes in, and when money may come out. The words themselves stand in each record. A rule is what is written. States also change their rules when money is short, as Kuwait did in 2026.", formula: '', inputs: 'swf_in_rule|swf_out_rule' },
  { method_id: 'm_fund_abroad_read', title: 'How much of a fund is abroad, where only words tell', explanation: 'The fund says in words where it invests, but gives no number for all of it. We turned the words into a share, and each record says in which direction it may be wrong.', formula: '', inputs: 'swf_abroad_share' },
  { method_id: 'm_fund_abroad_part', title: 'How much of a fund is abroad', explanation: "What the fund's foreign part is worth, divided by all that it is worth. Both come from the same report.", formula: 'share abroad = foreign part / whole fund', inputs: 'swf_abroad_share' },
  { method_id: 'm_fund_out_in', title: 'How much of the oil income the budget takes out again', explanation: 'What the fund paid to the budget in a year, divided by what oil and gas brought into the fund in that year. Below 1 the fund grows from oil. Above 1 the state spends more than oil brings in, and what the fund earns, or the fund itself, pays for it.', formula: 'out for each dollar in = paid to the budget / oil income put in', inputs: 'swf_out_per_in' },
]);
console.log(facts.length, 'facts', new Set(facts.map((f) => f.iso3)).size, 'places', facts.filter((f) => /abroad|per_in/.test(f.indicator)).map((f) => f.iso3 + ' ' + f.indicator.slice(4) + ' ' + f.value).join(', '));
await save();
