# People as figures

## In plain words

On the stage, each small human figure stands for the same number of people, such as 120,000 in the United States in a usual window; the line under the stage says how many. Every figure has a colour for life, the group it worked in at the start, and is always in exactly one place. None is ever created or lost. When enough people have made a move, from office work to benefits for example, one figure walks that way. The counters beside the figures always show the exact number of people from the run, never figures times people.

## How many people a figure is

The stage looks for the smallest round number of people per figure that lets everyone fit at a size that can be read:

$$
p = \min\{\, r \cdot 10^n : r \in R,\ p \ge N / 2500,\ \text{the seats are wide enough and every place fits} \,\}
$$

- $p$: people per figure (`peoplePerFigure` of the cast). $N$: the workforce. $R$ = 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8: round numbers close enough together that a stage is never half empty for want of one between. People are whole, so 1.5 and 2.5 begin at 15 and 25.
- It starts at the workforce divided by 2,500, the most figures that still read as people and keep 60 frames a second on slow computers, and grows until the seats are wide enough on this screen.

So the number depends on the size of the window. The United States, with 177 million people in its workforce, gets 120,000 people a figure in a window of 1,440 by 900 points. At the start, the figures are shared among the groups and places by their people, with the largest remainders rounded up, so they add up exactly.

**Why.** Round numbers can be said in words ("one figure is 120,000 people"). Small groups vanish with too few figures, and more than a few thousand can't be drawn smoothly or followed by eye.

## When a figure walks

For each route between two nodes, the people who moved are added up month by month, in figures. A figure walks once half a figure's worth has moved, and then each time one more whole figure's worth has. That keeps figures and counts closest together.

- **Two-way traffic.** Between two places, such as benefits and no income, people move both ways all the time. Only the difference walks. Otherwise most figures would always be on their way and a place that fills would look empty. On such routes a figure walks a little earlier, at 0.4 of a figure, so that one that has just walked doesn't turn round at once.
- **Who goes.** From a place, who came first leaves first: benefits run out for those who waited longest. From work, who came last leaves first, so a row of figures shrinks from its end.
- **Small places.** Crime and early deaths are small beside employment. A figure walks there only when a whole one's worth has moved, and the places show their own finer marks, each a hundredth of a figure, more where the highest month wouldn't fit.

**Example.** In the United States, at 120,000 people a figure, 10% of office jobs lost in 2027 means 117,081 office jobs ending in the first month. They go to benefits or to no income, and on each of those routes a figure walks once 60,000 people, half a figure, have moved along it. Over the year office work has about 1.38 million fewer jobs, about 12 figures.

## How figures walk

Before anything plays, every move becomes a leg: when the figure leaves, from which seat, to which seat. Everything on the stage follows from this list and the time, so playing, pausing and scrubbing back show the same picture.

- A walk takes the same months at every speed, like a film that plays faster: 4 months, 2.8 between two places, which are close together.
- In one month at most 80 figures walk. The rest change seats without walking, within a month: a crowd that size can't be followed anyway.
- The way through the middle of the stage is drawn from a seeded random source, so the same run always walks the same way.

## In the code

- People per figure on the stage: [`castFor`](../../src/stage/scene.ts) and [`roundUp`](../../src/stage/scene.ts).
- The moves and where every figure is: [`trackFigures`](../../src/contract/figures.ts), [`figuresAt`](../../src/contract/figures.ts), with [`shareOut`](../../src/contract/figures.ts) for the rounding.
- The small places: [`markGrid`](../../src/stage/fine.ts).
- The legs of every walk: [`Choreography`](../../src/stage/choreography.ts).
