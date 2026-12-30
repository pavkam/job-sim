# The test bench

Made by npm run bench on 2026-12-30, commit 5a7fb9240 ("Bench: one command runs the engine against seven crises, four price slumps and studies of lasting cuts of demand, keeps a history, and lists the numbers chosen with a crisis in view"). The engine against what was measured, or against the range of studies. Nothing here passes or fails: a number moves with each change, and history.csv keeps every run. "fitted": one of our numbers was chosen with this in view, so that it fits proves little.

| Bench | Case | Figure | Engine | Real | Studies | Distance | |
| --- | --- | --- | --- | --- | --- | --- | --- |
| crises | GRC 2008-2013 | unemployment (level) | 0.276 | 0.277 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | unemployment (level, output kept) | 0.276 | 0.277 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | longUnemployment (level) | 0.669 | 0.689 |  | -0.020 |  |
| crises | GRC 2008-2013 | longUnemployment (level, output kept) | 0.669 | 0.689 |  | -0.020 |  |
| crises | GRC 2008-2013 | gdp (change) | -0.219 | -0.270 |  | 0.051 |  |
| crises | GRC 2008-2013 | gdp (change, output kept) | -0.149 | -0.270 |  | 0.121 |  |
| crises | GRC 2008-2013 | consumption (change) | -0.121 | -0.151 |  | 0.031 |  |
| crises | GRC 2008-2013 | consumption (change, output kept) | -0.073 | -0.151 |  | 0.078 |  |
| crises | GRC 2008-2013 | investment (change) | -0.109 | -0.149 |  | 0.039 |  |
| crises | GRC 2008-2013 | investment (change, output kept) | -0.080 | -0.149 |  | 0.069 |  |
| crises | GRC 2008-2013 | tax (change) | -0.081 | -0.055 |  | -0.026 |  |
| crises | GRC 2008-2013 | tax (change, output kept) | -0.066 | -0.055 |  | -0.011 |  |
| crises | GRC 2008-2013 | publicDebt (change) | 0.269 | 0.209 |  | 0.060 |  |
| crises | GRC 2008-2013 | publicDebt (change, output kept) | 0.268 | 0.209 |  | 0.059 |  |
| crises | GRC 2008-2013 | gini (change) | 0.020 | 0.025 |  | -0.006 | fitted |
| crises | GRC 2008-2013 | gini (change, output kept) | 0.024 | 0.025 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | badLoans (change) | 0.071 | 0.253 |  | -0.183 |  |
| crises | GRC 2008-2013 | badLoans (change, output kept) | 0.072 | 0.253 |  | -0.182 |  |
| crises | ESP 2007-2013 | unemployment (level) | 0.218 | 0.261 |  | -0.042 |  |
| crises | ESP 2007-2013 | unemployment (level, output kept) | 0.218 | 0.261 |  | -0.042 |  |
| crises | ESP 2007-2013 | longUnemployment (level) | 0.475 | 0.484 |  | -0.009 |  |
| crises | ESP 2007-2013 | longUnemployment (level, output kept) | 0.475 | 0.484 |  | -0.009 |  |
| crises | ESP 2007-2013 | gdp (change) | -0.150 | -0.077 |  | -0.074 |  |
| crises | ESP 2007-2013 | gdp (change, output kept) | -0.108 | -0.077 |  | -0.032 |  |
| crises | ESP 2007-2013 | consumption (change) | -0.064 | -0.032 |  | -0.032 |  |
| crises | ESP 2007-2013 | consumption (change, output kept) | -0.038 | -0.032 |  | -0.006 |  |
| crises | ESP 2007-2013 | investment (change) | -0.102 | -0.136 |  | 0.034 |  |
| crises | ESP 2007-2013 | investment (change, output kept) | -0.078 | -0.136 |  | 0.058 |  |
| crises | ESP 2007-2013 | tax (change) | -0.071 | -0.059 |  | -0.012 |  |
| crises | ESP 2007-2013 | tax (change, output kept) | -0.060 | -0.059 |  | -0.001 |  |
| crises | ESP 2007-2013 | publicDebt (change) | 0.338 | 0.566 |  | -0.229 |  |
| crises | ESP 2007-2013 | publicDebt (change, output kept) | 0.318 | 0.566 |  | -0.248 |  |
| crises | ESP 2007-2013 | gini (change) | 0.010 | 0.020 |  | -0.010 | fitted |
| crises | ESP 2007-2013 | gini (change, output kept) | 0.013 | 0.020 |  | -0.007 | fitted |
| crises | ESP 2007-2013 | badLoans (change) | 0.049 |  |  |  |  |
| crises | ESP 2007-2013 | badLoans (change, output kept) | 0.050 |  |  |  |  |
| crises | USA 2007-2009 | unemployment (level) | 0.076 | 0.093 |  | -0.017 |  |
| crises | USA 2007-2009 | unemployment (level, output kept) | 0.076 | 0.093 |  | -0.017 |  |
| crises | USA 2007-2009 | longUnemployment (level) | 0.069 | 0.163 |  | -0.094 |  |
| crises | USA 2007-2009 | longUnemployment (level, output kept) | 0.069 | 0.163 |  | -0.093 |  |
| crises | USA 2007-2009 | gdp (change) | -0.038 | -0.025 |  | -0.014 |  |
| crises | USA 2007-2009 | gdp (change, output kept) | -0.030 | -0.025 |  | -0.005 |  |
| crises | USA 2007-2009 | consumption (change) | -0.022 | -0.007 |  | -0.015 |  |
| crises | USA 2007-2009 | consumption (change, output kept) | -0.017 | -0.007 |  | -0.010 |  |
| crises | USA 2007-2009 | investment (change) | -0.019 | -0.040 |  | 0.021 |  |
| crises | USA 2007-2009 | investment (change, output kept) | -0.014 | -0.040 |  | 0.026 |  |
| crises | USA 2007-2009 | tax (change) | -0.014 | -0.044 |  | 0.030 |  |
| crises | USA 2007-2009 | tax (change, output kept) | -0.013 | -0.044 |  | 0.031 |  |
| crises | USA 2007-2009 | publicDebt (change) | 0.011 | 0.200 |  | -0.189 |  |
| crises | USA 2007-2009 | publicDebt (change, output kept) | 0.011 | 0.200 |  | -0.188 |  |
| crises | USA 2007-2009 | gini (change) | 0.003 | -0.002 |  | 0.006 |  |
| crises | USA 2007-2009 | gini (change, output kept) | 0.004 | -0.002 |  | 0.006 |  |
| crises | USA 2007-2009 | badLoans (change) | 0.015 |  |  |  |  |
| crises | USA 2007-2009 | badLoans (change, output kept) | 0.015 |  |  |  |  |
| crises | DEU 2008-2009 | unemployment (level) | 0.078 | 0.079 |  | -0.001 |  |
| crises | DEU 2008-2009 | unemployment (level, output kept) | 0.078 | 0.079 |  | -0.001 |  |
| crises | DEU 2008-2009 | gdp (change) | -0.003 | -0.056 |  | 0.052 |  |
| crises | DEU 2008-2009 | gdp (change, output kept) | -0.002 | -0.056 |  | 0.054 |  |
| crises | DEU 2008-2009 | consumption (change) | -0.002 | -0.009 |  | 0.008 |  |
| crises | DEU 2008-2009 | consumption (change, output kept) | -0.001 | -0.009 |  | 0.008 |  |
| crises | DEU 2008-2009 | investment (change) | -0.001 |  |  |  |  |
| crises | DEU 2008-2009 | investment (change, output kept) | -0.001 |  |  |  |  |
| crises | DEU 2008-2009 | tax (change) | -0.001 | -0.012 |  | 0.011 |  |
| crises | DEU 2008-2009 | tax (change, output kept) | -0.001 | -0.012 |  | 0.011 |  |
| crises | DEU 2008-2009 | publicDebt (change) | 0.001 | 0.032 |  | -0.030 |  |
| crises | DEU 2008-2009 | publicDebt (change, output kept) | 0.001 | 0.032 |  | -0.031 |  |
| crises | DEU 2008-2009 | gini (change) | 0.000 |  |  |  |  |
| crises | DEU 2008-2009 | gini (change, output kept) | 0.000 |  |  |  |  |
| crises | DEU 2008-2009 | badLoans (change) | 0.001 | 0.004 |  | -0.003 |  |
| crises | DEU 2008-2009 | badLoans (change, output kept) | 0.001 | 0.004 |  | -0.003 |  |
| crises | BRA 2014-2016 | unemployment (level) | 0.087 | 0.116 |  | -0.029 |  |
| crises | BRA 2014-2016 | unemployment (level, output kept) | 0.087 | 0.116 |  | -0.029 |  |
| crises | BRA 2014-2016 | gdp (change) | -0.023 | -0.067 |  | 0.044 |  |
| crises | BRA 2014-2016 | gdp (change, output kept) | -0.017 | -0.067 |  | 0.050 |  |
| crises | BRA 2014-2016 | consumption (change) | -0.016 | -0.030 |  | 0.014 |  |
| crises | BRA 2014-2016 | consumption (change, output kept) | -0.012 | -0.030 |  | 0.018 |  |
| crises | BRA 2014-2016 | investment (change) | -0.008 |  |  |  |  |
| crises | BRA 2014-2016 | investment (change, output kept) | -0.005 |  |  |  |  |
| crises | BRA 2014-2016 | tax (change) | -0.008 | -0.016 |  | 0.009 |  |
| crises | BRA 2014-2016 | tax (change, output kept) | -0.006 | -0.016 |  | 0.010 |  |
| crises | BRA 2014-2016 | publicDebt (change) | 0.008 | 0.106 |  | -0.099 |  |
| crises | BRA 2014-2016 | publicDebt (change, output kept) | 0.007 | 0.106 |  | -0.099 |  |
| crises | BRA 2014-2016 | gini (change) | 0.002 |  |  |  |  |
| crises | BRA 2014-2016 | gini (change, output kept) | 0.002 |  |  |  |  |
| crises | BRA 2014-2016 | badLoans (change) | 0.005 | 0.008 |  | -0.004 |  |
| crises | BRA 2014-2016 | badLoans (change, output kept) | 0.005 | 0.008 |  | -0.004 |  |
| crises | THA 1997-1998 | unemployment (level) | 0.025 | 0.034 |  | -0.009 |  |
| crises | THA 1997-1998 | unemployment (level, output kept) | 0.025 | 0.034 |  | -0.009 |  |
| crises | THA 1997-1998 | gdp (change) | -0.019 | -0.076 |  | 0.058 |  |
| crises | THA 1997-1998 | gdp (change, output kept) | -0.008 | -0.076 |  | 0.068 |  |
| crises | THA 1997-1998 | consumption (change) | -0.010 | -0.053 |  | 0.043 |  |
| crises | THA 1997-1998 | consumption (change, output kept) | -0.007 | -0.053 |  | 0.046 |  |
| crises | THA 1997-1998 | investment (change) | -0.009 |  |  |  |  |
| crises | THA 1997-1998 | investment (change, output kept) | -0.004 |  |  |  |  |
| crises | THA 1997-1998 | tax (change) | -0.003 |  |  |  |  |
| crises | THA 1997-1998 | tax (change, output kept) | -0.002 |  |  |  |  |
| crises | THA 1997-1998 | publicDebt (change) | 0.004 | 0.056 |  | -0.052 |  |
| crises | THA 1997-1998 | publicDebt (change, output kept) | 0.004 | 0.056 |  | -0.053 |  |
| crises | THA 1997-1998 | gini (change) | 0.001 |  |  |  |  |
| crises | THA 1997-1998 | gini (change, output kept) | 0.001 |  |  |  |  |
| crises | THA 1997-1998 | badLoans (change) | 0.004 |  |  |  |  |
| crises | THA 1997-1998 | badLoans (change, output kept) | 0.004 |  |  |  |  |
| crises | SAU 2016-2018 | unemployment (level) | 0.062 | 0.060 |  | 0.002 |  |
| crises | SAU 2016-2018 | unemployment (level, output kept) | 0.062 | 0.060 |  | 0.002 |  |
| crises | SAU 2016-2018 | gdp (change) | -0.008 | 0.044 |  | -0.052 |  |
| crises | SAU 2016-2018 | gdp (change, output kept) | -0.006 | 0.044 |  | -0.051 |  |
| crises | SAU 2016-2018 | consumption (change) | -0.004 | -0.023 |  | 0.019 |  |
| crises | SAU 2016-2018 | consumption (change, output kept) | -0.003 | -0.023 |  | 0.020 |  |
| crises | SAU 2016-2018 | investment (change) | -0.005 |  |  |  |  |
| crises | SAU 2016-2018 | investment (change, output kept) | -0.004 |  |  |  |  |
| crises | SAU 2016-2018 | tax (change) | -0.000 |  |  |  |  |
| crises | SAU 2016-2018 | tax (change, output kept) | -0.000 |  |  |  |  |
| crises | SAU 2016-2018 | publicDebt (change) | 0.001 | 0.053 |  | -0.053 |  |
| crises | SAU 2016-2018 | publicDebt (change, output kept) | 0.001 | 0.053 |  | -0.053 |  |
| crises | SAU 2016-2018 | gini (change) | 0.000 |  |  |  |  |
| crises | SAU 2016-2018 | gini (change, output kept) | 0.001 |  |  |  |  |
| crises | SAU 2016-2018 | badLoans (change) | 0.002 | 0.006 |  | -0.004 |  |
| crises | SAU 2016-2018 | badLoans (change, output kept) | 0.002 | 0.006 |  | -0.004 |  |
| prices | GRC 2008-2016 | prices at the end against the start | 0.079 | 0.059 |  | 0.020 | fitted |
| prices | ESP 2008-2016 | prices at the end against the start | 0.072 | 0.079 |  | -0.007 | fitted |
| prices | USA 2007-2012 | prices at the end against the start | 0.066 | 0.107 |  | -0.042 | fitted |
| prices | JPN 1997-2012 | prices at the end against the start | 0.090 | -0.033 |  | 0.123 |  |
| budget cut for good, 1% of GDP | USA | GDP % after 2 years | -1.289 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | USA | GDP % after 5 years | -1.016 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | USA | GDP % after 10 years | -0.987 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | USA | unemployment, points after 10 years | 0.267 |  | 0 to 0.1 | 0.167 |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 2 years | -1.209 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 5 years | -1.158 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 10 years | -1.069 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | DEU | unemployment, points after 10 years | 0.367 |  | 0 to 0.1 | 0.267 |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 2 years | -1.217 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 5 years | -1.190 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 10 years | -1.102 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | ESP | unemployment, points after 10 years | 0.447 |  | 0 to 0.1 | 0.347 |  |
| budget cut for good, 1% of GDP | IND | GDP % after 2 years | -1.576 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | IND | GDP % after 5 years | -1.025 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | IND | GDP % after 10 years | -1.025 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | IND | unemployment, points after 10 years | 0.042 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 2 years | -1.348 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 5 years | -1.179 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 10 years | -1.151 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | BRA | unemployment, points after 10 years | 0.275 |  | 0 to 0.1 | 0.175 |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 2 years | -1.032 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 5 years | -1.028 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 10 years | -0.984 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | GRC | unemployment, points after 10 years | 0.383 |  | 0 to 0.1 | 0.283 |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 2 years | -1.011 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 5 years | -0.994 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 10 years | -0.931 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | DNK | unemployment, points after 10 years | 0.402 |  | 0 to 0.1 | 0.302 |  |
| exports lost for good, 1% of GDP | USA | GDP % after 2 years | -1.271 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | USA | GDP % after 5 years | -1.015 |  | -2.1 to -0.6 | inside |  |
| exports lost for good, 1% of GDP | USA | GDP % after 10 years | -0.982 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | USA | unemployment, points after 10 years | 0.263 |  | 0 to 0.1 | 0.163 |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 2 years | -1.135 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 5 years | -1.087 |  | -2.1 to -0.6 | inside |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 10 years | -1.012 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | DEU | unemployment, points after 10 years | 0.282 |  | 0 to 0.1 | 0.182 |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 2 years | -1.180 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 5 years | -1.149 |  | -2.1 to -0.6 | inside |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 10 years | -1.069 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | ESP | unemployment, points after 10 years | 0.388 |  | 0 to 0.1 | 0.288 |  |
| exports lost for good, 1% of GDP | IND | GDP % after 2 years | -1.575 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | IND | GDP % after 5 years | -1.021 |  | -2.1 to -0.6 | inside |  |
| exports lost for good, 1% of GDP | IND | GDP % after 10 years | -1.024 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | IND | unemployment, points after 10 years | 0.048 |  | 0 to 0.1 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 2 years | -1.284 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 5 years | -1.128 |  | -2.1 to -0.6 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 10 years | -1.100 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | BRA | unemployment, points after 10 years | 0.231 |  | 0 to 0.1 | 0.131 |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 2 years | -1.011 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 5 years | -1.005 |  | -2.1 to -0.6 | inside |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 10 years | -0.963 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | GRC | unemployment, points after 10 years | 0.343 |  | 0 to 0.1 | 0.243 |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 2 years | -0.956 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 5 years | -0.931 |  | -2.1 to -0.6 | inside |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 10 years | -0.880 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | DNK | unemployment, points after 10 years | 0.255 |  | 0 to 0.1 | 0.155 |  |

- Ireland 2007-12: no records yet: research has the run, not yet an episode with provenance.
- the central bank raises its rate by a point: no records yet: published estimates to be opened.
- the state's rate per point of debt: no records yet: research-2's study, on main once the interest branch lands.
