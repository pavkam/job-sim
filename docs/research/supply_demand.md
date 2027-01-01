# Supply and demand: what the engine has and what it lacks

2026-12-30. The user asked that the engine knows supply and demand, for work and for goods and services, and covers all the bases. This page holds the engine as [the docs](../model/map.md) describe it on this day against what theory asks for. It is a list for the design. No rule is proposed in full here. The marks are the map's: *proven*, *assumed*, *wrong* or *missing*. Where the map has the same row, we took its mark. The others are our own judgement. The open work for each stands in the map.

**In short.** The engine knows its buyers well, its sellers partly, and hardly has a price that brings the two together. One rule stands behind most of the gaps: *what nobody buys is simply not made*. No kind of business gets cheaper than another, no kind of work draws people from another by paying more, and nobody opens or closes. Three things would mend most of it: places that open and close, pay for each kind of work, and a price for each kind of business.

## The five questions, for goods and services

A market has buyers, sellers, a price, a speed, and something that happens to what is left over.

| Question | What theory asks for | The engine today | Mark |
| --- | --- | --- | --- |
| **Who wants it?** | Households by income, companies as input, the state, investors, buyers abroad | All five ([companies](../model/companies.md), [spending](../model/spending.md)). Which business loses when households cut follows measured budgets, by income | assumed |
| | How many need it: children for child care, old people for elder care, the sick for doctors | Nothing. Care follows income and the state's budget | missing |
| | A cheaper kind draws buyers from a dearer one | Only between countries. Cheap and dear restaurants trade places by how much people spend, not by price | missing |
| | More buyers when the price falls | For all goods together, since pay buys more. Not by kind | missing |
| **Who makes it?** | A place opens if it expects to earn more than it costs | Never. [Designed](../model/workplaces.md) | missing |
| | A place shuts if it doesn't earn its running costs, and closes at the end of the lease or the money | Not in the run yet. [The rule](../model/closing.md) is written and proved apart | missing |
| | People who work for themselves start, also because no job is there | They lose work like employees ([own_business.md](own_business.md)) | missing |
| | What it can make at most with its people and machines | Up to what they can make | proven |
| | What it can make when a supplier doesn't deliver | We found nothing that stops it | missing |
| **Which price?** | Costs of the next unit plus what competition allows | Costs through all suppliers, in four lines on the screen. Only the average moves what people buy | assumed |
| | Falls where too much is offered, also below full cost for a while | One slope for all kinds, measured on people out of work and not on goods | assumed |
| | Rises where something is short | Only where companies make more than their people usually could. What is asked for and can't be made raises no price yet ([money](../model/money.md)) | missing |
| | A price set by the state or by law: care, schools, medicine, rents | Rents by the law of the country. Others not | missing |
| **How fast?** | Bread within days, restaurants within months, homes within years | One speed for all kinds | assumed |
| **What is left over?** | Goods go on sale or into store. A seat, an hour of care or a hotel night is lost | It isn't made, at once | missing |

For each kind of business apart, see [demand_by_kind.md](demand_by_kind.md).

## The market for work

| Question | What theory asks for | The engine today | Mark |
| --- | --- | --- | --- |
| **Who lets people go?** | A company keeps a person while they bring in more than they cost | A line on sales | wrong |
| **Who hires?** | The same rule, when pay falls or sales rise | So many jobs for each point of lower pay | assumed |
| **Who can do it?** | People with the training, and those who can get it in time | Eight groups. Doctors, teachers, home carers, police and soldiers are one | wrong |
| **Who moves?** | People without work, and people *in* work who can earn more elsewhere | Only people without work | missing |
| **Which pay?** | The one at which those who want the job and can do it meet the places | Pay follows the share out of work among those who look in that group, −0.1 | assumed |
| **What stops it falling?** | Minimum pay, contracts, pay set by the state | Few cuts in money (`pay_never_cut`). No minimum pay by law, no pay set by the state | missing |
| **What does lower pay do?** | More care is bought, and carers spend less | Carers spend less, and all kinds hire more by one number. No kind gets cheaper to buy by itself | missing |

[The evidence on care](care_work.md) covers hiring, pay and out-of-pocket prices. Separate checks compare [how purchases change when prices rise](food_prices.md) and [what nearby competitors do to prices](local_prices.md).

## The whole economy: markets and decisions that are nowhere

- **Shops and offices to let.** Empty offices exist as a line of ours that makes loans fail. But no rent for them falls, and no next one starts cheaper. Without it nobody opens where many have closed.
- **Trade credit.** A company that fails doesn't pay its suppliers. That is how one closing causes the next.
- **Stocks of goods.** A factory first sells from store and cuts later. This makes the first months of a slump sharper in factories than in shops.
- **Hours.** People can work less before anybody is let go. In the engine only as an answer that the visitor picks.
- **Training.** It has a price, takes months or years, and schools have only so many places.
- **Companies that buy each other.** Of US owners who had stopped, 17% had sold in 2012 and 26% in 2017 ([closing_reasons.md](closing_reasons.md)). Then the place goes on.
- **Having children, moving away, coming in.** People don't react to a slump in number. For a run of five years this matters little, for twenty it does.

Already on the open list of the map and not repeated here: loans, banks, the central bank, oil and food, income from abroad.

## What to do first

By how much depends on it, and by what is ready. The order is our judgement.

1. **Places that open and close,** with their fixed costs. The design is done and most facts are here. It alone gives the user's child care centre.
2. **Pay by kind of work,** at least care apart from doctors, teachers and police.
3. **A price for each kind of business.** Its costs are already worked out. What is missing is that buyers see it, and one number: how easily they put one kind in place of another.
4. **Need by age,** for care, schools and doctors. The number of people by age is in the tables for 218 countries (`population_by_age`).
5. **Offices to let and trade credit,** once places close.

## How to test it

Each has a case in which it can fail. For 1: closings by kind in 2009 and 2020, which no rule has seen. For 2, reserve a different geography or later period. The [US state comparison](care_states.md) has already been used to check the idea. It measures earnings among stable new hires and cannot identify the hourly wage offered to unsuccessful applicants. For 3: prices of restaurants against food at home in a slump. For 4: care jobs in countries that age fast against others.

## What this page can't say

- It reads the docs, not every line of the code. Where they differ the code is right.
- *Missing* doesn't mean that it matters. Only a trial with and without shows that.
