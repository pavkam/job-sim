# How long businesses live

2026-12-30. How many businesses open and close in a normal year, and how many new ones are still there after one, three and five years. By kind of business, for 41 countries. The scripts are `scripts/data/business_lives.mjs` and, for the five countries added on 2026-12-31, `scripts/data/business_lives_oecd.mjs`.

**In short.** In the EU about 8 of 100 businesses close each year and 10 to 11 open. Of 100 new ones, 81 are there after a year, 57 after three and 45 after five. Software is no exception. Most that close are one person alone: those without employees close almost three times as often as those with. In a slump closures rise by one to three points, and in most countries fewer new ones open too.

## The numbers

EU, everyone who runs a business, people alone included. The last two columns are companies with employees in the USA.

| Of 100 | close in a year | alone / with staff | left after 1 year | after 3 | after 5 | USA: close | USA: after 5 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| All kinds | 8.1 | 10.4 / 3.8 | 81 | 57 | 45 | 7.4 | 52 |
| Software and IT services (J62) | 8.7 | 10.6 / 3.6 | 84 | 62 | 48 | 10.1 | 44 |
| Restaurants and cafes (I56) | 8.3 | 14.4 / 5.6 | 80 | 54 | 42 | 8.3 | 49 |
| Child care and social work (Q88) | 7.9 | 9.8 / 3.8 | 86 | 63 | not told | 6.4* | 43* |

Closing is of 2023, after one and three years of those that opened in 2021, after five of those that opened in 2014. The USA: mean of five normal years, and those of 2014. *With care homes.

