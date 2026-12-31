# Who owns foreign companies in the end

31 December 2026. Records: `foreign_profit_owner`, made by `scripts/data/profit_owners.mjs`. No run reads them yet.

## What was found
Of what companies under foreign control earn in a country, the part that belongs to each other country, by the **last owner**: the one that nobody else controls.

- **Ireland: 82% belongs to the United States** (250 of 304 billion euro in 2024). By the first owner, who often is a holding in between, America has only about a third of what foreign companies there are worth.
- **Germany:** the United States has 26%, the Netherlands 10%, the United Kingdom and France 9% each.
- **United States:** Japan and Canada have 14% each, Germany 12%, the United Kingdom 12%.

| Where from | Countries | What is divided |
| --- | --- | --- |
| Eurostat, foreign controlled enterprises (`fats_ctrl`), 2024 | 32 in Europe, with Türkiye | profits: value added less pay |
| OECD, direct investment by last owner, 2024 and 2025 | Canada, Iceland, Japan, Switzerland, United States | what the companies are worth, marked as our estimate |

## How far the second way is off
14 countries have both. In the middle one of them, a quarter of the profits would go to the wrong country, in Hungary and Portugal nearly half. For single pairs profits are mostly between 0.4 and 1.7 times what the worth says. That is the range beside each estimate. 20 pairs are further apart and stay open.

## What the numbers can't say
- **Only companies under foreign control.** `profit_owned_abroad` also holds dividends to people and funds abroad with a few shares. `holds_shares_in` says where those are.
- **Owners at home behind a holding abroad are left out.** Eurostat doesn't count them as foreign. How much of the worth is theirs stands in the row "other", where it is published: 9% in Germany, 16% in Czechia, 13% in Portugal, 3% in the United States.
- **Some chains end in a holding or a fund.** Luxembourg, the Netherlands and others are the last owner in the books more often than in life. Their rows say so.
- **What is secret** is in "other": 31% in Cyprus, 28% in Portugal, 15% in Switzerland, under 13% elsewhere.

## Still open
- **Singapore, Hong Kong, the United Kingdom, Korea, Mexico, China, Brazil, India and others** publish no last owner that we may read. Their first owners stand in `owns_companies_in`, from the IMF.
- **The American bureau (BEA)** has both sides of American ownership. Its table server refuses programs, so a person has to fetch those tables.
