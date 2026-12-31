# Who needs care, schools and doctors

2026-12-31, a design. Nothing of it is in a run. Child care stands as a [function of its own](../../src/engine/model/needOfCare.ts) with its [equations](equations.md#need-of-child-care). Task 1268. It belongs with [prices by kind](price-by-kind.md), [pay by kind](pay-by-kind.md) and [closing](closing.md).

**In short.** Most of what people buy follows their income. Help for an old person who can't dress alone doesn't, nor does the lesson of a child. Three questions decide how much of it is bought: how many need it, whether somebody at home has the time, and who pays. The first is the same with and without a shock. So what a shock moves is the other two. For child care that gives a number without any choice of ours, and what the American states showed doesn't contradict it.

## The rule

What is wanted of kind $i$, against the start:

$$
S_i = N_i\,\big(1 - \omega\,h_i\big)\,\big(\sigma_i\,g + (1 - \sigma_i)\,x_i\big)
$$

- **$N_i$, how many need it**: children below school age, pupils, people of high age, against the same month without the shock. That is 1, as long as the engine moves nobody to another country and no birth is put off. *So age by itself loses and brings no job here.* A country that gets older needs more carers each year, but it would without the shock too.
- **$h_i$, for how many of them somebody at home now has the time.** It follows from who lost work.
- **$\omega$, how many of those then do it at home.** Two ends: 0 and 1.
- **$\sigma_i$, what the state pays**, with its public insurance (for child care `child_care_paid_by_state`). $g$ is what it pays for each of those who come, against the start, from [the answers of the state](state-answers.md): its budget and not the income of families.
- **$x_i$, what families buy**, from [prices by kind](price-by-kind.md). Of what somebody needs and pays alone, less is given up than of other things. How much less we don't know by country. So that has two ends as well: as any other purchase, and not at all as long as there is money for it.

## Child care

**A small child needs a place while all its parents work.** When one of them loses the job, one is at home. The place costs money and can be given up. Of the families where all work, with $f_2$ couples and $f_1$ single parents, and a part $u$ of all people at work who lose their job:

$$
h = \frac{2 f_2 + f_1}{f_2 + f_1}\;u \qquad \text{for small } u
$$

A couple has two jobs to lose, so it counts twice. Both $f$ are facts of the country: with whom people of 25 to 54 live, and who of them works (`household_kind`, `at_work_by_household_kind`), for 141 countries.

| 1% of all people at work lose their job, all of those parents stay with the child | Fewer places wanted |
| --- | --- |
| United States | 1.75% |
| Germany | 1.80% |
| Brazil | 1.72% |
| India | 1.82% |
| South Africa, where 41% of these families have one parent | 1.59% |
| Lowest and highest of 141 | 1.32 to 1.94% |

**So child care loses more than one for one**, before any place closes for its fixed costs. Then [closing](closing.md) comes on top: rent and the smallest staff are most of its costs, and it goes in one step. That is the case the user asked for.

**Test held apart.** In 24 American states child care lost 1.4% of its jobs for each 1% of other jobs lost, from 0.5 to 2.3 ([our own look](../research/care_work.md)). The rule says 0 to 1.75. It lies inside, near the upper end. *A weak test:* few states, one slump, and that page itself warns not to build on its slopes. So we don't set $\omega$ by it.

**When parents find work again, the children come back.** If the place has closed by then, somebody has to open a new one. So a shortage of places can follow a slump. That comes from both rules together.

## Care for the old

- **Need comes from age and illness.** Nobody gets younger in a slump.
- **Grown children out of work could help.** How many live near enough and would, we don't know: $\omega$ from 0 to 1 on the part of the old who have a child out of work. In the American states care at home didn't move with the jobs lost elsewhere, which speaks for the lower end.
- **Who pays decides.** Where the state pays, care follows its budget. In the United States the accounts show almost nothing of that: what public insurance pays counts there as bought by households. So our $\sigma$ of 0 is wrong for them, and by the rule care would be cut like any other purchase. This has to be mended before the rule is built.

So elder care loses the fewest jobs where the state goes on paying, and [new carers earn less](pay-by-kind.md), since many can start soon. Both halves of what the user expects then follow, and neither is put in.

## Schools and doctors

- **Schools** go by pupils and by the budget. Teachers are let go when the state saves, not when parents earn less. The part that parents pay follows $x_i$.
- **Doctors** go by age and illness and by who pays. People who lose their job can lose their insurance with it, as in the United States. That isn't in here.

## Proofs to write first

1. **ND1.** Without a shock $S_i$ is 1 in every month. Identity.
2. **ND2.** With $\omega = 0$, nothing paid by the state and need left out, it is [prices by kind](price-by-kind.md). Identity.
3. **ND3.** Every child is in a place or with a parent who isn't at work, never in both. Identity.
4. **ND4.** For each 1% of small job losses between 1 and 2% fewer places are wanted, for any mix of families, if all those parents stay with the child. Consequence.
5. **ND5.** Twice the shock takes less than twice the places: a child whose parents both lost their job is counted once. Theory.
6. **ND6.** What families no longer pay for child care, they have for other things. Identity.
7. **ND7.** Where the state pays all and goes on paying for each child, lower incomes move nothing but $h_i$.
8. **ND8.** All jobs come back: so do all children, less the places that closed.
9. **ND9.** More jobs than at the start never ask for more places than there are children.

They hold for child care as a function alone. The last half of ND8 needs [closing](closing.md) in the same run.

## What is left out

- **Who loses the job.** Parents count like everybody else, and whether one works doesn't hang on the other. In life couples often both work or both don't. The engine knows people by kind of work, not by family.
- **Grandparents and neighbours**, who look after children in much of the world.
- **Fewer births** after a slump. For twenty years it matters, for five it doesn't.
- **Looking for a job needs time too.** A parent who gives up the place finds work more slowly.

## Facts it needs

- How much of care homes and social work is child care and how much is care for the old, outside the United States. The branch is one in our tables. There child care has 20% of the people and 12% of the sales ([what was found](../research/child_care.md)). No other country has figures of its own, so the rule can be turned on only there. The first two could be lent to others, marked as a guess. Who pays can't: it differs too much from country to country.
- What public insurance pays for care in the United States.
- How much of child care the state pays, outside the United States. There it is 23%, or 41% with Head Start, so a run needs both ends. In the European Union it may be four fifths.
- How many of those who look after children work alone, outside the United States. There it is 34%, against 11% in all of social care. They have no place that could close, and nobody lays them off.
- People of 80 and more: the tables end at 65.