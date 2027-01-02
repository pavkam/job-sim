# US rules and home costs on other sources

Checked 1–2 January 2027. See [the site register](source_access.md). We compared the saved releases with the records in the app. A reproduction from the same release is an arithmetic check only.

## A dollar ceiling and a stay after a job ends

[Public Law 119-21, section 72001](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm) increased the debt limit by 5 trillion dollars. The [Treasury statement of 8 July 2025, page 4](https://fiscaldata.treasury.gov/static-data/published-reports/dts/DailyTreasuryStatement_20250708.pdf#page=4) gives the resulting limit of $41,103,995,660,231.06. The first figure is the change. The second is the level at that date. Keep the classification for a nominal ceiling outside the debt-to-GDP rules. A 2026 reference needs to give the date of the underlying law. Avoid an implication that $41.1 trillion was measured afresh that year.

The [2025 edition of 8 CFR 214.1(l)(2)](https://www.govinfo.gov/content/pkg/CFR-2025-title8-vol1/xhtml/CFR-2025-title8-vol1-sec214-1.html) covers specified classes of nonimmigrants and their dependants. The upper bound after employment ends is 60 consecutive days (about 1.97 months), or the remaining authorised time if shorter. It is available once in each authorised validity period. The authorities can shorten or withdraw it. Work requires separate authorisation. Cite the applicable edition and scope. No blocked electronic renderer is needed to read the published regulation.

## Can the OECD replace the housing series?

The [BEA national accounts](https://apps.bea.gov/iTable/?reqid=19&step=2&isuri=1&categories=survey) link is only an entry point. The annual text file used for these numbers is on a blocked path. The two saved copies agree on the following 2025 amounts in millions of dollars. Both are from BEA.

| Series | Measure | Amount |
| --- | --- | ---: |
| B1031C | Table 7.4.5 line 15, taxes on housing production and imports | 374,025 |
| B1027C | Table 7.4.5 line 6, intermediate purchases of the housing sector | 401,865 |
| A191RC | Table 1.1.5, GDP | 30,861,292 |

[OECD balance sheets](https://data-explorer.oecd.org/vis?df%5Bid%5D=DSD_NASEC10%40DF_TABLE9B&df%5Bag%5D=OECD.SDD.NAD), table 9B, put all dwellings at 36,067,410 million. Add land by multiplying by 1 + 28,051,141 / 35,014,454, the household land and dwelling figures. This yields 64,962,106 million. Household land includes other uses. The first two amounts divided by this value give 0.005758 and 0.006186. Tax divided by GDP gives 0.01212. All three agree at stored precision.

[OECD Revenue Statistics](https://data-explorer.oecd.org/vis?df%5Bid%5D=DSD_REV_COMP_GLOBAL%40DF_RSGLOBAL&df%5Bag%5D=OECD.CTP.TPS) category 4100 covers recurrent immovable property taxes for all owners. It reports 789.38971 **billion** dollars, or 2.565477434% of GDP. To estimate a household part we repeated the proposed median of 4110 divided by 4100 at the years used in the model.

| Basis | Countries reporting both | Median | Estimated US ratio | Current ratio |
| --- | ---: | ---: | ---: | ---: |
| Home value | 16 | 0.406172 | 0.004936 | 0.005758 |
| GDP | 36 | 0.491350 | 0.01261 | 0.01212 |

The two samples imply different tax amounts. Neither measures BEA’s housing tax concept directly. Neither supplies upkeep. Keep the BEA figures with their date and coverage until a permitted release is available. If an alternative is needed, choose one tax numerator for both ratios and label the estimate. Never drop upkeep as a side effect of changing the tax source.
