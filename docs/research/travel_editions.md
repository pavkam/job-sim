# Travel receipts and spending across editions

Reproduce with `node scripts/data/compare_travel.mjs --verify`. The [original importer](../../scripts/data/tourism.mjs) divided each IMF BPM6 SD travel flow in US dollars by the same year’s WDI GDP and retained six significant digits. The source observations of that IMF edition are unavailable. The comparison uses [WDI](https://databank.worldbank.org/source/world-development-indicators) from 16 December 2026.

## Can a different GDP explain both ratios for 2025?

Multiply exports of services (BX.GSR.NFSV.CD) by their travel percentage (BX.GSR.TRVL.ZS) for credits. Use both BM series for debits. For each flow, divide the dollar amount by the stored share, allowing half of the last significant digit for rounding. This gives the range of GDP values that would reconcile each side **if only GDP changed**.

| Place | Side | Services $m | Travel % of services | Travel $m | GDP $m | Stored % | Rebuilt % | GDP needed $m |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| CAN | Credit | 172053.21 | 29.92251 | 51482.64 | 2321181.51 | 2.19011 | 2.21795 | 2350681.87–2350692.60 |
| CAN | Debit | 170111.19 | 25.54755 | 43459.25 | 2321181.51 | 1.87229 | 1.87229 | 2321175.25–2321187.64 |
| MDV | Credit | 5798.29 | 96.08135 | 5571.08 | 7742.28 | 71.95660 | 71.95661 | 7742.27–7742.28 |
| MDV | Debit | 1893.29 | 27.67453 | 523.96 | 7742.28 | 7.10557 | 6.76751 | 7373.92–7373.93 |

Neither country has a common range for both sides. A GDP revision alone cannot explain Canada’s credit or the Maldives’ debit. The opposite flow agrees to the stored precision in each case. Changes in services, travel composition, currency conversion or the publication vintage of the travel observation could still be involved. The original annual CD_T and DB_T amounts, the GDP edition and matching revisions to the services series are needed to distinguish them. Both discrepancies remain open.

The Maldives Monetary Authority reports $550.13 million in travel debits in 2025. Using the December WDI GDP gives 7.10557%. The WDI services calculation gives $523.96 million, a gap of $26.17 million. The source of that difference remains open. [Annual debit, series 4143](https://database.mma.gov.mv/viya/series/4143).

## Missing observations

The [2023 Central Bank of Libya report](https://cbl.gov.ly/micifaf/2025/05/%D9%83%D8%AA%D9%8A%D8%A8-%D9%85%D9%8A%D9%80%D9%80%D9%80%D9%80%D8%B2%D8%A7%D9%86-%D9%85%D8%AF%D9%81%D9%88%D8%B9%D8%A7%D8%AA-%D9%84%D9%8A%D8%A8%D9%8A%D8%A7-%D9%84%D8%B9%D8%A7%D9%85-2023-%D9%85.pdf) shows the units on PDF page 31 and the travel credit on page 32. Central Bank of Libya, 2023 current account, travel credit. The table gives 0.0 million US dollars to one decimal place. This agrees at the reported precision. A small positive amount could also round to zero. WDI reports services but leaves the travel percentage blank. Only the explicit credit is counted as a second reading.

For Curaçao and Sint Maarten the GDP values exist, but the four 2025 directions each lack both WDI inputs. A joint balance, visitor counts, stay-over spending or a tourism satellite account cannot establish separate gross BPM6 travel credits and debits for each territory. All four await the corresponding original releases.
