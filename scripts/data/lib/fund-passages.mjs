// What a second reader took from the laws and reports of state funds: the answer, the file and the words that decide it.
const R = 'fund_rules/';
export const FUND_RULES = {
  swf_in_rule: {
    DZA: ['above_price', R + 'dza_frr.html', 'alimenter le fonds lorsque le prix réel du baril dépasse'],
    AZE: ['all', R + 'sofaz_2025.html', 'revenue from oil and gas agreements totaled 10 266.3 million manats'],
    BWA: ['surplus', R + 'ifswf_bwa.html', 'a residual fund through which excess funds in the international primary reserve are invested'],
    GUY: ['all', R + 'guy_nrf_2024.pdf', 'requires all petroleum revenues to be paid directly into an account'],
    IRQ: ['none', R + 'irq_no_fund.html', 'Baghdad has no such cushion'],
    KAZ: ['all', R + 'kaz_transfers.html', 'The state budget itself received only export duties'],
    KWT: ['surplus', R + 'ifswf_kwt.html', 'a transfer only when there is a surplus in the budget'],
    LBY: ['surplus', R + 'ifswf_lby.html', 'surpluses from the general budget'],
    NGA: ['above_price', R + 'ifswf_nga.html', 'derived from amounts exceeding the Budgetary Smoothing Amount'],
    NOR: ['all', R + 'nbim_about.html', 'revenue from oil and gas production is transferred to the fund'],
    OMN: ['surplus', R + 'ifswf_omn.html', "Surplus realized at the end of any fiscal year in the state's general budget"],
    QAT: ['surplus', R + 'ifswf_qat.html', 'fiscal surpluses by the Supreme Council'],
    RUS: ['above_price', R + 'rus_rule_2026.html', 'above which excess revenues are saved'],
    SGP: ['surplus', R + 'ifswf_sgp.html', 'Government surpluses and proceeds from the Government’s land sales'],
    TLS: ['all', R + 'ifswf_tls.html', 'All petroleum revenues initially enter the Fund'],
    TTO: ['above_price', R + 'tto_hsf.pdf', 'to deposit excess petroleum revenue'],
    ARE: ['surplus', R + 'ifswf_are.html', 'surplus to its budgetary requirements'],
  },
  swf_out_rule: {
    DZA: ['shortfall', R + 'dza_frr.html', 'le mobiliser lorsque les cours retombent'],
    AZE: ['budget', R + 'ifswf_aze.html', 'Ministry of Finance determines the upper expenditure limit for SOFAZ'],
    BWA: ['budget', R + 'ifswf_bwa.html', 'cannot withdraw more than its share of the Pula Fund'],
    GUY: ['ceiling', R + 'guy_nrf_2024.pdf', '95 percent of the second one billion'],
    KAZ: ['budget', R + 'kaz_plan_2027.html', 'The amount of the guaranteed transfer to the republican budget has been determined'],
    KWT: ['loan', R + 'kwt_decree_2026.html', 'any loan taken from the fund must be repaid'],
    NGA: ['emergency', R + 'ifswf_nga.html', 'help cushion the economy against shocks'],
    NOR: ['return', R + 'nbim_about.html', "only the return on the fund is spent, and not the fund's capital"],
    OMN: ['budget', R + 'ifswf_omn.html', 'outlined in the National Budget'],
    QAT: ['emergency', R + 'ifswf_qat.html', 'limited to cases of emergency expenditures'],
    RUS: ['shortfall', R + 'rus_rule_2026.html', 'below which reserves are used to cover budget shortfalls'],
    SGP: ['return', R + 'sgp_nirc.html', 'of the expected long-term real return'],
    TLS: ['return', R + 'ifswf_tls.html', 'Withdrawals are guided by the ESI'],
    TTO: ['shortfall', R + 'tto_hsf.pdf', 'fall below the estimated petroleum revenues for that financial year'],
    ARE: ['need', R + 'ifswf_are.html', 'make available, as needed, to the Government'],
  },
  swf_abroad_share: {
    AZE: [1, R + 'ifswf_aze.html', 'SOFAZ is not permitted to invest domestically'],
    BWA: [1, R + 'ifswf_bwa.html', 'these external balances provide a buffer'],
    GUY: [1, R + 'guy_nrf_2024.pdf', 'overnight deposits at the Federal Reserve Bank of New York'],
    ISR: [1, 'funds/ics/2025_israel.html', 'invested in assets outside Israel'],
    KAZ: [1, R + 'kaz_assets_2026.html', 'billion US dollars of currency portfolio assets'],
    KWT: [1, R + 'ifswf_kwt.html', 'investments outside Kuwait based on an approved Strategic Asset Allocation'],
    NOR: [1, 'own/nbim_gov.html', 'the fund should only be invested abroad'],
    SGP: [1, 'funds/ics/2025_singapore.html', 'GIC does not invest domestically'],
  },
};
/** What a reader should know where the answer holds. */
export const FUND_NOTES = {
  'BWA/swf_in_rule': 'The fund is part of the reserves of the central bank, so it is counted there too',
  'BWA/swf_out_rule': 'The fund is part of the reserves of the central bank. The state can take no more than its own share of it',
  'BWA/swf_abroad_share': 'The fund is part of the reserves of the central bank, so it is counted there too',
  'DZA/swf_in_rule': 'A newspaper describes the law of 2000. The fund stood at one dinar in the draft budget for 2026',
  'DZA/swf_out_rule': 'A newspaper describes the law of 2000. The fund stood at one dinar in the draft budget for 2026',
  'KAZ/swf_abroad_share': 'It is the part in foreign money. The page doesn’t say that all of it lies abroad',
  'KWT/swf_abroad_share': 'It holds for the larger of the two funds. The other one also holds things at home',
  'RUS/swf_in_rule': 'A newspaper describes the rule. We have not read the law',
  'RUS/swf_out_rule': 'A newspaper describes the rule. We have not read the law',
  'SGP/swf_out_rule': 'It counts what the central bank and a third fund earn as well',
  'TLS/swf_out_rule': 'Parliament may take out more, and has to say why',
};
/** Shares worked out from numbers in the text: the file, the pattern, and the sum. */
export const FUND_SUMS = {
  swf_out_per_in: {
    AZE: [R + 'sofaz_2025.html', /totaled (10 266\.3) million manats[^]*?a total of (14 481\.0) million manats/, ([got, gave]) => gave / got, 'What went to the state budget in 2025 over what oil and gas brought in'],
    GUY: [R + 'guy_nrf_2024.pdf', /\(US\$([\d,.]+) million\) for the year 2024[^]*?amounted to US\$([\d,.]+) million in 2024/, ([got, gave]) => gave / got, 'What was taken out in 2024 over what was paid in'],
    KAZ: [R + 'kaz_plan_2027.html', /amount to KZT ([\d.]+) trillion annually in 2027 and 2028[^]*?in the amount of KZT (\d) trillion in 2027/, ([steady, aimed], oil) => (steady + aimed) / oil, 'Both transfers planned for 2027 over what oil companies are to pay in. It is a plan', [R + 'kaz_oil_2027.html', /nearly ([\d.]+) trillion tenge/]],
    NOR: [R + 'nor_budget_2026.pdf', /Net cash flow from petroleum activities [\d,]+ [\d,]+ (\d+,\d)[^]*?Transfer from the Government Pension Fund Global [\d,]+ [\d,]+ (\d+,\d)/, ([got, gave]) => gave / got, 'What the budget of 2026 takes from the fund over what oil brings in. It is a plan', undefined, ','],
  },
  swf_equity_share: { NOR: ['own/nbim_value.html', /Equity investments [\d,]+ ([\d,]+) [^]*?Market value of investment portfolio 1 [\d,]+ ([\d,]+)/, ([shares, whole]) => shares / whole, 'Shares over the whole fund at the end of 2025'] },
  swf_withdrawal_rate: {
    NOR: ['own/nbim_gov.html', /estimated to be around (\d) percent per year/, ([p]) => p / 100, 'What the state may take on average over the years. In one year it may be more or less'],
    TLS: [R + 'ifswf_tls.html', /\(ESI\), which is (\d)% of the sum/, ([p]) => p / 100, 'It is taken of the fund and of the oil still in the ground, so it is more than 3% of the fund alone'],
    TTO: [R + 'tto_hsf.pdf', /(twenty-five) per cent of the balance standing to the credit/, () => 0.25, 'It is the most in a year, and only after a shortfall'],
  },
  swf_loan_limit: { KWT: [R + 'kwt_decree_2026.html', /accumulated loans cannot exceed (\d+) percent of the reserve's net asset value/, ([p]) => p / 100, 'All loans together over the fund'] },
  swf_return_share: { SGP: [R + 'sgp_nirc.html', /to spend up to (\d+)% of the expected long-term real return/, ([p]) => p / 100, 'The most that the state may spend of what is expected, not of what was earned'] },
  swf_abroad_share: {
    OMN: [R + 'omn_oia_2025.html', /reached about OMR(23) billion[^]*?value reached OMR([\d.]+) billion/, ([whole, abroad]) => abroad / whole, 'The part that invests in the world over all. The rest is in companies at home'],
    TLS: [R + 'ifswf_tls.html', /subject to a (\d)% exposure limit/, ([p]) => 1 - p / 100, 'The least that is abroad by this rule'],
    ARE: ['funds/ics/2025_united-arab-emirates.html', /approximately \$([\d.]+) trillion[^]*?an estimated \$(\d+) billion/, ([first, second]) => (1000 * first) / (1000 * first + second), 'The first fund over both. The first doesn’t invest at home as a habit, and the second does'],
  },
};
/** The size of a fund in words: the file, the pattern, how many units one counts for, and the money. */
const page = slug => 'funds/ics/2025_' + slug + '.html';
export const SIZES = {
  AGO: [page('angola'), /total assets of \$([\d.]+) billion/, 1e9, 'USD'],
  AUS: ['funds/ff_sep2026.pdf', /grow the fund to \$([\d.]+) billion/, 1e9, 'own'],
  AZE: ['own/aze_recent.html', /assets: USD ([\d .]+?) mln/, 1e6, 'USD'],
  BWA: ['own/bwa_ar_2025.pdf', /^ *Pula Fund +1\.2 +([\d ]+?) {2,}/m, 1e3, 'own'],
  CAN: ['funds/alberta.html', /net assets was \$([\d.]+) billion/, 1e9, 'own'],
  CHL: ['own/chl_dipres_2026_10.pdf', /^ *Fondos soberanos \*.* ([\d.]+,\d\d)\s*$/m, 1e6, 'USD', ','],
  CHN: ['funds/cic_ar2025.html', /net assets of USD ([\d.]+) trillion/, 1e12, 'USD'],
  ISR: [page('israel'), /fund held \$([\d.]+) billion as of January 2025/, 1e9, 'USD'],
  KAZ: ['own/kaz_nbk_2026_11.pdf', /USD ([\d.]+) billion in assets of the National Fund/, 1e9, 'USD'],
  KOR: ['funds/kic.html', /manages assets of approximately USD ([\d.]+) billion/, 1e9, 'USD'],
  MRT: [page('mauritania'), /held approximately \$(\d+) million in assets/, 1e6, 'USD'],
  NOR: ['own/nbim_value.html', /Market value of investment portfolio 1 [\d,]+ ([\d,]+)/, 1e9, 'own'],
  NZL: [page('new-zealand'), /Sovereign Wealth Funds Worth NZ\$(\d+) billion/, 1e9, 'own'],
  OMN: [page('oman'), /combined assets totaling \$(\d+) billion/, 1e9, 'USD'],
  PAN: [page('panama'), /net assets of \$([\d.]+) billion/, 1e9, 'USD'],
  PER: [page('peru'), /recovered to \$([\d.]+) billion/, 1e9, 'USD'],
  RWA: [page('rwanda'), /assets worth \$([\d.]+) million/, 1e6, 'USD'],
  SAU: ['own/sau_pif_fara2.pdf', /under management exceed \$(\d+) billion/, 1e9, 'USD'],
  TLS: [page('timor-leste'), /fund stood at \$([\d.]+) billion/, 1e9, 'USD'],
  TTO: [page('trinidad-and-tobago'), /net asset value of \$([\d.]+) billion/, 1e9, 'USD'],
  UGA: [page('uganda'), /balance of \$(\d+) million/, 1e6, 'USD'],
  USA: ['funds/apfc_fy26.html', /total Fund balance of \$([\d.]+) billion/, 1e9, 'USD'],
  BRN: [page('brunei'), /between \$(\d+) billion and \$(\d+) billion/, 1e9, 'USD', 'middle'],
  KWT: [page('kuwait'), /more than \$(\d) trillion/, 1e12, 'USD'],
  LBY: [page('libya'), /to total \$([\d.]+) billion/, 1e9, 'USD'],
  QAT: [page('qatar'), /management to be \$(\d+) billion/, 1e9, 'USD'],
  SGP: [page('singapore'), /may exceed \$(\d+) billion/, 1e9, 'USD'],
  ARE: [page('united-arab-emirates'), /approximately \$([\d.]+) trillion[^]*?an estimated \$(\d+) billion/, 1e9, 'USD', 'both'],
};
/** What a reader should know where a size holds. */
export const SIZE_NOTES = {
  BWA: 'It is the long-term part of the reserves of the central bank, so it may not be added to them',
  KOR: 'A part of it is money of the central bank, which may stand in the reserves too',
  SAU: 'The fund gives only a lower bound, and most of it is invested at home',
  CAN: 'It is the fund of one province over the GDP of the whole country',
  USA: 'It is the fund of one state over the GDP of the whole country',
  CHN: 'It also holds the state’s shares in banks at home',
  CHL: 'Two funds together',
  KAZ: 'The same release counts the reserves of the bank apart',
  AZE: 'It is counted apart from the reserves of the central bank',
};
/** The words by which a statement says that there is no such fund. */
export const NO_FUND = /\b(?:no|not|neither|nor)\b[^.]{0,140}\b(?:sovereign )?wealth funds?\b/i;
export const SLUGS = { MMR: 'burma', CZE: 'czechia', COG: 'republic-of-the-congo', GMB: 'the-gambia', KGZ: 'kyrgyz-republic', LAO: 'laos', MDA: 'moldova', MKD: 'north-macedonia', TZA: 'tanzania', BOL: 'bolivia', VCT: 'saint-vincent-and-the-grenadines', BIH: 'bosnia-and-herzegovina', DOM: 'dominican-republic' };
