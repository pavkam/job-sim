# From curves to monthly losses

## In plain words

For each group of work you draw two curves over the years: jobs lost, drawn downward in dark, and new jobs, drawn upward in yellow. The solid yellow says what the new jobs pay compared with the old ones. The height of a curve in a year is the share of the group's starting jobs lost (or created) during that year, not the total so far. The engine spreads each year's share evenly over its twelve months.

## What a curve is

A line has a first year, a last year and one value for each year of the simulation. Outside its years it is zero. You change it in four ways:

- **Pull.** Dragging a year pulls it to the height of the hand. Nearby years follow like soft clay, less the further away they are:

$$
v_k \leftarrow \min\Big(v_{\max}, \max\Big(0,\ v_k + \Delta\, e^{-\left(\frac{k-a}{r}\right)^2}\Big)\Big)
$$

  - $a$: the year pulled. $\Delta$: how far it moved. $r$: the reach, at which a neighbour follows by about 37% (`softReach`): at least 1.6 years, and an eighth of the line's length, so that a long curve doesn't take 30 pulls.
- **Draw.** Sweeping the hand over years sets each of them to the hand's height. Years jumped over in one movement lie on a straight line between.
- **Click.** A press that hardly moves only chooses a year. Its value can then be set alone, without moving its neighbours, also by keyboard: left and right change the year, up and down the value of that year alone.
- **Stretch or move.** The start and end can be dragged. The shape stretches, and the total stays.
- **Ready-made shapes.** None, steady, slow start, fast start, S-curve, sudden, wave. The row above the cards puts a shape on all 8 groups at once, as jobs lost or as new jobs, whichever is chosen beside it; the menu on each card puts it on that group alone. A shape keeps the total of the line, so only the timing changes. On an empty line it puts 20% of jobs lost or 10% created.
- **Undo and redo**, also with Ctrl or Cmd and Z.

Under each card stands what the curves add up to, in percent of the group's jobs at the start, such as "38% of its jobs lost by 2040" and "15% new by 2045, at 69% of old pay". The dotted line says the steady pace, such as "3% a year", and a picked year says its own share, such as "2034 alone: 4.6% of jobs". The dials below set how much companies produce without the people they let go, what benefits pay, and the years to watch.

## What the engine gets

- Shares are rounded to a thousandth of a percent, pay to a tenth of a percent, so that a link can say them exactly and sender and receiver see the same run.
- Losses stop when a group's starting jobs are used up: once the shares of the years add up to 100%, later years lose nothing. The editor shows the same shares as the engine uses, so preview and run can't differ.
- In each month of year $y$ the group loses $\ell_{g,y}/12$ of its starting jobs (see [Losing and finding work](../model/work.md#jobs-that-end)). New jobs open the same way, and pay what the pay line says for their year.

**Example.** "10% of office jobs in 2027" in the United States is $0.1 / 12 \times 14{,}049{,}721 = 117{,}081$ office jobs in each month of 2027.

**Why per year and not in total.** A curve of yearly shares shows when the losses come, which is what you shape. A total would hide that a slow start and a sudden drop end at the same place.

## In the code

- The cards, the row for all groups and undo: [`CurveBoard`](../../src/curves/CurveBoard.tsx). Pulling, clicking and the keyboard: [`CurveGraph`](../../src/curves/CurveGraph.tsx).
- Pulling, drawing, stretching and the ready-made shapes: [`pullValues`](../../src/curves/shape.ts), [`drawLine`](../../src/curves/shape.ts), [`stretchLine`](../../src/curves/shape.ts), [`presetLine`](../../src/curves/shape.ts), with the shapes in [`presetYears`](../../src/contract/scenario.ts).
- What the engine gets: [`toShocks`](../../src/curves/shape.ts) and [`effectiveShares`](../../src/contract/scenario.ts).
