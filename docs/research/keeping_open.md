# What it takes to keep the doors open

2026-12-30. Three facts for [the closing rule](closing.md): how long the money lasts, which part of the staff can't be let go one by one, and one worked example. The cash facts are in `economy_cash_buffers`, made by `scripts/data/cash_buffers.mjs`.

**In short.** The middle small company in the USA has cash for one to two and a half months of all its costs, by kind. Before the pandemic it was closer to one month. A part of the staff doesn't follow sales. Studies put it anywhere from 14 to 63%.

## How long the money lasts

The US Census Bureau asked small companies how long their cash would cover the business, in nine weeks from February to April 2022. Of those who knew:

| Kind | Less than a month | Three months or more | The middle one, our estimate |
| --- | --- | --- | --- |
| Road, rail and air transport | 49% | 27% | 0.9 months |
| Repairs, hairdressers, laundries | 48% | 26% | 1.0 |
| Doctors and clinics | 45% | 22% | 1.1 |
| Building | 44% | 31% | 1.2 |
| Shops | 43% | 32% | 1.2 |
| Restaurants | 42% | 34% | 1.3 |
| Hotels | 31% | 42% | 1.9 |
| Care homes, child care, social work | 29% | 43% | 2.0 |
| Software, media, telecoms | 26% | 47% | 2.2 |
| Property | 24% | 50% | 2.5 |

- **It hardly moved in the pandemic.** Late summer 2020 gives nearly the same: 66 of 70 comparisons are within a quarter.
- **Before, it was less.** From the accounts of 597,000 small US businesses in 2015: half could pay at most 27 days from their balance, a quarter at most 13 days, a quarter more than 62. Restaurants 16 days, property 47 ([JPMorgan Chase Institute](https://impact.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/documents/jpmc-institute-small-business-report.pdf), PDF pp. 8 and 17). The two aren't the same measure. The later one counts loans and state aid, and leaves out who works alone.
- **For a normal year** we would take the pattern by kind from 2022 and the level nearer to 2015, about a month in the middle, from half a month to two.
- **It is months of all costs.** The rule counts months of what runs on when the doors are shut. A shut place spends less, so the same cash lasts longer.

## Which part of the staff doesn't follow sales

| Study | Fixed part | What it is |
| --- | --- | --- |
| [Bartelsman, Haltiwanger and Scarpetta 2013](https://www.econ.umd.edu/sites/www.econ.umd.edu/files/pubs/Cross_Country_Differences_Productivity_AER_2013.pdf), PDF p. 17 | 14% | The value at which their model fits how US factories differ and survive |
| Ramey 1991, as they quote it on the same page | 20% | "A reasonable consensus estimate" from older studies |
| [Dhyne and others 2022](https://www.nbb.be/doc/ts/publications/wp/wp412en.pdf), PDF pp. 32 and 33 | 52%, or 46% if pay doesn't rise with hiring | Belgian companies of all kinds, up to four years after foreign customers bought more. Labour costs rose by 0.54% for each 1% of sales |

- **They disagree by a factor of three to four,** also for factories alone: 14% in the American model, 63% in the Belgian records. The Belgian number is measured on sales that rose, for companies and not for single places. Whether staff falls as slowly as it rises nobody shows there.
- **By kind there is only one split:** Belgian factories 63%, all others 45% (PDF p. 66). Where the law says how many children one adult may look after, it follows from the law. A shop needs somebody at the till as long as it is open.
- **For the rule:** 0.4, from 0.15 to 0.65, marked as an assumption. The trial takes 0.6, which is near the top.

## A worked example: a child care centre

The District of Columbia works out what care costs, to set what it pays ([2024 report](https://osse.dc.gov/sites/default/files/dc/sites/osse/page_content/attachments/Modeling%20the%20Cost%20of%20Child%20Care%20in%20the%20District%20of%20Columbia%202024.pdf), PDF pp. 8, 14, 25, 29 and 30). It is a model by the city, not the books of one centre.

- Five rooms and 52 children: two for babies, two for toddlers, one for three-year-olds. The law sets how many adults each room needs, and there is a full-time director.
- A centre of median size costs $1,422,856 a year. We take it to be the one of 52 children, whose costs for each child (PDF p. 14) come to $1,405,768, 1% less. 95 of 100 places are taken.
- At the dearer fees (three quarters of centres ask less) it takes in $1,424,828. **It earns $1,972 a year.** At the middle fee it loses $293,854, a fifth of its costs.

What follows if a tenth of the children leave, one or two from each room, by our own sum:

1. No room can close and no carer can go, since each room still has children. So costs stay nearly the same. Food and supplies get a little cheaper, which we leave out.
2. It loses about $141,000 a year at the dearer fees, a tenth of its costs.
3. A month of costs is $118,600. With one month's cash the money is gone after ten months. With three months' cash it lasts two and a half years.
4. Then all rooms close on one day, and everybody who works there goes. Say all five centres nearby had lost a tenth and one of them closes. Its children and those of the other four then need 107 places for every 100 that are left. The four fill up and earn again, and some children find no place.

So 10% fewer children don't mean 10% fewer carers. First nobody goes, then in some centres everybody.

**And the lease?** The report of the city doesn't say what part is rent. In England rent or mortgage is 9% of the costs of private centres and staff 74% ([Department for Education](https://explore-education-statistics.service.gov.uk/data-catalogue/data-set/a97d1f9b-46d0-42b5-8800-6d2ba2caee4a), 2025; 9% and 72% in 2024). If the centre above paid 9% too, that is $128,000 a year. If it shuts while the lease still runs and has to pay it to the end, it saves only about $12,500 of the $141,000 that it loses in a year. So it goes on until the lease ends or the money is gone. That is our sum, with costs from one country and a share from another.

**Not all centres are alike.** In England a quarter of private centres took in less than 1.02 for each 1 of costs in 2024, and a quarter more than 1.38. Around 8% made a clear loss, with less than 0.8 ([survey of providers](https://dera.ioe.ac.uk/id/eprint/41489/1/Providers__finances_Evidence_from_the_2024_Survey_of_Childcare_and_Early_Years_Providers.pdf), PDF pp. 20 to 22). So the same loss of children closes some and leaves others with a profit. The survey warns that answers for a week or a month stretch both ends.

## What the numbers can't say

- **What a lease costs who leaves early** we know only as the whole rent to its end. Many landlords let go for less or find somebody new, and a company that is bankrupt stops paying. Nobody counts how often.
- **Cash by kind is from one country,** from companies at one place with under 500 employees. Answers were steps, not amounts, and one in seven didn't know. The sample was drawn in 2020, so those that closed before 2022 are missing, probably the ones with the least cash.
- **Cash isn't all.** Owners also put in their own money, borrow, or pay the landlord late.
- **How many lose money in a normal year** has [a page of its own](losing_money.md).
