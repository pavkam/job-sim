# A price for each kind of business that buyers see

2026-12-31, a design. Nothing of it is in a run. It stands as [functions of their own](../../src/engine/model/buysByPrice.ts) with their [equations](equations.md#prices-by-kind). Task 1267. It belongs with [closing](closing.md), [pay by kind](pay-by-kind.md) and [prices](money.md#prices).

**In short.** The engine already works out what each thing costs to make. But only the average of all prices moves what people buy. So when carers earn less, care gets cheaper and nobody buys more of it. Here buyers see each price. What people cut first when they have less is also what they give up first when it gets dearer. The first is measured for each kind of purchase, and what links the two is a number that the engine has already. One point is new and open: how much dearer things get where places close ([two ends](#how-a-cost-reaches-the-price)).

## The rule for households

A household has money $M$ for all but rent and buys the kinds $i$. At the start $w_i$ is the part of $M$ that goes to kind $i$, and $\eta_i$ by how many per cent it buys more of $i$ with 1% more money (`spending_cut_food_home_lower` and the others, for the poorer and the richer half). $p_i$ is the price against the start. It buys, against the start:

$$
x_i = (\mu\,p_i)^{-\varepsilon\,\eta_i}, \qquad \sum_i w_i\,p_i\,x_i = M
$$

with $M$ the money against the start too.

- **$\mu$ isn't chosen.** It is what one more dollar is worth to the household. There is one value at which the money is spent, no more and no less, since everything is bought less when $\mu$ rises. So nothing is bought that nobody pays for.
- **Less money, same prices:** $\mu$ rises, and extras go first, each by its $\eta_i$. That is what the engine does today, and the answer holds no $\varepsilon$.
- **$\varepsilon$** is how readily people move spending from what gets dearer to what gets cheaper. It is the number of [the page on the rate](rate.md), where it moves spending from one year to another: 0.35, from 0.06 to 0.8.

**Why one number is enough.** Take a household that values each kind of purchase for itself: a meal out is worth as much to it whatever its power bill is. It buys of each kind until the last dollar brings the same everywhere, $\mu$. That is the formula above, for large changes as well as small ones. What is easy to do without, one does without for either reason, less money or a higher price. If it also values each year for itself, $\varepsilon$ is the same number that moves spending between years.

**That is an assumption, and a strong one.** Things that replace each other, such as food at home and eating out, are linked more closely in life than here. So the rule moves too little between those two. How people really answer to prices is read by research and held against this. It sets no number.

**Rent stays out.** A home is there whoever lives in it, and rents have [their own rule](equations.md#rents).

## The other buyers

| Who | What they do when one kind gets dearer | From |
| --- | --- | --- |
| Companies | Need as much of it for each thing they make. They pay more and pass it on | accounts (`sector_inputs`). A simplification: they too can switch, slowly |
| The state | Has its budget. Dearer care is less care, unless the budget grows ([state answers](state-answers.md)) | theory |
| Buyers abroad | As today, by prices here against there | there |

## The price

**1. While there is room, the price is what one more customer costs, and a margin.**

$$
p_i = v_i\,k_i + (1 - v_i)\,P\,\Big(\frac{n_i^0}{n_i}\Big)^{\kappa}
$$

$v_i$ is the part of a dollar of sales that follows customers, $k_i$ what that costs now, $P$ the average of all prices, and $n_i$ the open places ([closing](closing.md)), all against the start. What it costs is today's sum through all suppliers, now for each kind of purchase and not for four lines. See [how a cost reaches the price](#how-a-cost-reaches-the-price) for why the rest isn't in it, and for $\kappa$.

**2. Where no more can be made, the price rises until buyers want just what there is.** Today what is short is shared out among all, at the old price. With the new rule nobody is sent away. What buyers pay more is profit of those who sell it, and that makes new places pay.

**This end can run away.** What people hardly give up gets very dear when a little is missing. By [the budgets of the United States](../../scripts/docs/price_by_kind_trial.mjs), if 2% of the energy is missing, its price rises by 21% at $\varepsilon$ 0.8, 49% at 0.35 and 183% at 0.06. With 5% less food at home it is 18, 36 and 89%, with 5% less eating out 5, 10 and 32%. No country has that for long with goods that come from abroad as well. So for what can be traded the price stops at the one of the world, and the rule holds in full only for what has to be made on the spot. *Until trade by kind is in the same step, no upper end of a shortage is shown.*

**3. Below cost.** A seller with an empty shop may sell below full cost for a while, as long as the running costs come in. How often they do depends on how many sellers there are close by, and we don't know that. So it has two ends: *never*, and *as far as running costs*, $v + s$ of the closing rule. The slope that today lowers all prices alike when goods stay unsold (`phillips_slope`) stays for the whole and isn't counted twice: at the second end it goes.

### How a cost reaches the price

**What follows each customer goes in at once, dollar for dollar.** Food for one more meal, the hours of one more carer.

**Rent and the smallest staff don't.** One more customer costs none of either, so nobody gains by asking for more because the rent went up: the customers would go next door. They decide how many places can live. Dearer rent closes places, and only then can the price move. Today's sum passes on every cost at once. Together with closing that would count it twice, and it would undo closing: if the rent were in the price, no place would ever close because of it.

**How much fewer places raise the price has two ends, both from theory:**

- **$\kappa = 0$, all rivals are alike**, and there are many. One less changes nothing for the others' prices.
- **$\kappa = 1$, people go to the nearest.** With half as many places the next one is twice as far, so each can ask for twice the margin. That fits a child care centre or a village shop better than a software company.

[The trial](../../scripts/docs/fixed_costs_trial.mjs), one kind of business with invented numbers, customers as given. After 1, 2 and 50 years, %:

| | If all costs went straight into the price | Price, $\kappa = 0$ | Places | Price, $\kappa = 1$ | Places |
| --- | --- | --- | --- | --- | --- |
| What follows customers 10% dearer | 2 | 2, 2, 2 | 0, 0, 0 | 2, 2, 2 | 0, 0, 0 |
| Smallest staff 10% cheaper | −5.5 | 0, 0, 0 | 7, 8, 8 | −3, −3, −3 | 4, 4, 4 |
| Rent 20% dearer | 3 | 0, 0, 0 | −4, −4, −4 | 2, 2, 2 | −2, −2, −2 |
| 10% fewer customers | 0 | 0, 0, 0 | −7, −8, −10 | 3, 3, 4 | −3, −4, −5 |

- **Where people go to the nearest, about half of a lasting cost reaches the price, and half as many places close.** That comes out. Nobody put in the half.
- **So lower pay makes care less cheap than today's sum says.** The part of the staff that every place needs opens more places instead, and those need staff again.
- **Fewer customers can make a thing dearer.** It sounds wrong and is the same rule: the places that are left have fewer rivals. Whether prices do that in a slump is a test held apart (below).

**Buyers answer that price, and it goes round.** Fewer customers, fewer places, a higher price, fewer customers. At $\kappa = 1$ a small loss of places grows by $1/(1 - \tfrac12 e\,(1-v))$, with $e = \varepsilon\,\eta$ the answer of the buyers. For the same business and 10% fewer customers in the end, %:

| Buyers take less for each 1% dearer | Price | Places | Customers |
| --- | --- | --- | --- |
| 0 (customers as given) | 4 | −5 | −10 |
| 0.35% | 5 | −6 | −12 |
| 0.8% | 7 | −8 | −14 |
| 1.25%, the most that its margin allows | 9 | −10 | −19 |
| 2.4% | no end | all close | all gone |

### What the margin says about buyers

**The last row can't be true, and the accounts say so.** Each seller's own customers answer at least as strongly as all buyers together. If they answered by more than $1/(1-v)$, even a seller without any rival would earn more by asking less. Then the price of the start wouldn't be what it is. So

$$
\varepsilon\,\eta_i \le \frac{1}{1 - v_i}
$$

and within that the round at most doubles a small loss. [By the American accounts](../../scripts/docs/margin_limit_trial.mjs) $\varepsilon$ up to 0.8 fits all seven purchases tried where most costs follow sales. Where most costs run on it fits all but travel, where 0.59 is the most. Restaurants with service then allow 0.93, care 0.85. Whoever ties this in cuts $\varepsilon$ there and says so.

## What the trial shows

[Households of the United States](../../scripts/docs/price_by_kind_trial.mjs), ten tenths of income, ten kinds. What all of them together buy, % against the start, with $\varepsilon$ 0.06, **0.35** and 0.8:

| One price moves | What is bought of it | Of the rest |
| --- | --- | --- |
| Care 10% cheaper | 1, **6**, 15 | 0 |
| Eating out 10% dearer | −2, **−5**, −10 | travel −1, −1, 0 |
| Food at home 10% dearer | −1, **−2**, −3 | eating out −2, −1, −1; travel −2 |
| Leisure 30% cheaper | 3, **15**, 36 | 0 to 1 |
| All 10% cheaper | food 4, care 19 | the same at every $\varepsilon$ |

- **Cheaper care is bought more, but by less than it got cheaper**, except at the upper end. So in the middle people spend less money on care, and carers together lose.
- **Dearer food is paid with other things.** People eat nearly as much and cut meals out and trips.
- **What machines make cheap doesn't bring the jobs back by itself.** With $\varepsilon\,\eta_i$ below 1, a kind that gets cheaper sells more, but takes in less money. What people save goes to other kinds. That is why the freed money matters, and the rule follows it to the last cent.

## What the visitor sees

One sentence where a price moved a lot: "Care got 8% cheaper, because more people look for work in it. People buy 1 to 12% more of it." A band, no line, as for pay. How much cheaper it gets has two ends as well, by how many places there are and how alike they are, so the band covers both.

## Proofs to write first

1. **PB1.** All prices times two and all money times two: nothing changes. Identity.
2. **PB2.** The money is spent, no more and no less, for each household and any prices. Identity.
3. **PB3.** If all prices move alike, $\varepsilon$ plays no part, and the run is today's. Identity.
4. **PB4.** What gets dearer is never bought more, with the household paid back for the loss. Theory.
5. **PB5.** Care that gets cheaper moves food as much as food that gets cheaper moves care, dollar for dollar and paid back. Theory: it holds for everybody who takes the best they can afford.
6. **PB6.** No other basket that costs the same is better for that household. Tried by moving a dollar between any two kinds.
7. **PB7.** Where goods are short, buyers want just what is made, and each dollar paid more is in the profits of who sold it. Identity.
8. **PB8.** With room to spare and $\kappa = 0$, fewer customers move no price while nobody sells below cost. Where they do, no place sells below $v + s$.
9. **PB9.** Splitting a kind into two equal ones changes nothing.
10. **PB10.** Without a shock no price moves, and with the switch off the run is today's to the last bit.
11. **PB11.** Rent and the smallest staff move no price in a month in which no place shuts, closes or opens.
12. **PB12.** In the end, with $\kappa = 1$ and customers as given, places go by the square root of customers over fixed costs. With $\kappa = 0$ they go by customers over fixed costs. Consequence.
13. **PB13.** No answer of buyers is stronger than the margin allows, and within that a small loss of places at most doubles.

For the functions alone PB11 and the second half of PB7 are open: whether each dollar paid more is in the books of who sold it shows only in a run.

## Tests held apart

- **Care that gets 10% dearer.** People buy 4% less of care at home in one French district, and 1.4% less in the Netherlands, 2.6% after a year ([what was read](../research/care_work.md)). The rule says 1.1, **5.4** and 11.7% less. So both studies lie between the ends, and both nearer to the lower one: the middle is too ready. *One reason it can be:* old people in need of help have less choice than the average buyer of care, and the rule doesn't know need yet (1268).
- **Food at home against restaurants in a slump.** Restaurants cost mostly pay, food mostly what is traded in the world. The rule expects restaurants to lose more customers and not to get cheaper.
- **Towns with fewer rivals.** With half as many places on the same ground, the margin is twice as high at $\kappa = 1$ and the same at 0. Prices in small and large towns say where between the two a kind of business lies.
- **How people answer to prices, kind by kind**, from studies. The rule says $\varepsilon\,\eta_i$: twice as much for eating out as for everyday goods, hardly anything for energy.

The last three are neither passed nor failed: the numbers aren't there yet.

## What is left out

- **Cheap and dear of the same kind.** People go from the restaurant to the snack bar when they have less ([tiers](spending.md)). By price they don't, here.
- **Time.** People answer at once. In life it takes months, most of all for energy.
- **World prices** of food, oil and metals (878, 926).
- **Choice.** Where places close, people also lose the one they liked best. Only the price counts here.
