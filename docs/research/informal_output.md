# What informal work adds to output

The lead's question: what do people who fall back on informal work add to output?

## What was found

- **Output per worker.** The World Bank (The Long Shadow of Informality, 2022): "The average informal firm in emerging market and developing economies is only one-quarter as productive as the average firm operating in the formal sector." La Porta and Shleifer (2014), from World Bank firm surveys: informal firms add 20% of the value per employee of formal firms, from 1% in Congo to 70% in Cape Verde. The surveys leave out street sellers, who make even less. Our own check is the World Bank's "about a third of GDP and 70 percent of employment", which gives 0.21. `informal_output_per_worker` 0.25 (0.2 to 0.7). We found no split by country group, only the spread across countries.
- **How much GDP counts.** National accounts are meant to count informal work, and many add estimates for it. Yet the World Bank gives the informal sector as a third of GDP in percent of *official* GDP, so part of it is outside. We found no number by country. `informal_output_in_gdp` 0.5 (0 to 1) is our judgement, marked low.
- **What a newcomer adds.** In Brazil, 1% more informal workers lowered informal earnings per worker by 0.85% (Dix-Carneiro and Kovak 2019, the source of `informal_pay_crowding`). So all informal earnings rose only 0.15%: newcomers mostly share what was there. Ten years on that fall had gone, so in the long run a newcomer adds nearly a whole worker. La Porta and Shleifer: "the informal economy is largely disconnected from the formal economy". `informal_entry_added_output` 0.15 (0 to 1), lag 60 months.

## How they fit together

A newcomer adds `informal_entry_added_output` × `informal_output_per_worker` of a formal worker's output, and GDP shows `informal_output_in_gdp` of that. With the defaults, that is 0.15 × 0.25 × 0.5 ≈ 2% of a formal job. The model's rule today, that informal workers "add nothing to what is produced: they share what customers already spend", is close to this in the first years. The pay crowding is the same finding, so don't count it twice.
