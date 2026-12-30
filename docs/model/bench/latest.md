# The test bench

Made by npm run bench on 2026-12-30, commit 9dae0e06 ("The countries as code know the path of prices, and the contrast test says what is left over"). The engine against what was measured, or against the range of studies. Nothing here passes or fails: a number moves with each change, and history.csv keeps every run. "fitted": one of our numbers was chosen with this in view, so that it fits proves little.

| Bench | Case | Figure | Engine | Real | Studies | Distance | |
| --- | --- | --- | --- | --- | --- | --- | --- |
| crises | GRC 2008-2013 | unemployment (level) | 0.276 | 0.277 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | unemployment (level, output kept) | 0.276 | 0.277 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | longUnemployment (level) | 0.670 | 0.689 |  | -0.019 |  |
| crises | GRC 2008-2013 | longUnemployment (level, output kept) | 0.670 | 0.689 |  | -0.019 |  |
| crises | GRC 2008-2013 | gdp (change) | -0.219 | -0.270 |  | 0.051 |  |
| crises | GRC 2008-2013 | gdp (change, output kept) | -0.096 | -0.270 |  | 0.174 |  |
| crises | GRC 2008-2013 | consumption (change) | -0.134 | -0.151 |  | 0.017 |  |
| crises | GRC 2008-2013 | consumption (change, output kept) | -0.066 | -0.151 |  | 0.085 |  |
| crises | GRC 2008-2013 | investment (change) | -0.080 | -0.149 |  | 0.068 |  |
| crises | GRC 2008-2013 | investment (change, output kept) | -0.037 | -0.149 |  | 0.111 |  |
| crises | GRC 2008-2013 | tax (change) | -0.082 | -0.055 |  | -0.027 |  |
| crises | GRC 2008-2013 | tax (change, output kept) | -0.060 | -0.055 |  | -0.005 |  |
| crises | GRC 2008-2013 | publicDebt (change) | 0.245 | 0.209 |  | 0.036 |  |
| crises | GRC 2008-2013 | publicDebt (change, output kept) | 0.247 | 0.209 |  | 0.038 |  |
| crises | GRC 2008-2013 | gini (change) | 0.019 | 0.025 |  | -0.007 | fitted |
| crises | GRC 2008-2013 | gini (change, output kept) | 0.027 | 0.025 |  | 0.001 | fitted |
| crises | GRC 2008-2013 | badLoans (change) | 0.065 | 0.253 |  | -0.188 |  |
| crises | GRC 2008-2013 | badLoans (change, output kept) | 0.067 | 0.253 |  | -0.187 |  |
| crises | ESP 2007-2013 | unemployment (level) | 0.218 | 0.261 |  | -0.042 |  |
| crises | ESP 2007-2013 | unemployment (level, output kept) | 0.218 | 0.261 |  | -0.042 |  |
| crises | ESP 2007-2013 | longUnemployment (level) | 0.474 | 0.484 |  | -0.010 |  |
| crises | ESP 2007-2013 | longUnemployment (level, output kept) | 0.472 | 0.484 |  | -0.012 |  |
| crises | ESP 2007-2013 | gdp (change) | -0.155 | -0.077 |  | -0.078 |  |
| crises | ESP 2007-2013 | gdp (change, output kept) | -0.051 | -0.077 |  | 0.025 |  |
| crises | ESP 2007-2013 | consumption (change) | -0.073 | -0.032 |  | -0.041 |  |
| crises | ESP 2007-2013 | consumption (change, output kept) | -0.030 | -0.032 |  | 0.002 |  |
| crises | ESP 2007-2013 | investment (change) | -0.091 | -0.136 |  | 0.046 |  |
| crises | ESP 2007-2013 | investment (change, output kept) | -0.035 | -0.136 |  | 0.101 |  |
| crises | ESP 2007-2013 | tax (change) | -0.070 | -0.059 |  | -0.011 |  |
| crises | ESP 2007-2013 | tax (change, output kept) | -0.051 | -0.059 |  | 0.009 |  |
| crises | ESP 2007-2013 | publicDebt (change) | 0.312 | 0.566 |  | -0.254 |  |
| crises | ESP 2007-2013 | publicDebt (change, output kept) | 0.277 | 0.566 |  | -0.289 |  |
| crises | ESP 2007-2013 | gini (change) | 0.009 | 0.020 |  | -0.011 | fitted |
| crises | ESP 2007-2013 | gini (change, output kept) | 0.017 | 0.020 |  | -0.004 | fitted |
| crises | ESP 2007-2013 | badLoans (change) | 0.035 |  |  |  |  |
| crises | ESP 2007-2013 | badLoans (change, output kept) | 0.036 |  |  |  |  |
| crises | USA 2007-2009 | unemployment (level) | 0.076 | 0.093 |  | -0.017 |  |
| crises | USA 2007-2009 | unemployment (level, output kept) | 0.076 | 0.093 |  | -0.017 |  |
| crises | USA 2007-2009 | longUnemployment (level) | 0.069 | 0.163 |  | -0.093 |  |
| crises | USA 2007-2009 | longUnemployment (level, output kept) | 0.069 | 0.163 |  | -0.093 |  |
| crises | USA 2007-2009 | gdp (change) | -0.036 | -0.025 |  | -0.012 |  |
| crises | USA 2007-2009 | gdp (change, output kept) | -0.022 | -0.025 |  | 0.003 |  |
| crises | USA 2007-2009 | consumption (change) | -0.023 | -0.007 |  | -0.016 |  |
| crises | USA 2007-2009 | consumption (change, output kept) | -0.016 | -0.007 |  | -0.009 |  |
| crises | USA 2007-2009 | investment (change) | -0.013 | -0.040 |  | 0.027 |  |
| crises | USA 2007-2009 | investment (change, output kept) | -0.008 | -0.040 |  | 0.032 |  |
| crises | USA 2007-2009 | tax (change) | -0.013 | -0.044 |  | 0.031 |  |
| crises | USA 2007-2009 | tax (change, output kept) | -0.012 | -0.044 |  | 0.032 |  |
| crises | USA 2007-2009 | publicDebt (change) | 0.010 | 0.200 |  | -0.190 |  |
| crises | USA 2007-2009 | publicDebt (change, output kept) | 0.011 | 0.200 |  | -0.189 |  |
| crises | USA 2007-2009 | gini (change) | 0.003 | -0.002 |  | 0.006 |  |
| crises | USA 2007-2009 | gini (change, output kept) | 0.004 | -0.002 |  | 0.006 |  |
| crises | USA 2007-2009 | badLoans (change) | 0.013 |  |  |  |  |
| crises | USA 2007-2009 | badLoans (change, output kept) | 0.014 |  |  |  |  |
| crises | DEU 2008-2009 | unemployment (level) | 0.078 | 0.079 |  | -0.001 |  |
| crises | DEU 2008-2009 | unemployment (level, output kept) | 0.078 | 0.079 |  | -0.001 |  |
| crises | DEU 2008-2009 | gdp (change) | -0.003 | -0.056 |  | 0.052 |  |
| crises | DEU 2008-2009 | gdp (change, output kept) | -0.001 | -0.056 |  | 0.054 |  |
| crises | DEU 2008-2009 | consumption (change) | -0.002 | -0.009 |  | 0.008 |  |
| crises | DEU 2008-2009 | consumption (change, output kept) | -0.001 | -0.009 |  | 0.008 |  |
| crises | DEU 2008-2009 | investment (change) | -0.001 |  |  |  |  |
| crises | DEU 2008-2009 | investment (change, output kept) | -0.001 |  |  |  |  |
| crises | DEU 2008-2009 | tax (change) | -0.001 | -0.012 |  | 0.011 |  |
| crises | DEU 2008-2009 | tax (change, output kept) | -0.001 | -0.012 |  | 0.011 |  |
| crises | DEU 2008-2009 | publicDebt (change) | 0.001 | 0.032 |  | -0.031 |  |
| crises | DEU 2008-2009 | publicDebt (change, output kept) | 0.001 | 0.032 |  | -0.031 |  |
| crises | DEU 2008-2009 | gini (change) | 0.000 |  |  |  |  |
| crises | DEU 2008-2009 | gini (change, output kept) | 0.000 |  |  |  |  |
| crises | DEU 2008-2009 | badLoans (change) | 0.000 | 0.004 |  | -0.004 |  |
| crises | DEU 2008-2009 | badLoans (change, output kept) | 0.000 | 0.004 |  | -0.004 |  |
| crises | BRA 2014-2016 | unemployment (level) | 0.087 | 0.116 |  | -0.029 |  |
| crises | BRA 2014-2016 | unemployment (level, output kept) | 0.087 | 0.116 |  | -0.029 |  |
| crises | BRA 2014-2016 | gdp (change) | -0.024 | -0.067 |  | 0.043 |  |
| crises | BRA 2014-2016 | gdp (change, output kept) | -0.016 | -0.067 |  | 0.051 |  |
| crises | BRA 2014-2016 | consumption (change) | -0.017 | -0.030 |  | 0.013 |  |
| crises | BRA 2014-2016 | consumption (change, output kept) | -0.013 | -0.030 |  | 0.018 |  |
| crises | BRA 2014-2016 | investment (change) | -0.008 |  |  |  |  |
| crises | BRA 2014-2016 | investment (change, output kept) | -0.004 |  |  |  |  |
| crises | BRA 2014-2016 | tax (change) | -0.008 | -0.016 |  | 0.008 |  |
| crises | BRA 2014-2016 | tax (change, output kept) | -0.006 | -0.016 |  | 0.010 |  |
| crises | BRA 2014-2016 | publicDebt (change) | 0.007 | 0.106 |  | -0.100 |  |
| crises | BRA 2014-2016 | publicDebt (change, output kept) | 0.007 | 0.106 |  | -0.099 |  |
| crises | BRA 2014-2016 | gini (change) | 0.002 |  |  |  |  |
| crises | BRA 2014-2016 | gini (change, output kept) | 0.002 |  |  |  |  |
| crises | BRA 2014-2016 | badLoans (change) | 0.004 | 0.008 |  | -0.004 |  |
| crises | BRA 2014-2016 | badLoans (change, output kept) | 0.004 | 0.008 |  | -0.004 |  |
| crises | THA 1997-1998 | unemployment (level) | 0.024 | 0.034 |  | -0.010 |  |
| crises | THA 1997-1998 | unemployment (level, output kept) | 0.024 | 0.034 |  | -0.010 |  |
| crises | THA 1997-1998 | gdp (change) | -0.022 | -0.076 |  | 0.054 |  |
| crises | THA 1997-1998 | gdp (change, output kept) | -0.010 | -0.076 |  | 0.067 |  |
| crises | THA 1997-1998 | consumption (change) | -0.013 | -0.053 |  | 0.039 |  |
| crises | THA 1997-1998 | consumption (change, output kept) | -0.009 | -0.053 |  | 0.043 |  |
| crises | THA 1997-1998 | investment (change) | -0.008 |  |  |  |  |
| crises | THA 1997-1998 | investment (change, output kept) | -0.002 |  |  |  |  |
| crises | THA 1997-1998 | tax (change) | -0.004 |  |  |  |  |
| crises | THA 1997-1998 | tax (change, output kept) | -0.002 |  |  |  |  |
| crises | THA 1997-1998 | publicDebt (change) | 0.004 | 0.056 |  | -0.052 |  |
| crises | THA 1997-1998 | publicDebt (change, output kept) | 0.003 | 0.056 |  | -0.053 |  |
| crises | THA 1997-1998 | gini (change) | 0.001 |  |  |  |  |
| crises | THA 1997-1998 | gini (change, output kept) | 0.001 |  |  |  |  |
| crises | THA 1997-1998 | badLoans (change) | 0.003 |  |  |  |  |
| crises | THA 1997-1998 | badLoans (change, output kept) | 0.003 |  |  |  |  |
| crises | SAU 2016-2018 | unemployment (level) | 0.062 | 0.060 |  | 0.002 |  |
| crises | SAU 2016-2018 | unemployment (level, output kept) | 0.062 | 0.060 |  | 0.002 |  |
| crises | SAU 2016-2018 | gdp (change) | -0.008 | 0.044 |  | -0.052 |  |
| crises | SAU 2016-2018 | gdp (change, output kept) | -0.005 | 0.044 |  | -0.049 |  |
| crises | SAU 2016-2018 | consumption (change) | -0.004 | -0.023 |  | 0.019 |  |
| crises | SAU 2016-2018 | consumption (change, output kept) | -0.003 | -0.023 |  | 0.020 |  |
| crises | SAU 2016-2018 | investment (change) | -0.004 |  |  |  |  |
| crises | SAU 2016-2018 | investment (change, output kept) | -0.003 |  |  |  |  |
| crises | SAU 2016-2018 | tax (change) | -0.000 |  |  |  |  |
| crises | SAU 2016-2018 | tax (change, output kept) | -0.000 |  |  |  |  |
| crises | SAU 2016-2018 | publicDebt (change) | 0.001 | 0.053 |  | -0.053 |  |
| crises | SAU 2016-2018 | publicDebt (change, output kept) | 0.001 | 0.053 |  | -0.053 |  |
| crises | SAU 2016-2018 | gini (change) | 0.000 |  |  |  |  |
| crises | SAU 2016-2018 | gini (change, output kept) | 0.001 |  |  |  |  |
| crises | SAU 2016-2018 | badLoans (change) | 0.002 | 0.006 |  | -0.004 |  |
| crises | SAU 2016-2018 | badLoans (change, output kept) | 0.002 | 0.006 |  | -0.004 |  |
| prices | GRC 2008-2016 | prices at the end against the start | 0.082 | 0.059 |  | 0.023 |  |
| prices | ESP 2008-2016 | prices at the end against the start | 0.136 | 0.079 |  | 0.057 |  |
| prices | USA 2007-2012 | prices at the end against the start | 0.099 | 0.107 |  | -0.008 |  |
| prices | JPN 1997-2012 | prices at the end against the start | 0.072 | -0.033 |  | 0.105 |  |
| budget cut for good, 1% of GDP | USA | GDP % after 2 years | -0.993 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | USA | GDP % after 5 years | -0.567 |  | -2.1 to -0.6 | 0.033 |  |
| budget cut for good, 1% of GDP | USA | GDP % after 10 years | -0.549 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | USA | unemployment, points after 10 years | 0.075 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 2 years | -1.142 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 5 years | -0.678 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 10 years | -0.633 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | DEU | unemployment, points after 10 years | 0.213 |  | 0 to 0.1 | 0.113 |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 2 years | -1.141 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 5 years | -0.728 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 10 years | -0.663 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | ESP | unemployment, points after 10 years | 0.258 |  | 0 to 0.1 | 0.158 |  |
| budget cut for good, 1% of GDP | IND | GDP % after 2 years | -1.122 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | IND | GDP % after 5 years | -0.746 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | IND | GDP % after 10 years | -0.810 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | IND | unemployment, points after 10 years | 0.020 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 2 years | -0.999 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 5 years | -0.623 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 10 years | -0.610 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | BRA | unemployment, points after 10 years | 0.072 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 2 years | -0.826 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 5 years | -0.680 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 10 years | -0.604 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | GRC | unemployment, points after 10 years | 0.225 |  | 0 to 0.1 | 0.125 |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 2 years | -0.857 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 5 years | -0.612 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 10 years | -0.548 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | DNK | unemployment, points after 10 years | 0.251 |  | 0 to 0.1 | 0.151 |  |
| exports lost for good, 1% of GDP | USA | GDP % after 2 years | -1.264 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | USA | GDP % after 5 years | -0.254 |  | -2.1 to -0.6 | 0.346 |  |
| exports lost for good, 1% of GDP | USA | GDP % after 10 years | -0.416 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | USA | unemployment, points after 10 years | 0.095 |  | 0 to 0.1 | inside |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 2 years | -1.021 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 5 years | -0.447 |  | -2.1 to -0.6 | 0.153 |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 10 years | -0.468 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | DEU | unemployment, points after 10 years | 0.119 |  | 0 to 0.1 | 0.019 |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 2 years | -1.205 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 5 years | -0.443 |  | -2.1 to -0.6 | 0.157 |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 10 years | -0.485 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | ESP | unemployment, points after 10 years | 0.161 |  | 0 to 0.1 | 0.061 |  |
| exports lost for good, 1% of GDP | IND | GDP % after 2 years | -1.454 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | IND | GDP % after 5 years | -0.115 |  | -2.1 to -0.6 | 0.485 |  |
| exports lost for good, 1% of GDP | IND | GDP % after 10 years | -0.294 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | IND | unemployment, points after 10 years | 0.018 |  | 0 to 0.1 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 2 years | -1.354 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 5 years | -0.065 |  | -2.1 to -0.6 | 0.535 |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 10 years | -0.152 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | BRA | unemployment, points after 10 years | 0.021 |  | 0 to 0.1 | inside |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 2 years | -0.802 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 5 years | -0.479 |  | -2.1 to -0.6 | 0.121 |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 10 years | -0.440 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | GRC | unemployment, points after 10 years | 0.147 |  | 0 to 0.1 | 0.047 |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 2 years | -0.903 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 5 years | -0.557 |  | -2.1 to -0.6 | 0.043 |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 10 years | -0.451 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | DNK | unemployment, points after 10 years | 0.128 |  | 0 to 0.1 | 0.028 |  |

- Ireland 2007-12: no records yet: research has the run, not yet an episode with provenance.
- the central bank raises its rate by a point: no records yet: published estimates to be opened.
- the state's rate per point of debt: no records yet: research-2's study, on main once the interest branch lands.

The crises are scored in [crises.md](crises.md).
