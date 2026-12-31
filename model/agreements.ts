/** Agreements on trade in goods. Who is in one, and since when, stands with each country. Written by scripts/data/trade_agreements_eu.mjs and its neighbours for the United Kingdom, the USA and New Zealand. */
import { customsUnion, freeTrade, type TradeAgreement } from './kit/agreement';
import type { Agreement } from './kit/names';
import {
  ecOverseasTerritories,
  ecTradeAgreements,
  euMembers,
  nzTradeAgreements,
  ukPreferentialTariffs,
  usaCustomsAgreements,
  usaTradeAgreements,
} from './sources';

export const AGREEMENTS: Readonly<Record<Agreement, TradeAgreement>> = {
  australia_new_zealand: freeTrade(
    'Australia - New Zealand Closer Economic Relations Trade Agreement (ANZCERTA)',
    { since: '1983', from: nzTradeAgreements },
  ),
  cafta_dr: freeTrade(
    'Dominican Republic - Central America - United States Free Trade Agreement (CAFTA-DR)',
    { since: '2006', from: usaTradeAgreements },
  ),
  china_new_zealand: freeTrade('China - New Zealand', { since: '2008', from: nzTradeAgreements }),
  cptpp: freeTrade(
    'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP)',
    { since: '2018', from: nzTradeAgreements },
  ),
  eu_albania: freeTrade('EU - Albania', { since: '2009', from: ecTradeAgreements }),
  eu_algeria: freeTrade('EU - Algeria', { since: '2005', from: ecTradeAgreements }),
  eu_andorra: customsUnion('EU - Andorra', { since: '1991', from: ecTradeAgreements }),
  eu_bosnia_and_herzegovina: freeTrade('EU - Bosnia and Herzegovina', {
    since: '2015',
    from: ecTradeAgreements,
  }),
  eu_cameroon: freeTrade('EU - Cameroon', { since: '2014', from: ecTradeAgreements }),
  eu_canada: freeTrade('EU - Canada', { since: '2017', from: ecTradeAgreements }),
  eu_cariforum_states: freeTrade('EU - CARIFORUM States', {
    since: '2008',
    from: ecTradeAgreements,
  }),
  eu_central_america: freeTrade('EU - Central America', { since: '2013', from: ecTradeAgreements }),
  eu_chile: freeTrade('EU - Chile', { since: '2025', from: ecTradeAgreements }),
  eu_colombia_ecuador_and_peru: freeTrade('EU - Colombia, Ecuador and Peru', {
    since: '2013',
    from: ecTradeAgreements,
  }),
  eu_cote_d_ivoire: freeTrade("EU - Côte d'Ivoire", { since: '2016', from: ecTradeAgreements }),
  eu_eastern_and_southern_africa_states: freeTrade('EU - Eastern and Southern Africa States', {
    since: '2012',
    from: ecTradeAgreements,
  }),
  eu_egypt: freeTrade('EU - Egypt', { since: '2004', from: ecTradeAgreements }),
  eu_faroe_islands: freeTrade('EU - Faroe Islands', { since: '1997', from: ecTradeAgreements }),
  eu_georgia: freeTrade('EU - Georgia', { since: '2014', from: ecTradeAgreements }),
  eu_ghana: freeTrade('EU - Ghana', { since: '2016', from: ecTradeAgreements }),
  eu_israel: freeTrade('EU - Israel', { since: '2000', from: ecTradeAgreements }),
  eu_japan: freeTrade('EU - Japan', { since: '2019', from: ecTradeAgreements }),
  eu_jordan: freeTrade('EU - Jordan', { since: '2002', from: ecTradeAgreements }),
  eu_kenya: freeTrade('EU - Kenya', { since: '2024', from: ecTradeAgreements }),
  eu_korea: freeTrade('EU - Korea', { since: '2011', from: ecTradeAgreements }),
  eu_kosovo: freeTrade('EU - Kosovo', { since: '2016', from: ecTradeAgreements }),
  eu_lebanon: freeTrade('EU - Lebanon', { since: '2006', from: ecTradeAgreements }),
  eu_mercosur: freeTrade('EU - MERCOSUR (interim agreement)', {
    since: '2026',
    from: ecTradeAgreements,
  }),
  eu_mexico: freeTrade('EU - Mexico', { since: '2000', from: ecTradeAgreements }),
  eu_moldova: freeTrade('EU - Moldova', { since: '2014', from: ecTradeAgreements }),
  eu_montenegro: freeTrade('EU - Montenegro', { since: '2010', from: ecTradeAgreements }),
  eu_morocco: freeTrade('EU - Morocco', { since: '2000', from: ecTradeAgreements }),
  eu_new_zealand: freeTrade('EU - New Zealand', { since: '2024', from: ecTradeAgreements }),
  eu_north_macedonia: freeTrade('EU - North Macedonia', { since: '2004', from: ecTradeAgreements }),
  eu_oct: freeTrade('EU - Overseas Countries and Territories (OCT)', {
    since: '2021',
    from: ecOverseasTerritories,
  }),
  eu_pacific_states: freeTrade('EU - Pacific States', { since: '2009', from: ecTradeAgreements }),
  eu_palestine: freeTrade('EU - Palestine', { since: '1997', from: ecTradeAgreements }),
  eu_sadc: freeTrade('EU - SADC', { since: '2016', from: ecTradeAgreements }),
  eu_san_marino: customsUnion('EU - San Marino', { since: '1991', from: ecTradeAgreements }),
  eu_serbia: freeTrade('EU - Serbia', { since: '2013', from: ecTradeAgreements }),
  eu_singapore: freeTrade('EU - Singapore', { since: '2019', from: ecTradeAgreements }),
  eu_switzerland: freeTrade('EU - Switzerland', { since: '1973', from: ecTradeAgreements }),
  eu_tunisia: freeTrade('EU - Tunisia', { since: '1998', from: ecTradeAgreements }),
  eu_turkey: customsUnion('EU - Türkiye', { since: '1995', from: ecTradeAgreements }),
  eu_uk: freeTrade('EU - United Kingdom', { since: '2021', from: ecTradeAgreements }),
  eu_ukraine: freeTrade('EU - Ukraine', { since: '2016', from: ecTradeAgreements }),
  eu_vietnam: freeTrade('EU - Vietnam', { since: '2020', from: ecTradeAgreements }),
  european_economic_area: freeTrade('European Economic Area', {
    since: '1994',
    from: ecTradeAgreements,
  }),
  european_union: customsUnion('EU Treaty', { since: '1958', from: euMembers }),
  hong_kong_new_zealand: freeTrade('Hong Kong, China - New Zealand', {
    since: '2011',
    from: nzTradeAgreements,
  }),
  india_new_zealand: freeTrade('India - New Zealand', { since: '2026', from: nzTradeAgreements }),
  korea_new_zealand: freeTrade('Korea, Republic of - New Zealand', {
    since: '2015',
    from: nzTradeAgreements,
  }),
  korea_usa: freeTrade('Korea, Republic of - United States', {
    since: '2012',
    from: usaCustomsAgreements,
  }),
  new_zealand_emirates: freeTrade('New Zealand - United Arab Emirates', {
    since: '2025',
    from: nzTradeAgreements,
  }),
  new_zealand_malaysia: freeTrade('New Zealand - Malaysia', {
    since: '2010',
    from: nzTradeAgreements,
  }),
  new_zealand_singapore: freeTrade('New Zealand - Singapore', {
    since: '2001',
    from: nzTradeAgreements,
  }),
  thailand_new_zealand: freeTrade('Thailand - New Zealand', {
    since: '2005',
    from: nzTradeAgreements,
  }),
  trans_pacific_p4: freeTrade('Trans-Pacific Strategic Economic Partnership', {
    since: '2006',
    from: nzTradeAgreements,
  }),
  uk_albania: freeTrade('United Kingdom - Albania', { since: '2021', from: ukPreferentialTariffs }),
  uk_australia: freeTrade('United Kingdom - Australia', {
    since: '2023',
    from: ukPreferentialTariffs,
  }),
  uk_cameroon: freeTrade('United Kingdom - Cameroon', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_canada: freeTrade('United Kingdom - Canada', { since: '2021', from: ukPreferentialTariffs }),
  uk_cariforum_states: freeTrade('United Kingdom - CARIFORUM States', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_central_america: freeTrade('United Kingdom - Central America', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_chile: freeTrade('United Kingdom - Chile', { since: '2021', from: ukPreferentialTariffs }),
  uk_colombia_ecuador_and_peru: freeTrade('United Kingdom - Colombia, Ecuador and Peru', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_cote_d_ivoire: freeTrade("United Kingdom - Côte d'Ivoire", {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_eastern_and_southern_africa_states: freeTrade(
    'United Kingdom - Eastern and Southern Africa States',
    { since: '2021', from: ukPreferentialTariffs },
  ),
  uk_egypt: freeTrade('United Kingdom - Egypt', { since: '2021', from: ukPreferentialTariffs }),
  uk_faroe_islands: freeTrade('United Kingdom - Faroe Islands', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_georgia: freeTrade('United Kingdom - Georgia', { since: '2021', from: ukPreferentialTariffs }),
  uk_ghana: freeTrade('United Kingdom - Ghana', { since: '2021', from: ukPreferentialTariffs }),
  uk_iceland_liechtenstein_and_norway: freeTrade(
    'United Kingdom - Iceland, Liechtenstein and Norway',
    { since: '2021', from: ukPreferentialTariffs },
  ),
  uk_india: freeTrade('United Kingdom - India', { since: '2026', from: ukPreferentialTariffs }),
  uk_israel: freeTrade('United Kingdom - Israel', { since: '2021', from: ukPreferentialTariffs }),
  uk_japan: freeTrade('United Kingdom - Japan', { since: '2021', from: ukPreferentialTariffs }),
  uk_jordan: freeTrade('United Kingdom - Jordan', { since: '2021', from: ukPreferentialTariffs }),
  uk_kenya: freeTrade('United Kingdom - Kenya', { since: '2021', from: ukPreferentialTariffs }),
  uk_korea: freeTrade('United Kingdom - Korea, Republic of', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_kosovo: freeTrade('United Kingdom - Kosovo', { since: '2021', from: ukPreferentialTariffs }),
  uk_lebanon: freeTrade('United Kingdom - Lebanon', { since: '2021', from: ukPreferentialTariffs }),
  uk_mexico: freeTrade('United Kingdom - Mexico', { since: '2021', from: ukPreferentialTariffs }),
  uk_moldova: freeTrade('United Kingdom - Moldova, Republic of', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_morocco: freeTrade('United Kingdom - Morocco', { since: '2021', from: ukPreferentialTariffs }),
  uk_new_zealand: freeTrade('United Kingdom - New Zealand', {
    since: '2023',
    from: ukPreferentialTariffs,
  }),
  uk_north_macedonia: freeTrade('United Kingdom - North Macedonia', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_pacific_states: freeTrade('United Kingdom - Pacific States', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_palestine: freeTrade('United Kingdom - Palestine', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_sacu_and_mozambique: freeTrade('United Kingdom - SACU and Mozambique', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_serbia: freeTrade('United Kingdom - Serbia', { since: '2021', from: ukPreferentialTariffs }),
  uk_singapore: freeTrade('United Kingdom - Singapore', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_switzerland_liechtenstein: freeTrade('United Kingdom - Switzerland - Liechtenstein', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  uk_tunisia: freeTrade('United Kingdom - Tunisia', { since: '2021', from: ukPreferentialTariffs }),
  uk_turkey: freeTrade('United Kingdom - Türkiye', { since: '2021', from: ukPreferentialTariffs }),
  uk_ukraine: freeTrade('United Kingdom - Ukraine', { since: '2021', from: ukPreferentialTariffs }),
  uk_vietnam: freeTrade('United Kingdom - Viet Nam', {
    since: '2021',
    from: ukPreferentialTariffs,
  }),
  usa_australia: freeTrade('United States - Australia', {
    since: '2005',
    from: usaTradeAgreements,
  }),
  usa_bahrain: freeTrade('United States - Bahrain', { since: '2006', from: usaCustomsAgreements }),
  usa_chile: freeTrade('United States - Chile', { since: '2004', from: usaCustomsAgreements }),
  usa_colombia: freeTrade('United States - Colombia', {
    since: '2012',
    from: usaCustomsAgreements,
  }),
  usa_israel: freeTrade('United States - Israel', { since: '1985', from: usaCustomsAgreements }),
  usa_jordan: freeTrade('United States - Jordan', { since: '2001', from: usaCustomsAgreements }),
  usa_morocco: freeTrade('United States - Morocco', { since: '2006', from: usaCustomsAgreements }),
  usa_oman: freeTrade('United States - Oman', { since: '2009', from: usaCustomsAgreements }),
  usa_panama: freeTrade('United States - Panama', { since: '2012', from: usaCustomsAgreements }),
  usa_peru: freeTrade('United States - Peru', { since: '2009', from: usaCustomsAgreements }),
  usa_singapore: freeTrade('United States - Singapore', {
    since: '2004',
    from: usaCustomsAgreements,
  }),
  usmca: freeTrade('United States-Mexico-Canada Agreement (USMCA/CUSMA/T-MEC)', {
    since: '2020',
    from: usaCustomsAgreements,
  }),
};
