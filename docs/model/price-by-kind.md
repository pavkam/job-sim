# A price for each kind of business that buyers see

2026-12-31, a design. Nothing of it is in a run. Task 1267. It belongs with [closing](closing.md), [pay by kind](pay-by-kind.md) and [prices](money.md#prices).

**In short.** The engine already works out what each thing costs to make. But only the average of all prices moves what people buy. So when carers earn less, care gets cheaper and nobody buys more of it. Here buyers see each price. It takes no new number: what people cut first when they have less is also what they give up first when it gets dearer. The first is measured for each kind of purchase, and what links the two is a number that the engine has already.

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

**1. While there is room, the price follows costs.** A seller whose buyers all answer alike adds the same part to what one more costs, in good times and bad. So with fewer customers the price stays and places close ([closing](closing.md)). What it costs is today's sum through all suppliers, now for each kind of purchase and not for four lines.

**2. Where no more can be made, the price rises until buyers want just what there is.** Today what is short is shared out among all, at the old price. With the new rule nobody is sent away. What buyers pay more is profit of those who sell it, and that makes new places pay.

**3. Below cost.** A seller with an empty shop may sell below full cost for a while, as long as the running costs come in. How often they do depends on how many sellers there are close by, and we don't know that. So it has two ends: *never*, and *as far as running costs*, $v + s$ of the closing rule. The slope that today lowers all prices alike when goods stay unsold (`phillips_slope`) stays for the whole and isn't counted twice: at the second end it goes.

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

One sentence where a price moved a lot: "Care got 8% cheaper, because more people look for work in it. People buy 1 to 12% more of it." A band, no line, as for pay.

## Proofs to write first

1. **PB1.** All prices times two and all money times two: nothing changes. Identity.
2. **PB2.** The money is spent, no more and no less, for each household and any prices. Identity.
3. **PB3.** If all prices move alike, $\varepsilon$ plays no part, and the run is today's. Identity.
4. **PB4.** What gets dearer is never bought more, with the household paid back for the loss. Theory.
5. **PB5.** Care that gets cheaper moves food as much as food that gets cheaper moves care, dollar for dollar and paid back. Theory: it holds for everybody who takes the best they can afford.
6. **PB6.** No other basket that costs the same is better for that household. Tried by moving a dollar between any two kinds.
7. **PB7.** Where goods are short, buyers want just what is made, and each dollar paid more is in the profits of who sold it. Identity.
8. **PB8.** With room to spare, fewer customers move no price at the first end. At the second no place sells below $v + s$.
9. **PB9.** Splitting a kind into two equal ones changes nothing.
10. **PB10.** Without a shock no price moves, and with the switch off the run is today's to the last bit.

## Tests held apart

- **Care that gets 10% dearer.** People buy 4% less of care at home in one French district, and 1.4% less in the Netherlands, 2.6% after a year ([what was read](../research/care_work.md)). The rule says 1.1, **5.4** and 11.7% less. So both studies lie between the ends, and both nearer to the lower one: the middle is too ready. *One reason it can be:* old people in need of help have less choice than the average buyer of care, and the rule doesn't know need yet (1268).
- **Food at home against restaurants in a slump.** Restaurants cost mostly pay, food mostly what is traded in the world. The rule expects restaurants to lose more customers and not to get cheaper.
- **How people answer to prices, kind by kind**, from studies. The rule says $\varepsilon\,\eta_i$: twice as much for eating out as for everyday goods, hardly anything for energy.

The last two are neither passed nor failed: the numbers aren't there yet (research has the task).

## What is left out

- **Cheap and dear of the same kind.** People go from the restaurant to the snack bar when they have less ([tiers](spending.md)). By price they don't, here.
- **Time.** People answer at once. In life it takes months, most of all for energy.
- **World prices** of food, oil and metals (878, 926).
- **Fixed costs in the price.** When only rent or the smallest staff gets cheaper, theory lets new places open and leaves the price. Today's sum passes it on like any other cost. This has to be settled with closing before it is built.
