/** Year in which this agreement on trade in goods began for the country. We have only the agreements of the European Union, the United Kingdom and the USA, and most of New Zealand’s. A country that is missing here can still have agreements with others. */
import { calendarYear, joined, measured, noneKnown, words } from '../../kit/number';
import { measures } from '../../kit/series';
import { row } from '../../kit/table';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'eu_albania',
  'eu_andorra',
  'eu_mercosur',
  'eu_cariforum_states',
  'eu_algeria',
  'eu_bosnia_and_herzegovina',
  'eu_cameroon',
  'eu_canada',
  'eu_central_america',
  'eu_chile',
  'eu_colombia_ecuador_and_peru',
  'eu_cote_d_ivoire',
  'eu_eastern_and_southern_africa_states',
  'eu_egypt',
  'eu_faroe_islands',
  'eu_georgia',
  'eu_ghana',
  'eu_israel',
  'eu_japan',
  'eu_jordan',
  'eu_kenya',
  'eu_korea',
  'eu_kosovo',
  'eu_lebanon',
  'eu_mexico',
  'eu_moldova',
  'eu_montenegro',
  'eu_morocco',
  'eu_new_zealand',
  'eu_north_macedonia',
  'eu_pacific_states',
  'eu_palestine',
  'eu_sadc',
  'eu_san_marino',
  'eu_serbia',
  'eu_singapore',
  'eu_switzerland',
  'eu_tunisia',
  'eu_turkey',
  'eu_uk',
  'eu_ukraine',
  'eu_vietnam',
  'european_economic_area',
] as const;
const columns2 = [
  'uk_albania',
  'uk_cariforum_states',
  'uk_australia',
  'uk_sacu_and_mozambique',
  'uk_canada',
  'uk_switzerland_liechtenstein',
  'uk_chile',
  'uk_cote_d_ivoire',
  'uk_cameroon',
  'uk_colombia_ecuador_and_peru',
  'uk_central_america',
  'uk_egypt',
  'uk_pacific_states',
  'uk_faroe_islands',
  'uk_eastern_and_southern_africa_states',
  'uk_georgia',
  'uk_ghana',
  'uk_iceland_liechtenstein_and_norway',
  'uk_india',
  'uk_israel',
  'uk_japan',
  'uk_jordan',
  'uk_kenya',
  'uk_korea',
  'uk_kosovo',
  'uk_lebanon',
  'uk_mexico',
  'uk_moldova',
  'uk_morocco',
  'uk_new_zealand',
  'uk_north_macedonia',
  'uk_palestine',
  'uk_serbia',
  'uk_singapore',
  'uk_tunisia',
  'uk_turkey',
  'uk_ukraine',
  'uk_vietnam',
] as const;
const columns3 = [
  'new_zealand_emirates',
  'australia_new_zealand',
  'cptpp',
  'trans_pacific_p4',
  'china_new_zealand',
  'hong_kong_new_zealand',
  'india_new_zealand',
  'korea_new_zealand',
  'new_zealand_malaysia',
  'new_zealand_singapore',
  'thailand_new_zealand',
] as const;
const columns4 = [
  'usa_bahrain',
  'usmca',
  'usa_chile',
  'usa_colombia',
  'usa_israel',
  'usa_jordan',
  'korea_usa',
  'usa_morocco',
  'usa_oman',
  'usa_panama',
  'usa_peru',
  'usa_singapore',
] as const;
const listEcTradeAgreements = measures(
  'calendar year',
  from.ecTradeAgreements,
  words('Table "Agreements in ', {
    eu_colombia_ecuador_and_peru:
      'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Colombia since 1 August 2013"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "has been provisionally applied since 1 January 2017"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Peru since 1 March 2013"',
    eu_georgia:
      'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/georgia_en, "The DCFTA has been provisionally applied since 1 September 2014"',
    eu_kenya:
      'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/east-african-community-eac_en, "entered into force on 1 July 2024"',
    eu_korea:
      'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en, "provisionally applied since July 2011"',
    eu_moldova:
      'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/moldova_en, "Since the Agreement\'s provisional application since September 2014"',
    eu_pacific_states:
      'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/pacific_en, "the entry into force of the agreement with Papua New Guinea in 2009"',
    eu_ukraine:
      'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/ukraine_en, "The DCFTA has provisionally applied since 1 January 2016"',
    rest: 'place"',
  }),
  {
    error: noneKnown,
    note: {
      eu_albania:
        'EU - Albania: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_algeria:
        'EU - Algeria: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_andorra:
        'EU - Andorra: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_bosnia_and_herzegovina:
        'EU - Bosnia and Herzegovina: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_cameroon:
        'EU - Cameroon: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_canada:
        'EU - Canada: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_cariforum_states:
        'EU - CARIFORUM States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_central_america:
        'EU - Central America: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_chile:
        'EU - Chile: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_colombia_ecuador_and_peru:
        'EU - Colombia, Ecuador and Peru: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began. The first pair applied from March 2013. For each partner use the later of the two dates. Peru joined on 1 March 2013, Colombia on 1 August 2013 and Ecuador on 1 January 2017.',
      eu_cote_d_ivoire:
        "EU - Côte d'Ivoire: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.",
      eu_eastern_and_southern_africa_states:
        'EU - Eastern and Southern Africa States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_egypt:
        'EU - Egypt: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_faroe_islands:
        'EU - Faroe Islands: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_georgia:
        'EU - Georgia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_ghana:
        'EU - Ghana: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_israel:
        'EU - Israel: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_japan:
        'EU - Japan: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_jordan:
        'EU - Jordan: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_kenya:
        'EU - Kenya: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_korea:
        'EU - Korea: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_kosovo:
        'EU - Kosovo: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_lebanon:
        'EU - Lebanon: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_mercosur:
        'EU - MERCOSUR (interim agreement): free trade in goods. A member of the union is in it since it joined the union, or since the agreement began. Applied for the time being, until every member state has agreed. Most customs fall in steps over years, so little has changed yet.',
      eu_mexico:
        'EU - Mexico: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_moldova:
        'EU - Moldova: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_montenegro:
        'EU - Montenegro: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_morocco:
        'EU - Morocco: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_new_zealand:
        'EU - New Zealand: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_north_macedonia:
        'EU - North Macedonia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_pacific_states:
        'EU - Pacific States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_palestine:
        'EU - Palestine: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_sadc:
        'EU - SADC: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_san_marino:
        'EU - San Marino: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_serbia:
        'EU - Serbia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_singapore:
        'EU - Singapore: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_switzerland:
        'EU - Switzerland: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_tunisia:
        'EU - Tunisia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_turkey:
        'EU - Türkiye: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_uk:
        'EU - United Kingdom: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_ukraine:
        'EU - Ukraine: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      eu_vietnam:
        'EU - Vietnam: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
      european_economic_area:
        'European Economic Area: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
    },
  },
);
const listEcOverseasTerritories = measures(
  'calendar year',
  from.ecOverseasTerritories,
  '"As of 1 February 2020, they are", and the decision of 5 October 2021 that holds now',
  { error: noneKnown, note: note.inTradeAgreement37 },
);
const listEuMembers = measures(
  'calendar year',
  from.euMembers,
  'The days on which members joined',
  { error: noneKnown, note: note.inTradeAgreement52 },
);

