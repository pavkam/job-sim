# Reading the industry accounts of 19 countries

The [United Nations Statistics Division's table 2.4 on UNdata](https://data.un.org/Data.aspx?d=SNA&f=group_code%3A204) reports national accounts at current prices under ISIC Rev. 4. We checked the following annual files and their footnotes on 1 January 2027 against 532 entries, 28 industries for each place. The percentages below divide a published amount by GDP (`B.1*g`) in the same year, series and currency. The tables below show the original comparison. The January 2 rebuild is described at the end.

## Mining, manufacturing and utilities

Subtract the amounts reported separately for B (mining), C (manufacturing), D (electricity and gas) and E (water and waste) from the combined B–E line. Use a footnoted combination only once. A zero residual can mean that one item sits in a different section. It does not show that the industry has no workers or makes nothing.

| Country | Year / series | Utilities before the rebuild, % of GDP | What the account supports |
| --- | --- | ---: | --- |
| Aruba | 2023 / 1000 | 1.24 | D and E sum to 4.32%. They and C exhaust B–E. |
| Bermuda | 2024 / 1000 | 0.31 | D and E sum to 1.38%. F includes quarrying. |
| Curaçao | 2024 / 1000 | 1.44 | D includes E and gives 4.83%. |
| Israel | 2024 / 1100 | 1.90 | E includes D and gives 1.55%. C includes mining. |
| Maldives | 2024 / 1000 | 1.57 | D and E sum to 2.16%. They and C exhaust B–E. |
| Malta | 2025 / 1000 | 0.48 | E alone is 0.48%. The other 0.84% after C and E may include B and D. |
| Marshall Islands | 2025 / 200 | 1.36 | D and E sum to 3.23%. They and C exhaust B–E. |
| Paraguay | 2025 / 1000 | 1.06 | D includes E and gives 6.12%. A includes mining. |
| Samoa | 2023 / 1100 | 1.85 | D includes E and gives 1.50%. The residual after C and D is below 0.00001 points of GDP. |
| San Marino | 2024 / 100 | 6.15 | E is 0.33%. C and E exhaust B–E. No separate D or B amount can be recovered. |
| Seychelles | 2025 / 1000 | 1.50 | D and E sum to 2.45%. They and C exhaust B–E. |
| Cook Islands | 2022 / 1000 | 0.18 | D includes E and reports a **loss of 1.41%**. C includes mining and gives 2.40%. The combined total is 0.99%. |

The residual vanishes to rounding in this group except for Malta. A proposed split for Malta puts 1.28% in utilities and 0.04% in mining. Both rely on assumptions. In the Cook Islands, replacing the loss with zero would raise the sum by 1.41 points. Keep the signed measurement separate from any nonnegative quantity a calculation needs.

## Other missing sections

- **Azerbaijan (2025 / 1000), Zimbabwe (2025 / 1100) and Sint Maarten (2022 / 1200).** Add the published parts of R, S and T where no combined line exists. They give 2.03%, 2.48% and 3.87% respectively. Azerbaijan shows R and S only. In Zimbabwe, accommodation and food give 4.31% and utilities 3.39%, against 0.87% and 0.55% before the rebuild. In Sint Maarten A includes mining and manufacturing, together 1.15% including agriculture.
- **Oman (2024 / 400).** The provisional account gives 9.09% for public administration and defence, against 0.07% before the rebuild. The M line includes N and real estate. Count their 5.51% once, then identify any split as an estimate.
- **Algeria (2024 / 1000).** H includes J. Transport, storage and information together give 9.37%. The source cannot separate them. D includes E, giving 1.26%.
- **Vanuatu (2024 / 400).** O gives 13.39% and P includes Q through T, together 1.52%. Moving part of O to schools and clinics would reduce public administration to 4.53% in the proposed split. No footnote supports that transfer. Retain the two distinct published amounts.
- **Monaco (2024 / 100).** Only the combined B–E share of 2.94% is available. The split between mining, factories and utilities is estimated. A missing agriculture line supplies no measured zero.

Where a published section contains several model industries, keep the total and its original definition available when comparing the alternatives. Employment and productivity can suggest a split inside it. That leaves an estimate even if all the pieces add up exactly.

## Rebuild on 2 January 2027

Run `node scripts/data/industry_accounts.mjs --detail` after the general UN import and the factory shares. Add `--apply` to update the records. The reader needs table 2.4 for 2022–25 in `data/raw/undata` and the World Bank series NV.MNF.FBTO.ZS.UN in `data/raw/food_factories`. It selects the editions above, checks the footnotes and stops if any of the 28 industries appears twice or is missing.

The 532 entries comprise 156 measurements and 376 estimates. Every estimate has bounds. These describe what could be allocated given the reported total. They are deliberately broad where a line is absent. In Malta the model keeps water and waste and allocates only the undisclosed remainder. Utilities come to 1.287% of GDP. A missing line with no residual is marked as an estimated zero. The Cook Islands report a loss of 1.406% of GDP for utilities. It remains signed in the data. The engine already sets negative weights to zero when allocating production and pay.

Where a line covers several industries, the reader uses their jobs times the median relative value added per worker in detailed accounts. Nine countries without job counts use typical industry shares. In nine accounts the existing UNIDO food fraction still applies inside manufacturing. The UNIDO series does not tell us how much to assign to mining.

We read all 532 entries in draft `0bcc1465b`. The updated figures differ by over 0.001 percentage points in 153 entries, and the classification as measured or estimated changes in 27. The largest difference comes from leaving O intact in Vanuatu (13.387% of GDP, 8.853 points above the draft). We use individual R, S and T amounts wherever they can be identified. We keep S and T together for household and other services. An ambiguous sum is divided once.

All 19 sums agree with gross value added to within 0.0012 percentage points of GDP. San Marino has the largest rounding difference. The Marshall Islands and Samoa deduct indirectly measured financial services in gross value added. Their industry sums include that amount. The Cook Islands deduct the charge later, between value added and GDP. Comparisons use the same basis on both sides.
