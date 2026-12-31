# The test bench

Made by npm run bench on 2026-12-30, commit 882bfd58 ("The world is code: the tables of facts, checks, sources, methods, effects and past crises are gone"). The engine against what was measured, or against the range of studies. Nothing here passes or fails: a number moves with each change, and history.csv keeps every run. "fitted": one of our numbers was chosen with this in view, so that it fits proves little.

| Bench | Case | Figure | Engine | Real | Studies | Distance | |
| --- | --- | --- | --- | --- | --- | --- | --- |
| crises | GRC 2008-2013 | unemployment (level) | 0.276 | 0.277 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | unemployment (level, output kept) | 0.276 | 0.277 |  | -0.001 | fitted |
| crises | GRC 2008-2013 | longUnemployment (level) | 0.670 | 0.689 |  | -0.019 |  |
| crises | GRC 2008-2013 | longUnemployment (level, output kept) | 0.670 | 0.689 |  | -0.019 |  |
| crises | GRC 2008-2013 | gdp (change) | -0.219 | -0.270 |  | 0.051 |  |
| crises | GRC 2008-2013 | gdp (change, output kept) | -0.101 | -0.270 |  | 0.169 |  |
| crises | GRC 2008-2013 | consumption (change) | -0.132 | -0.151 |  | 0.019 |  |
| crises | GRC 2008-2013 | consumption (change, output kept) | -0.065 | -0.151 |  | 0.086 |  |
| crises | GRC 2008-2013 | investment (change) | -0.081 | -0.149 |  | 0.068 |  |
| crises | GRC 2008-2013 | investment (change, output kept) | -0.039 | -0.149 |  | 0.110 |  |
| crises | GRC 2008-2013 | tax (change) | -0.083 | -0.055 |  | -0.028 |  |
| crises | GRC 2008-2013 | tax (change, output kept) | -0.061 | -0.055 |  | -0.006 |  |
| crises | GRC 2008-2013 | publicDebt (change) | 0.248 | 0.209 |  | 0.039 |  |
| crises | GRC 2008-2013 | publicDebt (change, output kept) | 0.252 | 0.209 |  | 0.043 |  |
| crises | GRC 2008-2013 | gini (change) | 0.019 | 0.025 |  | -0.006 | fitted |
| crises | GRC 2008-2013 | gini (change, output kept) | 0.027 | 0.025 |  | 0.001 | fitted |
| crises | GRC 2008-2013 | badLoans (change) | 0.069 | 0.253 |  | -0.185 |  |
| crises | GRC 2008-2013 | badLoans (change, output kept) | 0.070 | 0.253 |  | -0.184 |  |
| crises | ESP 2007-2013 | unemployment (level) | 0.218 | 0.261 |  | -0.042 |  |
| crises | ESP 2007-2013 | unemployment (level, output kept) | 0.218 | 0.261 |  | -0.042 |  |
| crises | ESP 2007-2013 | longUnemployment (level) | 0.474 | 0.484 |  | -0.010 |  |
| crises | ESP 2007-2013 | longUnemployment (level, output kept) | 0.473 | 0.484 |  | -0.011 |  |
| crises | ESP 2007-2013 | gdp (change) | -0.154 | -0.077 |  | -0.078 |  |
| crises | ESP 2007-2013 | gdp (change, output kept) | -0.056 | -0.077 |  | 0.020 |  |
| crises | ESP 2007-2013 | consumption (change) | -0.072 | -0.032 |  | -0.039 |  |
| crises | ESP 2007-2013 | consumption (change, output kept) | -0.030 | -0.032 |  | 0.003 |  |
| crises | ESP 2007-2013 | investment (change) | -0.090 | -0.136 |  | 0.046 |  |
| crises | ESP 2007-2013 | investment (change, output kept) | -0.037 | -0.136 |  | 0.099 |  |
| crises | ESP 2007-2013 | tax (change) | -0.066 | -0.059 |  | -0.007 |  |
| crises | ESP 2007-2013 | tax (change, output kept) | -0.049 | -0.059 |  | 0.011 |  |
| crises | ESP 2007-2013 | publicDebt (change) | 0.301 | 0.566 |  | -0.266 |  |
| crises | ESP 2007-2013 | publicDebt (change, output kept) | 0.271 | 0.566 |  | -0.296 |  |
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
| crises | USA 2007-2009 | investment (change) | -0.013 | -0.040 |  | 0.026 |  |
| crises | USA 2007-2009 | investment (change, output kept) | -0.008 | -0.040 |  | 0.032 |  |
| crises | USA 2007-2009 | tax (change) | -0.012 | -0.044 |  | 0.032 |  |
| crises | USA 2007-2009 | tax (change, output kept) | -0.011 | -0.044 |  | 0.033 |  |
| crises | USA 2007-2009 | publicDebt (change) | 0.009 | 0.200 |  | -0.190 |  |
| crises | USA 2007-2009 | publicDebt (change, output kept) | 0.010 | 0.200 |  | -0.189 |  |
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
| crises | BRA 2014-2016 | consumption (change) | -0.017 | -0.030 |  | 0.014 |  |
| crises | BRA 2014-2016 | consumption (change, output kept) | -0.012 | -0.030 |  | 0.018 |  |
| crises | BRA 2014-2016 | investment (change) | -0.008 |  |  |  |  |
| crises | BRA 2014-2016 | investment (change, output kept) | -0.005 |  |  |  |  |
| crises | BRA 2014-2016 | tax (change) | -0.008 | -0.016 |  | 0.008 |  |
| crises | BRA 2014-2016 | tax (change, output kept) | -0.006 | -0.016 |  | 0.010 |  |
| crises | BRA 2014-2016 | publicDebt (change) | 0.006 | 0.106 |  | -0.100 |  |
| crises | BRA 2014-2016 | publicDebt (change, output kept) | 0.007 | 0.106 |  | -0.099 |  |
| crises | BRA 2014-2016 | gini (change) | 0.002 |  |  |  |  |
| crises | BRA 2014-2016 | gini (change, output kept) | 0.002 |  |  |  |  |
| crises | BRA 2014-2016 | badLoans (change) | 0.006 | 0.008 |  | -0.002 |  |
| crises | BRA 2014-2016 | badLoans (change, output kept) | 0.007 | 0.008 |  | -0.002 |  |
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
| crises | THA 1997-1998 | badLoans (change) | 0.005 |  |  |  |  |
| crises | THA 1997-1998 | badLoans (change, output kept) | 0.005 |  |  |  |  |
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
| crises by missing demand | GRC 2008-2013 | gdp (change, average of the year) | -0.155 | -0.270 |  | 0.115 |  |
| crises by missing demand | GRC 2008-2013 | jobs (change, average of the year) | -0.068 | -0.236 |  | 0.168 |  |
| crises by missing demand | GRC 2008-2013 | pay (change, average of the year) | -0.111 | -0.248 |  | 0.137 |  |
| crises by missing demand | GRC 2008-2013 | profits (change, average of the year) | -0.210 | -0.290 |  | 0.079 |  |
| crises by lost jobs | GRC 2008-2013 | gdp (change, average of the year) | -0.203 | -0.270 |  | 0.067 |  |
| crises by lost jobs | GRC 2008-2013 | jobs (change, average of the year) | -0.217 | -0.236 |  | 0.019 | fitted |
| crises by lost jobs | GRC 2008-2013 | pay (change, average of the year) | -0.285 | -0.248 |  | -0.037 |  |
| crises by lost jobs | GRC 2008-2013 | profits (change, average of the year) | -0.101 | -0.290 |  | 0.189 |  |
| crises by lost jobs by kind of business | GRC 2008-2013 | gdp (change, average of the year) | -0.185 | -0.270 |  | 0.085 |  |
| crises by lost jobs by kind of business | GRC 2008-2013 | jobs (change, average of the year) | -0.217 | -0.236 |  | 0.019 | fitted |
| crises by lost jobs by kind of business | GRC 2008-2013 | pay (change, average of the year) | -0.288 | -0.248 |  | -0.039 |  |
| crises by lost jobs by kind of business | GRC 2008-2013 | profits (change, average of the year) | -0.057 | -0.290 |  | 0.233 |  |
| crises by missing demand | ESP 2007-2013 | gdp (change, average of the year) | -0.052 | -0.077 |  | 0.025 |  |
| crises by missing demand | ESP 2007-2013 | jobs (change, average of the year) | -0.023 | -0.164 |  | 0.141 |  |
| crises by missing demand | ESP 2007-2013 | pay (change, average of the year) | -0.040 | -0.104 |  | 0.065 |  |
| crises by missing demand | ESP 2007-2013 | profits (change, average of the year) | -0.072 | -0.039 |  | -0.033 |  |
| crises by lost jobs | ESP 2007-2013 | gdp (change, average of the year) | -0.146 | -0.077 |  | -0.070 |  |
| crises by lost jobs | ESP 2007-2013 | jobs (change, average of the year) | -0.155 | -0.164 |  | 0.009 | fitted |
| crises by lost jobs | ESP 2007-2013 | pay (change, average of the year) | -0.212 | -0.104 |  | -0.108 |  |
| crises by lost jobs | ESP 2007-2013 | profits (change, average of the year) | -0.039 | -0.039 |  | 0.001 |  |
| crises by lost jobs by kind of business | ESP 2007-2013 | gdp (change, average of the year) | -0.167 | -0.077 |  | -0.090 |  |
| crises by lost jobs by kind of business | ESP 2007-2013 | jobs (change, average of the year) | -0.155 | -0.164 |  | 0.009 | fitted |
| crises by lost jobs by kind of business | ESP 2007-2013 | pay (change, average of the year) | -0.204 | -0.104 |  | -0.100 |  |
| crises by lost jobs by kind of business | ESP 2007-2013 | profits (change, average of the year) | -0.106 | -0.039 |  | -0.067 |  |
| crises by missing demand | USA 2007-2009 | gdp (change, average of the year) | -0.020 | -0.025 |  | 0.004 |  |
| crises by missing demand | USA 2007-2009 | jobs (change, average of the year) | -0.005 | -0.036 |  | 0.031 |  |
| crises by missing demand | USA 2007-2009 | pay (change, average of the year) | -0.007 | -0.040 |  | 0.033 |  |
| crises by missing demand | USA 2007-2009 | profits (change, average of the year) | -0.044 | -0.032 |  | -0.013 |  |
| crises by lost jobs | USA 2007-2009 | gdp (change, average of the year) | -0.019 | -0.025 |  | 0.005 |  |
| crises by lost jobs | USA 2007-2009 | jobs (change, average of the year) | -0.019 | -0.036 |  | 0.017 | fitted |
| crises by lost jobs | USA 2007-2009 | pay (change, average of the year) | -0.028 | -0.040 |  | 0.012 |  |
| crises by lost jobs | USA 2007-2009 | profits (change, average of the year) | -0.004 | -0.032 |  | 0.027 |  |
| crises by lost jobs by kind of business | USA 2007-2009 | gdp (change, average of the year) | -0.039 | -0.025 |  | -0.015 |  |
| crises by lost jobs by kind of business | USA 2007-2009 | jobs (change, average of the year) | -0.019 | -0.036 |  | 0.017 | fitted |
| crises by lost jobs by kind of business | USA 2007-2009 | pay (change, average of the year) | -0.024 | -0.040 |  | 0.016 |  |
| crises by lost jobs by kind of business | USA 2007-2009 | profits (change, average of the year) | -0.061 | -0.032 |  | -0.030 |  |
| crises by missing demand | DEU 2008-2009 | gdp (change, average of the year) | -0.055 | -0.056 |  | 0.001 |  |
| crises by missing demand | DEU 2008-2009 | jobs (change, average of the year) | -0.009 | -0.003 |  | -0.006 |  |
| crises by missing demand | DEU 2008-2009 | pay (change, average of the year) | -0.012 | -0.014 |  | 0.002 |  |
| crises by missing demand | DEU 2008-2009 | profits (change, average of the year) | -0.129 | -0.107 |  | -0.021 |  |
| crises by lost jobs | DEU 2008-2009 | gdp (change, average of the year) | -0.002 | -0.056 |  | 0.054 |  |
| crises by lost jobs | DEU 2008-2009 | jobs (change, average of the year) | -0.002 | -0.003 |  | 0.001 | fitted |
| crises by lost jobs | DEU 2008-2009 | pay (change, average of the year) | -0.002 | -0.014 |  | 0.012 |  |
| crises by lost jobs | DEU 2008-2009 | profits (change, average of the year) | -0.001 | -0.107 |  | 0.107 |  |
| crises by lost jobs by kind of business | DEU 2008-2009 | gdp (change, average of the year) | -0.007 | -0.056 |  | 0.049 |  |
| crises by lost jobs by kind of business | DEU 2008-2009 | jobs (change, average of the year) | -0.002 | -0.003 |  | 0.001 | fitted |
| crises by lost jobs by kind of business | DEU 2008-2009 | pay (change, average of the year) | -0.002 | -0.014 |  | 0.012 |  |
| crises by lost jobs by kind of business | DEU 2008-2009 | profits (change, average of the year) | -0.015 | -0.107 |  | 0.093 |  |
| crises by missing demand | BRA 2014-2016 | gdp (change, average of the year) | -0.018 | -0.067 |  | 0.049 |  |
| crises by missing demand | BRA 2014-2016 | jobs (change, average of the year) | -0.004 | -0.023 |  | 0.019 |  |
| crises by missing demand | BRA 2014-2016 | pay (change, average of the year) | -0.006 | -0.042 |  | 0.036 |  |
| crises by missing demand | BRA 2014-2016 | profits (change, average of the year) | -0.033 | -0.084 |  | 0.052 |  |
| crises by lost jobs | BRA 2014-2016 | gdp (change, average of the year) | -0.014 | -0.067 |  | 0.053 |  |
| crises by lost jobs | BRA 2014-2016 | jobs (change, average of the year) | -0.013 | -0.023 |  | 0.010 | fitted |
| crises by lost jobs | BRA 2014-2016 | pay (change, average of the year) | -0.019 | -0.042 |  | 0.023 |  |
| crises by lost jobs | BRA 2014-2016 | profits (change, average of the year) | -0.007 | -0.084 |  | 0.078 |  |
| crises by lost jobs by kind of business | BRA 2014-2016 | gdp (change, average of the year) | -0.024 | -0.067 |  | 0.043 |  |
| crises by lost jobs by kind of business | BRA 2014-2016 | jobs (change, average of the year) | -0.013 | -0.023 |  | 0.010 | fitted |
| crises by lost jobs by kind of business | BRA 2014-2016 | pay (change, average of the year) | -0.014 | -0.042 |  | 0.028 |  |
| crises by lost jobs by kind of business | BRA 2014-2016 | profits (change, average of the year) | -0.038 | -0.084 |  | 0.046 |  |
| prices | GRC 2008-2016 | prices at the end against the start | 0.082 | 0.059 |  | 0.023 |  |
| prices | ESP 2008-2016 | prices at the end against the start | 0.136 | 0.079 |  | 0.057 |  |
| prices | USA 2007-2012 | prices at the end against the start | 0.099 | 0.107 |  | -0.008 |  |
| prices | JPN 1997-2012 | prices at the end against the start | 0.072 | -0.033 |  | 0.105 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2017, people, points | -1.623 | -2.830 |  | 1.207 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2017, companies, points | -3.652 | -1.320 |  | -2.332 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2017, home loans, points | -1.623 | -0.040 |  | -1.583 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2018, people, points | -3.551 | -3.890 |  | 0.339 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2018, companies, points | -5.588 | -2.450 |  | -3.138 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2018, home loans, points | -3.551 | -0.290 |  | -3.261 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2019, people, points | -5.287 | -4.080 |  | -1.207 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2019, companies, points | -7.477 | -3.190 |  | -4.287 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2019, home loans, points | -5.287 | -0.560 |  | -4.727 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2020, people, points | -7.228 | -8.060 |  | 0.832 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2020, companies, points | -9.763 | -5.850 |  | -3.913 |  |
| running loans, the rule alone | BRA 2016-2020 | rate paid by December 2020, home loans, points | -7.228 | -0.940 |  | -6.288 |  |
| budget cut for good, 1% of GDP | USA | GDP % after 2 years | -1.015 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | USA | GDP % after 5 years | -0.571 |  | -2.1 to -0.6 | 0.029 |  |
| budget cut for good, 1% of GDP | USA | GDP % after 10 years | -0.553 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | USA | unemployment, points after 10 years | 0.080 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 2 years | -1.151 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 5 years | -0.698 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | DEU | GDP % after 10 years | -0.646 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | DEU | unemployment, points after 10 years | 0.221 |  | 0 to 0.1 | 0.121 |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 2 years | -1.164 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 5 years | -0.773 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | ESP | GDP % after 10 years | -0.688 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | ESP | unemployment, points after 10 years | 0.275 |  | 0 to 0.1 | 0.175 |  |
| budget cut for good, 1% of GDP | IND | GDP % after 2 years | -1.149 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | IND | GDP % after 5 years | -0.792 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | IND | GDP % after 10 years | -0.862 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | IND | unemployment, points after 10 years | 0.020 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 2 years | -1.064 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 5 years | -0.657 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | BRA | GDP % after 10 years | -0.630 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | BRA | unemployment, points after 10 years | 0.076 |  | 0 to 0.1 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 2 years | -0.843 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 5 years | -0.724 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | GRC | GDP % after 10 years | -0.647 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | GRC | unemployment, points after 10 years | 0.249 |  | 0 to 0.1 | 0.149 |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 2 years | -0.869 |  | -1.8 to -0.4 | inside |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 5 years | -0.623 |  | -2.1 to -0.6 | inside |  |
| budget cut for good, 1% of GDP | DNK | GDP % after 10 years | -0.554 |  | -3.7 to 0 | inside |  |
| budget cut for good, 1% of GDP | DNK | unemployment, points after 10 years | 0.257 |  | 0 to 0.1 | 0.157 |  |
| exports lost for good, 1% of GDP | USA | GDP % after 2 years | -1.307 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | USA | GDP % after 5 years | -0.346 |  | -2.1 to -0.6 | 0.254 |  |
| exports lost for good, 1% of GDP | USA | GDP % after 10 years | -0.482 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | USA | unemployment, points after 10 years | 0.107 |  | 0 to 0.1 | 0.007 |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 2 years | -1.030 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 5 years | -0.480 |  | -2.1 to -0.6 | 0.120 |  |
| exports lost for good, 1% of GDP | DEU | GDP % after 10 years | -0.493 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | DEU | unemployment, points after 10 years | 0.125 |  | 0 to 0.1 | 0.025 |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 2 years | -1.230 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 5 years | -0.494 |  | -2.1 to -0.6 | 0.106 |  |
| exports lost for good, 1% of GDP | ESP | GDP % after 10 years | -0.528 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | ESP | unemployment, points after 10 years | 0.176 |  | 0 to 0.1 | 0.076 |  |
| exports lost for good, 1% of GDP | IND | GDP % after 2 years | -1.536 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | IND | GDP % after 5 years | -0.302 |  | -2.1 to -0.6 | 0.298 |  |
| exports lost for good, 1% of GDP | IND | GDP % after 10 years | -0.488 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | IND | unemployment, points after 10 years | 0.040 |  | 0 to 0.1 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 2 years | -1.474 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 5 years | -0.310 |  | -2.1 to -0.6 | 0.290 |  |
| exports lost for good, 1% of GDP | BRA | GDP % after 10 years | -0.432 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | BRA | unemployment, points after 10 years | 0.072 |  | 0 to 0.1 | inside |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 2 years | -0.823 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 5 years | -0.526 |  | -2.1 to -0.6 | 0.074 |  |
| exports lost for good, 1% of GDP | GRC | GDP % after 10 years | -0.487 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | GRC | unemployment, points after 10 years | 0.163 |  | 0 to 0.1 | 0.063 |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 2 years | -0.915 |  | -1.8 to -0.4 | inside |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 5 years | -0.586 |  | -2.1 to -0.6 | 0.014 |  |
| exports lost for good, 1% of GDP | DNK | GDP % after 10 years | -0.479 |  | -3.7 to 0 | inside |  |
| exports lost for good, 1% of GDP | DNK | unemployment, points after 10 years | 0.135 |  | 0 to 0.1 | 0.035 |  |

- Ireland 2007-12: no records yet: research has the run, not yet an episode with provenance.
- the central bank raises its rate by a point: no records yet: published estimates to be opened.
- the state's rate per point of debt: no records yet: research-2's study, on main once the interest branch lands.

The crises are scored in [crises.md](crises.md).
