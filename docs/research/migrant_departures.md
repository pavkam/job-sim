# Who leaves the Netherlands after losing work?

A worker can lose a job, qualify for benefits, find another job before a permit expires and stay. Three different bodies of evidence describe those steps. Checked 1 January 2027.

## How many left within five years?

[Statistics Netherlands, tables 3.3.1–3.3.4](https://www.cbs.nl/nl-nl/longread/statistische-trends/2025/komen-en-gaan-van-arbeidsmigranten-in-de-periode-2005-2021?onepage=true) follows workers arriving for a job. Among the 2013–16 arrivals, 66.6% of workers from the EU or EFTA and 62.0% of skilled migrants from elsewhere left within five years. A departure can be for any reason and the destination can be a third country.

For the longer set of arrivals in 2005–16, first-year earnings refer to months worked and are adjusted to full time. Both groups have more departures at the bottom and top than in the middle.

| First-year pay, from lowest to highest | Bottom fifth | Second | Middle | Fourth | Top fifth |
| --- | ---: | ---: | ---: | ---: | ---: |
| EU or EFTA workers | 80.5% | 64.6% | 58.7% | 55.9% | 63.4% |
| Skilled migrants from elsewhere | 69.2% | 44.3% | 56.9% | 58.9% | 68.0% |

For the same years, by nationality, 70.9% of French workers, 65.9% of Polish workers and 54.0% of Belgian workers left. Among skilled migrants, 79.1% of Japanese, 71.7% of Indian and 28.9% of Ukrainian workers left. The tables give pay and nationality separately. We cannot read off how many low-paid Polish workers lost their jobs and returned home.

## How much does unemployment matter?

[Bijwaard, Schluter and Wahba, table 4, model 1](https://docs.iza.org/dp5722.pdf#page=17) compare the rate of departure during unemployment with the rate while employed, using Dutch records for 1999–2007. Taking the exponential of the reported coefficients gives about 1.89 times the rate for old EU members, 1.95 for new members, and 1.59 and 1.95 for the other two groups. A rate ratio needs a baseline and time at risk to give a probability. It cannot multiply the five-year shares above.

[A study separating return from onward migration](https://docs.iza.org/dp15148.pdf#page=19) finds that lower earners who lose a job are more likely to go home and higher earners more likely to move on. It draws on overlapping Dutch records. An independent [Norwegian study of migrants following EU enlargement](https://ideas.repec.org/p/crm/wpaper/1419.html) also finds more returns after adverse shocks to employment. Most affected workers stayed and drew unemployment insurance. That supports the direction of the effect and rules out treating a layoff as an automatic move.

## Who can stay and who can claim?

- [The Dutch immigration service](https://ind.nl/en/residence-permits/work/highly-skilled-migrant) allows a highly skilled migrant up to three months from the end of the contract to look for work. From 22 May 2026 the maximum is six months for someone who has held the permit for at least two years. The service also gives six months for victims of labour exploitation. The permit's expiry can shorten either period. The service can withdraw the permit if a new employer has not registered the worker in time. This describes one permit class.
- [EU workers](https://europa.eu/youreurope/citizens/residence/residence-rights/workers/index_en.htm) who register as involuntarily unemployed can retain equal treatment. After less than a year of employment this protection lasts at least six months. That clock measures protection under free movement.
- [Dutch unemployment insurance, WW](https://www.uwv.nl/en/individuals/unemployment-benefit/about) usually requires coverage, availability for work and work in at least 26 of the last 36 weeks. A loss of income must normally accompany a loss of five or more hours a week, or at least half the hours for someone averaging under ten. The agency lists exceptions. Entitlement normally runs from three months to two years depending on work history. The benefit duration says nothing by itself about the permit.

The Dutch figures in [the migration inputs](moving_home.md) are estimates. The ratio of work permits to employed noncitizens is 24.57%. The three months recorded for people whose stay depends on the job misses the longer and shorter cases above. The optional departure in `src/engine/model/migration.ts` concerns **citizens** taking work abroad. The two calculations stay separate.

## Comparing individual cases

Supply `newRules.permitCases` to compare dated spells in the same country. Each result in `run.permitCases` reports the protection, the WW screen and any observed award, re-employment, withdrawal or move by the observation day. A registration by an employer and starting a job are separate events. The destination can be home, another country or unknown. Neither a missing status nor the end of a deadline creates a departure.

The examples count the Dutch contract end as day one and use the calendar anniversary as the review date. They clamp an anniversary to the last day of a shorter month. The permit may expire sooner. For a registered EU worker who worked less than a year, the example shows the six-month minimum measured from losing work. Any longer right needs its own evidence. The [other permit examples](moving_home.md) require the US class and validity or confirmation of a Bahraini transfer period. They use the day after the last US workday or the actual start recorded for Bahrain.

These records carry no population weights. They leave the citizen flows and the national budget unchanged. The Dutch studies above remain external comparisons.
