# What time without work is worth

A person without a job has time for rest, for care and for work at home. That has a value, and it decides which job is worth taking. The effect is `nonwork_time_value`, the script `scripts/data/nonwork.mjs`.

**Default 0.6, low 0.4, high 1**, as a share of the pay before tax in a full-time job that the same person could get. Benefits are not in it.

| Study | How | Value |
| --- | --- | --- |
| Mas and Pallais 2019, USA | field experiment: applicants chose between jobs with different hours and pay | 0.58 (s.e. 0.04); 0.61 in a national survey |
| Agness and others 2022, Kenya | field experiment: farming households chose between money, time and lottery tickets | 0.60; bounds 0.4 to 1 |
| Chodorow-Reich and Karabarbounis 2016, USA | model, without benefits | 0.29 to 0.65 of what a worker makes before tax |
| Hall and Milgrom 2008, USA | model, 0.71 less 0.25 for benefits | 0.46 of what a worker makes |

The experiments set the number because they measure it. The models are there to compare: they infer it from how people share time and spending.

## How to use it

- It is a share of pay **before** tax. Someone who compares it with pay after tax takes the same amount of money, which is a larger share there: at a tax of 20%, 0.6 becomes 0.75.
- Add benefits where a country pays them.
- The high end is a bound, not a likely average: at 1 nobody would gain from a job at the usual pay.
- `informal_pay_gap` is before tax as well (Bargain and Kwenda use gross hourly earnings). Informal workers pay no income tax, so after tax the gap is smaller for people who would pay tax in a formal job. A second paper by the same authors (IZA DP 4286) finds that this concerns about the top quarter of earners in Brazil, South Africa and Mexico, and that a tax credit in Mexico works the other way for the rest.

## What it can't say

Only two countries were measured: mostly women who applied for phone and data entry jobs in one, casual farm work in the other. It is an average; people with small children or a long way to work will be above it. Whether it falls when a family has nothing left to live on isn't in these studies. No crisis was used to choose it.
