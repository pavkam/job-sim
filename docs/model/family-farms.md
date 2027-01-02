# What family farms produce, in four different numbers

Open **Business** and expand **How much do family farms produce?** to see the available comparisons for the country on screen. Each figure links to its source. In the survey comparison the two totals have to agree in each year. The figures leave the current run unchanged.

The farm rule needs to know how much of all farm output comes from households that work with their own hands. Nobody measures exactly that. Four numbers sound like it:

| | Greece | Italy | What it counts |
| --- | ---: | ---: | --- |
| People who work on their own or help the family | 79.3% | 25.3% | heads, with forestry and fishing |
| Output, if everybody produced the same | 79.3% | 25.3% | what the rule takes unless told otherwise |
| Output of farms where only the family works | 13.4% | 47.7% | Eurostat, 2023, farms above its threshold |
| Output of farms that a person or family owns | another record | another record | they can hire as many as they like |

**Heads are not output.** In Greece many people work on tiny farms. **Owning is not working alone.** In France 44.6% of output comes from farms in family hands and 3.45% from those without any other worker.

## A scenario, never a default

[farmScenarios](../../src/engine/model/familyFarms.ts) offers the third number to the farm rule, marked as our estimate. No run takes it by itself. It is not the same as the output of the households in the rule:

- It measures **standard output**: hectares and animals times usual prices, of 2015 to 2019 for the survey of 2020 and of 2018 to 2022 for that of 2023. It is no harvest, no sale and no income.
- Small farms below the threshold of the survey are left out.

Two years are two examples of how much depends on the survey. Italy has 25.6% in 2020 and 47.7% in 2023, Austria 30.0% and 17.6%. **That is no range of what is likely**, and only years that hold are shown.

## Which countries hold

A year holds if the four groups of farms add up to the total, and the total is the same in the table by legal form.

- **24 countries** hold for 2023, and 15 of them for 2020 too.
- **Ireland, Spain and Sweden** have two different totals for 2023 (20.4%, 0.3% and −0.3% apart). Nobody knows why, so they give no scenario.
- **Cyprus, Iceland and Luxembourg** hold for 2020 only: later cells are hidden or not there. They are shown as another year. We never work a hidden cell out from the others.
- **Everywhere else** there is no such survey, and no country lends its number to another.

**Ethiopia** shows what the default does. 98.20% of its farm workers are on their own or help the family, and so the rule gives them 98.20% of the output. That is an assumption. If the other 1.80% produced 74% of it, each would produce 155 times as much. The [research note](../research/farm_output.md) has all numbers and how a survey there could answer it.