const shared = joined(
  listEcTradeAgreements.of(
    row(columns)([
      2009, 1995, 2026, 2008, 2005, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2012, 2004, 1997,
      2014, 2016, 2000, 2019, 2002, 2024, 2011, 2016, 2006, 2000, 2014, 2010, 2000, 2024, 2004,
      2009, 1997, 2016, 1995, 2013, 2019, 1995, 1998, 1995, 2021, 2016, 2020, 1995,
    ]),
    2026,
  ),
  listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  listEuMembers.of({ european_union: 1995 }, 2026),
);
const shared2 = joined(
  listEcTradeAgreements.of(
    row(columns)([
      2009, 1991, 2026, 2008, 2005, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2012, 2004, 1997,
      2014, 2016, 2000, 2019, 2002, 2024, 2011, 2016, 2006, 2000, 2014, 2010, 2000, 2024, 2004,
      2009, 1997, 2016, 1991, 2013, 2019, 1973, 1998, 1995, 2021, 2016, 2020, 1994,
    ]),
    2026,
  ),
  listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  listEuMembers.of({ european_union: 1958 }, 2026),
);
const shared3 = joined(
  listEcTradeAgreements.of(
    row(columns)([
      2009, 2007, 2026, 2008, 2007, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2012, 2007, 2007,
      2014, 2016, 2007, 2019, 2007, 2024, 2011, 2016, 2007, 2007, 2014, 2010, 2007, 2024, 2007,
      2009, 2007, 2016, 2007, 2013, 2019, 2007, 2007, 2007, 2021, 2016, 2020, 2007,
    ]),
    2026,
    {
      at: words('Table "Agreements in ', {
        eu_colombia_ecuador_and_peru:
          'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Colombia since 1 August 2013"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "has been provisionally applied since 1 January 2017"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Peru since 1 March 2013", EU accession 2007',
        eu_georgia:
          'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/georgia_en, "The DCFTA has been provisionally applied since 1 September 2014", EU accession 2007',
        eu_kenya:
          'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/east-african-community-eac_en, "entered into force on 1 July 2024", EU accession 2007',
        eu_korea:
          'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en, "provisionally applied since July 2011", EU accession 2007',
        eu_moldova:
          'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/moldova_en, "Since the Agreement\'s provisional application since September 2014", EU accession 2007',
        eu_pacific_states:
          'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/pacific_en, "the entry into force of the agreement with Papua New Guinea in 2009", EU accession 2007',
        eu_ukraine:
          'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/ukraine_en, "The DCFTA has provisionally applied since 1 January 2016", EU accession 2007',
        european_economic_area:
          'place", EU accession 2007 EFTA, EEA enlargement. Provisional application from 1 August 2007.',
        rest: 'place", EU accession 2007',
      }),
      note: {
        eu_albania:
          'EU - Albania: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_algeria:
          'EU - Algeria: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_andorra:
          'EU - Andorra: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_bosnia_and_herzegovina:
          'EU - Bosnia and Herzegovina: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_cameroon:
          'EU - Cameroon: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_canada:
          'EU - Canada: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_cariforum_states:
          'EU - CARIFORUM States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_central_america:
          'EU - Central America: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_chile:
          'EU - Chile: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_colombia_ecuador_and_peru:
          'EU - Colombia, Ecuador and Peru: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began. The first pair applied from March 2013. For each partner use the later of the two dates. Peru joined on 1 March 2013, Colombia on 1 August 2013 and Ecuador on 1 January 2017.',
        eu_cote_d_ivoire:
          "EU - Côte d'Ivoire: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.",
        eu_eastern_and_southern_africa_states:
          'EU - Eastern and Southern Africa States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_egypt:
          'EU - Egypt: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_faroe_islands:
          'EU - Faroe Islands: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_georgia:
          'EU - Georgia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_ghana:
          'EU - Ghana: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_israel:
          'EU - Israel: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_japan:
          'EU - Japan: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_jordan:
          'EU - Jordan: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_kenya:
          'EU - Kenya: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_korea:
          'EU - Korea: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_kosovo:
          'EU - Kosovo: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_lebanon:
          'EU - Lebanon: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_mercosur:
          'EU - MERCOSUR (interim agreement): free trade in goods. A member of the union is in it since it joined the union, or since the agreement began. Applied for the time being, until every member state has agreed. Most customs fall in steps over years, so little has changed yet.',
        eu_mexico:
          'EU - Mexico: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_moldova:
          'EU - Moldova: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_montenegro:
          'EU - Montenegro: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_morocco:
          'EU - Morocco: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_new_zealand:
          'EU - New Zealand: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_north_macedonia:
          'EU - North Macedonia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_pacific_states:
          'EU - Pacific States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_palestine:
          'EU - Palestine: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_sadc:
          'EU - SADC: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_san_marino:
          'EU - San Marino: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_serbia:
          'EU - Serbia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_singapore:
          'EU - Singapore: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_switzerland:
          'EU - Switzerland: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_tunisia:
          'EU - Tunisia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_turkey:
          'EU - Türkiye: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_uk:
          'EU - United Kingdom: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_ukraine:
          'EU - Ukraine: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        eu_vietnam:
          'EU - Vietnam: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
        european_economic_area:
          'European Economic Area: free trade in goods. EFTA, EEA enlargement. Provisional application from 1 August 2007.',
      },
    },
  ),
  listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026, {
    at: '"As of 1 February 2020, they are", and the decision of 5 October 2021 that holds now, EU accession 2007',
  }),
  listEuMembers.of({ european_union: 2007 }, 2026),
);
const shared4 = joined(
  listEcTradeAgreements.of(
    row(columns)([
      2009, 2004, 2026, 2008, 2005, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2012, 2004, 2004,
      2014, 2016, 2004, 2019, 2004, 2024, 2011, 2016, 2006, 2004, 2014, 2010, 2004, 2024, 2004,
      2009, 2004, 2016, 2004, 2013, 2019, 2004, 2004, 2004, 2021, 2016, 2020, 2004,
    ]),
    2026,
  ),
  listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  listEuMembers.of({ european_union: 2004 }, 2026),
);
const shared5 = joined(
  listEcTradeAgreements.of(
    row(columns)([
      2009, 1991, 2026, 2008, 2005, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2012, 2004, 1997,
      2014, 2016, 2000, 2019, 2002, 2024, 2011, 2016, 2006, 2000, 2014, 2010, 2000, 2024, 2004,
      2009, 1997, 2016, 1991, 2013, 2019, 1973, 1998, 1995, 2021, 2016, 2020, 1994,
    ]),
    2026,
  ),
  listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  listEuMembers.of({ european_union: 1973 }, 2026),
);
const shared6 = joined(
  listEcTradeAgreements.of(
    row(columns)([
      2009, 1991, 2026, 2008, 2005, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2012, 2004, 1997,
      2014, 2016, 2000, 2019, 2002, 2024, 2011, 2016, 2006, 2000, 2014, 2010, 2000, 2024, 2004,
      2009, 1997, 2016, 1991, 2013, 2019, 1986, 1998, 1995, 2021, 2016, 2020, 1994,
    ]),
    2026,
  ),
  listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  listEuMembers.of({ european_union: 1986 }, 2026),
);

