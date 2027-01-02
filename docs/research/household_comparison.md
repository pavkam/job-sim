# Which adults are the parents?

Checked 1 January 2027 against the child care rule. Of 181 places, 52 countries and territories and the world lack at least one of five household inputs. The rule takes two shares of people aged 25–54, employment by sex for couples with children, and the rate for women raising children alone as a proxy for all lone parents. Men's rate is a separate check. Jobs, sales, solo providers and the public share of payments are four further requirements.

[The code](../../src/engine/model/familyBasis.ts) says whom each of the five inputs counts and refuses a number that was counted another way. The [figures of Eurostat](../../scripts/data/lib/households/under18.json) for Germany and the Nordic countries stand apart under their own name.

## What the sources measure

Re-reading the ILO [population](https://rplumber.ilo.org/data/indicator/?id=GED_TWAP_HHT_NB_A&format=.csv&timefrom=2010) and [employment](https://rplumber.ilo.org/data/indicator/?id=GED_PEPR_SEX_HHT_CHL_RT_A&format=.csv&timefrom=2010) series from 2010 reproduced both source files. Of the 52, 49 are absent from both. Norway's BA:2250 puts all 2.245 million in 2024 in one-person households. Finland's BA:2486 ends in 2020 without a usable couples-with-children group.

Madagascar has two very different surveys. In 2015 BA:7423 covers 6,527,011 people, 57.70% in couples with children and 6.81% in lone-parent homes. Employment among women and men respectively is 91.09% and 99.33% for the former, 96.34% and 99.27% for the latter. In 2022 BX:220 covers 795,024, with just 64,182 and 2,598 in these groups. The latter count and the combined 51.35% employed carry the ILO's U flag. The sex split is missing. Keep 2015 for historical comparison only. The change in survey coverage remains unexplained.

The [ILO](https://ilostat.ilo.org/databases/gend/description/) identifies children by relationship at any age and restricts the nuclear-family labour measures to heads and spouses. [Eurostat](https://ec.europa.eu/eurostat/documents/d/microdata/eu-labour-force-survey-database-user-guide#page=65) uses children under 18. Comparing its [age-matched counts](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhindws?lang=en&freq=A&age=Y25-54&unit=THS_PER&wstatus=POP&wstatus=EMP&time=2024&time=2025) with the stored ILO observations for the same country and year in 2024–25 gives **lower shares in both groups in all 22 countries**, including all 13 with no flags. Median gaps are 18.83 points for couples with children and 2.39 for lone parents. Employment rates look closer, with median absolute gaps of 1.21 and 0.57 points for women and men in couples with children. Keep the [Nordic figures](households.md#four-nordic-countries-and-a-check-against-germany) separate.

[Japan's 2020 census, table 19-2](https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032201221&fileKind=0) counts 46,032,105 ordinary private household members aged 25–54. Of these 23,049,038 (50.07%) live in couple-and-child homes and 4,536,046 (9.85%) in lone-parent homes. **1,369,881 men live in mother-and-child homes and 200,207 women in father-and-child homes.** They can be the grown children. Employment excluding unknown status is 94.31% for men and 74.47% for women in the first group, 80.76% and 82.15% in the second. Counting unknowns in the denominator gives 84.49%, 66.63%, 71.47% and 69.56%.

All 324 overlapping counts match tables [20-2](https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032201222&fileKind=0), [20-3](https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032201223&fileKind=0) and [20-4](https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032201224&fileKind=0) across six age bands, three sex totals, three labour counts and six household totals. This checks arithmetic within one census. [Table 18](https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032201219&fileKind=0) gives roles separately. The [2025 labour results](https://www.stat.go.jp/data/kokusei/2025/kekka.htm) are due in 2027. Calculations from Statistics Bureau of Japan, [e-Stat](https://www.e-stat.go.jp/en/terms-of-use).

Other near matches use [Chinese family and collective households](https://www.stats.gov.cn/sj/pcsj/rkpc/7rp/zk/html/fu06.pdf#page=26), [Korean married couples](https://www.kostat.go.kr/boardDownload.es?bid=10820&list_no=443371&seq=9#page=15), [Russian women aged 20–49, table 7.16](https://rosstat.gov.ru/folder/13807), [Swiss children under 25](https://dam-api.bfs.admin.ch/hub/api/dam/assets/36434403/master#page=1) or [Australian families](https://www.abs.gov.au/statistics/labour/employment-and-unemployment/labour-force-status-families/jun-2025). [Ukraine's resumed survey](https://stat.gov.ua/sites/default/files/2026-12/ors_06_26.pdf#page=3) covers 22 regions after a four-year break. None of these publications supplies the five matching measures.

## Can similar countries stand in?

Of 142 places with ILO records, 138 have all five shares and ten employment rates. Excluding Luxembourg under the existing migration rule leaves 137. Hide one country, then its whole region. Take the lower median of at least five peers in the same income group and region, falling back to income alone. Scale the five shares to sum to one. The control uses all available donors after the same exclusions. In the first test 124 countries have local peers and 13 need the fallback. In the second, 122 have enough donors.

| Mean absolute error in percentage points | Country hidden | All donors | Region hidden | All donors |
| --- | ---: | ---: | ---: | ---: |
| Share in couples with children | 10.15 | 10.72 | 12.50 | 10.74 |
| Share in lone-parent homes | 2.26 | 2.97 | 3.74 | 3.56 |
| Women working, couple with children | 13.86 | 15.96 | 15.36 | 16.91 |
| Men working, couple with children | 4.46 | 4.86 | 5.10 | 4.85 |
| Women working, lone parent | 13.51 | 12.79 | 13.91 | 13.31 |
| Men working, lone parent | 7.32 | 7.17 | 7.78 | 7.38 |

Before testing, the rule required 25% less error for each input and no deterioration with a whole region hidden on at least 25 comparisons. No input cleared the first test. Keep these gaps visible. The migration exclusion also rules out transferring this estimate to ARE, BHR, GUM, KWT, MAC, OMN, QAT and SAU.
