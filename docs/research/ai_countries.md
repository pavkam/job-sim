# AI by country: how ready, and how far behind the US it starts

**What this is.** The scenario builder used the US start (32% of work in firms using AI) for every country. Now each country starts lower according to how ready it is.
- **Records:** `ai_preparedness` (IMF AI Preparedness Index 2023, 0 to 1) in `data/facts/labour_ai_countries.csv`.
- **Effect:** `ai_start_per_preparedness`.
- **Script:** `scripts/data/labour_ai_countries.mjs`.

## Records

- **Source.** The IMF index for 165 countries, read from the IMF AI hub (SDMX dataset `AI_HUB_AI_INFRASTRUCTURE`).
- **Examples.** US 0.77, Germany 0.75, Chile 0.59, Brazil 0.50, India 0.49, Nigeria 0.34.
- **Gaps.** The other 72 places of our list, mostly small territories but also Afghanistan, Cuba, North Korea, Somalia, South Sudan and Uzbekistan, take the median of their income level and ILO region. They are marked estimated (`m_ai_preparedness_fill`).
- **Checks.** A range check, and a second-source row that says no other index of this kind exists. That row names the use measured in the country, as below.

## The effect

The index predicts AI use well. Two measured relations:

| Use | Countries | Slope of log use per point of index | r |
|---|---|---|---|
| Firms using AI, Eurostat 2025 | 33 | 5.29 (se 0.67) | 0.82 |
| Claude conversations per person aged 15-64 against the US, February 2026 | 140 | 7.79 (se 0.35) | 0.89 |

- **Start of a country.** US start × exp(slope × (index − 0.771)).
- **Slope.** Default 5.29 (firms), low 3.95, high 7.79 (people).
- **Results.** Chile starts at 0.37 of the US, Brazil 0.24, India 0.23, Nigeria 0.10.
- **No separate lag.** At the US speed a lower start is already a later curve, so nothing else is added for lateness.

## The independent check: earlier technologies

- **Internet.** It reached 10% use 3.8 years later per 0.1 of the index below the US (r −0.86, 162 countries).
- **Mobile phones.** 2.2 years later per 0.1 (r −0.84).
- **Compared with the effect.** It makes Chile about 3 to 4 years later and India about 5, against 7 to 10 for the internet. The difference is expected: AI needs no new cables or phones where people already have them.
- **Comin and Mestieri (2018, abstract).** Lags between poor and rich countries have converged, while poor countries use adopted technologies less intensively. Our record does not yet give that lower ceiling a number.

## What it can't say

- **Claude is one product.** It is not offered in China, which has no usage record.
- **Eurostat covers rich and middle-income Europe only.**
- **Readiness is not use.** The index measures digital infrastructure, people's skills, innovation, and law and regulation. A country can be ready and still slow.
