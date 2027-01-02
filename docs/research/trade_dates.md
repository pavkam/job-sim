# Which agreements applied, and what did imports cost?

A country can enter the EU before a particular agreement starts. A treaty can also begin to apply provisionally before ratification, and an accession protocol can have effect from an earlier date. The year in a trade scenario needs a precise definition.

## A check of four accessions

We compared all 45 EU and related entries for each country with the [commission's agreement list](https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/negotiations-and-agreements_en) and the [accession chronology](https://enlargement.ec.europa.eu/enlargement-policy/history-enlargement-6-27-members_en). These counts show the annual rule now in the table, including the EEA exception. Count the EU entry itself among the 45. For a regional agreement take the earliest participating partner for the block, then check the partner's own date before using the pair.

| Member | Joined the EU | At accession year under this rule | Later under this rule | Entries moved forward from the current table |
| --- | --- | ---: | ---: | ---: |
| Czechia | 1 May 2004 | 15 | 30 | 13 |
| Bulgaria | 1 January 2007 | 17 | 28 | 17 |
| Romania | 1 January 2007 | 17 | 28 | 17 |
| Croatia | 1 July 2013 | 25 | 20 | 23 |

**One exception changes the year.** [EEA enlargement](https://www.efta.int/about-efta/legal-documents/eea-legal-texts) applied provisionally on 1 May 2004 for Czechia and 1 August 2007 for Bulgaria and Romania. [Croatia's provisional participation](https://www.efta.int/media-resources/news/croatia-joins-eea) began on 12 April 2014. That reduces the agreements applying on accession from 26 to 25. The late signature of a protocol alone is inconclusive. The [Korean protocol](https://www.consilium.europa.eu/en/documents/treaties-agreements/agreement/?id=2014010) for Croatia began to apply provisionally on 26 May 2014 with effect from 1 July 2013.

**Check which event a date describes.** [Korea](https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en) began provisional application in July 2011, [Georgia](https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/georgia_en) and [Moldova](https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/moldova_en) in September 2014, and [Ukraine](https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/ukraine_en) in January 2016. The [Andean agreement](https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/andean-community_en) applied to Peru in March 2013, Colombia in August 2013 and Ecuador in January 2017. [Kenya](https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/east-african-community-eac_en) entered on 1 July 2024. The list records the current agreement, which can replace earlier concessions. A start year does not tell us when every product first received a preference.

## Replaying the comparisons

On 2 January we corrected 70 of the 180 years. The [reader](../../scripts/data/trade_agreements_eu.mjs) stops the chronology before the list of opinions on applications. Run it with `--apply-dates` and the archived pages to rebuild the four accessions and the Andean evidence. It checks the membership of all 45 agreements and the later year for each of the twelve Andean pairs. A year describes coverage at some point in that year. Peru and Colombia both show 2013 even though Croatia joined the EU between the two start dates.

[The independent review](../../scripts/data/check_agreements_eu.mjs) reproduced 1,301 of the 1,302 years in the original comparison of 31 December. We excluded its 2013 estimate for Croatia in the EEA and recorded the EFTA evidence separately. The [protocol with Korea](https://eur-lex.europa.eu/eli/prot/2014/257/oj/eng) confirms the earlier effective date. No simulation uses the membership years to impute bilateral duties.

## Average tariffs

[World Development Indicators TM.TAX.MRCH.WM.AR.ZS](https://databank.worldbank.org/metadataglossary/world-development-indicators/series/TM.TAX.MRCH.WM.AR.ZS) reports an import-weighted applied tariff for all products. The catalogue gives 1988–2022 for the series. In the [four-country query](https://api.worldbank.org/v2/country/BGR;CZE;HRV;ROU/indicator/TM.TAX.MRCH.WM.AR.ZS?format=json&date=1988:2026&per_page=200) updated 16 December 2026, Bulgaria had 24 observations starting in 1998, Czechia 27 from 1996, Croatia 22 from 2001 and Romania 21 from 1991. All ended in 2022 and reported 1.33% that year. Years can be missing. Shared EU values give no evidence about one pair's duties or what a particular factory pays.

The [World Bank indicator page](https://data.worldbank.org/indicator/TM.TAX.MRCH.WM.AR.ZS) labels its published national estimates CC BY 4.0. That licence cannot be extended to the underlying tariff lines. [TRAINS](https://wits.worldbank.org/data/public/UNCTAD_TermsofUseandDisclaimer.pdf) requires permission for redistribution through other tools. [WITS terms](https://wits.worldbank.org/WITS/wits/registration/PrintTermsAndCondition.htm) set different conditions for WTO analytical publications, further dissemination and restricted details. Import weights draw on UN Comtrade, with separate terms. Keep the aggregate as a comparison here. No tariff inputs or bilateral rates were added.
