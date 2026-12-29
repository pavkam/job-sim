/** What each publisher asks of those who use its numbers. Read on 29 December 2026. */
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
  /** Why a person has to look at it before the app is published. */
  readonly open?: string;
}

const BY = 'Creative Commons Attribution 4.0 (CC BY 4.0)';
const ANY_USE = 'Anyone may copy, change and pass on the numbers, as long as the source is named.';
const REFUSED =
  'Their page of terms refuses programs, so we know this only from a web search. Read it before you publish the app.';

/** In the order of the page. The first that fits a source is its publisher. */
export const TERMS: readonly Terms[] = [
  {
    id: 'worldbank',
    name: 'World Bank',
    // Its trade service has terms of its own, which we haven't found.
    publisher: /^World Bank(?!, World Integrated)/,
    licence: BY,
    url: 'https://datacatalog.worldbank.org/public-licenses',
    asks: `${ANY_USE} This is their rule for all data that isn’t marked otherwise.`,
    credit: 'World Bank, with the name of the data set',
  },
  {
    id: 'ilo',
    name: 'International Labour Organization (ILO)',
    publisher: /^(?:ILO\b|International Labour)/,
    licence: BY,
    url: 'https://www.ilo.org/rights-and-permissions',
    asks: `${ANY_USE} This holds for data published since May 2023.`,
    credit: 'ILO, ILOSTAT',
  },
  {
    id: 'oecd',
    name: 'OECD',
    publisher: /^OECD/,
    licence: 'OECD terms and conditions',
    url: 'https://www.oecd.org/en/about/terms-conditions.html',
    asks: ANY_USE,
    credit: 'OECD, with the name of the data set',
    open: REFUSED,
  },
  {
    id: 'eurostat',
    name: 'Eurostat',
    publisher: /^Eurostat/,
    licence: BY,
    url: 'https://ec.europa.eu/eurostat/help/copyright-notice',
    asks: `${ANY_USE} Changes have to be said.`,
    credit: 'Eurostat, with the code of the table',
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
  },
  {
    id: 'imf',
    name: 'International Monetary Fund (IMF)',
    publisher: /^International Monetary Fund/,
    licence: 'IMF terms for data',
    url: 'https://www.imf.org/en/About/copyright-and-terms',
    asks: 'The numbers may be copied, changed and passed on when the IMF is named and changes are said. Whoever passes them on points others to these terms. Before any commercial use they want to be asked.',
    credit: 'International Monetary Fund, with the name of the database',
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
  },
  {
    id: 'ggdc',
    name: 'University of Groningen',
    publisher: /^Groningen/,
    licence: BY,
    url: 'https://www.rug.nl/ggdc/valuechain/wiod/',
    asks: ANY_USE,
    credit: 'World Input-Output Database, and Penn World Table',
  },
  {
    id: 'who',
    name: 'World Health Organization (WHO)',
    publisher: /^World Health/,
    licence: 'WHO terms for data',
    url: 'https://www.who.int/about/policies/publishing/data-policy/terms-and-conditions',
    asks: 'Only for the purposes of public health. Changing the numbers needs their written permission.',
    credit: 'WHO, with the title, the year and the day of access',
    open: 'We have no such permission. Before the app is published, its numbers have to go.',
  },
  {
    id: 'un',
    name: 'United Nations',
    publisher: /^United Nations (?:Statistics|Department)/,
    licence: 'United Nations terms',
    url: 'https://data.un.org/legacy/Host.aspx?Content=UNdataUse',
    asks: 'Their data service lets anyone copy the numbers and pass them on when it is named. The page of this very table states no terms.',
    credit: 'United Nations Statistics Division, and Population Division',
  },
  {
    id: 'unodc',
    name: 'United Nations Office on Drugs and Crime (UNODC)',
    publisher: /^United Nations Office on Drugs/,
    licence: 'UNODC terms',
    url: 'https://data.unodc.org/',
    asks: 'The numbers may be copied and passed on when UNODC is named.',
    credit: 'UNODC',
    open: 'We found their terms only through a web search. Read them before you publish the app.',
  },
  {
    id: 'pew',
    name: 'Pew Research Center',
    publisher: /^Pew/,
    licence: 'Pew terms',
    url: 'https://www.pewresearch.org/about/terms-and-conditions/',
    asks: 'The numbers may be copied, changed and passed on when Pew is named. They must not be used to suggest that Pew supports an opinion, and a translation has to say that Pew hasn’t checked it.',
    credit: '“Religious composition by country, 2010-2020.” Pew Research Center, Washington, D.C',
  },
  {
    id: 'eba',
    name: 'European Banking Authority',
    publisher: /^European Banking/,
    licence: 'EBA legal notice',
    url: 'https://www.eba.europa.eu/find-out-about-us/legal-notice',
    asks: 'What stands on their site may be copied when the source is named.',
    credit: 'European Banking Authority, Risk Dashboard',
  },
  {
    id: 'taiwan',
    name: 'Offices of Taiwan',
    publisher: /, Taiwan$/,
    licence: 'Open Government Data License, version 1.0',
    url: 'https://eng.dgbas.gov.tw/cp.aspx?n=2287',
    asks: ANY_USE,
    credit:
      'Directorate-General of Budget, Accounting and Statistics, and Ministry of Finance, Taiwan',
  },
  {
    id: 'fed',
    name: 'Federal Reserve Board',
    publisher: /^Board of Governors of the Federal Reserve System$/,
    licence: 'Public domain',
    url: 'https://www.federalreserve.gov/disclaimer.htm',
    asks: 'What stands on their site belongs to everyone and may be copied; they ask to be named as the source.',
    credit: 'Board of Governors of the Federal Reserve System, Survey of Consumer Finances',
  },
  {
    id: 'us',
    name: 'Offices of the United States',
    publisher: /^U\.S\./,
    licence: 'Public domain',
    asks: 'Work of the government of the United States belongs to everyone.',
    credit: 'U.S. Bureau of Labor Statistics, and The World Factbook',
  },
];

export const termsOf = ({ publisher }: Pick<SourceUse, 'publisher'>) =>
  TERMS.find(terms => terms.publisher.test(publisher));
