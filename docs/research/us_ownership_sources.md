# Which US investment table answers which question?

Checked 1–2 January 2027 against the Bureau of Economic Analysis (BEA) catalogues. A [foreign parent and an ultimate beneficial owner](https://www.bea.gov/help/faq/1008) can live in different countries. A position measures the stock of investment on a date. Income measures earnings over a period. Neither one determines the other.

| Question | BEA release for 2020–25 | Use |
| --- | --- | --- |
| Who ultimately owns investment in the US? | [Investment in the US](https://www.bea.gov/international/di1fdibal), historical-cost position by detailed country of ultimate beneficial owner | Compare ownership shares with the US row of the [last-owner test](last_owners.md). Keep US owners investing via another country in view. |
| Who earns income from those investments? | [Investment in the US](https://www.bea.gov/international/di1fdibal), income by country of ultimate beneficial owner and industry, without current-cost adjustment | Use the all-industries total once. Keep losses and suppressed cells separate. |
| What do US investors earn abroad? | [US investment abroad](https://www.bea.gov/international/di1usdbal), country detail, income without current-cost adjustment | Match the host and year. The catalogue flags replacement of detailed positions, flows and income. Use the corrected workbook. This series alone cannot identify the ultimate owner of each foreign affiliate. |

The file names start with `fdius-ubo-detailed-country-position`, `fdius-ubo-ctry-by-ind-income` and `usdia-detailedcountry`, respectively. Each ends in `-2020-2025.xlsx`. Save the release date and any correction notice with the file. The annual total and its component industries must never both enter a sum. Reconcile totals with the published margin for the same basis. Show the unallocated part rather than dividing it among named owners.

## What we could read

The catalogues on www.bea.gov listed all three workbooks. The rule on apps.bea.gov blocks their paths under `/international/xls/`. The two permitted [investment](https://apps.bea.gov/iTable/iTableHtml.cfm?reqid=2&step=1&isuri=1) and [national account](https://apps.bea.gov/iTable/?reqid=19&step=2&isuri=1&categories=survey) links returned byte-for-byte identical 30,646-byte application pages. Neither response supplied a table. We did not request the blocked workbooks.

[BEA’s reuse policy](https://www.bea.gov/about/policies-and-information/linking) allows reproduction of its public-domain data and asks for credit. A person may supply BEA’s own published files, leaving the publisher, revision and any third-party notices intact. Until the figures can be inspected, leave the 37-country validation exercise unchanged. A catalogue entry cannot validate a new estimate.
