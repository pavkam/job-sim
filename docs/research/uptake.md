# Uptake: how fast new technology spreads

**What this is.** For the scenario builder: how many years a technology needs to spread, and where AI stands today.
- **Effects:** `use_half_years`, `robots_half_years` and `ai_use_firms_start` in `data/effects/labour_uptake.csv`.
- **Script:** `scripts/data/labour_uptake.mjs`.

## Method

- **Data.** Our World in Data publishes the share of US households using 45 technologies, from Comin and Hobijn (2004) and others.
- **Measure.** For each technology we take the year use first reached 10% and the year it reached 50%, on a straight line between observed years. 29 technologies have both.
- **use_half_years.** The middle of the seven that reached 10% in 1980 or later: **7.1 years**.
  - **Range:** microwave 4.4, tablet 4.8, social media 5.2, mobile phone 7.1, internet 8.3, central bank payment systems 9.3, home computer 14.8.
  - **All 29 since 1885:** middle 10.2 years, middle half 7.1 to 25.6. Newer technologies spread faster, as Comin and Hobijn (AER 2010) find over 166 countries.
- **robots_half_years.** Ours, by a stated rule: the slow quarter of all 29, **25.6 years** (14.8 to 45.6).
  - **Why slow.** Robots are machines that firms buy and fit to each workplace. In 2018 the Census found robotics in 1.0% of US firms (6.8% weighted by employment).
- **ai_use_firms_start.** Census BTOS AI supplement, November 2025 to January 2026:
  - **32%:** share of work in firms that use AI (weighted by employment);
  - **18%:** share of firms that use it;
  - **41%:** share of work in firms where workers use it.

## What it shows

- **People faster than firms.** Generative AI reached 39.5% of US adults after two years, against 20% for the internet (Bick, Blandin and Deming). Firms are slower: about one in five uses AI three years in.
- **AI cuts few jobs so far.** AI-related cuts happened in 2% of firms (Census).

## What it can't say

- **Households, not firms.** The record is mostly US households. Only a few rows are firms (container ports, payment systems).
- **Robots.** No study measures years to half for robots outside factory cells, so that number is a guess.
- **Other countries.** They take up new technology later, by decades on average (Comin and Hobijn). The builder applies one speed everywhere.
