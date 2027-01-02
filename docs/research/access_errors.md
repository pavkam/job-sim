# Sites with unreadable rules

[Access review, 1–2 January 2027](source_access.md). The number is the HTTP status for the policy file. A dash means no usable response. None of these is an explicit refusal in a rules file.

Paths are the addresses at issue. Source IDs identify the sources on those paths. History counts past observations. Checks include every comparison of a current fact against a source on this site, even when the comparison has expired. Each estimate of an effect counts as one row per site it cites. The [summary](source_access.md) counts each row once across sites and also gives the number of distinct effects. See [the next steps](source_routes.md) for what to do with each group. Zeroes can hide a [separate file host](source_access.md#files-on-a-different-site).

The 250 rows citing `www.bls.gov` cover ten effects across groups of workers. The six citing `www.imf.org` cover four effects. One row cites both `data.imf.org` and `data.worldbank.org`. The 276 entries in the last numeric column therefore cover 275 rows and 33 distinct effects.

| Site | Rule | Paths | Source IDs | Facts | History | Checks | Effect rows | Group |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| api.imf.org | 502 | 45 | 30 | 19889 | 131 | 8507 | 2 | Fund |
| argaamplus.s3.amazonaws.com | 403 | 1 | 1 | 0 | 0 | 1 | 0 | Records |
| bofip.impots.gouv.fr | – | 1 | 1 | 2 | 0 | 0 | 0 | Records |
| bulks-faostat.fao.org | 403 | 1 | 0 | 0 | 0 | 0 | 0 | Farms |
| cdn.bancentral.gov.do | 400 | 1 | 1 | 1 | 0 | 0 | 0 | Small |
| cdn.eccb-centralbank.org | 403 | 1 | 1 | 12 | 0 | 0 | 0 | Unions |
| content.futurefund.gov.au | 403 | 1 | 1 | 1 | 0 | 0 | 0 | Small |
| data.imf.org | 403 | 3 | 4 | 988 | 0 | 104 | 3 | Fund |
| data.worldbank.org | 403 | 31 | 34 | 4806 | 161 | 2675 | 8 | Service |
| datafiles.chinhphu.vn | 403 | 1 | 1 | 4 | 0 | 0 | 0 | Laws |
| des.delhi.gov.in | 403 | 1 | 1 | 1 | 0 | 0 | 0 | Small |
| download.bls.gov | 403 | 1 | 1 | 1800 | 0 | 10 | 4 | Labour |
| eur-lex.europa.eu | 202 | 1 | 1 | 25 | 0 | 0 | 0 | Unions |
| fred.stlouisfed.org | – | 2 | 2 | 0 | 0 | 0 | 0 | Records |
| ilostat.ilo.org | 403 | 1 | 21 | 23075 | 43 | 6883 | 2 | Service |
| isomer-user-content.by.gov.sg | 403 | 1 | 1 | 1 | 0 | 0 | 0 | Small |
| rc.majlis.ir | – | 1 | 1 | 4 | 0 | 0 | 0 | Laws |
| red-files-public.s3.amazonaws.com | 403 | 1 | 1 | 0 | 0 | 0 | 1 | Papers |
| s3.amazonaws.com | 403 | 2 | 2 | 3 | 0 | 0 | 0 | Laws |
| statdb.mol.gov.tw | – | 1 | 1 | 0 | 0 | 8 | 0 | Records |
| subsitio.bcu.gub.uy | – | 2 | 1 | 1 | 0 | 0 | 0 | Records |
| www.agenziaentrate.gov.it | 403 | 1 | 1 | 2 | 0 | 0 | 0 | Laws |
| www.bankofcanada.ca | 403 | 1 | 1 | 1 | 0 | 0 | 0 | Small |
| www.bct.gov.tn | 500 | 1 | 1 | 2 | 0 | 0 | 0 | Small |
| www.bcu.gub.uy | – | 1 | 1 | 1 | 0 | 0 | 0 | Records |
| www.bls.gov | 403 | 10 | 10 | 344 | 0 | 144 | 250 | Labour |
| www.cbm.gov.mm | 503 | 1 | 1 | 2 | 0 | 0 | 0 | Small |
| www.gov.pl | – | 1 | 1 | 1 | 0 | 0 | 0 | Records |
| www.ieom.fr | 503 | 1 | 1 | 2 | 0 | 0 | 0 | Records |
| www.imf.org | 403 | 10 | 9 | 563 | 0 | 166 | 6 | Fund |
| www.kic.kr | – | 1 | 1 | 1 | 0 | 0 | 0 | Small |
| www.legislation.gov.uk | 503 | 5 | 5 | 256 | 0 | 0 | 0 | Records |
| www.ndrc.gov.cn | 403 | 1 | 1 | 0 | 0 | 0 | 0 | Records |
| www.regjeringen.no | 403 | 1 | 1 | 1 | 0 | 0 | 0 | Small |
| www.sbp.org.pk | 403 | 1 | 1 | 2 | 0 | 0 | 0 | Small |
