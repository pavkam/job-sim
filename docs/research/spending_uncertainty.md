# How certain is the middle spending response?

On 1 January 2027 we repeated the [budget comparison](buys.md#how-each-half-cuts) with [Eurostat's spending shares](https://ec.europa.eu/eurostat/databrowser/view/hbs_str_t223/default/table) and [totals per equivalent adult](https://ec.europa.eu/eurostat/databrowser/view/hbs_exp_t133/default/table). A response of 0.66 means that 1% less total spending across income groups goes with roughly 0.66% less spending on that item. We cannot infer how an individual changes spending after a job loss.

**Variation between steps** is the middle half of all eligible differences between neighbouring fifths. The app currently uses those limits. **Uncertainty in the median** describes how sensitive the middle response is to which countries we see. A country contributes up to two steps to each half, so keep its steps together.

For example, the lower half's energy responses range from −0.16 to 0.58 across the middle half of steps. Repeating the country sample gives a central 95% interval of 0.042 to 0.397 for the median. For the upper half both energy and rent still just cross zero. The limits below retain those signs.

| Spending | Half | Countries contributing | Steps | Current median | Middle half of steps | Standard error | 95% interval for median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Care | Lower | 7 | 11 | 1.98 | 1.00 to 2.36 | 1.189 | 1.000 to 8.092 |
| Care | Upper | 11 | 19 | 2.42 | 0.42 to 4.76 | 0.977 | 0.712 to 4.700 |
| Quick service | Lower | 33 | 66 | 1.55 | 0.90 to 2.36 | 0.185 | 1.312 to 1.983 |
| Quick service | Upper | 33 | 66 | 1.60 | 1.15 to 2.06 | 0.160 | 1.276 to 1.927 |
| Table service | Lower | 33 | 66 | 1.83 | 1.07 to 2.79 | 0.220 | 1.560 to 2.357 |
| Table service | Upper | 33 | 66 | 2.45 | 1.77 to 3.16 | 0.245 | 1.956 to 2.953 |
| Energy | Lower | 33 | 66 | 0.23 | -0.16 to 0.58 | 0.093 | 0.042 to 0.397 |
| Energy | Upper | 33 | 66 | 0.13 | -0.24 to 0.36 | 0.059 | -0.002 to 0.247 |
| Food at home | Lower | 33 | 66 | 0.66 | 0.51 to 0.91 | 0.051 | 0.581 to 0.792 |
| Food at home | Upper | 33 | 66 | 0.38 | 0.21 to 0.52 | 0.029 | 0.332 to 0.441 |
| Durable goods | Lower | 33 | 66 | 2.52 | 1.55 to 3.14 | 0.134 | 2.200 to 2.748 |
| Durable goods | Upper | 33 | 66 | 2.38 | 1.56 to 3.24 | 0.209 | 1.835 to 2.556 |
| Everyday goods | Lower | 33 | 66 | 1.21 | 0.82 to 1.48 | 0.080 | 1.000 to 1.323 |
| Everyday goods | Upper | 33 | 66 | 1.09 | 0.80 to 1.35 | 0.083 | 0.970 to 1.252 |
| Repairs | Lower | 31 | 56 | 1.61 | 0.58 to 2.70 | 0.488 | 1.000 to 2.408 |
| Repairs | Upper | 32 | 63 | 1.35 | 0.17 to 2.75 | 0.287 | 1.000 to 1.884 |
| Leisure | Lower | 31 | 61 | 1.00 | 0.41 to 1.89 | 0.112 | 0.758 to 1.397 |
| Leisure | Upper | 32 | 63 | 1.68 | 1.00 to 2.68 | 0.253 | 1.145 to 2.122 |
| Other | Lower | 33 | 66 | 1.55 | 1.21 to 2.07 | 0.088 | 1.387 to 1.755 |
| Other | Upper | 33 | 66 | 1.18 | 0.94 to 1.47 | 0.064 | 1.088 to 1.340 |
| Rent | Lower | 32 | 64 | 0.41 | -0.54 to 0.72 | 0.128 | 0.086 to 0.612 |
| Rent | Upper | 32 | 64 | 0.37 | -0.47 to 0.67 | 0.156 | -0.012 to 0.587 |
| Travel | Lower | 33 | 66 | 1.80 | 1.00 to 3.04 | 0.292 | 1.389 to 2.459 |
| Travel | Upper | 33 | 66 | 2.65 | 1.80 to 3.16 | 0.115 | 2.429 to 2.893 |

## How to repeat the check

- Take the newest complete table among 2020, 2015 and 2010 for each of the 33 countries in `scripts/data/labour_buys.mjs`. Group purchases as in `scripts/data/lib/buying.mjs`. Use steps 1–2 and 2–3 below, 3–4 and 4–5 above. Both spending shares must exceed 0.003. Divide the log change in spending on the item by the log change in total spending.
- Draw 33 countries with replacement 50,000 times in the script's country order. Use the same draws across columns. Start at 20270101, multiply by 16807 and take the remainder modulo 2147483647 at each draw. Divide by the modulus and take the integer part of 33 times the result as a zero-based position.
- Take the pooled median each time. The standard error is the sample standard deviation of these medians. Use percentiles 2.5 and 97.5 with the position rounded down on a scale from zero to the last index. Only seven countries contribute to lower-half care. Ten draws have no valid step in that group and are omitted for it alone. Its wide interval is a warning against a precise estimate.
- For eating out as a whole, the intervals are 1.457 to 2.203 below and 1.658 to 2.503 above. The two restaurant rows scale these results by the published rounded US and UK factors (0.90 and 0.77 for quick service, 1.07 and 1.18 for table service). Their standard errors and limits are approximate, conditional on that split. Use full-precision factors when implementing this calculation.

These estimates cover resampling the available countries. They omit household sampling error, differences in survey years, missing categories and uncertainty in the US and UK split. Each interval describes one median. The calculations leave the current defaults and records unchanged.
