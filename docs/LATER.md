# For later

What we know is missing or weak, on 2026-12-29 at commit e60327d. Nothing here stops the app. The most useful things come first.

## The model
1. **Rent that owners pay themselves.** Households cut it like other spending, so real estate takes a part that shops should feel. GDP moves by at most 0.23 points, but knock-on job losses are shown 4 to 9% too low. Mend: a fact with the rent part for each country (shares for 20 European countries have been found) and one line in `src/engine/model/start.ts`. Don't take it out of `sector_household_share`.
2. **Interest and rising prices.** Inflation, as the IMF expects it, takes its part of what a state borrows since the start, so debt no longer runs away in Turkey, Egypt and Brazil. Prices and central banks have been built since. Still missing: exchange rates (docs/MONEY.md). In Turkey the average rate on old debt is lower than what new debt pays, so its debt still grows too slowly there.
3. **In the seven real crises <!-- n:crises-fit -->6 of 46 numbers fit, and 2 of those were used to set the model<!-- /n -->.** It is a model for learning how things hang together. Loans to companies and a bank crash like 2008 are missing.
4. **45 of 113 effects are our own judgement**, marked so in the app. Religion is shown, not simulated: the evidence is thin.
5. **Goods that get cheaper than others.** What companies save in pay now lowers all prices a little where a country's money is known. The goods of the business that saved don't get cheaper than the rest, so people don't buy more of them, and what nobody buys is simply not made. Mend: prices for each kind of business.
6. **Who gets less interest doesn't spend less.** Under the new rules, still behind a switch, people who are short of money spend more when their loans get cheaper. Savers who live on interest, and owners of banks, answer to nothing until the rule for what owners spend is in the run. So a cut of the rate looks a little too good. Also missing: who the lenders are, by country. A part of them is abroad, and what these get less isn't in the country's account with others yet. And in Brazil the rate of companies' running loans fell by 5.9 points from 2016 to 2020, by our rule by about 10: loans whose rate is set by law aren't told apart yet (finding F27).

## The data
1. **133,586 of 321,809 numbers have not been checked by anybody but the one who entered them** (counted on 2026-12-30): 82,693 estimates, 43,639 measured, 7,254 modelled. The largest groups are what households of each income spend on each kind of goods, about 71,000. The other 188,223 were checked by another member of the team, not an outside expert: compared, read again at the source or worked out again, some only by total or range. For 822 numbers another source differs and we found no reason. The app shows both, most in employment, participation, population and GDP. Also open: food and chemical factories in Cameroon and Cabo Verde (published in more detail than we use) and law against consulting in India and New Zealand.
2. **Factory work in Taiwan is too low: 6 of 100 workers, while its own industries point to about 14.** The group is guessed from four rich countries of the region with little industry. Korea (6 against 9), China (9 against 14) and Oman (3 against 10) have the same fault, smaller. Building and transport is too high there instead. Mend: for countries without a survey, take the factory group from `employment_by_sector` times `group_by_sector`, then run `npm run derive` and look at the crises again.
3. Most numbers have no second source, because nobody else publishes them. They were read again at the same source. Differences between sources that nobody could explain stay marked as open.
4. Italy and Turkey: no basic support for a single adult of working age is right for 2025, but the record of its reach is dated 2022. Families, old and disabled people can get support there that the app doesn't count.
5. Korea: spending on the unemployed is 2.37% of GDP (OECD, 2022) and was 0.42% in 2019. Probably not a normal year, the note says so.
6. **Home loans and welfare spending are filled from other countries with no regard to the country's own size.** In 11 countries the filled home loans are more than all bank credit: Antigua and Barbuda, Brunei, Micronesia, Gabon, Equatorial Guinea, Guyana, Haiti, Kuwait, Libya, Seychelles and Uruguay. In 15 the filled welfare spending is an extreme share of all state spending, in Haiti more than all of it. Ghana's fills are about twice too high. Mend, decided: for every filled country that has the input, home loans = the median ratio of peers x its own bank credit, welfare = the median share of peers x its own state spending; keep the old fill only where the input is missing, capped at what is possible. It lands on its own after the engine moves, with a list of how runs change in 10 countries.
7. Japan and DR Congo: 0% of workers in wholesale, because the survey doesn't tell it from shops. Fill the split from similar countries.
8. Yemen: World Bank and IMF differ by a factor of 2 in GDP. South Sudan: imports of 225% of GDP (2015) can't be right. Venezuela: a labour share of 9.7%. DR Congo and Laos: GDP by group is rough. Don't use these as examples.
9. Pay by occupation is measured for the United States, and for doctors and nurses in 38 countries. Elsewhere it is spread as in the United States. The United Kingdom, Canada and Australia publish their own.
10. The tax share of the richest tenth is rather too low, because the OECD publishes only fifths.
11. How it works says 100% of the numbers were worked out again, and right below that 1% are checked only by their total. Both come from the build; the second counts only readings that agree. Mend in `scripts/build-data/coverage.ts`.
12. The dev server notices new data only once. Restart it after changing data.
13. Licences, looked up on 2026-12-29, are in `data/LICENCES.md`. Still open: WID.world and World Prison Brief state none, and the UN's rules for passing on Comtrade data haven't been read.

## The app
1. On a very slow computer, going back from a question to the list can look almost empty for a moment (seen once in a test under load).
2. At 1024 x 768 with two countries a few figures stick out of their card in the fullest months.
3. At 390 and 768 wide the opening story isn't shown by itself. The app is made for laptops and larger.
4. Saving a run as a picture takes 6 to 8 seconds.
5. **A phone does without "Compare with".** Its top bar has no room for the menu, and six tiles with two numbers each need a wider screen. A shared link with a second country still opens there and shows both. To offer the choice itself, it needs a place in the menu of the phone.

## Where things are
- The original downloads are in `data/raw/`, not in Git, 7.4 GB in all. Keep them: the OECD now refuses repeated downloads. The scripts in `scripts/data/` fetch them again.
- The branch `parked/two-countries-cards` holds an unfinished try at figures that fit their cards with two countries.
