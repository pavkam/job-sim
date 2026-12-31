# What closing a business needs in countries that don't count it

2026-12-31. The rule for closing has to run in every country. Goods and staff come from each country's own accounts. How often companies close, why, how long their cash lasts, what they pay for rooms and loans and how long a lease binds them is counted in few. Made by `scripts/data/closing_everywhere.mjs`.

**In short.** For each kind of business the world has one row, and a country without a number of its own borrows it. Every such row is marked as an estimate and says whose number it is. The best of them is how often companies close, the middle of up to 39 countries. The weakest is why they close, which only the United States asked in a way we can use. New is a real count of leases: in Canada a business signs for 4.7 years on average, and 2.4 are left.

## Whose number is lent

| What | Lent | From |
| --- | --- | --- |
| Companies with staff that close in a normal year | 4 to 9 of 100, by kind | The country in the middle of 15 to 39, nearly all in Europe. Farming only from New Zealand and Canada |
| The part of closings that is about money | 27% (banks) to 67% (restaurants) | United States. Farming, mining and energy have none, so they get the kind in the middle, 50% |
| Months that the cash lasts | 0.9 to 2.3 | The middle of the United States and Canada. Farming only from Canada |
| Rent, as a part of sales | 0.5% (insurance) to 9% (care homes) | United States |
| Interest, as a part of sales | 0.5% (building) to 19% (property) | United States |
| Years of a lease at signing | 2.9 (farming) to 6.1 (banks) | Canada, the only real count |

Banks have no rent and no interest here. They live from interest, so a part of their "sales" says nothing. Public offices don't close, so they have no row.

**Three numbers aren't simply the American one.** Hotels: American hotel companies pay 10.5% of their sales in rent, but many rent from a company of the same owner. People who own a hotel alone pay 4.6%, the national accounts say 1.3%, and Canada has 3.9% of costs. We lend the one in the middle, 4.6%. Care homes: the tax table puts them together with hospitals, so rent is from the national accounts (8.9%, likely too high) and interest from clinics.

## Leases

Statistics Canada asked businesses with staff in 2024 for how many months their lease was signed and when it ends ([table 33-10-0817-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3310081701)). About half of all businesses rent their rooms.

| | Years at signing | Years left |
| --- | --- | --- |
| All | 4.7 | 2.4 |
| 1 to 4 staff | 3.9 | 2.1 |
| 100 and more | 7.6 | 4.1 |
| Shops | 5.7 | 2.6 |
| Hotels and restaurants | 5.0 | 2.7 |
| Health and care | 4.8 | 2.5 |
| Building | 3.7 | 1.9 |

**The two fit each other.** If leases begin at any time, they are half over on average. Half of 4.7 is 2.35, and the survey says 2.4. For the rule it means that about one lease in five ends in a year. A place that sells too little to pay its rent, but enough to pay its staff, has on average more than two years until it can leave for free.

## What the law says

Nobody was found who counts leases in other countries, but some laws set a time. We take it for the kinds of business it names, marked as an estimate, since the law says what is allowed and not what is usual.

| Country | Years | Leaving sooner |
| --- | --- | --- |
| [France](https://entreprendre.service-public.gouv.fr/vosdroits/F31926) | 3 | A lease is signed for nine years, and the tenant may leave after three and six. Not for doctors, lawyers and schools |
| [Netherlands](https://ondernemersplein.overheid.nl/bedrijfsruimte-huren/), shops, restaurants, hotels | 5 | No, but two years or less may be agreed |
| [Italy](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1978-07-27;392~art27) | 6, hotels 9 | With serious reasons, after six months of notice |
| [Argentina](https://servicios.infoleg.gob.ar/infolegInternet/anexos/235000-239999/235975/texact.htm), if the contract is silent | 3 | At any time, for a tenth of the rent still to come |

**The price of leaving matters as much as the years.** In [Brazil](https://www.planalto.gov.br/ccivil_03/leis/l8245.htm) too a tenant may hand the rooms back at any time, for a penalty that shrinks with the time served (article 4). In [Germany](https://www.gesetze-im-internet.de/bgb/__542.html) a lease with a fixed time simply runs to its end. So the same slump should close shops sooner in Buenos Aires than in Berlin. The rule for closing could use this: rent to the end of the lease, or a price for leaving where the law names one.

## How long companies last without sales

In spring 2020 Canada asked how many days a company could have gone on if it had sold nothing from 1 February, before the pandemic ([table 33-10-0235-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3310023501)). 37% didn't know. For the others we work out the middle company: 0.7 months in hotels and restaurants, 0.9 in shops and in health and care, 1.2 in building, 1.4 in factories. In the United States the same kinds had 1.3 to 1.9, 1.2, 1.1 to 2.0, 1.2 and 1.2 to 1.7 in 2022, when state aid was still in the bank. So the two agree for building and factories, and for hotels and restaurants Canada is far lower.

## What the numbers can't say

- **No poor country is in any of them.** Where most businesses are not registered, many more open and close than anybody counts. A survey of small firms in nine poorer countries found a loss behind 41% of closings ([closing_reasons](closing_reasons.md)), close to our 45% for the United States.
- **What is usual elsewhere.** Two large law firms describe leases by country, but their terms don't allow us to take the table. For a country without a number our guess is one to ten years.
- **What tenants really pay to leave early** is not known. Many landlords may settle for less than the law gives them.
- **Rent in Canada** is counted with rented machines and as a part of costs, not of sales. It is 8.1% in restaurants (we lend 6.5%) and 4.3% in accounting (we lend 3.2% for law and accounting).
- **Nobody knows how wrong a lent number is** for a single country. For closing we can say it: eight in ten countries that count lie between about 0.5 and 1.6 times the middle, and in the widest kinds between 0.3 and 1.9.
