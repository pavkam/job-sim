# The test bench

Made by npm run bench on 2026-12-30, commit 81ee84b2 ("Pay follows what people live on, so who is tied to a money ends level with its prices"). The engine against what was measured, or against the range of studies. Nothing here passes or fails: a number moves with each change, and history.csv keeps every run. "fitted": one of our numbers was chosen with this in view, so that it fits proves little.

| Bench | Case | Figure | Engine | Real | Studies | Distance | |
| --- | --- | --- | --- | --- | --- | --- | --- |
| crises | GRC 2008-2013 | unemployment (level) | 0.276 | 0.277 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | unemployment (level, output kept) | 0.276 | 0.277 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | longUnemployment (level) | 0.670 | 0.689 |  | -0.019 |  |
| crises | GRC 2008-2013 | longUnemployment (level, output kept) | 0.670 | 0.689 |  | -0.019 |  |
| crises | GRC 2008-2013 | gdp (change) | -0.219 | -0.270 |  | 0.051 |  |
| crises | GRC 2008-2013 | gdp (change, output kept) | -0.102 | -0.270 |  | 0.168 |  |
| crises | GRC 2008-2013 | consumption (change) | -0.133 | -0.151 |  | 0.018 |  |
| crises | GRC 2008-2013 | consumption (change, output kept) | -0.066 | -0.151 |  | 0.085 |  |
| crises | GRC 2008-2013 | investment (change) | -0.080 | -0.149 |  | 0.069 |  |
| crises | GRC 2008-2013 | investment (change, output kept) | -0.038 | -0.149 |  | 0.110 |  |
| crises | GRC 2008-2013 | tax (change) | -0.082 | -0.055 |  | -0.027 |  |
| crises | GRC 2008-2013 | tax (change, output kept) | -0.060 | -0.055 |  | -0.005 |  |
| crises | GRC 2008-2013 | publicDebt (change) | 0.245 | 0.209 |  | 0.036 |  |
| crises | GRC 2008-2013 | publicDebt (change, output kept) | 0.248 | 0.209 |  | 0.040 |  |
| crises | GRC 2008-2013 | gini (change) | 0.019 | 0.025 |  | -0.007 | fitted |
| crises | GRC 2008-2013 | gini (change, output kept) | 0.026 | 0.025 |  | 0.001 | fitted |
| crises | GRC 2008-2013 | badLoans (change) | 0.065 | 0.253 |  | -0.188 |  |
| crises | GRC 2008-2013 | badLoans (change, output kept) | 0.067 | 0.253 |  | -0.187 |  |
| crises | ESP 2007-2013 | unemployment (level) | 0.218 | 0.261 |  | -0.042 |  |
| crises | ESP 2007-2013 | unemployment (level, output kept) | 0.218 | 0.261 |  | -0.042 |  |
| crises | ESP 2007-2013 | longUnemployment (level) | 0.474 | 0.484 |  | -0.010 |  |
| crises | ESP 2007-2013 | longUnemployment (level, output kept) | 0.473 | 0.484 |  | -0.011 |  |
| crises | ESP 2007-2013 | gdp (change) | -0.154 | -0.077 |  | -0.078 |  |
| crises | ESP 2007-2013 | gdp (change, output kept) | -0.056 | -0.077 |  | 0.020 |  |
| crises | ESP 2007-2013 | consumption (change) | -0.072 | -0.032 |  | -0.040 |  |
| crises | ESP 2007-2013 | consumption (change, output kept) | -0.030 | -0.032 |  | 0.002 |  |
| crises | ESP 2007-2013 | investment (change) | -0.090 | -0.136 |  | 0.046 |  |
| crises | ESP 2007-2013 | investment (change, output kept) | -0.037 | -0.136 |  | 0.099 |  |
| crises | ESP 2007-2013 | tax (change) | -0.069 | -0.059 |  | -0.010 |  |
| crises | ESP 2007-2013 | tax (change, output kept) | -0.051 | -0.059 |  | 0.008 |  |
| crises | ESP 2007-2013 | publicDebt (change) | 0.311 | 0.566 |  | -0.255 |  |
| crises | ESP 2007-2013 | publicDebt (change, output kept) | 0.278 | 0.566 |  | -0.288 |  |
| crises | ESP 2007-2013 | gini (change) | 0.009 | 0.020 |  | -0.011 | fitted |
| crises | ESP 2007-2013 | gini (change, output kept) | 0.016 | 0.020 |  | -0.004 | fitted |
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
| crises | BRA 2014-2016 | investment (change, output kept) | -0.005 |  |  |  |  |
| crises | BRA 2014-2016 | tax (change) | -0.008 | -0.016 |  | 0.008 |  |
| crises | BRA 2014-2016 | tax (change, output kept) | -0.006 | -0.016 |  | 0.010 |  |
| crises | BRA 2014-2016 | publicDebt (change) | 0.006 | 0.106 |  | -0.100 |  |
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
| crises by missing demand | GRC 2008-2013 | gdp (change, average of the year) | -0.156 | -0.270 |  | 0.114 |  |
| crises by missing demand | GRC 2008-2013 | jobs (change, average of the year) | -0.069 | -0.236 |  | 0.167 |  |
| crises by missing demand | GRC 2008-2013 | pay (change, average of the year) | -0.112 | -0.248 |  | 0.136 |  |
| crises by missing demand | GRC 2008-2013 | profits (change, average of the year) | -0.212 | -0.290 |  | 0.078 |  |
| crises by lost jobs | GRC 2008-2013 | gdp (change, average of the year) | -0.203 | -0.270 |  | 0.067 |  |
| crises by lost jobs | GRC 2008-2013 | jobs (change, average of the year) | -0.217 | -0.236 |  | 0.019 | fitted |
| crises by lost jobs | GRC 2008-2013 | pay (change, average of the year) | -0.285 | -0.248 |  | -0.037 |  |
| crises by lost jobs | GRC 2008-2013 | profits (change, average of the year) | -0.102 | -0.290 |  | 0.188 |  |
| crises by missing demand | ESP 2007-2013 | gdp (change, average of the year) | -0.052 | -0.077 |  | 0.024 |  |
| crises by missing demand | ESP 2007-2013 | jobs (change, average of the year) | -0.023 | -0.164 |  | 0.141 |  |
| crises by missing demand | ESP 2007-2013 | pay (change, average of the year) | -0.040 | -0.104 |  | 0.064 |  |
| crises by missing demand | ESP 2007-2013 | profits (change, average of the year) | -0.073 | -0.039 |  | -0.033 |  |
| crises by lost jobs | ESP 2007-2013 | gdp (change, average of the year) | -0.146 | -0.077 |  | -0.069 |  |
| crises by lost jobs | ESP 2007-2013 | jobs (change, average of the year) | -0.155 | -0.164 |  | 0.009 | fitted |
| crises by lost jobs | ESP 2007-2013 | pay (change, average of the year) | -0.212 | -0.104 |  | -0.108 |  |
| crises by lost jobs | ESP 2007-2013 | profits (change, average of the year) | -0.040 | -0.039 |  | -0.000 |  |
| crises by missing demand | DEU 2008-2009 | gdp (change, average of the year) | -0.055 | -0.056 |  | 0.001 |  |
| crises by missing demand | DEU 2008-2009 | jobs (change, average of the year) | -0.009 | -0.003 |  | -0.006 |  |
| crises by missing demand | DEU 2008-2009 | pay (change, average of the year) | -0.012 | -0.014 |  | 0.002 |  |
| crises by missing demand | DEU 2008-2009 | profits (change, average of the year) | -0.129 | -0.107 |  | -0.021 |  |
| crises by lost jobs | DEU 2008-2009 | gdp (change, average of the year) | -0.002 | -0.056 |  | 0.054 |  |
| crises by lost jobs | DEU 2008-2009 | jobs (change, average of the year) | -0.002 | -0.003 |  | 0.001 | fitted |
| crises by lost jobs | DEU 2008-2009 | pay (change, average of the year) | -0.002 | -0.014 |  | 0.012 |  |
| crises by lost jobs | DEU 2008-2009 | profits (change, average of the year) | -0.001 | -0.107 |  | 0.107 |  |
| prices | GRC 2008-2016 | prices at the end against the start | 0.082 | 0.059 |  | 0.023 |  |
| prices | ESP 2008-2016 | prices at the end against the start | 0.136 | 0.079 |  | 0.057 |  |
| prices | USA 2007-2012 | prices at the end against the start | 0.099 | 0.107 |  | -0.008 |  |
| prices | JPN 1997-2012 | prices at the end against the start | 0.072 | -0.033 |  | 0.105 |  |
| budget cut for good, 1% of GDP | USA | GDP % after 2 years | -1.029 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | USA | GDP % after 5 years | -0.571 |  | -2.1 to -0.6 | 0.029 |  |
| budget cut for good, 1% of GDP | USA | GDP % after 10 years | -0.553 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | USA | unemployment, points after 10 years | 0.081 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 2 years | -1.159 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 5 years | -0.703 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 10 years | -0.649 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | DEU | unemployment, points after 10 years | 0.223 |  | 0 to 0.1 | 0.123 |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 2 years | -1.166 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 5 years | -0.776 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 10 years | -0.690 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | ESP | unemployment, points after 10 years | 0.276 |  | 0 to 0.1 | 0.176 |  |
| budget cut for good, 1% of GDP | IND | GDP % after 2 years | -1.161 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | IND | GDP % after 5 years | -0.798 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | IND | GDP % after 10 years | -0.868 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | IND | unemployment, points after 10 years | 0.021 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 2 years | -1.074 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 5 years | -0.658 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 10 years | -0.631 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | BRA | unemployment, points after 10 years | 0.076 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 2 years | -0.849 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 5 years | -0.731 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 10 years | -0.652 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | GRC | unemployment, points after 10 years | 0.251 |  | 0 to 0.1 | 0.151 |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 2 years | -0.869 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 5 years | -0.626 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 10 years | -0.556 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | DNK | unemployment, points after 10 years | 0.259 |  | 0 to 0.1 | 0.159 |  |
| exports lost for good, 1% of GDP | USA | GDP % after 2 years | -1.322 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | USA | GDP % after 5 years | -0.342 |  | -2.1 to -0.6 | 0.258 |  |
| exports lost for good, 1% of GDP | USA | GDP % after 10 years | -0.482 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | USA | unemployment, points after 10 years | 0.109 |  | 0 to 0.1 | 0.009 |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 2 years | -1.036 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 5 years | -0.480 |  | -2.1 to -0.6 | 0.120 |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 10 years | -0.494 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | DEU | unemployment, points after 10 years | 0.126 |  | 0 to 0.1 | 0.026 |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 2 years | -1.232 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 5 years | -0.495 |  | -2.1 to -0.6 | 0.105 |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 10 years | -0.529 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | ESP | unemployment, points after 10 years | 0.177 |  | 0 to 0.1 | 0.077 |  |
| exports lost for good, 1% of GDP | IND | GDP % after 2 years | -1.554 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | IND | GDP % after 5 years | -0.302 |  | -2.1 to -0.6 | 0.298 |  |
| exports lost for good, 1% of GDP | IND | GDP % after 10 years | -0.484 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | IND | unemployment, points after 10 years | 0.039 |  | 0 to 0.1 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 2 years | -1.484 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 5 years | -0.309 |  | -2.1 to -0.6 | 0.291 |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 10 years | -0.430 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | BRA | unemployment, points after 10 years | 0.072 |  | 0 to 0.1 | inside |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 2 years | -0.827 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 5 years | -0.529 |  | -2.1 to -0.6 | 0.071 |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 10 years | -0.489 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | GRC | unemployment, points after 10 years | 0.164 |  | 0 to 0.1 | 0.064 |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 2 years | -0.914 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 5 years | -0.588 |  | -2.1 to -0.6 | 0.012 |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 10 years | -0.480 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | DNK | unemployment, points after 10 years | 0.136 |  | 0 to 0.1 | 0.036 |  |

- Ireland 2007-12: no records yet: research has the run, not yet an episode with provenance.
- the central bank raises its rate by a point: no records yet: published estimates to be opened.
- the state's rate per point of debt: no records yet: research-2's study, on main once the interest branch lands.

The crises are scored in [crises.md](crises.md).