export const agreements = {
  AUT: shared,
  BEL: shared2,
  BGR: shared3,
  CYP: shared4,
  CZE: joined(
    listEcTradeAgreements.of(
      row(columns)([
        2009, 2004, 2026, 2008, 2005, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2012, 2004, 2004,
        2014, 2016, 2004, 2019, 2004, 2024, 2011, 2016, 2006, 2004, 2014, 2010, 2004, 2024, 2004,
        2009, 2004, 2016, 2004, 2013, 2019, 2004, 2004, 2004, 2021, 2016, 2020, 2004,
      ]),
      2026,
      {
        at: words('Table "Agreements in ', {
          eu_colombia_ecuador_and_peru:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Colombia since 1 August 2013"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "has been provisionally applied since 1 January 2017"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Peru since 1 March 2013", EU accession 2004',
          eu_georgia:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/georgia_en, "The DCFTA has been provisionally applied since 1 September 2014", EU accession 2004',
          eu_kenya:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/east-african-community-eac_en, "entered into force on 1 July 2024", EU accession 2004',
          eu_korea:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en, "provisionally applied since July 2011", EU accession 2004',
          eu_moldova:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/moldova_en, "Since the Agreement\'s provisional application since September 2014", EU accession 2004',
          eu_pacific_states:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/pacific_en, "the entry into force of the agreement with Papua New Guinea in 2009", EU accession 2004',
          eu_ukraine:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/ukraine_en, "The DCFTA has provisionally applied since 1 January 2016", EU accession 2004',
          european_economic_area:
            'place", EU accession 2004 EFTA, EEA enlargement. Provisional application from 1 May 2004.',
          rest: 'place", EU accession 2004',
        }),
        note: {
          eu_albania:
            'EU - Albania: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_algeria:
            'EU - Algeria: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_andorra:
            'EU - Andorra: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_bosnia_and_herzegovina:
            'EU - Bosnia and Herzegovina: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_cameroon:
            'EU - Cameroon: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_canada:
            'EU - Canada: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_cariforum_states:
            'EU - CARIFORUM States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_central_america:
            'EU - Central America: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_chile:
            'EU - Chile: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_colombia_ecuador_and_peru:
            'EU - Colombia, Ecuador and Peru: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began. The first pair applied from March 2013. For each partner use the later of the two dates. Peru joined on 1 March 2013, Colombia on 1 August 2013 and Ecuador on 1 January 2017.',
          eu_cote_d_ivoire:
            "EU - Côte d'Ivoire: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.",
          eu_eastern_and_southern_africa_states:
            'EU - Eastern and Southern Africa States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_egypt:
            'EU - Egypt: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_faroe_islands:
            'EU - Faroe Islands: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_georgia:
            'EU - Georgia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_ghana:
            'EU - Ghana: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_israel:
            'EU - Israel: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_japan:
            'EU - Japan: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_jordan:
            'EU - Jordan: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_kenya:
            'EU - Kenya: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_korea:
            'EU - Korea: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_kosovo:
            'EU - Kosovo: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_lebanon:
            'EU - Lebanon: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_mercosur:
            'EU - MERCOSUR (interim agreement): free trade in goods. A member of the union is in it since it joined the union, or since the agreement began. Applied for the time being, until every member state has agreed. Most customs fall in steps over years, so little has changed yet.',
          eu_mexico:
            'EU - Mexico: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_moldova:
            'EU - Moldova: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_montenegro:
            'EU - Montenegro: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_morocco:
            'EU - Morocco: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_new_zealand:
            'EU - New Zealand: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_north_macedonia:
            'EU - North Macedonia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_pacific_states:
            'EU - Pacific States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_palestine:
            'EU - Palestine: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_sadc:
            'EU - SADC: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_san_marino:
            'EU - San Marino: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_serbia:
            'EU - Serbia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_singapore:
            'EU - Singapore: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_switzerland:
            'EU - Switzerland: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_tunisia:
            'EU - Tunisia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_turkey:
            'EU - Türkiye: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_uk:
            'EU - United Kingdom: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_ukraine:
            'EU - Ukraine: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_vietnam:
            'EU - Vietnam: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          european_economic_area:
            'European Economic Area: free trade in goods. EFTA, EEA enlargement. Provisional application from 1 May 2004.',
        },
      },
    ),
    listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026, {
      at: '"As of 1 February 2020, they are", and the decision of 5 October 2021 that holds now, EU accession 2004',
    }),
    listEuMembers.of({ european_union: 2004 }, 2026),
  ),
  DEU: shared2,
  DNK: shared5,
  ESP: shared6,
  EST: shared4,
  FIN: shared,
  FRA: shared2,
  GBR: joined(
    measured(
      calendarYear({ cptpp: 2024 }),
      from.nzTradeAgreements.at(
        'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/information-for-exporters, "The agreement is in force for all Members"',
        2026,
        note.inTradeAgreement,
      ),
    ),
    listEcTradeAgreements.of({ eu_uk: 2021 }, 2026, {
      at: 'Table "Agreements in place"',
      note: 'EU - United Kingdom: free trade in goods.',
    }),
    measured(
      calendarYear(
        row(columns2)([
          2021, 2021, 2023, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021,
          2021, 2021, 2021, 2026, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021, 2023,
          2021, 2021, 2021, 2021, 2021, 2021, 2021, 2021,
        ]),
      ),
      from.ukPreferentialTariffs.at(
        'Schedule 1, in the text of 31 December 2020 and in the text of today with its notes',
        2026,
        words('United Kingdom - ', {
          uk_albania:
            'Albania: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_australia: 'Australia: free trade in goods.',
          uk_cameroon:
            'Cameroon: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_canada:
            'Canada: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_cariforum_states:
            'CARIFORUM States: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_central_america:
            'Central America: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_chile:
            'Chile: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_colombia_ecuador_and_peru:
            'Colombia, Ecuador and Peru: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_cote_d_ivoire:
            "Côte d'Ivoire: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.",
          uk_eastern_and_southern_africa_states:
            'Eastern and Southern Africa States: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_egypt:
            'Egypt: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_faroe_islands:
            'Faroe Islands: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_georgia:
            'Georgia: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_ghana:
            'Ghana: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_iceland_liechtenstein_and_norway:
            'Iceland, Liechtenstein and Norway: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_india: 'India: free trade in goods.',
          uk_israel:
            'Israel: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_japan:
            'Japan: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_jordan:
            'Jordan: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_kenya:
            'Kenya: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_korea:
            'Korea, Republic of: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_kosovo:
            'Kosovo: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_lebanon:
            'Lebanon: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_mexico:
            'Mexico: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_moldova:
            'Moldova, Republic of: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_morocco:
            'Morocco: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_new_zealand: 'New Zealand: free trade in goods.',
          uk_north_macedonia:
            'North Macedonia: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_pacific_states:
            'Pacific States: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_palestine:
            'Palestine: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_sacu_and_mozambique:
            'SACU and Mozambique: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_serbia:
            'Serbia: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_singapore:
            'Singapore: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_switzerland_liechtenstein:
            'Switzerland - Liechtenstein: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_tunisia:
            'Tunisia: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_turkey:
            'Türkiye: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_ukraine:
            'Ukraine: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
          uk_vietnam:
            'Viet Nam: free trade in goods. Lower customs that began on 1 January 2021 are in the law since the evening before.',
        }),
      ),
    ),
  ),
  GRC: joined(
    listEcTradeAgreements.of(
      row(columns)([
        2009, 1991, 2026, 2008, 2005, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2012, 2004, 1997,
        2014, 2016, 2000, 2019, 2002, 2024, 2011, 2016, 2006, 2000, 2014, 2010, 2000, 2024, 2004,
        2009, 1997, 2016, 1991, 2013, 2019, 1981, 1998, 1995, 2021, 2016, 2020, 1994,
      ]),
      2026,
    ),
    listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026),
    listEuMembers.of({ european_union: 1981 }, 2026),
  ),
  HRV: joined(
    listEcTradeAgreements.of(
      row(columns)([
        2013, 2013, 2026, 2013, 2013, 2015, 2014, 2017, 2013, 2025, 2013, 2016, 2013, 2013, 2013,
        2014, 2016, 2013, 2019, 2013, 2024, 2013, 2016, 2013, 2013, 2014, 2013, 2013, 2024, 2013,
        2013, 2013, 2016, 2013, 2013, 2019, 2013, 2013, 2013, 2021, 2016, 2020, 2014,
      ]),
      2026,
      {
        at: words('Table "Agreements in ', {
          eu_colombia_ecuador_and_peru:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Colombia since 1 August 2013"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "has been provisionally applied since 1 January 2017"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en, "with Peru since 1 March 2013", EU accession 2013',
          eu_georgia:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/georgia_en, "The DCFTA has been provisionally applied since 1 September 2014", EU accession 2013',
          eu_kenya:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/east-african-community-eac_en, "entered into force on 1 July 2024", EU accession 2013',
          eu_korea:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en, "provisionally applied since July 2011", EU accession 2013 Accession protocol, Article 9. Applied provisionally in May 2014 with effect from 1 July 2013.',
          eu_moldova:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/moldova_en, "Since the Agreement\'s provisional application since September 2014", EU accession 2013',
          eu_pacific_states:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/pacific_en, "the entry into force of the agreement with Papua New Guinea in 2009", EU accession 2013',
          eu_ukraine:
            'place"; policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/ukraine_en, "The DCFTA has provisionally applied since 1 January 2016", EU accession 2013',
          european_economic_area:
            'place", EU accession 2013 EFTA, EEA enlargement. Provisional application from 12 April 2014.',
          rest: 'place", EU accession 2013',
        }),
        note: {
          eu_albania:
            'EU - Albania: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_algeria:
            'EU - Algeria: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_andorra:
            'EU - Andorra: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_bosnia_and_herzegovina:
            'EU - Bosnia and Herzegovina: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_cameroon:
            'EU - Cameroon: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_canada:
            'EU - Canada: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_cariforum_states:
            'EU - CARIFORUM States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_central_america:
            'EU - Central America: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_chile:
            'EU - Chile: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_colombia_ecuador_and_peru:
            'EU - Colombia, Ecuador and Peru: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began. The first pair applied from March 2013. For each partner use the later of the two dates. Peru joined on 1 March 2013, Colombia on 1 August 2013 and Ecuador on 1 January 2017.',
          eu_cote_d_ivoire:
            "EU - Côte d'Ivoire: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.",
          eu_eastern_and_southern_africa_states:
            'EU - Eastern and Southern Africa States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_egypt:
            'EU - Egypt: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_faroe_islands:
            'EU - Faroe Islands: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_georgia:
            'EU - Georgia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_ghana:
            'EU - Ghana: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_israel:
            'EU - Israel: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_japan:
            'EU - Japan: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_jordan:
            'EU - Jordan: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_kenya:
            'EU - Kenya: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_korea:
            'EU - Korea: free trade in goods. Accession protocol, Article 9. Applied provisionally in May 2014 with effect from 1 July 2013.',
          eu_kosovo:
            'EU - Kosovo: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_lebanon:
            'EU - Lebanon: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_mercosur:
            'EU - MERCOSUR (interim agreement): free trade in goods. A member of the union is in it since it joined the union, or since the agreement began. Applied for the time being, until every member state has agreed. Most customs fall in steps over years, so little has changed yet.',
          eu_mexico:
            'EU - Mexico: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_moldova:
            'EU - Moldova: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_montenegro:
            'EU - Montenegro: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_morocco:
            'EU - Morocco: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_new_zealand:
            'EU - New Zealand: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_north_macedonia:
            'EU - North Macedonia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_pacific_states:
            'EU - Pacific States: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_palestine:
            'EU - Palestine: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_sadc:
            'EU - SADC: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_san_marino:
            'EU - San Marino: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_serbia:
            'EU - Serbia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_singapore:
            'EU - Singapore: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_switzerland:
            'EU - Switzerland: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_tunisia:
            'EU - Tunisia: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_turkey:
            'EU - Türkiye: a customs union. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_uk:
            'EU - United Kingdom: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_ukraine:
            'EU - Ukraine: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          eu_vietnam:
            'EU - Vietnam: free trade in goods. A member of the union is in it since it joined the union, or since the agreement began.',
          european_economic_area:
            'European Economic Area: free trade in goods. EFTA, EEA enlargement. Provisional application from 12 April 2014.',
        },
      },
    ),
    listEcOverseasTerritories.of({ eu_oct: 2021 }, 2026, {
      at: '"As of 1 February 2020, they are", and the decision of 5 October 2021 that holds now, EU accession 2013',
    }),
    listEuMembers.of({ european_union: 2013 }, 2026),
  ),
  HUN: shared4,
  IRL: shared5,
  ITA: shared2,
  LTU: shared4,
  LUX: shared2,
  LVA: shared4,
  MLT: shared4,
  NLD: shared2,
  NZL: joined(
    measured(
      calendarYear(
        row(columns3)([2025, 1983, 2018, 2006, 2008, 2011, 2026, 2015, 2010, 2001, 2005]),
      ),
      from.nzTradeAgreements.at(
        {
          australia_new_zealand:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-australia-closer-economic-relations-cer/the-pathway-to-cer, "comes in to force in March 1983"',
          china_new_zealand:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-china-free-trade-agreement/overview, "was signed and entered into force in 2008"',
          cptpp:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/information-for-exporters, "The agreement is in force for all Members"',
          hong_kong_new_zealand:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-hong-kong-china-closer-economic-partnership/overview, "entered into force on 1 January 2011"',
          india_new_zealand:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/new-zealand-india-free-trade-agreement, "entered into force on 20 October 2026"',
          korea_new_zealand:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/korea-new-zealand-free-trade-agreement/overview, "in force since 20 December 2015"',
          new_zealand_emirates:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/new-zealand-united-arab-emirates-free-trade-agreement, "entered into force on 28 August 2025"',
          new_zealand_malaysia:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-malaysia-free-trade-agreement, "came into effect August 2010"',
          new_zealand_singapore:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-singapore-closer-economic-partnership/cep-overview, "the CEP entered into force in 2001"',
          thailand_new_zealand:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-thailand-closer-economic-partnership, "The CEP came into force in July 2005"',
          trans_pacific_p4:
            'www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/trans-pacific-strategic-economic-partnership-p4, "came into force for all countries in 2006"',
        },
        2026,
        words(
          '',
          {
            australia_new_zealand:
              'Australia - New Zealand Closer Economic Relations Trade Agreement (ANZCERTA):',
            china_new_zealand: 'China - New Zealand:',
            cptpp: 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP):',
            hong_kong_new_zealand: 'Hong Kong, China - New Zealand:',
            india_new_zealand: 'India - New Zealand:',
            korea_new_zealand: 'Korea, Republic of - New Zealand:',
            new_zealand_emirates: 'New Zealand - United Arab Emirates:',
            new_zealand_malaysia: 'New Zealand - Malaysia:',
            new_zealand_singapore: 'New Zealand - Singapore:',
            thailand_new_zealand: 'Thailand - New Zealand:',
            trans_pacific_p4: 'Trans-Pacific Strategic Economic Partnership:',
          },
          ' free trade in goods.',
        ),
      ),
    ),
    listEcTradeAgreements.of({ eu_new_zealand: 2024 }, 2026, {
      at: 'Table "Agreements in place"',
      note: 'EU - New Zealand: free trade in goods.',
    }),
    measured(
      calendarYear({ uk_new_zealand: 2023 }),
      from.ukPreferentialTariffs.at(
        'Schedule 1, in the text of 31 December 2020 and in the text of today with its notes',
        2026,
        'United Kingdom - New Zealand: free trade in goods.',
      ),
    ),
  ),
  POL: shared4,
  PRT: shared6,
  ROU: shared3,
  SVK: shared4,
  SVN: shared4,
  SWE: shared,
  USA: joined(
    measured(
      calendarYear({ cafta_dr: 2006, usa_australia: 2005 }),
      from.usaTradeAgreements.at(
        {
          cafta_dr: 'www.trade.gov/cafta, "entered into force between the United States and"',
          usa_australia:
            'www.trade.gov/australia-free-trade-agreement, "entered into force on January 1, 2005"',
        },
        2026,
        words(
          '',
          {
            cafta_dr:
              'Dominican Republic - Central America - United States Free Trade Agreement (CAFTA-DR):',
            usa_australia: 'United States - Australia:',
          },
          ' free trade in goods.',
        ),
      ),
    ),
    measured(
      calendarYear(
        row(columns4)([2006, 2020, 2004, 2012, 1985, 2001, 2012, 2006, 2009, 2012, 2009, 2004]),
      ),
      from.usaCustomsAgreements.at(
        {
          korea_usa:
            'www.cbp.gov/trade/free-trade-agreements/korea, "went into effect on March 15, 2012"',
          usa_bahrain:
            'www.cbp.gov/trade/free-trade-agreements/bahrain, "went into effect on August 1, 2006"',
          usa_chile:
            'www.cbp.gov/trade/free-trade-agreements/chile, "went into effect on January 1, 2004"',
          usa_colombia:
            'www.cbp.gov/trade/free-trade-agreements/colombia, "went into effect on May 15, 2012"',
          usa_israel:
            'www.cbp.gov/trade/free-trade-agreements/Israel, "went into effect on September 1, 1985"',
          usa_jordan:
            'www.cbp.gov/trade/free-trade-agreements/Jordan, "went into effect on December 17, 2001"',
          usa_morocco:
            'www.cbp.gov/trade/free-trade-agreements/morocco, "went into effect on January 1, 2006"',
          usa_oman:
            'www.cbp.gov/trade/free-trade-agreements/oman, "went into effect on January 1, 2009"',
          usa_panama:
            'www.cbp.gov/trade/free-trade-agreements/panama, "went into effect on October 31, 2012"',
          usa_peru:
            'www.cbp.gov/trade/free-trade-agreements/peru, "went into effect on February 1, 2009"',
          usa_singapore:
            'www.cbp.gov/trade/free-trade-agreements/singapore, "went into effect on January 1, 2004"',
          usmca:
            'www.cbp.gov/trade/priority-issues/trade-agreements/free-trade-agreements/USMCA, "entered into force on July 1, 2020"',
        },
        2026,
        words(
          '',
          {
            korea_usa: 'Korea, Republic of - United States:',
            usa_bahrain: 'United States - Bahrain:',
            usa_chile: 'United States - Chile:',
            usa_colombia: 'United States - Colombia:',
            usa_israel: 'United States - Israel:',
            usa_jordan: 'United States - Jordan:',
            usa_morocco: 'United States - Morocco:',
            usa_oman: 'United States - Oman:',
            usa_panama: 'United States - Panama:',
            usa_peru: 'United States - Peru:',
            usa_singapore: 'United States - Singapore:',
            usmca: 'United States-Mexico-Canada Agreement (USMCA/CUSMA/T-MEC):',
          },
          ' free trade in goods.',
        ),
      ),
    ),
  ),
} satisfies ByCountry;
