# How much of a home purchase do Japanese borrowers finance?

The [lending calculation](../../scripts/data/economy_home_lending.mjs) needs the loan at purchase divided by the price, averaged over buyers who took a home loan. Japan supplies a term and an estimate of the share paying cash. We found evidence on how much people borrowed, but no matching national mean to add to the [seven countries with a loan ratio](mortgage_observations.md).

## Two different questions from the housing ministry

The [survey of private lenders](https://www.mlit.go.jp/jutakukentiku/house/content/002047986.pdf), corrected on 27 November 2026, asks what a lender **could** advance. In the questionnaire on screening, item 13 asks for the maximum relative to the price and item 14 concerns refinancing. A borrower who could finance the entire price can still make a down payment.

The [FY2025 housing market survey](https://www.mlit.go.jp/report/press/content/002012180.pdf) asks buyers. In §2.4.1(1), subtracting own funds from 100% gives the share of purchase funds borrowed. Pages 16–17 include employer, family and other loans. In §2.4.3(1), a different question counts households with a home loan.

| Purchase | Borrowed share of funds, our calculation | Households with a home loan |
| --- | ---: | ---: |
| New custom build | 69.9% with land purchased | 79.4% for new builds |
| New developer-built house | 73.3% | 66.8% |
| New flat | 60.1% | 55.9% |
| Existing house | 61.9% | 48.6% |
| Existing flat | 60.0% | 49.5% |

Custom builds cover Japan. The other four groups cover the three largest metropolitan areas. Even the first row uses different groups in the two columns. For the cash estimate we use 74.1% for **all** custom builds, including rebuilds. The middle of those five household shares is 55.9%. Taking the complement gives 44.1% and counts missing replies as cash. Those were 7.3% for custom builds, 22.6% and 27.8% for new houses and flats, and 28.5% and 25.6% for existing ones. Among households that answered, the middle share without a loan is 22.6%. The 32.4 years comes separately from the middle of the five means in §2.4.3(4).

Why not divide the two columns? For new houses built by developers, ¥37.35 million borrowed divided by ¥50.99 million of purchase funds gives about 73.3%. Dividing again by 66.8% gives about 110%. That calculation silently assigns all borrowing to mortgage users and assumes the same average price for borrowers and everyone else. Even if both held, larger purchases would still carry more weight than smaller ones.

## What we can observe among borrowers

The Japan Housing Finance Agency's [June 2026 user survey](https://www.jhf.go.jp/files/topics/4955_ext_99_9.pdf) asks directly about loan divided by price. The largest band, above 90% through 100%, accounts for 17.5% of respondents (pp. 2 and 6). A band leaves the individual ratios unknown. The online survey covered 599 borrowers aged 20–69 who took loans from October 2025 to March 2026. It excluded students, people without work, refinancing, renovation, land-only and investment loans. The panel changed with this edition.

The agency's [FY2025 Flat 35 survey](https://www.jhf.go.jp/files/topics/4941_ext_99_1.pdf) covers 35,553 loans approved for purchase or insurance by the agency, excluding refinancing (p. 2). For custom homes with land, dividing the mean Flat 35 financing by the mean cost on pp. 10–11 gives about 82.4%. This describes one product and property group. Other loans can sit alongside that financing. The [agency's terms](https://www.jhf.go.jp/terms/index.html) apply. These two examples explain the distinctions. Neither supplies a model value.

A replacement would need the sum of individual mortgage-to-purchase-price ratios and a count of the same borrowers, or the equivalent published mean. Include the geography, period, first versus additional loans and treatment of construction land. Keep the two current estimates identifiable as estimates. See also [the effect on filling gaps](housing_inputs.md) and [time to a forced sale](mortgage_sale.md).
