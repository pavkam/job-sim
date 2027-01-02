/** What each publisher asks of those who use its numbers, as checked between 29 December 2026 and 2 January 2027. docs/research/licences.md has the details. */
import type { SourceUse } from './file';

export interface Terms {
  readonly id: string;
  readonly name: string;
  /** Finds the sources of this publisher. */
  readonly publisher: RegExp;
  readonly licence: string;
  /** The page on which the publisher says so. */
  readonly url?: string;
  /** In plain words. */
  readonly asks: string;
  /** How they want to be named. */
  readonly credit: string;
  /** What we changed, where their terms want it said. */
  readonly changed?: string;
  /** How we use them, where their terms set limits. */
  readonly note?: string;
}

const BY = 'Creative Commons Attribution 4.0 (CC BY 4.0)';
const ANY_USE =
  'Anyone may copy, change and pass on the numbers, also for money, as long as the source is named.';
const CHANGED =
  'Changed by us: we put the numbers into our units, worked out shares and sums from them and filled gaps. Behind each (i) stands what was done to which number.';

/** In the order of the page. The first that fits a source is its publisher. */
export const TERMS: readonly Terms[] = [
  {
    id: 'worldbank',
    name: 'World Bank',
    // Its trade service has terms of its own, which we haven't found.
    publisher: /^World Bank(?!, World Integrated)/,
    licence: BY,
    url: 'https://datacatalog.worldbank.org/public-licenses',
    asks: `${ANY_USE} Changes have to be said. This is their rule for all data that isn’t marked otherwise.`,
    credit: 'World Bank, the name of the data set, CC BY 4.0',
    changed: CHANGED,
  },
  {
    id: 'ilo',
    name: 'International Labour Organization (ILO)',
    publisher: /^(?:ILO\b|International Labour)/,
    licence: BY,
    url: 'https://www.ilo.org/rights-and-permissions',
    asks: `${ANY_USE} This holds for data published since 3 May 2023. The name and emblem of the ILO may not be used.`,
    credit: 'International Labour Organization, ILOSTAT, CC BY 4.0',
    changed: `${CHANGED} This is an adaptation of a copyrighted work of the International Labour Organization (ILO). This adaptation has not been prepared, reviewed or endorsed by the ILO and should not be considered an official ILO adaptation. The ILO disclaims all responsibility for its content and accuracy. Responsibility rests solely with the author or authors of the adaptation.`,
  },
  {
    id: 'fao',
    name: 'Food and Agriculture Organization of the United Nations (FAO)',
    publisher: /^FAO\b/,
    licence: BY,
    url: 'https://www.fao.org/contact-us/terms/db-terms-of-use/en/',
    asks: `${ANY_USE} The numbers may not be used to promote a company or its products, nor in a way that suggests that the FAO endorses them.`,
    credit:
      'FAO. 2026. FAOSTAT: Rural Livelihoods Indicators; Capital Stock; Employment Indicators: Agriculture. Accessed on 30 December 2026. https://www.fao.org/faostat/. Licence: CC-BY-4.0.',
    changed: CHANGED,
  },
  {
    id: 'oecd',
    name: 'OECD',
    publisher: /^OECD/,
    licence: 'OECD terms and conditions',
    url: 'https://www.oecd.org/en/about/terms-conditions.html',
    asks: 'Their data may be taken out, copied, changed and passed on for any purpose, also for money, when the OECD is named. Whoever passes them on has to ask the same of others. Numbers that the OECD took from others can have limits of their own.',
    credit: 'OECD (year), name of the data set, its address (accessed on the day)',
    changed: CHANGED,
    note: 'Their page refuses programs. We read these terms in a copy that the Internet Archive kept on 24 December 2026. We no longer read such copies, so a person still has to compare them with the page itself.',
  },
  {
    id: 'eurostat',
    name: 'Eurostat',
    publisher: /^Eurostat/,
    licence: 'Eurostat copyright notice and free re-use of data',
    url: 'https://ec.europa.eu/eurostat/help/copyright-notice',
    asks: `${ANY_USE} A change to the data has to be said clearly, with a note that Eurostat is not responsible for it. Their numbers for countries outside the EU, EFTA and the candidate countries may not be sold.`,
    credit: 'Source: Eurostat, with the code of the table',
    changed: `${CHANGED} Eurostat is not responsible for what we made of their data.`,
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    publisher: /^Anthropic/,
    licence: BY,
    url: 'https://huggingface.co/datasets/Anthropic/EconomicIndex/blob/main/robot_exposure/README.md',
    asks: `${ANY_USE} The ratings build on the O*NET 29.3 Database of the U.S. Department of Labor (CC BY 4.0), which has to be named too, with a note that it was changed and that the department has not approved the changes.`,
    credit:
      'Legate-Yang and Massenkoff, What work can robots do? (Anthropic, 2026), with information from O*NET 29.3 by USDOL/ETA. O*NET is a trademark of USDOL/ETA',
    changed:
      'Changed by us: we carried the ratings to our occupations through the ESCO-O*NET crosswalk. USDOL/ETA has not approved, endorsed or tested these changes.',
  },
  {
    id: 'imf',
    name: 'International Monetary Fund (IMF)',
    publisher: /^International Monetary Fund/,
    licence: 'IMF copyright and usage, special terms for data',
    url: 'https://www.imf.org/en/About/copyright-and-terms',
    asks: 'Name the IMF and database, link to the edition and its terms, and describe material changes. Commercial reuse needs separate permission. Automated bulk collection also needs explicit permission. We have no such grant on record, so automatic updates are on hold.',
    credit: 'Source: International Monetary Fund, name of the database, address of the data set',
    changed:
      'We converted units and currencies, computed ratios and shares, and estimated missing observations where marked. See each figure for its dates, inputs and calculation.',
  },
  {
    id: 'bis',
    name: 'Bank for International Settlements (BIS)',
    publisher: /^Bank for International Settlements/,
    licence: 'Terms of permitted use of BIS statistics',
    url: 'https://data.bis.org/help/legal',
    asks: 'Anyone may use the statistics when the BIS is named and nothing looks as if it stood behind the work. In something that is sold, they may not make it cost more.',
    credit: 'Bank for International Settlements, with the name of the data set',
  },
  {
    id: 'ecb',
    name: 'European Central Bank (ECB)',
    publisher: /^European Central Bank/,
    licence: 'ECB disclaimer and copyright',
    url: 'https://www.ecb.europa.eu/services/using-our-site/disclaimer/html/index.en.html',
    asks: 'Free use of what its site says, when it is shown accurately and the ECB is named. A change to it has to be said.',
    credit: 'European Central Bank, with the title of the page',
    changed: CHANGED,
  },
  {
    id: 'ggdc',
    name: 'University of Groningen',
    publisher: /^Groningen/,
    licence: BY,
    url: 'https://www.rug.nl/ggdc/valuechain/wiod/',
    asks: `${ANY_USE} Changes have to be said.`,
    credit: 'World Input-Output Database, and Penn World Table, CC BY 4.0',
    changed: CHANGED,
  },
  {
    id: 'un',
    name: 'United Nations',
    publisher: /^United Nations (?:Statistics|Department)/,
    licence: 'UNdata terms and conditions of use',
    url: 'https://data.un.org/Host.aspx?Content=UNdataUse',
    asks: 'All data and metadata of UNdata are free and may be copied, duplicated and passed on when UNdata is cited as the reference.',
    credit: 'UNdata, United Nations Statistics Division, and Population Division',
  },
  {
    id: 'usafacts',
    name: 'USAFacts',
    publisher: /^USAFacts$/,
    licence: 'Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)',
    url: 'https://usafacts.org/terms-and-conditions/',
    asks: 'Their own content may be used when USAFacts is named with the page, and what is built from it is passed on under the same licence. Nothing may suggest that they endorse the use.',
    credit: 'USAFacts, with the address of the page; the numbers are from the US Census Bureau',
    changed: CHANGED,
  },
  {
    id: 'bka',
    name: 'Bundeskriminalamt (German Federal Criminal Police Office)',
    publisher: /^Bundeskriminalamt/,
    licence: 'Data licence Germany, attribution, version 2.0 (dl-de/by-2-0)',
    url: 'https://www.govdata.de/dl-de/by-2-0',
    asks: 'Anyone may use and change the data, also for money, when the source and the licence are named and changes are said.',
    credit: 'Bundeskriminalamt, Polizeiliche Kriminalstatistik 2024, Tabelle 07, dl-de/by-2-0',
    changed: CHANGED,
  },
  {
    id: 'commission',
    name: 'European Commission',
    publisher: /^European Commission/,
    licence: BY,
    url: 'https://commission.europa.eu/legal-notice_en',
    asks: 'Unless something says otherwise, what the Commission owns may be used again when it is named and changes are said.',
    credit: 'European Commission, with the title of the table',
    changed: CHANGED,
  },
  {
    id: 'uk_government',
    name: 'Government of the United Kingdom',
    publisher: /^Government of the United Kingdom/,
    licence: 'Open Government Licence v3.0',
    url: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/',
    asks: `${ANY_USE} The source and the licence have to be named.`,
    credit:
      'Government of the United Kingdom. Contains public sector information licensed under the Open Government Licence v3.0',
    changed: CHANGED,
  },
  {
    id: 'nz_foreign',
    name: 'New Zealand Ministry of Foreign Affairs and Trade',
    publisher: /^New Zealand Ministry of Foreign/,
    licence: BY,
    url: 'https://www.mfat.govt.nz/en/copyright',
    asks: `${ANY_USE} The source is the Crown.`,
    credit: 'New Zealand Ministry of Foreign Affairs and Trade, Crown copyright, CC BY 4.0',
    changed: CHANGED,
  },
  {
    id: 'usa_trade',
    name: 'US customs and International Trade Administration',
    publisher: /^United States (Customs|International Trade)/,
    licence: 'Public domain',
    url: 'https://www.usa.gov/government-copyright',
    asks: 'Works of the federal government are free of copyright in the United States. Anyone may use them.',
    credit: 'U.S. Customs and Border Protection; U.S. International Trade Administration',
  },
  {
    id: 'eiti',
    name: 'Extractive Industries Transparency Initiative (EITI)',
    publisher: /^Extractive Industries/,
    licence: 'EITI content use policy',
    url: 'https://eiti.org/open-data',
    asks: 'Unless something says otherwise, their content may be republished for free with the source named.',
    credit: 'EITI International Secretariat, eiti.org',
  },
  {
    id: 'eba',
    name: 'European Banking Authority',
    publisher: /^European Banking/,
    licence: 'EBA legal notice',
    url: 'https://www.eba.europa.eu/find-out-about-us/legal-notice',
    asks: 'What stands on their site may be copied when the source is named. Their logo may not be used.',
    credit: 'European Banking Authority, Risk Dashboard',
  },
  {
    id: 'taiwan',
    name: 'Offices of Taiwan',
    publisher: /, Taiwan$/,
    licence: 'Open Government Data License, version 1.0',
    url: 'https://eng.dgbas.gov.tw/cp.aspx?n=2287',
    asks: `${ANY_USE} The licence lets anyone copy, adapt and build on the data, forever and free of charge.`,
    credit:
      'Directorate-General of Budget, Accounting and Statistics, Ministry of Labor, Ministry of Finance, and Central Bank of the Republic of China, Taiwan',
  },
  {
    id: 'japan',
    name: 'Statistics of Japan (e-Stat)',
    publisher: /^Statistics Bureau of Japan and Ministry of Economy|, Japan \(e-Stat\)$/,
    licence: 'Terms of use of e-Stat, compatible with CC BY 4.0',
    url: 'https://www.e-stat.go.jp/en/terms-of-use',
    asks: `${ANY_USE} They say that numbers alone are not under copyright and may be used freely. Changes have to be said, and nobody may take the result for one of the Government of Japan.`,
    credit:
      'Created by editing the 2021 Economic Census for Business Activity (Ministry of Internal Affairs and Communications, Ministry of Economy, Trade and Industry) and the Basic Survey on Wage Structure 2024 (Ministry of Health, Labour and Welfare), https://www.e-stat.go.jp/',
    changed: CHANGED,
  },
  {
    id: 'singapore',
    name: 'Offices of Singapore',
    publisher: /^(?:Singapore Department of Statistics|Ministry of Manpower, Singapore)/,
    licence: 'SingStat: Singapore Open Data Licence. The Ministry of Manpower: its terms of use',
    url: 'https://www.mom.gov.sg/',
    asks: 'The terms of SingStat put its data sets under the Singapore Open Data Licence, which allows any use with the source named. The Ministry of Manpower allows no reuse for commercial purposes without its written permission.',
    credit: 'Singapore Department of Statistics, from the Ministry of Manpower',
    note: 'We take shares of jobs by kind of business from SingStat and one count from the Ministry, the foreign domestic workers, and use them in a free app.',
  },
  {
    id: 'ssb',
    name: 'Statistics Norway (SSB)',
    publisher: /^Statistics Norway \(SSB\)$/,
    licence: BY,
    url: 'https://www.ssb.no/en/diverse/lisens',
    asks: `${ANY_USE} They would like a link to www.ssb.no with it.`,
    credit: 'Statistics Norway, www.ssb.no, CC BY 4.0',
    changed: CHANGED,
  },
  {
    id: 'fed',
    name: 'Federal Reserve Board',
    publisher: /^Board of Governors of the Federal Reserve System$/,
    licence: 'Public domain',
    url: 'https://www.federalreserve.gov/disclaimer.htm',
    asks: 'What stands on their site belongs to everyone and may be copied; they ask to be cited as the source.',
    credit: 'Board of Governors of the Federal Reserve System, Survey of Consumer Finances',
  },
  {
    id: 'inegi',
    name: 'INEGI, the statistics office of Mexico',
    publisher: /^INEGI$/,
    licence: 'Términos de Libre Uso de la Información del INEGI',
    url: 'https://www.inegi.org.mx/inegi/terminos.html',
    asks: `${ANY_USE} Who changes or works with the numbers has to say so, and nothing may suggest that they did it or endorse it.`,
    credit: 'Fuente: INEGI, Encuesta Nacional sobre las Finanzas de los Hogares 2019',
    changed:
      'We counted the households short of money and what they owe ourselves, from the open data of the survey.',
  },
  {
    id: 'statfin',
    name: 'Statistics Finland',
    publisher: /^Statistics Finland$/,
    licence: BY,
    url: 'https://stat.fi/en/about-us/get-to-know-statistics-finland/legislation/terms-of-use',
    asks: ANY_USE,
    credit: 'Source: Statistics Finland, Employment, CC BY 4.0',
    changed: CHANGED,
  },
  {
    id: 'scb',
    name: 'Statistics Sweden',
    publisher: /^Statistics Sweden \(SCB\)$/,
    licence: BY,
    url: 'https://www.scb.se/en/About-us/about-the-website-and-terms-of-use/',
    asks: ANY_USE,
    credit: 'Statistics Sweden, www.scb.se, CC BY 4.0',
    changed: CHANGED,
  },
  {
    id: 'bankstats',
    name: 'Bank of England, Bankstats',
    publisher: /^Bank of England, Bankstats$/,
    licence: 'Open Government Licence v3.0',
    url: 'https://www.bankofengland.co.uk/legal',
    asks: `${ANY_USE} The source and the licence have to be named.`,
    credit:
      'Bank of England, Bankstats table G1.4. Contains public sector information licensed under the Open Government Licence v3.0',
    changed: 'We calculated the part of loans with a floating rate from three average rates.',
  },
  {
    id: 'cepii',
    name: 'CEPII',
    publisher: /^CEPII$/,
    licence: 'Open Licence 2.0 (Licence Ouverte, Etalab)',
    url: 'https://www.cepii.fr/CEPII/en/bdd_modele/bdd_modele_item.asp?id=37',
    asks: `${ANY_USE} The date of its last update has to be named too, and nothing may suggest that they endorse the use.`,
    credit: 'CEPII, BACI, version 202601, updated on 30 January 2026',
    changed: CHANGED,
  },
  {
    id: 'global-currencies',
    name: 'Global Currencies Database',
    publisher: /^Global Currencies Database/,
    licence: 'Creative Commons Attribution, non-commercial, share alike 4.0 (CC BY-NC-SA 4.0)',
    url: 'https://globalcurrenciesdatabase.com/terms-of-licence/',
    asks: 'Anyone may copy, change and pass on the numbers when the authors are named, but not to earn money with them, and only under the same licence. Those who sell data may not take them into what they sell.',
    credit:
      'E. Boz, A. Brüggen, C. Casas, G. Georgiadis, G. Gopinath and A. Mehl (2025), Patterns of invoicing currency in global trade in a fragmenting world economy, CC BY-NC-SA 4.0',
    changed: CHANGED,
    note: 'This app is free and earns nothing. The shares by country of the money that trade is billed in stay under this licence.',
  },
  {
    id: 'bcb-scr',
    name: 'SCR.data of the central bank of Brazil',
    publisher: /^Banco Central do Brasil, SCR\.data/,
    licence: 'Open Database License (ODbL) 1.0',
    url: 'https://opendatacommons.org/licenses/odbl/1-0/',
    asks: 'Anyone may use the numbers, also for money. Who shows results made from them has to name the database and its licence. Who passes on the database, or one made from it, has to do so under the same licence.',
    credit:
      'Contains information from SCR.data of the Banco Central do Brasil (dadosabertos.bcb.gov.br/dataset/scr_data), which is made available here under the Open Database License (ODbL).',
    note: 'We added up one month into four parts, for Brazil alone. The database itself isn’t in this app, and no figure for another country is made from it.',
  },
  {
    id: 'hk',
    name: 'Open data of the government of Hong Kong (DATA.GOV.HK)',
    publisher: /, DATA\.GOV\.HK$/,
    licence: 'DATA.GOV.HK Terms and Conditions of Use',
    url: 'https://data.gov.hk/en/terms-and-conditions',
    asks: 'Anyone may copy and pass on the data for free, also for commercial purposes, when the source is named and it is said that the data belong to the government and the office that gave them. Who uses them answers for claims that arise from that use.',
    credit:
      'Rating and Valuation Department of Hong Kong, by DATA.GOV.HK. The rights in the data are those of the government of Hong Kong and of that department.',
    note: 'One figure: how many offices stand empty there.',
  },
  {
    id: 'statcan',
    name: 'Statistics Canada',
    publisher: /^Statistics Canada$/,
    licence: 'Statistics Canada Open Licence',
    url: 'https://www.statcan.gc.ca/en/reference/licence',
    asks: `${ANY_USE} Its name, logo and the symbols of the government may not be used to promote anything.`,
    credit:
      'Adapted from Statistics Canada, the name of the table, its date. This does not constitute an endorsement by Statistics Canada of this product.',
    changed: CHANGED,
  },
  {
    id: 'stats-sa',
    name: 'Statistics South Africa (Stats SA)',
    publisher: /^Statistics South Africa$/,
    licence: 'Use with credit to Stats SA',
    url: 'https://www.statssa.gov.za/publications/P0277/P0277September2026.pdf',
    asks: 'Name Stats SA as the source of the original figures and say who analysed them.',
    credit:
      'Statistics South Africa, Quarterly employment statistics, September 2026, P0277, table 10.1',
    changed:
      'We estimated annual pay from four months of earnings in 2025 and converted it into US dollars.',
  },
  {
    id: 'za-law',
    name: 'South African legislation',
    publisher: /^(?:Parliament|National Treasury) of South Africa$/,
    licence: 'Copyright Act 98 of 1978, section 12(8)(a)',
    url: 'https://www.thedtic.gov.za/wp-content/uploads/copyright_act.pdf',
    asks: 'The Act excludes official legislative texts from copyright.',
    credit:
      'Parliament of South Africa, Act 3 of 2026, schedule I. National Treasury of South Africa, notice 475 of 2021.',
    changed: 'We applied the bands, rebate and contribution ceiling to earnings in the model.',
  },
  {
    id: 'za-guide',
    name: 'South African tax guide',
    publisher: /^National Treasury and South African Revenue Service$/,
    licence: 'Individual figures from the guide',
    url: 'https://www.treasury.gov.za/documents/National%20Budget/2025May/sars/Budget%202025%20Tax%20guide.pdf',
    asks: 'We cite the guide for the rates and allowances. Its tables and text stay with the publisher.',
    credit: 'National Treasury and South African Revenue Service, Budget tax guide, May 2025',
    note: 'We used the figures to check the tax calculation and to work out contributions on pay.',
  },
  {
    id: 'yuan-payments',
    name: 'Yuan payments for goods trade',
    publisher:
      /^(?:Soochow Securities, quoting the Chinese settlement statistics|China Daily Asia, reporting the same aggregate)$/,
    licence: 'Individual figure from two reports',
    asks: 'We cite one finding and leave the reports and tables with the publishers.',
    credit: 'Soochow Securities, section 2.3, page 9, and China Daily Asia, 7 January 2026, page 1',
    changed:
      'We use the share paid in yuan to estimate what share of invoices was in yuan in each direction.',
    note: 'Both reports give the same figure for exports and imports together.',
  },
  {
    id: 'us',
    name: 'Offices of the United States',
    publisher: /^U\.S\./,
    licence: 'Public domain',
    asks: 'Work of the government of the United States belongs to everyone.',
    credit:
      'U.S. Bureau of Labor Statistics, U.S. Bureau of Economic Analysis, U.S. Census Bureau, U.S. Centers for Medicare & Medicaid Services, U.S. Department of Agriculture, U.S. Department of the Interior, and The World Factbook of the U.S. Central Intelligence Agency',
    note: 'The CIA ended the World Factbook on 4 February 2026. We read its last edition, of January 2026, from a copy that was made of it every week.',
  },
];

export const termsOf = ({ publisher }: Pick<SourceUse, 'publisher'>) =>
  TERMS.find(terms => terms.publisher.test(publisher));
