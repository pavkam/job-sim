# Whose data this is

The [MIT licence](../LICENSE) of this repository covers our code and our own texts. **It doesn't cover the numbers in `model/` and `data/`.** They belong to their publishers and stay under their terms. Every number names its source, and `model/sources.ts` has the title, publisher, address, day of reading and licence of each one. The app shows the same behind every (i).

**One set of numbers stays under a licence of its own.** Which money trade is billed in (`exportsBilledIn` and `importsBilledIn` in `model/`, with the source `invoicing2025`) is from the Global Currencies Database and is under [CC BY-NC-SA 4.0](https://globalcurrenciesdatabase.com/terms-of-licence/), not under the MIT licence: name the authors, no commercial use, and pass on what you make of it under the same licence.

Rows with the quality `estimated` are our own work, made from the records that their method names. Use them as you like, and say that they are estimates.

Looked up on 2026-12-29 and 2026-12-30. This is a guide, not legal advice. If you publish or sell something made from these numbers, read the publisher's terms yourself.

| Publisher | Terms | Watch out |
| --- | --- | --- |
| ILO, World Bank, Eurostat, University of Groningen (WIOD) | CC BY 4.0, or free reuse with the source named | Some World Bank series belong to others, who are named in the source |
| OECD | Free to use and pass on with the source named, CC BY 4.0 for what appeared since July 2024 | Known to us from the OECD's announcement. Its page of terms refuses programs |
| IMF | For the [edition on record](../docs/research/source_routes.md), name the IMF, database and link, identify changes and pass on [its terms](https://www.imf.org/en/about/copyright-and-terms). | Commercial reuse and automated bulk collection require separate permission. Automated updates are on hold. |
| CIA, The World Factbook (religion) | Public domain, as a work of the US government | The CIA ended the Factbook on 4 February 2026. We read its last edition, of January 2026, from a weekly copy |
| BIS (interest rates of central banks) | [Free to use](https://data.bis.org/help/legal) with the BIS named, also in something that is sold if it doesn't cost more for it | Nothing may look as if the BIS stood behind it |
| US Census Bureau, Bureau of Labor Statistics, Federal Reserve, Centers for Medicare & Medicaid Services | Public domain | |
| Statistics Canada (leases, how long companies last without sales, costs of services) | [Statistics Canada Open Licence](https://www.statcan.gc.ca/en/reference/licence): any use, also for money, with the source named | Nothing may look as if it stood behind it |
| UN Comtrade, through WITS | The [terms of WITS](https://wits.worldbank.org/WITS/wits/registration/PrintTermsAndCondition.htm) say Comtrade data are for internal use only and may not be passed on without written permission, and [Comtrade's licence](https://comtradeplus.un.org/LicenseAgreement) says the same. Comtrade is said to let free apps use small amounts; we take the stricter reading | We took out the 152 second values that came from it. Nothing of it is here |
| Offices of Japan, through e-Stat (jobs by kind of business, pay by occupation) | [Terms of e-Stat](https://www.e-stat.go.jp/en/terms-of-use), compatible with CC BY 4.0: any use, also for money, with the source named | Say that it was edited, and by whom |
| Ministry of Labor and Directorate-General of Budget, Accounting and Statistics of Taiwan (pay by occupation, what households own) | Open Government Data License, version 1.0: any use, with the source named | |
| Singapore Department of Statistics, SingStat (jobs by kind of business, what households own) | Its terms of use put its data sets under the [Singapore Open Data Licence](https://data.gov.sg/open-data-licence) 1.0: any use, with the source named | |
| Ministry of Manpower, Singapore (one count: foreign domestic workers) | Its terms of use: no reuse for commercial purposes without its written permission | **Not for commercial use** |
| Global Currencies Database (which money trade is billed in: `exportsBilledIn` and `importsBilledIn` in `model/`) | [CC BY-NC-SA 4.0](https://globalcurrenciesdatabase.com/terms-of-licence/): name the authors, pass on under the same licence | **Not for commercial use** |
| Norges Bank Investment Management, Bank of Botswana (size of the state's funds) | Their sites allow copies for non-commercial use, with the source named | **Not for commercial use.** We quote single figures |
| State Oil Fund of Azerbaijan, National Bank of Kazakhstan, budget office of Chile, Public Investment Fund of Saudi Arabia (size of the state's funds) | Copyright stays with them, or no terms were found | We quote single figures |
| Government of Alberta (size of its fund) | Its site allows copies for non-commercial use, with the source named | **Not for commercial use.** We quote one figure |
| Future Fund of Australia, China Investment Corporation, Korea Investment Corporation, Alaska Permanent Fund (size of the fund) | Copyright stays with them, or no terms were found. The first two ask for permission before their material is passed on | We quote one figure of each |
| Studies of rents (Davis and Ortalo-Magne; Albouy, Ehrlich and Liu; Louie, Mondragon and Wieland; Adams and others) | The authors and publishers keep all rights | We quote single findings |
| German Civil Code (rules on rents) | Law texts are free of copyright under [section 5 of the German Copyright Act](https://www.gesetze-im-internet.de/urhg/__5.html) | |
| Reserve Bank of India | Free to reproduce accurately with the source named, by its [copyright policy](https://www.rbi.org.in/Scripts/Disclaimer.aspx) | Material of others inside its pages is excluded |
| World Trade Organization (list of regional trade agreements) | All rights reserved, its [terms](https://ttd.wto.org/en/terms-of-use) for data allow no commercial use without asking | We took its table out on 31 December 2026: 1,044 rows in 280 agreements, and the script that read it. Nothing of it is here. From one of its articles we quote two figures on how often lower customs are used |
| World Bank, World Integrated Trade Solution (customs) | The averages come from UNCTAD TRAINS, whose [terms](https://wits.worldbank.org/data/public/UNCTAD_TermsofUseandDisclaimer.pdf) say users may not pass on the data or parts of it in other dissemination tools without written permission | We took them out, and the shares of imports that came with them. Nothing of it is here |
| United States Customs and Border Protection, United States International Trade Administration (trade agreements) | Works of the federal government are free of copyright in the USA, by [USA.gov](https://www.usa.gov/government-copyright) | |
| New Zealand Ministry of Foreign Affairs and Trade (trade agreements) | [CC BY 4.0](https://www.mfat.govt.nz/en/copyright), attribution to the Crown | |
| USAFacts (American customs by country) | CC BY-SA 4.0, attribution and share alike | The numbers are from the US Census Bureau, whose work is in the public domain |
| UK Department for Business and Trade | Quoted for single figures and rules | |
| Central Bank of the Republic of China (Taiwan) | All rights reserved | One figure is quoted: the public debt owed abroad |
| German Economic Institute (kinds of lease); Central Bank of West African States, Central Bank of the United Arab Emirates, Central Bank of Bahrain, Financial Afrik (rates of central banks) | Copyright stays with them | We quote single figures |
| UK Ministry of Housing, Communities and Local Government (English Housing Survey), Government of the United Kingdom (its trade agreements and the law on lower customs) | [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) | |
| United Kingdom Debt Management Office (who holds its government bonds) | No terms were found on its site. The figures are those of the Office for National Statistics | We quote single figures |
| Ministry of Finance of Russia (size of the fund) | CC BY 4.0 | We quote one figure |
| US Treasury, US Department of Health and Human Services | Public domain, as works of the US government | |
| UNdata, the United Nations Statistics Division (national accounts) | "[may be copied freely, duplicated and further distributed](https://data.un.org/Host.aspx?Content=UNdataUse) provided that UN data is cited as the reference" | We read the UN's national accounts there, not at unstats.un.org, whose [site terms](https://www.un.org/en/about-us/terms-of-use) allow no resale, redistribution or derived works |
| Central Bank of Ireland, open data (new home loans) | [CC BY 4.0](https://opendata.centralbank.ie/about): “Contains Irish Public Sector Data licensed under a Creative Commons Attribution 4.0 International (CC BY 4.0) licence” | We averaged two groups of buyers. Its workbook on the main site is quoted for single figures only |
| UN Population Division (World Population Prospects 2024) | CC BY 3.0 IGO, as its files say | |
| Extractive Industries Transparency Initiative | "Unless otherwise noted, you may republish our content for free", with [the source named](https://eiti.org/open-data) | |
| European Commission (MISSOC and other tables of its own) | CC BY 4.0 unless otherwise indicated, by its [legal notice](https://commission.europa.eu/legal-notice_en) | |
| Bundeskriminalamt (police crime statistics 2024, [table 07](https://www.bka.de/SharedDocs/Downloads/DE/Publikationen/PolizeilicheKriminalstatistik/2024/Bund/Faelle/BU-F-07-T07-Schaden_xls.xlsx?__blob=publicationFile&v=2)) | [Data licence Germany, attribution, version 2.0](https://www.govdata.de/dl-de/by-2-0) (dl-de/by-2-0) | We changed the data: sums over GDP, scaled to other countries |
| ECB, EBA, national offices and central banks | Free with the source named, as noted for each source | |
| UN Office on Drugs and Crime | Its site terms allow no resale, redistribution or derived works, so we took its figures out | Nothing of it is here |
| World Health Organization, World Inequality Database, Ilzetzki with Reinhart and Rogoff, Bénétrix with Lane and Shambaugh, Asian Development Bank, Eastern Caribbean Central Bank (balance of payments), Tax Foundation, Heriot-Watt University (monetary frameworks), Bank of England (handbook 29), Council of Europe | Their terms allow this use only for other purposes or not at all, name no licence, or could not be read | We took their tables out on 30 December 2026. Nothing of them is here |
| Studies, reports and news | We cite single figures and say where they stand | The texts belong to their publishers and aren't here |

Do you own data that is used here in a way you don't agree with? Please [open an issue](https://github.com/pavkam/job-sim/issues), and we will take it out.
