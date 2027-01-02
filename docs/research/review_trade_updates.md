# Trade and spending records that changed on 2 January 2027, read a second time

`node scripts/data/review_trade_updates.mjs` reads the saved originals and compares. It asks nothing of the network. `--write` records the checks, `--verify` compares them with what stands, `--detail` lists what stays open. The sums are in `scripts/data/lib/trade-updates.mjs`, written without the code that made the numbers.

| Records | Compared | Signed |
| --- | --- | --- |
| Who buys from Guyana and Tuvalu, 2024 | 30 | 30 |
| Croatia in the European Economic Area | 1 | 1 |
| American customs on partners added late | 27 | 27 |
| What Guam invests and its state spends, 2022 | 2 | 0 |
| What mining sells abroad, 2024 | 4 | 4 |

## Who buys from Guyana and Tuvalu

The IMF's exports of goods (IMTS, yearly, free on board, in dollars) name 125 buyers from Guyana and 51 from Tuvalu in 2024. We ranked them again and divided by the GDP of 2024 in the UN's table. Number 15 and number 16 are close: 244 and 231 million dollars for Guyana, 9,176 and 8,737 dollars for Tuvalu. So a small revision can change who is on the list.

Guyana's fifteen come to 74.8% of GDP, below all exports in the accounts (83.3%). Nothing is cut. Tuvalu's come to 9.7% against 6.5%, so each is cut to 66.9% of what customs show. The range on record has the cut and the uncut share as its ends, and both fit. It says how much the cut matters, not how sure we are. Why goods alone pass all exports we don't know.

## Croatia

The ministry of foreign affairs of Croatia [wrote on 11 April 2014](https://mvep.gov.hr/croatia-signs-eea-agreement/195123) that the agreement was signed that day and "will be temporarily implemented as of 12 April", before all had ratified it. The European Union gives 1 July 2013 for the entry into the Union. The pages of EFTA, EUR-Lex and the Council refuse programs, so we didn't read them. The Dutch [treaty database](https://treatydatabase.overheid.nl/en/Treaty/Details/013044) confirms the signing on 11 April 2014 and has the agreement in force since 19 February 2025. Our record means the year from which it was applied.

## American customs

The USAFacts table has 199 rows, 195 of them with a rate for August 2026. Gaza, Nauru, Iran and Guinea-Bissau have an empty cell and stay absent. The Holy See and São Tomé and Príncipe have a reported nought. Botswana's 0.0000019102 is tiny but not nought. The rate of all of 2025 was compared apart, with the note of each record. This is the same table read again, not a second source.

## Guam

Table 1.1 of the [release of April 2024](https://www.bea.gov/sites/default/files/2024-04/gugdp0424.pdf#page=6) gives private investment of 2,013 and 4,633 for the state, of them 2,862 federal and 1,771 territorial, over a GDP of 6,910 million dollars. The parts add up to GDP. Both records agree to five digits. What the state invests is only in the state's part. The figures of 2022 were preliminary.

Neither is signed. `scripts/data/lib/entered.mjs` names nobody for the table that they came from, and then no look counts as a second one, whoever makes it. Once it says who entered them, `--write` signs both if that wasn't this reader.

## Mining

We added up what left the ground and the country in BACI (HS22, January 2026 edition) and divided by GDP and by mining's sales. All four agree: Algeria 76.58%, Azerbaijan 80.79%, Oman 77.29%, Zimbabwe 40.92%.

What these can't say: none of the four publishes what its mining buys from others, so all use the middle of similar countries, 28.9%. For Azerbaijan and Zimbabwe the size of mining is that of 2025 and the exports are those of 2024. The sum is right, the share remains an estimate.