- **The first years are the hardest.** About 19 of 100 go in the first year, some 16 of 100 of the rest in each of the next two, then about 12.
- **Countries differ more than kinds.** After three years 78 of 100 are left in the Netherlands and 49 in France. Part of that may be what each country counts as a business, not how they do.
- **Delivery is the shortest life:** of the couriers and post companies of 2014 in the EU, 35 of 100 were left after five years.
- **Poor countries:** 14,000 small firms in 12 developing countries died at 8.3% a year over the first five years ([McKenzie and Paffhausen](https://documents1.worldbank.org/curated/en/215441510078083132/pdf/WPS8236.pdf), p. 5), much as in the EU. In their first year it is 26.6% (p. 16). It is higher in the richer ones of these countries (p. 5). There are no numbers by country and kind, so none is in our tables.

### Outside Europe and the USA

Of 100 companies **with staff**, how many close in a normal year:

| | EU, middle country | USA | Brazil | Israel | New Zealand | Korea | Canada |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Restaurants and cafes | 9.0 | 8.3 | 16 | 14 | 14 | not told | not told |
| Building | 7.3 | 7.2 | 20 | 12 | 11 | 7.9 | 8.2 |
| Software, media, telephone | 7.7 | 9.7 | 11 | 9.8 | 12 | 9.6 | 9.0 |
| Doctors and hospitals | 4.6 | 6.2 | 6.0 | 6.3 | 7.3 | not told | not told |

- **Brazil, Israel and New Zealand lose more companies than Europe, in the same order:** restaurants and building most, health least. In Korea 19 of 100 restaurants closed a year (all businesses, 2012 to 2015).
- **China, not in the tables.** Of the companies founded since 2000, 1.6% were gone in the first year, 6.3% in the second and 9.5% in the third, the worst ([People's Daily on the study of the business register, 2013](https://finance.people.com.cn/n/2013/0731/c1004-22386320.html)). The first year looks far better than anywhere else. A likely reason, our guess: a company that stops isn't struck off at once.
- **India, not in the tables.** Of registered factories 3.1% close a year, against 9% in the USA, because the law makes closing slow and dear ([VoxDev](https://voxdev.org/topic/firms/why-closing-business-so-difficult-india-and-costs-staying-open)). So a low number needn't mean health.

## Which number the engine should take

**What does closing mean?** Eurostat and the US Census both leave out businesses that were sold or merged ([manual](https://ec.europa.eu/eurostat/documents/3859598/5901585/KS-RA-07-010-EN.PDF), p. 28; [codebook](https://www.census.gov/content/dam/Census/programs-surveys/business-dynamics-statistics/codebook-glossary.pdf), p. 5). Neither tells why one closed.

| Indicator | What it counts | Use |
| --- | --- | --- |
| `businesses_closing`, `_opening`, `_alive_after_1`, `_3`, `_5` | Every business, people alone too | The self-employed and one-person companies |
| `employers_…` | Those with employees. In Europe also those that let the last one go and carry on alone | Companies with staff. **An upper limit in Europe** |
| `places_closing`, `_opening` | Each shop or office, also of a chain. USA only | The places in [the closing rule](closing.md) |

- **The spread in the closing rule should come from businesses with staff, not from all.** With the 8% of all businesses it would be far too wide. In the EU 3.8% of those with staff closed in 2023. That is a lower limit, as many let their staff go first and then count as alone. The upper limit is `employers_closing`, 5 to 9% in the middle country, by kind. The USA has 7.4% for companies and 8.3% for places.
- **Closures without money reasons are in all of these.** No office tells how many owners retired or moved. This makes the spread too wide, by how much nobody knows.
- **Don't add up the years.** After one and three years is the class of 2021, after five the class of 2014.

## Slumps: a test, not an input

| | Closures, % | New businesses |
| --- | --- | --- |
| USA, companies with staff | 8.1 (2007), **9.1** (2009), 7.0 (2012) | 541,000 (2006), **379,000** (2010) |
| United Kingdom | 11.8 (2008), **14.2** (2009), 11.1 (2010) | 13.0% (2008), **10.1%** (2009) |
| Portugal | 13.1 (2007), **16.2** (2009), 16.4 (2011) | 15.2% (2007), **12.1%** (2009) |
| Spain, building | **15.1** (2008), 12.2 (2009), 8.9 (2014) | 6.8% (2008), **6.0%** (2009) |
| Italy | 7.0 (2008), 6.1 (2009), **7.8** (2013) | 7.1% (2008), 7.1% (2013) |

An engine in which a slump only closes businesses would miss much of it. In the USA 30% fewer companies opened, and that lasted for years. In the pandemic year 2020 closures there hardly rose (7.3%). These numbers were read for this note and are not in the tables.

## AI and new software businesses: a first word

- **Official counts show no flood yet, but they end in 2024.** New software and IT businesses in the EU: 126,000 in 2021, 142,000, 139,000 and 136,000 in 2024. France and Spain rose in 2024 (25,600 to 28,400 and 5,900 to 8,200), Poland fell. New US companies of this kind with staff: 11,300, 12,100 and 12,600 (2021 to 2023).
- **So the death rate that we can defend today is the one from before:** of 100 new software businesses, about 16 go in the first year and half within five.
- **Whether AI changes it is open.** If many more sell to the same customers, theory says that each sells less and more of them close. Reports of a surge in 2025 and 2026 exist. We have not read them yet, and they come with the next piece on the self-employed.

## How it was checked

- 1,388 of our survival numbers can be held against the rate that Eurostat prints itself. All agree within a point. So do 561 numbers of the five countries from the OECD.
- 5,299 numbers were held against the same office in other years. 3,952 are within a quarter, 873 within half, and **474 are further apart and marked open.** Many are small countries with few businesses. In France closures doubled after 2020, most likely by a new way of counting, which we couldn't confirm.
- **There is no independent second source.** Each country has one office that counts. The second American one, of the Bureau of Labor Statistics, refuses programs. The numbers of the OECD for Europe look like Eurostat's own, so we didn't count them as a second look.

## What is weak

- **Left out:** farms and the state (not counted), fewer than 100 businesses, secret cells, and closures in Albania, where the register has almost none (0.4%). Car repair counts as retail, as in our other tables. Clubs and churches are missing in personal services.
- **The United Kingdom and Switzerland** only have years up to 2019, and the United Kingdom has no survival.
- **Most of the world is missing.** The OECD has more, but it doesn't hold: Costa Rica reports ten times more survivors than had opened, Colombia breaks between 2017 and 2018, Mexico is filled in between two censuses, and Japan has one number for all businesses together. Nothing was filled in.

- **Belgium.** [Statbel's enterprise demography table](https://bestat.statbel.fgov.be/bestat/api/views/23c619ef-c078-48d7-a68b-589b75c8b3ce/result/PDF) reports 31,950, 37,622 and 49,327 enterprise deaths in 2021–23, a total of 118,899. To compare years with a preceding count, take 2022 and 2023 only. Births total 154,939, while active enterprises rise by 62,230 from 2021 to 2023. Simple subtraction implies 92,709 exits against 86,949 reported deaths. The difference of 5,760 needs explaining. Enterprises active during a year can differ from a year-end stock, and this table includes businesses with no employees. It cannot establish how many employers closed.
