# Licences of the data we ship

Read on 29 December 2026. The app is public, free, carries no advertising, and its code is open. What each publisher asks is shown on the Sources page, from `src/sources/terms.ts`. The licence column of `data/sources` names the same terms per source.

The [access review of 1–2 January 2027](source_access.md) separates rights to reuse a number from the ability to fetch it. For each affected site see the [renewal options](source_routes.md). Older accounts of how the terms were found describe that earlier review. Never use a copy to get around a refusal.

## South African payroll sources checked on 1 January 2027

[Statistics South Africa, P0277](https://www.statssa.gov.za/publications/P0277/P0277September2026.pdf) permits use with acknowledgement of Stats SA as the data source and an indication of who processed the data. The annual pay estimate and currency conversion are ours. [Copyright Act 98 of 1978, section 12(8)(a)](https://www.thedtic.gov.za/wp-content/uploads/copyright_act.pdf) excludes official legislative texts. For the [Treasury and SARS tax guide](https://www.treasury.gov.za/documents/National%20Budget/2025May/sars/Budget%202025%20Tax%20guide.pdf) we cite individual figures. We reproduce neither the guide nor its tables. See [the calculation and limits](tax_laws.md).

## What each publisher allows

| Publisher | Terms read | Allows | Non-commercial matters? | Asks to be named as | Changes |
| --- | --- | --- | --- | --- | --- |
| World Bank | https://datacatalog.worldbank.org/public-licenses | CC BY 4.0 for all data not marked otherwise | no | World Bank, data set, CC BY 4.0 | to be indicated |
| ILO | https://www.ilo.org/rights-and-permissions | CC BY 4.0 for data sets since 3 May 2023; not the ILO name or emblem | no | ILO, ILOSTAT | the page gives a sentence for adaptations; we show it |
| OECD | https://www.oecd.org/en/about/terms-conditions.html (refuses programs; read in an Internet Archive copy of 24 Dec 2026, which we no longer do: a person has to compare it with the page) | extract, copy, adapt, distribute for any purpose; sub-licences must ask the same; third-party data in OECD sets may carry limits | no | "OECD (year), (dataset name), (data source) DOI or URL (accessed on (date))" | allowed |
| Eurostat | https://ec.europa.eu/eurostat/help/copyright-notice | free re-use, commercial or not, source acknowledged | only for data of countries outside the EU, EFTA and candidates, and some trade data: no commercial re-use | Eurostat, table code | "must be stated clearly", with a disclaimer of Eurostat's responsibility |
| IMF | https://www.imf.org/en/About/copyright-and-terms (earlier reading through a reader, unavailable to the downloader) | download, extract, copy, create derivative works, publish, distribute data | commercial re-use needs permission | "Source: International Monetary Fund, Database Name, link" | a material transformation "must be stated explicitly along with the required source citation" |
| BIS | https://data.bis.org/help/legal | unrestricted use with the BIS cited, no implied endorsement | in a sold product no extra charge for it | BIS | not addressed |
| ECB | https://www.ecb.europa.eu/services/using-our-site/disclaimer/html/index.en.html | free use, shown accurately, ECB cited | buyers of a sold work must be told it is free | ECB | "must be stated explicitly" |
| Ministry of Finance, Japan | https://www.mof.go.jp/english/about_mof/notice/index.html and https://www.digital.go.jp/en/resources/open_data/public_data_license_v1.0 (read on 31 December 2026) | Public Data License 1.0: copy, change and pass on, compatible with CC BY 4.0 | no | the title, the ministry, both addresses, PDL1.0 | who changed it has to be said |
| WIOD, GGDC | https://www.rug.nl/ggdc/valuechain/wiod/ | CC BY 4.0 | no | WIOD | to be indicated |
| UNdata | https://data.un.org/Host.aspx?Content=UNdataUse | "may be copied freely, duplicated and further distributed provided that UN data is cited as the reference" | no | UNdata | not addressed |
| EBA | https://www.eba.europa.eu/find-out-about-us/legal-notice | reproduction authorised, source acknowledged; not the logo | no | EBA | not addressed |
| Japan, e-Stat | https://www.e-stat.go.jp/en/terms-of-use | Compatible with CC BY 4.0; numerical data is not subject to copyright and "may be used freely" | no | source and that it was edited | allowed |
| Taiwan DGBAS | https://eng.dgbas.gov.tw/cp.aspx?n=2287 | Open Government Data License 1.0: reproduce, adapt, compile, derivative works | no | attribution required | allowed |
| Federal Reserve Board | https://www.federalreserve.gov/disclaimer.htm | public domain unless marked; "Please cite to the Board" | no | the Board | allowed |
| Statistics Sweden | https://www.scb.se/en/About-us/about-the-website-and-terms-of-use/ | CC BY 4.0 | no | Statistics Sweden | to be indicated |
| Statistics Finland | https://stat.fi/en/about-us/get-to-know-statistics-finland/legislation/terms-of-use | CC BY 4.0 | no | Source: Statistics Finland | to be indicated |
| Bank of England, Bankstats and database | https://www.bankofengland.co.uk/legal | UK Open Government Licence; its other pages keep all rights and are only quoted | no | the Bank and the licence | allowed |
| Hong Kong (DATA.GOV.HK) | https://data.gov.hk/en/terms-and-conditions | browse, download, distribute, reproduce, for commercial purposes too, free of charge | the user indemnifies the government against claims that arise from the use | the source, the government and the office, and that the rights are theirs | not addressed |
| US offices, CIA World Factbook | US government work | public domain | no | none required; we name them | allowed |
| Anthropic | the data set's README | CC BY 4.0; O*NET 29.3 (CC BY 4.0) to be named with a note on changes | no | as on the Sources page | said on the page |

## Doubtful cases, and what was done (29 December 2026)

- **UNODC.** Its data portal links only the UN site terms, https://www.unodc.org/unodc/legal.html: "personal, non-commercial use, without any right to resell or redistribute them or to compile or create derivative works therefrom". That forbids what we do. The prison figures (`prison_population`, 219 countries, their gap fills, Taiwan and the world) were taken out with their source, checks, episodes and indicator. Nothing in the engine read them. The World Prison Brief (ICPR, Birkbeck) was the second source. Its terms page answers 404, and its about page (https://www.prisonstudies.org/about-us) only asks to be cited as "World Prison Brief, Institute for Crime & Justice Policy Research" and says it offers free access. Whether it may be redistributed is open, so it does not replace them. Homicide reaches us through the World Bank (CC BY 4.0), which is fine.
- **Pew Research Center.** Its terms (https://www.pewresearch.org/about/terms-and-conditions/) allow copying and derived use with attribution, but the content may not be "republished in its entirety or in principal part without the express written permission of the Center". We shipped the whole table (7 groups for 195 countries), so it was taken out, also as second values in checks. Religion now comes from the CIA World Factbook (`data/facts/society_religion.csv`, `scripts/data/religion_factbook.mjs`). What the earlier comparison with Pew found stays in the check notes in words only.
- **CIA World Factbook.** The CIA ended it on 4 February 2026 (https://www.cia.gov/stories/story/spotlighting-the-world-factbook-as-we-bid-a-fond-farewell/). Its last edition is kept as JSON by https://github.com/factbook/factbook.json, copied every week from cia.gov until 22 January 2026; we read commit 144d6977b2. It is a US government work, in the public domain, and the copy says "no rights reserved". Each country has the year of its own figure (2005 to 2024). Where it gives none, the record says 2026, the edition. 16 places have no shares. Groups it does not name have no figure.
- **WHO.** Its data set terms (https://www.who.int/about/policies/publishing/data-policy/terms-and-conditions) allow use "for public health purposes" only. Teaching economics is not that, so the WHO's second values and the ranges of infant deaths were taken out on 30 December 2026.
- **IMF.** The [January review](source_access.md) counts 19,889 current facts for api.imf.org, 988 for data.imf.org and 563 for www.imf.org. These 21,440 facts retain their original edition, attribution and calculation. Historical observations, checks and studies are separate. The data terms for the existing edition do not establish permission for automated bulk transfer. There is no documented grant for this project. The downloader stops at every IMF host, including on redirects and copies. Before any change to that hold, document the grant, the database and edition, the intended transformations, distribution and any commercial use. An uncleared release is unavailable. Leave the existing dates intact.

## What the terms can't settle

Many single figures come from news, laws, central-bank releases and reports, which keep their rights. We quote a figure with its source and pass on nothing else.
