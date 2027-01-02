# Which data can we read again?

On 1 January 2027 the project checked 1,611 web addresses at 548 sites. The [download rules](../../scripts/data/lib/download.mjs) stopped 164 paths on 54 sites. Another 45 paths on 22 sites need review. The other 1,402 paths cleared this first test. That tells us nothing yet about permission to reuse a table or whether the data themselves will load.

| Result | Sites | Paths | Source IDs | Facts | Historical observations | Fact checks | Effects |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Matching rule](access_rules.md) | 19 | 28 | 21 | 131 | 0 | 3 | 28 |
| [Policy unavailable](access_errors.md) | 35 | 136 | 142 | 51,791 | 335 | 18,498 | 33 |
| [HTML instead of rules](access_html.md) | 22 | 45 | 38 | 1,703 | 0 | 2,152 | 2 |
| Total requiring attention | 76 | 209 | 201 | 53,625 | 335 | 20,653 | 63 |

Read the counts by column. A fact and its check can appear separately. The same file may support many figures. The 63 distinct effects cite an affected source, which can be a paper used to test a rule. The 201 affected source IDs also appear in 201 checks of historical observations (100 IMF, 76 World Bank, 13 St Louis Fed, 8 BEA and 4 BLS), seven links between effects and zero published error ranges.

Of the 53,625 directly cited facts, [25,045 lack a current check by a second person](check_register.md). This includes 15,842 on the three IMF sites, 8,355 on the ILO and World Bank pages and 403 on BLS sites. These cases are already in the review backlog. Many of the other records have a comparison already but could still be hard to renew.

## What was counted

We took all 1,330 web entries in the [source list](../../model/sources.ts) and literal web addresses in 401 tracked scripts, excluding tests, declarations, fixtures and local or example addresses. We kept query strings, stripped fragments, counted repeated links once and tested each visible prefix up to the first substitution. Links assembled entirely at run time, subsequent redirects and older downloads can escape this count. We joined each affected source ID to its current records. The [routes](source_routes.md) explain what to do next.

The check requested policy files only, using the project's 24-hour cache. A 404 or 410 means no rules file here. Other errors leave access unknown under our stricter reading of [RFC 9309, section 2.3.1](https://www.rfc-editor.org/rfc/rfc9309.html). Retrying all 13 network and server failures left their status unchanged. A 200 response beginning with HTML also needs a check. A matching rule for either of the agents checked by the project stops the request. We do not use a copy to get around a refusal.

## Files on a different site

| Download site | What the source link misses |
| --- | --- |
| dataverse.nl | Penn World Table 11.0, 360 facts and 35 comparisons. Version 10.01, 132 labour-share comparisons. World Input-Output Database, 812 facts and 10,384 comparisons. |
| bulks-faostat.fao.org | Farm capital per worker in 175 places. Own use of crops in 29. Rural surveys supply 25 comparisons. |
| data.ssb.no | Statistics Norway tables 08101 and 10746, three loan facts. Table 08115, two comparisons. |
| www.ecfr.gov | One US residence rule. The renderer path is blocked. The cited reading page passes the policy check. |
| www.insee.fr | Two 2025 French employment survey files used in a separate occupational comparison. No current fact directly cites either file. |

Conversely, many World Bank and ILO records link to explanatory pages while their numbers come from separate data services. Counting every blocked citation as a lost observation would greatly overstate the loss.
