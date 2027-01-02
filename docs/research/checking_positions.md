# Who owns a claim, who pays it and what year it covers

On 2 January 2027 a separate reading reproduced 11,573 records. Run `node scripts/data/renew_positions.mjs --verify` with the archived inputs below. It checks values, dates and the identity of the reader. Without the flag it reports the calculations. The script makes no network requests.

## Holdings at the end of the year

The [pair checks](../../scripts/data/lib/position-pairs.mjs) use the 236 economies in the original releases. Adding Gibraltar, Guadeloupe, French Guiana, Martinique, Réunion and Tokelau afterwards changed which pairs would be named. Keep the original country list when reproducing the edition. Values are in dollars and preserve their signs.

- In `positions/dip_all.csv`, read direct investment as an outward claim of the investor. The world total sets its year. Match an inward report from the host only for that year. If the investor published no world total, use each host's latest inward report. Reproduced 3,288 entries, with 1,223 dated mirror reports. Recomputing a number confirms what was entered. Differences between reporters remain visible. Omitted partners use unrounded positions.
- In `crossborder/pip_assets.csv`, take assets of the whole holding economy for its latest year to 2025. Keep shares apart from debt and government issuers apart from all issuers. For US government securities, read December 2025 from Treasury table 3, `crossborder/tic_slt3.txt`. Check long plus short against the total before converting millions to dollars. The cutoff here applies after rounding each position to four significant figures. These two files reproduce 4,465 entries.

## Amounts held and income during the year

The [accounts check](../../scripts/data/lib/stock-income.mjs) pairs asset stocks with credits and liability stocks with debits. In `positions`, compare `iip_by_kind.csv` with `bop_by_kind.csv` and use the same year's GDP from `weo_gdp.csv` or the local GDP observation. Prefer the latest year covering all four totals. Where that fails, require both sides of the same account. Kuwait's shares and bonds use the lower middle yield of eligible holdings. The adjustment replaces those two parts of the reported total. All 3,635 ratios reproduce.

## Profits and investment

The [ownership check](../../scripts/data/lib/profit-owners-check.mjs) confirms 140 shares for five hosts from `last_owner/oecd_ult.csv`. The amount controlled at home comes out first. The denominator includes positive foreign positions and any undisclosed balance. It excludes losses. A position is a proxy for how profits divide.

A receipt is expressed over GDP. A payment is expressed over GDP after the labour share is taken out. Both include retained earnings on direct equity. For example, Kuwait's direct equity income abroad in 2021–23 was $25.80 billion, of which $24.98 billion was distributed and $0.82 billion reinvested. In the other direction the figures were $7.17 billion, $6.29 billion and $0.88 billion. A missing year of portfolio income leaves just direct equity in that calculation.

The saved files `positions/bop_kinds.csv`, `next_facts/kwbop.csv` and `tourism/NY.GDP.MKTP.CD.json` cover six complete ratios. Another 39 estimates reproduce from the published donor medians. Among 147 payments and 153 receipts that could be compared only for 2022–23, the median absolute gaps against the original periods were 0.21 and 0.02 percentage points. Those comparisons receive no credit for checking the full period.

For the remaining 335 readings, the original 2021–23 debit and credit returns are still needed, including primary income and the omitted portfolio detail. Keep the published edition and its [access restrictions](source_routes.md).
