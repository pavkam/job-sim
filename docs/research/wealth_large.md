# What households own in 17 more countries

2026-12-31. Made by `scripts/data/wealth_large.mjs`, added to `wealth_by_asset` and `household_wealth`. Before, 31 countries had them, nearly all in Europe. Now 48 do. The rule for what owners spend when the interest rate moves (behind a switch) needs both, so it reaches 48 countries too.

In years of what the country makes:

| | In all | Homes with land | Deposits | Shares and funds | Pensions and insurance | Bonds |
| --- | --- | --- | --- | --- | --- | --- |
| Australia, 2024 | 7.3 | 4.4 | 0.7 | 0.6 | 1.6 | 0.0 |
| Taiwan, 2024 | 7.0 | 2.1 | 1.8 | 1.4 | 1.6 | 0.0 |
| Canada, 2025 | 6.4 | 2.8 | 0.7 | 1.9 | 1.0 | 0.1 |
| South Korea, 2025 | 6.0 | 3.7 | 1.0 | 0.6 | 0.6 | 0.1 |
| Japan, 2024 | 5.6 | 2.1 | 1.8 | 0.8 | 0.9 | 0.1 |
| Singapore, 2025 | 4.7 | 2.0 | 0.9 | 0.5 | 1.3 | with shares |
| United Kingdom, 2024 | 4.5 | 2.3 | 0.8 | 0.4 | 1.0 | 0.0 |
| New Zealand, 2024 | 6.0 | 2.3, guess | 0.6 | 2.8 | 0.4 | 0.0 |
| Switzerland, 2025 | 6.0 | 2.1, guess | 1.2 | 1.1 | 1.5 | 0.1 |
| Iceland, 2025 | 4.9 | 2.1, guess | 0.4 | 0.3 | 2.1 | 0.1 |
| Israel, 2024 | 4.4 | 2.0, guess of land | 0.4 | 0.4 | 1.3 | 0.2 |
| India, 2020 | 3.6 | 2.2, guess | 0.8 | 0.1 | 0.4 | 0.1 |
| Chile, 2025 | 3.2 | 1.6, guess of land | 0.2 | 0.5 | 0.9 | 0.0 |
| Russia, 2019 | 3.2 | 2.4, guess of land | 0.4 | 0.3 | 0.1 | 0.0 |
| Colombia, 2025 | 3.1 | 2.2, guess | 0.2 | 0.1 | 0.5 | 0.1 |
| Indonesia, 2023 | 2.6 | 2.2, guess | 0.2 | 0.2 | 0.0 | 0.0 |
| Ireland, 2024 | 2.5 | 1.4, guess of houses | 0.4 | 0.1 | 0.5 | 0.0 |

## How
- **The money side** is published for all 17: by the OECD, for Taiwan and Singapore by their own offices.
- **Homes** are published for the first seven. The OECD had none for the UK and Japan when we read it for [wealth_more.md](wealth_more.md). Israel, Chile and Russia publish the houses without the land, Ireland the land without the houses. The other part comes from countries that publish both. For the last five we take the middle of similar countries.
- **The guess does little harm to a run.** The rule reads deposits, shares, bonds and pensions in years of what a country makes. The guess of homes cancels out there.
- **Shares.** Where nobody says which are listed, we take the middle of the countries that do. The rule treats both kinds the same.

## Checked
- The kinds add up to all that households hold in money according to the accounts, within 1%, in the 15 countries from the OECD.
- Tried where the answer is known, half of the guesses of homes are off by less than 33%, nine in ten by less than 88%. With the houses known: 37% and 57%.
- The rule was set up for all 48 countries and none stopped it.
- No second publisher was read. Nobody else has looked at these numbers yet.

## What is weak
- **India's figures are of 2020 and Russia's of 2019.** India has nothing newer at the OECD, and for Russia it is the last year with houses.
- **India: shares in family firms are hardly counted,** so 0.1 is too low.
- **Taiwan:** what people own abroad (0.6 years) is one number and is left out. Land counts at a value close to the one that the state sets.
- **New Zealand:** shares are 2.8 years, more than anywhere else. We did not find out what is counted there.

## Still without
132 countries that can be simulated. The largest are China, Pakistan, Nigeria, Bangladesh, Egypt, Vietnam, Saudi Arabia, Argentina, Thailand and South Africa.
- **China:** we found no such account from its own offices. Researchers have made one. We saw it only at a data service and haven't read its terms.
- **South Africa's** Reserve Bank publishes one, but keeps all rights. We would have to ask.
- The offices of the others were not searched yet.
