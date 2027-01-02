# Which interest rate was in force?

Checked 1 January 2027 against the [BIS policy rates, WS_CBPOL](https://data.bis.org/topics/CBPOL), the [bulk release](https://data.bis.org/static/bulk/WS_CBPOL_csv_flat.zip) and the banks below. Figures are annual percentages. No input changed in this check.

## Year ends for the seven crises

The seven places here follow [the annual comparisons](../../src/engine/crises.ts). [The historical file](../../model/past/policyRate.ts) has Germany and Brazil, plus Nigeria for a different exercise. Its December levels for Germany in 2007–11 and Brazil in 2013–18 match the BIS monthly series.

- For Spain from 2007, Greece from 2008 and Germany in 2008–09, the euro area rate (XM) was 4 in 2007, 2.5 in 2008, 1 in 2009–11, 0.75 in 2012 and 0.25 in 2013. Use the main refinancing rate in those years, allowing for the change in tender procedure in October 2008. [ECB historical key rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html) distinguish this from the deposit facility.
- The US target was 4.25 in 2007. The 2008 and 2009 values of 0.125 are midpoints of the target range. The Brazilian target was 11.75, 14.25 and 13.75 in 2014–16. Saudi Arabia's repo rate was 2, 2 and 3 in 2016–18.
- Thailand has no matching rate for 1997–98. The [Bank of Thailand's account of the transition](https://www.bot.or.th/content/dam/bot/documents/en/our-roles/monetary-policy/mpc-publication/monetary-policy-report/IR_2001_Q3.pdf#page=2) and its [2000 report, p. 59](https://www.bot.or.th/content/dam/bot/documents/en/thai-economy/state-of-thai-economy/annual-report/annual-econ-report-en-2000.pdf#page=59) describe the change of regime. December 2000's 1.5 cannot stand in for the crisis.

## Applying the comparison years

On 2 January we read the release of 22 December and added the 19 missing December observations. [The comparison](../../src/engine/compare.ts) starts with the opening year's rate when one exists. Later readings describe the history and do not dictate the model's response. Thailand keeps the visible gap for both years and uses the same present-day fallback as other missing starting values.

The [Federal Reserve's target history](https://www.federalreserve.gov/monetarypolicy/openmarket.htm) shows a single target in 2007. From 16 December 2008 the range was 0 to 0.25%, including all of 2009. The ECB's main refinancing history and the Federal Reserve's table were read independently of the BIS figures. For Saudi Arabia the reader could not access a separate central bank publication. An independent reader matched the monthly series to the final numerical daily repo rate on 29 December 2016, 31 December 2017 and 31 December 2018. Both frequencies come from the BIS.

After a fresh download through the source reader, run `node scripts/data/check_policy_month.mjs path/to/WS_CBPOL_csv_flat.csv`. It checks the comparison years, lists series that have stopped and compares daily values without writing. On 2 January there were still zero monthly December 2026 observations and the same 13 differences below. The importer now rejects the whole update if any of the 39 areas is missing a monthly reading. Before changing that list, account for stopped series, the replacement instrument and the linked countries. An annual value of zero is valid. An empty field or a daily observation cannot fill a month.

## Daily observations ahead of the monthly file

No **monthly** December 2026 figure was present. Of the 37 areas with a numerical daily observation in October or later, the following 13 differ from their latest monthly figure. Dates give the last numerical daily observation in the file, which can be later than the date a change took effect.

| BIS area | Last month | Monthly % | Last day | Daily % |
| --- | --- | ---: | --- | ---: |
| CA | 2026-11 | 2.5 | 2026-12-18 | 2.75 |
| CL | 2026-11 | 4.5 | 2026-12-21 | 4.75 |
| CO | 2026-11 | 12.25 | 2026-12-21 | 12.5 |
| DK | 2026-11 | 2.1 | 2026-12-18 | 2.35 |
| HK | 2026-11 | 4.25 | 2026-12-17 | 4.5 |
| ID | 2026-11 | 6 | 2026-12-21 | 6.25 |
| IN | 2026-09 | 5.25 | 2026-10-19 | 5.5 |
| JP | 2026-11 | 1.25 | 2026-12-21 | 1.5 |
| KW | 2026-11 | 3.5 | 2026-12-21 | 4 |
| NZ | 2026-11 | 2.75 | 2026-12-18 | 3 |
| PH | 2026-11 | 5.5 | 2026-12-18 | 5.75 |
| SA | 2026-11 | 4.5 | 2026-12-13 | 4.75 |
| US | 2026-11 | 3.875 | 2026-12-21 | 4.125 |

The [ECB decision of 17 December](https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html) takes effect **23 December**. The deposit, refinancing and lending rates become 2.75, 2.90 and 3.15. The daily file stops on 21 December with the deposit rate still 2.5. [Argentina's account of its 2025 regime change, p. 17](https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/informes/informe-al-congreso-2025.pdf#page=17) explains why June 2025's 29 requires a break. Morocco stops in August at 2.25. A [report of the 15 December decision](https://medias24.com/2026/12/15/au-dernier-conseil-de-lannee-bank-al-maghrib-maintient-le-taux-directeur-inchange-a-225-1802992/) indicates a hold. Verify the bank's release before redating it. Bhutan inherits India's earlier observation.

## Older entries outside the BIS series

Of 176 national inputs, 11 predate 2026 including Argentina. For the other ten, compare the recorded value at left with the decision or instrument at right. A meeting date establishes when a bank spoke. Use its effective date where specified.

| Place | Stored % | Bank evidence in 2026 |
| --- | ---: | --- |
| Fiji | 0.25 | [26 November](https://www.rbf.gov.fj/press-release-no-34-rbf-monetary-policy-stance-remains-unchanged/), overnight rate held at 0.25 |
| Papua New Guinea | 4 | [December](https://www.bankpng.gov.pg/sites/default/files/2026-12/Monetary%20Policy%20Statement%20-%20December%202026.pdf#page=1), Kina Facility Rate raised from 5 to 5.5 |
| Egypt | 22.5 | [17 December](https://www.cbe.org.eg/-/media/project/cbe/listing/mpc-meetings/2026/english/mpc-press-release---17-december-2026.pdf#page=1), deposit 20, lending 21, main operation 20.5. Match the instrument first. |
| Uzbekistan | 14 | [16 December](https://cbu.uz/en/monetary-policy/publications/press-releases/5204275/), 14 |
| Kenya | 9.5 | [9 December meeting](https://centralbank.go.ke/wp-content/uploads/comm_12750/Monetary-Policy-Committee-Meeting-Background-Data-December-10-2026.pdf#page=3), central bank rate held at 8.75 |
| Eswatini | 6.75 | [November](https://www.centralbank.org.sz/wp-content/uploads/2021/04/MPCC-Amended-Statement_Nov.pdf#page=1), discount rate held at 7 |
| Rwanda | 8.75 | [November](https://www.bnr.rw/), central bank rate 9.5. The old IMF series is the discount rate. |
| Dominican Republic | 5.5 | [December](https://www.bancentral.gov.do/a/d/6754-bcrd-aumenta-su-tasa-de-politica-monetaria-en-25-puntos-basicos-de-550--a-575--anual), raised to 5.75 |
| Albania | 2.5 | [16 December](https://www.bankofalbania.org/Monetary_Policy/Latest_monetary_policy_decision_and_calendar/), base rate held at 2.5 |
| Namibia | 6.5 | [7–8 December](https://www.bon.com.na/CMSTemplates/Bon/Files/bon.com.na/b0/b0eb9e97-193f-4dff-ab3d-d72b9bd41092.pdf#page=1), repo rate held at 7 |

[Nigeria's communiqué 165](https://www.cbn.gov.ng/Out/2026/CCD/MPC%20Communique%20No%20165%20of%20November%202026.pdf) confirms 23 on 24 November. April's IMF observation is still 27 in the model.

The [monthly importer](../../scripts/data/economy_policy_rate.mjs) reuses the downloaded file. Its December ceiling cannot make an earlier release current. A fresh complete month must reach the 59 direct BIS inputs, 17 currency links and 16 estimated anchors as applicable. Check the linked foreign and company loan rates and show each original month. A change of instrument should be visible separately from a change of rate.
