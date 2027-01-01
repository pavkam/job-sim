# Robots: how much of each occupation's work they could do

**What this is.** For the scenario builder's robots: the share of an occupation's working time in tasks that robots shown today can do. The ILO's `automation_exposure` covers generative AI only.
- **Records:** `robot_exposure` (0 to 1, by occupation, world) in [`model/work/exposure.ts`](../../model/work/exposure.ts).
- **Script:** `scripts/data/labour_robots.mjs`.

## Source and method

- **Ratings.** Anthropic's *What work can robots do?* (data release, CC BY 4.0) rates every physical task of the 923 US occupations in O*NET 29.3 by the setting a robot shown today needs:
  - **E1:** a cell built for the machine.
  - **E2:** a workplace kept in order for people.
  - **E3:** anywhere.
  - **E0:** none could do it.
- **Weighting.** Each task carries its share of working time. We count the time in tiers E1 to E3: what a robot could do once it is built in, which is the "reach once mature" that the builder asks for. The note of each record also gives E2 and E3 alone, the part that needs no new building.
- **Read correctly.** For every occupation, the tiers weighted by time give Anthropic's published index within 0.02.
- **To our occupations.** The European Commission's ESCO-O*NET crosswalk (2022) links US occupations to European ones. Each European occupation belongs to an ISCO-08 four-digit group, through its broader occupations where needed. 2,565 of 2,652 links resolve.
- **Averaging.** Each group is the mean of its US occupations, and our occupations the mean of their groups, without employment weights. That is the same approach as `automation_exposure`.
- **One estimate.** Subsistence farmers have no US match. They take the mean of the other farm work (0.518), marked as estimated.

## What it shows

| Most exposed | | Least exposed | |
|---|---|---|---|
| Fast food and kitchen helpers | 0.924 | Lawyers and judges | 0.002 |
| Labourers | 0.806 | Medical doctors | 0.005 |
| Plant and machine operators | 0.766 | Chief executives | 0.013 |
| Drivers and delivery | 0.714 | Accountants and finance professionals | 0.016 |
| Cleaners | 0.702 | Teachers | 0.04 |
| Food, wood and garment trades | 0.706 | Software and IT professionals | 0.05 |
| Building trades | 0.665 | Nurses and midwives | 0.018 |

The order is the reverse of the ILO's generative AI scores: offices and professions are exposed to software, hands-on work to robots. Sartor, Seamans and Thompson (2026, abstract) find the same with a different method. Their robotics exposure is highest in construction, farming, transport and production, and in lower-paid work with less schooling.

[Which factories use robots?](robots_in_factories.md) compares 21 US manufacturing industries, the number of machines per worker and the payback of one installation.

## What it can't say

- **Can, not will.** "A robot shown today can do it" is not "it pays to buy one". Robot costs and the speed of uptake are separate dials.
- **US tasks.** The same occupation may hold more hand work in poorer countries. With the US task lists, exposure there may be understated, or overstated where labour is cheap.
- **Second source.** No other occupation-level robot measure was found under terms that let us pass it on. The check file says so for each record.
- **Unresolved links.** 87 of the 2,652 European occupations could not be placed in an ISCO group and are left out.
