# When a change in home prices reaches tax bills

A house price can fall today while the household still pays on a value fixed years ago. A general revaluation can also leave a bill unchanged if the rate falls or a cap binds. We checked the rules for ordinary homes as of 2 January 2027 using the authorities below. We did not import the 2014 comparison.

| Where | Which rule matters |
| --- | --- |
| [Germany, all 16 states](home_tax_germany.md) | The first new bills in 2025 used 2022 as the reference date. Seven years applies to the federal valuation. Five states use their own methods. |
| [Greece, Spain and Italy](home_tax_south.md) | A change of zone, a municipal notice or a new cadastral classification can matter more than a national timetable. |
| United States, [Alabama–Montana](home_tax_us_a.md) and [Nebraska–Wyoming](home_tax_us_b.md) | Annual assessments, reassessments and physical inspections follow different calendars. The District of Columbia is included. |

## Denmark

The [valuation law, §§5–6 and 87b](https://www.retsinformation.dk/eli/lta/2023/1510/pdf), normally assesses real estate as of 1 January every two years. Ordinary owner-occupied homes fall in even years. Exceptions include large plots of at least two hectares and specified business uses. Changes to a property can also trigger a review.

Delays changed **how** regular valuations were made. For ordinary unchanged homes, 2024 carried forward the 2022 basis with indexation. [Act 615 of 30 June 2026, new §87c](https://www.retsinformation.dk/eli/lta/2026/615/pdf#page=3) also indexes the 2026 assessment from a 2022 price basis. Check interim revisions and changes of property separately. [The tax authority's timetable](https://www.vurderingsportalen.dk/ejerbolig/vurdering/du-faar-flere-vurderinger-de-gaelder-for-forskellige-skatteaar/) pairs the 2022 assessment with 2024 tax, the 2024 assessment with 2025–26, and the 2026 assessment with 2027 advances. Some bills still use provisional values. Final assessments and corrections can arrive in 2027.

## Estonia

[Land Valuation Act §4¹](https://www.riigiteataja.ee/akt/110032022029?leiaKehtiv=) provides for a mass valuation every fourth year. The subject is **land**. The long gap between 2001 and 2022 appears in the [land authority's history](https://maaruum.ee/en/regular-assessment-land). [The 2022 values](https://maaruum.ee/korralise-hindamise-tulemused-2022) first applied on 1 January 2024. The authority [announced results on 30 October 2026](https://maaruum.ee/uudised/eesti-maa-vaartus-44-miljardit-eurot) and [identifies 2028 as the first tax year](https://maaruum.ee/sites/default/files/documents/2026-10/Maa%20v%C3%A4%C3%A4rtused_2026.html). The [explanation of the lag](https://www.maaruum.ee/blogi/maa-korraline-hindamine-ei-tosta-maa-hinda-vaid-moodab-turul-toimunut) gives municipalities 2027 to review the results. Both valuation rounds went ahead.

## Ireland

[Section 13 of the Local Property Tax Act](https://revisedacts.lawreform.ie/eli/2012/act/52/section/13/revised/en/html), as [amended in 2025, §6](https://www.irishstatutebook.ie/eli/2025/act/6/enacted/en/pdf), fixes 1 November 2021 for 2022–25 and 1 November 2025 for 2026–30. The [2027 council allocations](https://assets.gov.ie/static/documents/30247f42/Final_LPT_Allocations_2027.pdf#page=1) explicitly account for the November 2025 revaluation, separately from local choices of rate. For the next five-year period the reference date is 1 November 2030. Keep the valuation date distinct from an annual liability date. A fall during 2027 does not reset a continuing home's market value for 2028 under the ordinary rule.

## Sweden

For small houses the [tax authority's calendar](https://www.skatteverket.se/privat/fastigheterochbostad/fastighetstaxering/deklarerasmahus.4.76a43be412206334b8980001091.html) alternates general and simplified assessments every three years. The 2024 round was simplified, 2027 is general and 2030 is the next simplified round. Changes can trigger a special assessment in between. The [2027 value](https://www.skatteverket.se/privat/fastigheterochbostad/fastighetstaxering/taxeringsvardesmahus.4.515a6be615c637b9aa4153a6.html?q=sm%C3%A5hus) targets 75% of likely market value in the area, using sales from 2023–25 brought to the 2025 price level. An unchanged house can also remain above the [municipal charge ceiling](https://www.skatteverket.se/privat/fastigheterochbostad/fastighetsavgiftochfastighetsskatt.4.69ef368911e1304a625800013531.html) after a decline. Apartment buildings have their own schedule.

## What the simulation currently does

[Ordinary receipts](../../src/engine/model/taxation.ts) move with the house-price change on the full property-revenue base. In the [optional housing calculation](../../src/engine/model/homeMarket.ts), a fixed assessment gives zero change. Current value applies the price change to the smaller of baseline property receipts and home tax as a share of GDP times GDP. [State revenue](../../src/engine/model/parts/state.ts) substitutes that response and [household demand](../../src/engine/model/demand.ts) uses the same optional change with the opposite sign and a spending fraction.

For baseline property receipts of 100, a home share worth 60 and a price fall of 10%, those three revenue changes are −10, zero and −6. None represents a national statutory calendar. The ordinary run leaves household spending alone, and the optional rules pass a part of the saving on. [Tax on homes and its dates](../model/home-tax.md) describes the optional dated calculation and its records. The [country register](housing_register.md) has tax relative to GDP for 101 of 180 simulations and relative to value for 32. Neither figure provides dates. To calculate a dated effect, keep valuation basis, reference date, notification, first bill, rate, cap and local coverage together.
