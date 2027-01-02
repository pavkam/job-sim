# Who owns foreign companies in the end

31 December 2026. Records: `foreign_profit_owner`, made by `scripts/data/profit_owners.mjs`. The optional [world payment rules](../../src/engine/payments.ts) use them when following profits to the owner's country. The rule that also follows shares separately uses immediate holdings for direct investment where the last owner is missing.

## What was found
Of what companies under foreign control earn in a country, the part that belongs to each other country, by the **last owner**: the one that nobody else controls.

- **Ireland: 82% belongs to the United States** (250 of 304 billion euro in 2024). By the first owner, who often is a holding in between, America has only about a third of what foreign companies there are worth.
- **Germany:** the United States has 26%, the Netherlands 10%, the United Kingdom and France 9% each.
- **United States:** Japan and Canada have 14% each, Germany 12%, the United Kingdom 12%.

| Where from | Countries | What is divided |
| --- | --- | --- |
| Eurostat, foreign controlled enterprises (`fats_ctrl`), 2024 | 32 in Europe, with Türkiye | profits: value added less pay |
| OECD, direct investment by last owner, 2024 and 2025 | Canada, Iceland, Japan, Switzerland, United States | what the companies are worth, marked as our estimate |

**Brazil offers a separate test.** In its [2026 direct investment report, figure 19](https://www.bcb.gov.br/content/publicacoes/relatorioidp/RelatorialID2025/RID_2026.pdf#page=22), Brazil's central bank compares the two owners of equity held in Brazil in 2025. The Dutch total falls from $169.2 billion by immediate owner to $23.7 billion by ultimate owner. Uruguay and China move the other way. These are aggregate positions by country. We cannot follow a particular Dutch holding to either destination from this chart. We keep it for testing who owns the assets, separate from the calculation of who receives the profits.

## How far the second way is off
14 countries have both. In the middle one of them, a quarter of the profits would go to the wrong country, in Hungary and Portugal nearly half. For single pairs profits are mostly between 0.4 and 1.7 times what the worth says. That is the range beside each estimate. 20 pairs are further apart and stay open.

## What the numbers can't say
- **Only companies under foreign control.** `profit_owned_abroad` also holds dividends to people and funds abroad with a few shares. `holds_shares_in` says where those are.
- **Owners at home behind a holding abroad are left out.** Eurostat doesn't count them as foreign. How much of the worth is theirs stands in the row "other", where it is published: 9% in Germany, 16% in Czechia, 13% in Portugal, 3% in the United States.
- **Some chains end in a holding or a fund.** Luxembourg, the Netherlands and others are the last owner in the books more often than in life. Their rows say so.
- **What is secret** is in "other": 31% in Cyprus, 28% in Portugal, 15% in Switzerland, under 13% elsewhere.

## A test of looking through the first owner

On 1 January 2027 we set aside the last-owner shares of all 37 countries and used only the [IMF direct investment positions](https://api.imf.org/external/sdmx/2.1/data/IMF.STA,DIP/) already in the country files. The country on each row is the **investor**. Collect the rows pointing into a host, then divide each positive position by their sum. The investor's residual for unnamed destinations cannot be assigned to any host. Negative positions describe debt in the other direction and cannot be weights. There are 2,950 positive named pairs, 2,802 from 2025 and the rest from 2023–24.

Use the 20 intermediaries already identified in `scripts/data/economy_direct_investment.mjs`. For each such investor, pass its share on once in proportion to the positive positions pointing into it. Leave all other investors alone. Put a share that comes back to the host in the residual, as in the last-owner comparison. One step avoids following circles forever. This assumes all the intermediary's stake passes through, an extreme assumption.

For each host, compare the two distributions over all named owners and the residual after normalising rounding. Half the sum of absolute differences is the fraction attributed to the wrong owner. No target shares enter either prediction.

| Check | Immediate owners, median error | One step, median error | Hosts closer |
| --- | ---: | ---: | ---: |
| 32 profit comparisons | 48.2% | 36.9% | 28 |
| 5 investment comparisons | 26.8% | 35.2% | 4 |
| All 37 | 47.7% | 36.5% | 32 |
| Treat every unreported name as part of the residual | 41.5% | 31.7% | 31 |

The five that get worse are Bosnia and Herzegovina, Japan, Latvia, Poland and Spain. The median for the five investment comparisons also worsens, even though four individual errors fall. In Ireland the US share moves from 35.7% to 47.3%, still far below 82.25% of profits.

**How wide a range?** Take each host's largest absolute error for any one owner. The 35th of the 37 ordered errors is 30.2 percentage points after the extra step. As a sensitivity check, put that much on each side of an estimate, bounded by 0% and 100%. For example, the US share of inward positions in India after one step is 17.7%, with a range from zero to 47.9%. This is an empirical allowance. The test countries are mostly European, so a 95% guarantee elsewhere would be unwarranted.

The comparison supports testing this as an estimate for the 66 other hosts with at least seven named positive investors, the minimum in the reference set. The other 74 have fewer, and 38 have at most two. A missing inward position, a holding company's own business, different years and the gap between profits and asset values can all matter.

## A trial in a linked world

The [optional payment rule](../model/world.md) implements this test on the full set of positions. It leaves the 37 known distributions in place and holds out the 74 countries with too few observations. The [source checks](checking_positions.md) cover each investment pair and the five OECD distributions.

## Still open
- **Singapore, Hong Kong, the United Kingdom, Korea, Mexico, China, India and others** have no matching last-owner distribution in our records. Their first owners stand in `owns_companies_in`, from the IMF.
- **US ownership.** BEA lists separate position and income series. The [three workbook paths and the permitted interactive pages](us_ownership_sources.md) have different access rules. The catalogues identify the needed release. We still need the values.
