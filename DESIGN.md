# If AI Works: design

Values live in `src/design/tokens.css` (and `tokens.ts` for canvas). The figure is drawn by `src/design/figure.ts`. World, Country, Shape, Watch and the sheet were drawn in a study at 1440 x 900 and 1920 x 1080, Watch also at 1280 x 800 and in motion at top speed. What was not tried yet is listed at the end.

## The idea

If AI Works is picture statistics that move. In the 1920s Otto Neurath and Gerd Arntz explained the economy to people who never studied it, with rows of small figures in which each one stood for a counted number of people. We take that grammar and let the figures walk.

- **One figure is a number of people.** Never decoration. If a figure is on the screen, it is counted.
- **Colour says where someone came from. Place says where they are now.** An office clerk who finds work in a shop stays blue among the pink ones, for life.
- **Leaving leaves a gap.** The empty seat stays visible as a pale ghost. The loss is what you see first.
- **People above, money below.** People live on the light ground, money on the dark band under them. Both share one time.
- **Plates are where people stand, ground is what they cross.** Nothing else gets a box.

One light theme. It is used by day, at a desk or on a screen in a meeting room. There is no dark mode.

## Colour

| Token | Use |
| --- | --- |
| `--ground` | Page and the way between places |
| `--plate`, `--plate-near` | Places where people stand. `near` is for the two places with a finer unit |
| `--land` | The country on the stage |
| `--deep`, `--deep-raised`, `--deep-line` | The sea on the world map, the money band, the band with the dials |
| `--ink`, `--ink-soft`, `--on-deep`, `--on-deep-soft` | Text. All at least 5 : 1 |
| `--sun` | The main button, the playhead, the line "with the shock", the chosen country. Always with ink on it. Beside that only coins, sales, lit windows and the new jobs in the curve editor are yellow |
| `--lost`, `--created` | Curve editor: ink goes down, yellow goes up |
| `--group-*` | The 8 groups. Only on figures, never on text, lines or areas |
| `--mark-sober` | Marks for crime and early deaths |
| `--map-1` to `--map-5`, `--map-none` | World map, low to high, and no data, which also gets a thin outline in `--map-1` |

The 8 group colours stay apart in every pairing, also with red-green colour blindness (worst pair 8.7, needed 8. Normal sight 16.4, needed 15), and reach 3 : 1 on a plate. On the ground four of them don't, so figures only stand on plates and wear a white outline while they walk. Colour is never alone: each group has its own row, name and silhouette. Managers are a very dark brown on purpose, darker than a chart colour should be: eight colours stay apart only if lightness helps. Blue-yellow blindness is served less well (5.7), there row and silhouette do the work.

There is no red for bad and no green for good. Direction is said in words: "10.4% lower".

## Type

Jost, one variable family, self-hosted (SIL Open Font License).

| Size / line | Use |
| --- | --- |
| 58 / 60, 600 | Country name on its own screen |
| 36 / 44, 600 | The date on the stage, the headline on the world map, the main number in the sheet |
| 25 / 32, 600 | Title of a screen |
| 18 / 26, 600 | Value of a chart, title in the sheet |
| 14 / 22 | Text, buttons, group names (600) |
| 13 / 18 | Labels, axes, notes. Nothing is smaller on a computer |
| 12 / 16 | The same on a phone, only in the rows, places and notes of Watch |

Weight 420 for text, 600 for what matters. Negative tracking only from 28 up (-0.01 to -0.03 em). Numbers that change or stand in columns use `tabular-nums`. Sentence case everywhere. No small caps, no label above a heading.

The whole app went 2 smaller on 2026-12-29, as the user asked: "i mean the font in the whole app". 13 is the floor on a computer, 12 on a phone, and the steps stay apart. Fields to type in keep 16 on a phone, because browsers zoom in below that. The saved picture keeps its own sizes. The room this wins goes to more rows and more air, never to larger gaps between things that belong together.

## Space

One rhythm of 8: 8, 16, 24, 32, 48, 64. The half step of 4 only joins two things that are one, such as a value and its (i).

- **Rows start at the top.** In a list with words and pictures the first line of words, the numbers and the first line of pictures stand on one line, at the same distance below the line that divides the rows, whether a name takes one line or two. What is left over stays below. Dividing lines run over the whole inside width, or there are none.
- Page margin 24. Gap between columns 24. Gap between plates 16, between rows of people 8.
- Padding in a plate: 16 at the sides, 8 above and below. Rows of people 8 all round. In the sheet 24.
- Text to the text it belongs to: 0. Between paragraphs: 8. Above a heading: 24, below it: 8.
- Corners 4. Round only for buttons, switches and the knob of a slider. The one shadow belongs to things that float: sheet, tooltip, menu.

## Numbers

The user, 2026-12-29: "we need some common components…100 of 100 is 100% no?" and "a quick graph that has two colors of how much is that loss actually?" So a number looks the same wherever it stands, and **every part of a whole is a percentage**. "Of 100", "1 in 8", "9 in 10" and "of $100" aren't used as numbers. Only deaths and crime are counted per 100,000 people. The picture of 100 people stays a picture. Screens that still say it the old way change one after the other.

Five components in `src/design/values`, and nothing else draws a number with a picture. All states on all grounds stand at `#/numbers` while developing.

| What it is | Picture | Words |
| --- | --- | --- |
| **Amount** | none | "149 million", "$28.6 trillion" |
| **Share** of a whole | a small pie, as high as the letters | "149 million, 84%" |
| **Level** on a scale of our own, such as resentment | a line with two ends and a mark, never a pie | "84%", at the end "100%". Its (i) says that this is only the end of our scale |
| **Chance** | a bar from 0 to 100%, the likely range filled, the middle marked | "5%, between 0.6% and 29%" |
| **Change** since the start | a short bar in two colours: what is left, what is gone | "12.8% lower" |

- The words come first in meaning: the picture is hidden from screen readers and never says something the words don't.
- **The whole is named,** at the latest in the (i). For *Working people* it is everyone who had work at the start, as for the places beside it. So it begins at 100%, and "16% of jobs gone" and "84%" agree. Informal work is work: whoever lost their job and lives from it since counts as working, and their job counts as gone. Where that is half a percent or more, the (i) says how many they are and how many jobs are gone all the same. New jobs can bring it above 100%: then the pie is full and the number says it.
- **The two colours of a change** are `--kept` and `--gone`: dark teal and copper on light ground, near white and copper on the deep band. They differ in lightness too. Never red or green. A deep area says so with `data-ground="deep"`.
- **The bar is true to scale from zero.** At least 1 px shows if anything is gone. More than at the start goes on past the start as a hollow piece. Bars below each other begin at the same place and have one length for the start, so the longest loss is seen down the column. **As large as the place allows, or a small loss is a hair:** the whole width of a money tile, 6 high; 68 x 8 beside the pay of a group (60 below 1360 wide, 112 in the head of an opened group), 88 x 8 in a row of an occupation, the whole width of the words and 4 high on a phone. Where words and bar compete, the words get shorter. On touch: "$62,000 left of $74,600".
- **Never 100% unless it is all, never 0% unless it is nothing:** "over 99%", "under 0.1%". Shares have one decimal below 10%, chances are whole from 1% on.
- A chance says its middle first, then its range. The range is as easy to see as the middle, because it is what we know.
- Nothing jumps while a run plays: digits of equal width, pictures of fixed width, and the range hangs below without moving anything.
- For a sentence there is the text form of each, in `say.ts`. The rounding stands there and in `format.ts`, nowhere else.

## Screens

The top bar is the same everywhere, 56 high, without a line below: name, country (a button that opens the search), switch *Shape | Watch* once a country is chosen, then *Tables* and *How it works* on the right.

On the pages beside the app (Questions, Tables, How it works, Sources) a pill with an arrow follows the name: "Back to Germany", or "Back to the map" for someone who came from outside. It leads to the exact place, a run with its curves and at its month. On a phone it says "Back".

### World
The map fills the window, sea `--deep`, countries in five steps of one colour. Each step holds a fifth of the countries, so the legend names every edge ("0.1%", "3", "4.5", "6", "8.9", "39%") and says "Each colour is a fifth of all countries." **Nothing else stands there** (the user, 2026-12-29: "the app should only have the map when it loads, no other things"): the name top left, the menu top right, the search bottom left, 340 wide, directly right of it a round button with a globe, as high as the field, for "The whole world at once", and their foot on one line with that of the legend bottom right. No headline, no question, no other button. The menu, two lines at every width, holds "Play the short story", Questions, Tables, How it works and the code. The legend is small, whose title is a menu for the chosen fact. If a country on the map has no number, a sixth small box follows: "No data". Hover: the country turns yellow, a small label gives name, people and the chosen fact. Arrow keys move to the neighbour in that direction, Enter opens it.

**Where the links are a list, a small icon stands before each** (the user, 2026-12-29: "some icons would be great in these menus"). One family, drawn like the lens and the carets: a box of 20, lines of 1.75, round ends, the colour of the words. All words begin on one line. GitHub keeps its own mark in a box of the same size. In the row of a wide window they are left out.

Choosing zooms into the country in 700 ms. The other countries fade into the sea, then the right half slides in. Going back is the same way in reverse.

### Country
Left half: sea, the name at 58, the country alone in yellow. Its far parts step back into the sea. Those above the country or behind its name, such as Alaska, go under. The top bar leaves the name out here. Right half: `--plate`, a title and four tabs that ask four questions of 100 figures: *What they do, What they earn, Who pays the tax, Who owns the wealth*.

- **What they do:** "If its working people were 100". One row per group: name 184, figures 34 high, count on the right. **The figures are as high as the room allows,** from 34 to 56 in steps of 2, the same in all rows, so that the rows fill the space down to the line above the four facts. Countries with 85% farmers need five lines there and get small figures, others get tall ones.
- **Beside the people, what they make and what they spend.** The user asked for it by name. Right of the figures in *What they do* three right-aligned columns of 64 (56 below 1360), with heads at 13: "People", "GDP", "Spending", all in percent. People at 600, the other two at 400. Over the last two heads one shared heading, 12, soft: "≈ Our estimate", with one (i) and a line as wide as the two columns, so nobody asks what it belongs to. It also explains the ≈ before the people. Now it can be read across: in the United States 27 professionals make 41% and spend 30%.
  - The caption names the group with the largest gap between people and GDP: "27% of workers are professionals and make about 41% of GDP." Taken from the data, never typed in.
  - Less than half a dollar reads "under $1", never "$0". The column must still add up to about 100, so nothing else is rounded away.
  - **No column that contradicts its neighbour.** If a group spends more than twice what it makes and the gap is over $10, one of our two estimates is wrong for this country. Then the column "spent" stays away and the caption says: "How much each kind of work spends can't be estimated here yet." In Zambia farmers would else make $2 and spend $53.
  - Rows are as high as their lines need, not all the same. The figures keep one size in all rows, at least 16 high: 85% farmers take five lines, a row with one person takes one. Names are 160 wide below 1360.
  - Fewer than half a person reads "under 1", never "0", because the group exists.
  - The figures give up the width: they take one line more before they get smaller, the names stay. Below 640 only people and GDP stay.
  - Investment has no column. Nobody has measured it by kind of work, our share only repeats the one for GDP, and a column would show our own assumption as a result. It stays in *Tables* with that sentence.
- **The three about money:** "If its adults were 100" (or households, whatever the data counts). Five rows of 20: *Lowest 20%, Second 20%, Middle 20%, Fourth 20%, Highest 20%*, in order of what the tab asks, so the lowest by wealth aren't the lowest by pay. The caption says so. Name 112, figures 24 high in 2 x 10, then **100 coins shared out over the rows** (12 wide, yellow with a rim of `--created-line`, 17 in a line, room for 6 lines in every row so that nothing shifts), the amount on the right: "$52". The caption: "Each coin is $1 of every $100 earned".
- These figures are plain and slate, unless we have data on who works in what in each fifth.
- **From tab to tab the figures walk to their new rows once, and between the money tabs only the coins move** (500 ms, spread over 300 ms). The highest 1% is named in a line under the rows when the data has it.
- Without data a tab stays, with the sentence from *States*.

At the bottom, below a line: four facts in four equal columns, each with its (i). The fourth is inequality in words: "Income, highest to lowest 20%", "8 times the pay". Then the yellow button "Shape a job shock".

**What makes a country different.** Under the map, on the sea: three to five sentences on where the country lies furthest from the others, each with its number at 600 and an (i). In windows lower than 780 and up to 1024 wide it follows the four facts, below a line.
- The same rule for every country, worked out when the data is built (`src/different`): only published figures, never our own estimates, its place among all countries and among those with a similar income, one sentence for each theme. What people know a country for counts more, and so does what a run reads.
- The first sentence is the fact. A second one in a softer tone says why it matters, only where a run bears it out: a test swaps the fact for that of the country in the middle and looks at what changes.
- One way to say sizes: "11% of GDP", from one GDP on "1.2 years of GDP". Below the list: "GDP is all that a country makes in a year."
- A small ○ marks what no run reads yet. What it means stands once below the list.
- The (i) says which place the country has, of how many, and what the country in the middle has.

The right part of the top bar is ink on the plate.

### Scenario
Five questions about AI, one at a time. The answers draw the curves, so nobody has to know what a curve is. The button on the country's page leads here.
- **At the top** the steps as tabs, "1 AI" to "5 New work". Any of them can be opened at any time. Below them the question at `--text-xl` and one sentence.
- **At the left** quick answers on plates, the chosen one with an edge of 2 in ink. One is always chosen until somebody turns a slider. Last stands "Set every curve yourself", a link to *Shape*, which opens on the curves drawn here.
- **At the right** the picture: all work in the country until 2045. Three areas, what AI could do of it, what it does, and the jobs lost, and a yellow line for new jobs. Names and percentages stand at the right ends. The one that the question is about is strong. Dotted lines mark the years in which something happens. "AI and robots" stands there only when robots come. Without robots a dotted line across says where software ends: "Work with hands needs robots", on a phone "Needs robots". Else nobody knows why the curve stops there.
- **Below the picture** the jobs lost by kind of work, a bar and a percentage each. Two columns, four in a very wide window, one on a phone.
- **In the band** the sliders of this question, each with its value and what it means, then "Next" and the yellow "Watch what happens". *Watch* works from the first question on.
- **On a phone** the page scrolls, only the chosen answer explains itself, and the two buttons stay at the bottom.
- **The (i)** tells which numbers are published (the scores for AI, the shares for robots, how fast technology spread before) and which are our own judgement (reading a score as a share, how much of a job needs hands, that robots get better as AI does, that jobs go faster the less is left to do). The ready-made answers are made up, and the first question says so.

### Shape
From the top: title and one sentence (72), presets for all groups (40), eight graphs in 4 x 2, and the deep band (104) with three sliders and the yellow button "Watch what happens". No number fields anywhere. A ready scenario is always loaded, so the button always works.

**Stories to start from.** The title of Shape is the name of the story, a button with a small arrow: "Software takes the desk work". One line of instruction stays below it. It opens a panel 1040 wide with 2 rows of 3: name at 18, two lines of text, one curve of the whole country (lost below, new above), and the two groups hit hardest, "38%". Choosing one bends all eight graphs over in 400 ms and closes the panel. Undo brings the old curves back. After the first pull the title reads "Your own" and the panel offers "Back to: ...".

| Story | What is drawn |
| --- | --- |
| **Software takes the desk work** (the default) | Office 38% and professionals 24% by 2040 as an S-curve, others 4% to 12%. New jobs 3 years later, 40% as many as are lost, at 60 to 72% of the pay |
| **New jobs come in time** | The same losses, as many new jobs, at the same pay |
| **Robots in the factories** | Factory 40%, building and transport 32% from 2030, slow start |
| **One bad year** | 5% in 2027 in every group, most back by 2031 |
| **The slow drain** | 1% every year in every group, few new jobs |
| **Two hard years** | 2% in 2027 and 5% in 2028. New: 1% in 2030 at half the pay, 3% in 2031 at 60%. This is the example from the request |

These are examples we made up, not forecasts, and the panel says so in its last line.

### Watch
| At 1440 x 900 | |
| --- | --- |
| Top bar | 56 |
| Stage | 608 high, 8 of air above and below |
| Money band | 236, or 264 from a window height of 1000 |
| Columns of the stage | margin 24, names 184, gap 8, people 428, gap 24, country 340, gap 24, places 384, margin 24 |

**A large window shows more, at the same text size** (the user, 2026-12-29: "stuff still looks big", later "remove the large text option"). Nothing is enlarged by the app. Who wants larger text in a classroom uses the zoom of the browser.
- **More, not wider.** A name and its number stay close: the figures beside a country are at most 960 wide and the map gets the rest, a table at most 1300 wide, the list by kind of work in the scenario builder has four columns from 1800 wide. The hundred people of a question grow with the window too. Height goes to the curves and to the rows of *Look closer*.

**Rows of people.** One plate per group. Its height follows the size of the group (at least 40), and all rows start equally wide, so width reads as "share still working". People fill column by column from the left and leave from the right edge. New people join at the edge and may pass the old line. **No figure ever stands outside its plate:** the seat is as wide as the fullest row in the fullest month of the run allows, plus 4%. Under the name, 14: people working and pay, "33.3m", the bar of the pay, "pay −7%" (a screen reader says "pay 7% lower"). The part about pay is ink and 600 from a change of 1%, else soft: "same pay". No percent of jobs: the width says it, the tooltip has it.

**Places.** Two columns, three rows (40, 31 and 29% of the height): out of work with support | out of work, no income. Stopped looking or retired early | too ill to work. Living from crime | died early. Header: name, then count and a word of explanation, 56 high. The first two are headed by what sets them apart, on every screen: *With support* and *No income*, "3.33m out of work" under each, because two neighbours with the same head read as a mistake. Crime and died early have a third line with the unit, 80 high. Figures start below it. The header lies above the walkers in the ground of its plate, so nobody ever walks over text.

**Open a group.** A click on a group's name (it has a small arrow after it, Enter works too) shows which occupations are in it, in the same place, while the run goes on. Not drawn yet, to be judged from a video.
- **On a phone** a touch on a row opens a sheet from below, as "What could be done?" does, at most 62% high, while the run goes on above it. Head: the group's figure and name at 18, its number and change, the (i) of the row, ×. Then the same rows of at least 44: left the name, below it in soft ink people and pay, right "**12% fewer**" at 600. No bars, no figures. A touch on another row exchanges the content without closing the sheet, and that row has the ink outline. Only one sheet is open at a time.
- The opened plate holds as many rows as have room with people in their size, at most seven: its largest occupations by people at the start, then "Everyone else". The order stays for the whole run.
- **One grid for the head and all rows:** the arrow, the name (up to 344, two lines if it must), the number right-aligned (50), the people. The head has the pay over the people, with its bar. "Change its curve" stands at the right end of the last line, beside the rule for the losses. The second line, soft, says "12% fewer", then the bar of the pay and "$84,200 a year".
- The inside distance is 16 on all four sides, 8 in stages below 480 high.
- **One figure stays as many people as before, and everybody stays a person.** The seven other groups make room: each becomes one line of 24 with its name and its figures at half the size, ghosts included, gaps of 8. The opened group keeps its size, because the places at the right have the same, and a figure mustn't change on its way there. Whoever walks to a small row shrinks on the way.
- The figures of the opened group are shared out by largest remainder, so that their number stays the same. They walk the straight way to their new seats in 500 ms, spread over 200, while the plates change their height in 400. The same person stays the same person. Closing is the same in reverse. Nobody else on the stage stops or jumps.
- In the last row, 14 and soft, the rule for the losses with its (i): "Lost jobs shared by what AI or robots do of the work" for a scenario built from answers, "Lost jobs shared by what AI can do of the work" for the older stories about software, else "Lost jobs shared evenly". Not in the first visit. Above it, in "Shops, food and hotels" only and only where the people leave room: "Cheap restaurants sell 2% less, expensive ones 18% less" with its (i). On a phone it stands in the sheet.
- One group at a time. A second click, Escape or another group's name closes it. A caption about another group closes nothing, it outlines that group's line. With reduced motion the change is a fade of 200 ms.

**Living from crime can fall while more people are out of work.** The model counts only people without an income in the first year after a layoff. In a comparison that looks like a mistake, so the (i) opens with: "Counted in the first year after a layoff, when studies find more people charged with a crime. So it falls again once the layoffs stop." Then: "A study of Norway finds that the rise fades after the first year. Leaving it out entirely after a year is our simplification, so the later numbers may be too low." Died early is added up over all years and never falls; its (i) says so.

**Middle.** The date at 36 on top, under it the caption. The country. Three lines below: working people, resentment, unrest within a year.

**Money band.** Play (40, round, yellow), speed (*Slow, Normal, Fast* = 1, 3 and 12 months a second), the timeline with a year under each January (every second one below 40 px a year), and at the end "Look closer" (40 high, outlined, filled while open). Below it six charts: GDP, household spending, tax income, welfare costs, average pay, and "Income, highest to lowest 20%": 17 times. Countries that count what people spend say "Spending, …". A tile without the room says only "Highest to lowest 20%".

The whole run is known before it starts. So **seat sizes, axes and plate sizes are set from its highest values and never change while it plays**.

**Quiet months pass quickly.** Many curves begin with years in which almost nothing happens, and a newcomer sees 13 seconds of standing people. So until 0.2% of all jobs are gone (or with a comparison, until that holds for one of the two) the clock runs at 24 months a second, whatever speed is chosen, and comes down to that speed within 600 ms. The date and the timeline run visibly along. It happens only when a run starts by itself or with Play from its beginning, never after a pull of the timeline. With reduced motion it starts at that month. The first jobs are to go within 3 seconds.

**The caption: where to look now.** One or two lines of 14 / 22 under the date, 340 wide, centred: "Office workers start taking shop jobs. Pay there slips." The row, place or chart it speaks of gets an outline of 2 px in ink (`--on-deep` on the band). Nothing else on the stage ever gets one.
- **Two captions explain what people will otherwise take for a mistake:**
  - *Why so many stay without work.* The model brings jobs back only if someone draws them, or if customers return. When the drawn losses are over and at least half of the largest number of people out of work are still without: "No more jobs disappear, but few new ones appear. So 17 million stay without work." In the last month the ending says the numbers, and below it stands the text button "Draw new jobs", which leads to Shape with *New jobs* chosen. Watched again, both futures stand side by side.
  - *Why so few are without work where most work is informal.* There people without income take informal work, stay in their row and earn less. Once a tenth of those who lost their job live from informal work, and they are at least half a percent of the workforce: "Some people who lost their job here take informal work, for less pay." From half of them on it says "Most people". Where few do, as in the United States (3%), nothing is said. How many do was measured in Brazil and is carried over to the others by how much work is informal, and the (i) says so.
- **Worry may wait.** "More people fear for their jobs. Those who still work save more and buy less." comes when worry reaches 15%. If another caption has just begun it comes after that one, as long as worry is still at 5% or more. All others come in their month or not at all.
- One caption at a time. It stays at least 4 seconds and at most 8, counted in months at the chosen speed, then the space is empty until the next one: "The first jobs disappear" would be wrong three years later. In the last month the ending takes its place. A paused stage keeps the caption of its month. A run at Fast shows few. It changes with a fade of 240 ms, its space is always kept.
- The moments are found when the run is computed: at most ten, the biggest change first, at least 4 seconds apart at the chosen speed. While paused or scrubbing it is the last moment before that month.
- Moments: the first losses, the first group below 90, 75 and 50% of its jobs, people of one group entering another in numbers, pay in a group falling by 3 and 10%, benefits running out (more without income than with), knock-on losses passing the drawn ones, the most people out of work, new jobs outnumbering losses, the state borrowing twice as much, 20% of offices empty, unrest begins and ends.
- **The ending.** While the timeline stands in the last month, two short sentences say what the run came to, one on each line and before any other caption: "14.4 million jobs lost, 7.11 million new ones." and "16% fewer people have work than in 2027.", which adds up to 100% with *Working people*. With an answer the second says what it changed: "With the answer, 661,000 more have work." Where most of those left without a job live from informal work it says that instead, because "1% fewer" would look like a mistake: "Most of the rest now do informal work." On the map of the world it stands under the date too, but not with a shock in one country: the sum over the world would say that hardly anything happened. At the same time "What could be done?" turns yellow: it is the next step. The first sentence is the one of the saved picture (`src/stage/ending.ts`).
- First what happens, then what follows from it, in at most 16 words. No advice, no judgement. A click opens "Why it moved".

**Unrest on the map.** The periods come from the run and are one example of what may happen, which the (i) says. While it lasts the country gets an outline of 2 px in ink. The third line always shows the chance: it once changed to "Unrest, since March 2033" for two months, which nobody could read in time. Under it, on the line of the range, "one example: November 2042" appears and stays, with the last time. It once said "broke out", which beside a chance of 8% read as a fact. Resentment deepens the land in one hue. Nothing moves.

### Look closer
One click, and the money rises: the deep band grows up over the country and the places, from 16 right of the rows of people to the window's edge (780 x 608 at 1440). The rows stay and keep playing. **People left, money right.** Nothing on the stage is laid out again. It slides up in 240 ms. Escape, × or "Look closer" closes it, and the last view is remembered.

Four tabs, 56 high, with the date at 18 and × at their right. Then **one sentence at 18 / 26 that says why**, at most two lines, renewed when its main cause changes but not more often than every 4 seconds. Then the picture. Padding 24, two columns with 32 between them. Small charts as in the band, four in a row. **Names, values, notes and curves of neighbours stand on shared lines,** whatever the length of the words: a second line in one moves all of them (the user, 2026-12-29, on *Resentment* beside *Chance of unrest*). Every title, chart and coin row has its (i).

- **Business.** All 28 kinds in two columns, 36 a row at most and 18 at least: the rows share the height that the panel has. Under Restaurants and Shops stand two more lines, 16 further in and soft, "Cheap ones sell" and "Expensive ones sell", with their own bars, numbers and (i), under "Jobs" as well as "Sales". A kind and its two lines never part, so one column may be up to three rows longer, and one row is kept free for that: the list keeps its height when the order changes. The line on crime stands beside the switch, on two lines, and below the list where there is one column. Name, bar, change as a number. The bar is the ChangeBar of the whole app, 8 high: what is left of the start, and in copper what is gone. A switch above the list, "Jobs" or "Sales", says which of the two it shows, with "against the start" beside it. Two bars on one row needed a legend and a scale to read (task 563). Hardest hit first, by what is shown. The start of all bars stands on one line, also where a kind of business grows. The headline follows GDP and its largest cause, so that it never disagrees with the (i): "Business shrinks, mostly because companies invest less." It names a kind of business only if it is at least a tenth worse off than the next group of five. Down the left column and then the right. The order always fits the month whose numbers stand there, and the rows glide to their places in 500 ms. Crime is one line for all companies together: the model has no number per kind of business, which the line says where it has room.
- **The state.** Two sides of coins, "Comes in" and "Goes out", always the same number. One coin is 1, 2 or 5 x 10^n dollars so that a side has 60 to 140. In: tax on pay, tax on spending, tax on companies, other income, borrowed. Out: benefits, health, police and prisons, interest, everything else. In a month with more income than spending the last row on the right is "Left over", in full coins, and "Borrowed" stays empty. **A borrowed coin is a ring. Tax that no longer comes in leaves a dark coin.** Below three charts: state budget, state debt and bank rescues. Under the last stands "none" and "no bank needs the state", or what was paid as a share of GDP and "a quarter paid by Nov 2036". That it is one way it could go, and that real states differed widely, stands in its (i).
- **Homes and banks.** 100 small houses, of which those whose loan isn't paid lose their light and keep an outline, and an office tower with 100 windows, of which the empty ones go dark. Which window goes dark is fixed by a shuffled order, so none flickers. Baseline included, the title counts them: "Empty: 27% of offices". Below: house prices, bad loans, bank losses, insurers' losses to theft.
- **Society.** Left the pay of each group: name, bar, pay and change on one line, rows of 40. The bars stand on a strip of `--plate`, because the dark group colours disappear on the deep ground. Right 100 coins over five fifths, "Shares of all income", and the sentence on inequality. Under it, in the same right column: worry about losing the job, resentment and chance of unrest, and below them three that count people, living from crime, too ill to work and died early, as "29,100 more" like on the stage. The (i) of resentment says that 100% is only the end of our scale. Family and social ties get one line if research supports it, else the line says that the evidence is too thin.

**Inequality in words, everywhere:** "The highest 20% earn 18 times as much as the lowest 20%." The Gini stands behind it in soft ink, "(Gini 43.9)", and never alone. Its (i) explains it in two sentences.

### The whole world, month by month
Shape is the same. In Watch the world opens on the **map**: the whole stage turns into sea and joins the band, the map right, at 1440 from x = 320. Left at 24, 272 wide: the date (30 / 38, so that "September 2027" fits), the caption, and the five countries with most of the chosen fact, ranked by the month whose numbers they show, or 9.2% could stand above 9.3%. In windows up to 884 high the list has four countries, and three with the shock in one country, so that the sentences below it are never cut. Bottom left the switch *Map | People*, which leads to the rows and places as in a country, with the world map in the middle. Bottom right the legend, whose title is the menu for the fact.
- **Share or number.** Jobs gone, out of work and GDP have both: 14% of the jobs in Taiwan, 21.5 million jobs in the United States. A small switch in the head of the list, *% | Number* (*% | $* for GDP), changes list, map and legend together. The title says what is ranked: "Largest share of jobs gone" or "Most jobs gone". Every row shows both, each in its own column, the ranked one strong and the other pale, so nothing jumps. Average pay and resentment have only one form: more dollars of pay lost would only say who earned more before.
- The map opens on the share of jobs gone since the start. Not on the unemployment rate: it falls when people give up looking, and the worst countries would look better.
- Colours change once a month with a fade of 200 ms. The five steps are fixed for the run. If its first months play before the last ones are worked out, they are an estimate until then (see "The first months play").
- **Share of jobs gone: each of the last four colours holds about a quarter of the countries**, by the most that each country loses in the run: "0, 6, 11, 14, 18, 21.7%" in one scenario, "0, 20, 41, 45, 48, 53.7%" in another. The first colour goes up to half of the second limit, or the map would stand still for most of the run. The limits are rounded to whole percent and at least a twentieth apart, so that countries that are alike look alike. It replaced equal steps from zero: where every country loses between 34 and 54%, those painted 145 of 180 countries white at the end. A test (`src/world/scale.test.ts`) works out every scenario on offer with the real figures: at the last month at least four colours are in use and none holds more than half of the countries.
- **A number** (jobs, people, dollars) has no equal steps: each colour holds about a fifth of the countries, and the edges between them are rounded, with as few digits as keep them apart: "0, 100,000, 500,000, 1m, 3m, 133m". Two edges never show the same number, the last one names its unit. Where the units differ each names its own, "500,000" before "1m", "$730m" before "$3.4bn".
- **One name for one number: "jobs lost" is always before new jobs, "jobs gone" after them.** The builder, the graphs, the ending and "Why it moved" say *lost*; the map, its list, the card of a country, two countries side by side and the real crises say *gone*. Where it first stands a line says "Jobs lost, minus new jobs." Jobs gone are everyone who lost their job, less the new jobs, and whoever fell back on informal work since is among them. Without them India and Nigeria looked nearly untouched beside Taiwan, and nobody believed the list. The words below the legend and in the (i) say so: "Jobs lost, minus new jobs. People who lost theirs and now do informal work count too." So nobody holds the map against the *Jobs lost* of the scenario, which are counted before new jobs. How many they are stands under the number in the hint of a country, on its card and in the (i), never as a row of the list: "Of these people, 61% now do informal work". One helper counts for the map and for a country's own page (`src/world/jobsGone.ts`).
- **Why so many: how much comes from abroad.** The user couldn't imagine that Taiwan loses more jobs than the US, and the number alone didn't say why. So the hint and the card of a country have one line: "≈ 3 of these 16 because other countries buy less", by number "≈ 376,000 of them because …", and "Hardly any of them because …" below a twentieth of the loss. Never "mostly": most is the shock at home. The ≈ stands where the records on what it sells abroad are estimates of ours. The (i) on the card opens the whole sum: people with work at the start, the shock, sales at home, sales abroad, new jobs, lower pay, and the jobs that are left, which ends on the number of the map. The part from abroad is the country's run in this world less its run alone. It is worked out when someone points at the country, and the hint keeps a line free for it, so it doesn't grow under the mouse (`src/world/whyGone.ts`). With a shock in one country the line is left out, the sentence beside the map says it for all.
- A country with unrest gets a white outline of 2.5 px, explained in the legend.
- A click on a country pauses and opens its card: the fact, three lines, "Watch this country", which goes to its own run at the same month.
- **The wait for a run** (the user, 2026-12-29: up to 30 seconds of computation are fine). *Watch what happens* goes to Watch at once. A run that takes less than half a second shows no sign of waiting. After that stand, where the picture will come:
  - the date of the first month, below it in 14 what is being worked out ("Working out 180 countries and what they buy from each other, month by month"), a bar 240 wide and 2 high with the true part done, below it the same by number ("Month 96 of 216", then "Adding up, 100 of 181 countries"), and a link back to where the person came from ("Back to the questions"). Without a true part there is no bar. Two futures share one bar: "First of 2 runs, month 96 of 216".
  - The way back stops the work. It begins again only when someone wants to watch, or changes an answer. Only the way back from a country inside another one's world stops nothing, because it leads to that world.
  - For the world the map in one quiet tone, for a country the dark band below, both in their final place. Once shown, the sign stays 800 ms at least. Then the picture fades in and plays.
  - **The first months play.** All countries go through the months together, so the first year of the world is final long before the last one is begun. The map opens on it and plays, and 3, then 9 years, then all of them follow. On a weak phone that is a wait of seconds instead of half a minute. The numbers are those of the whole run, nothing is guessed, so nothing changes when more arrive.
    - The timeline is as long as the whole run from the start. Months that are still to come are a hairline with pale years, at its end "Working out the later months" ("Working it out" where there is less room), white while the play waits for them. Nobody can pull the knob past the last finished month. The play waits there and goes on by itself, the button stays *Pause*.
    - **Nothing may jump when more months arrive.** The charts have their full width from the start, and their height only ever grows, eased within 320 ms. The steps of the map can only be estimated before the end of the run is known: 1, 1.2 and 1.4 times the most jobs gone at once worldwide by what was drawn, at least a fifth of all jobs lost. The last step is open, "16%+", and the (i) says that it is an estimate. Once all months are there the true limits take over, once, with a fade of 600 ms. On a computer that is after some four seconds, when every country still has the first colour, so only the numbers of the legend change, by less than a quarter.
    - What needs the whole run waits for it: the sentences under the date and the ending, *People*, *Look closer*, *Save this run*, the number form and the other colours of the map. Their buttons stand there pale, with "Once all months are worked out" as their hint. Every (i) opens and says "Working it out" until it can answer.
    - A link to a month waits until that month is there. Two futures side by side wait for both runs, as before.
  - If a new run is worked out behind a picture that is already there, such as after an answer in *What could be done?*, the picture stays and "Working out the new numbers" stands on plate at the top.
  - A screen reader hears once that it is being worked out, never each percent. With reduced motion the bar moves in steps and nothing fades.
  - Runs are begun ahead while someone still answers, so most people never see any of this.

**What it does to other countries.** A shock in one country reaches the others, because it buys less from them (`Simulator.world()` with one country in `where`). In Watch of a country a text button stands under its map: "What it does to other countries". It leads to the world map at the same month:
- The country itself is yellow, as when it is chosen on the world map. It isn't part of the colour scale, or all others would look the same.
- The map opens on "Economy (GDP), lower than without the shock". The list at the left is called "Largest share of GDP lost elsewhere", or "Most GDP lost elsewhere" in dollars, five countries with both numbers: "Mexico, $53.3 billion, 2.9%". A country is listed from a loss of 0.1% on, in both forms. Then one sentence: "The jobs disappear only in the United States. It buys less from the others, so they sell less."
- A click on a country opens its card with "Watch this country": its own run inside this world, with its people and places. The chip in the top bar says "Shock in the **United States**", and a click on it leads back.
- **Inside this world the way leads back.** In a country opened from this map the button under its map reads "Back to the world map" and returns to the country with the shock, at the same month. "What it does to other countries" there would start another shock, one that nobody drew.
- **A small effect looks small.** The colour scale never ends below 1% lower. If no country falls by 0.1% or more in this month, there is no list, all have the lowest colour and the sentence reads: "Nigeria buys too little from the others for them to feel it." In years before anything happens: "Nothing has reached the others yet."
- The charts below show the whole world with a shock in one country. They have no range and no "less sure", and the same holds for a country watched inside this world. A range belongs to a run of its own.
- The (i) says what is assumed: about half of the trade is known partner by partner, the rest is spread by our own rule, and prices, exchange rates and companies that move are left out.
- Not drawn on its own: it is the world run with a different start.

**Two futures.** Two curves of one's own need names that tell them apart: "Compared with **your curves from before**", and in the menu country, date and small curve. Nobody has to set up a comparison: whoever watches, changes the curves and watches again sees the run before beside the new one. A chip in the top bar after the switch says so: "Compared with **New jobs come in time** ×". A click on it offers the stories, the runs of this visit and, behind a hairline and only while comparing, "Stop comparing". Both futures have the same country, years and seed.
- **Every chart** gets a white line of 2, over the whole time. **Every money tile** gets the other future's number as one more line of 18, and the chart is 18 lower: a yellow stroke of 12 x 2 and "4.8% lower", below it a white one and "1.1% higher in the other". The strokes are the lines of the chart, so no other legend is needed. The Gini stands only in the sheet then.
- **Household spending within 1% of the start reads "about as before",** in the tile, *Look closer*, the saved picture and the questions, also for the other run. Whether it ends a little higher or lower hangs on our own rule of how much profit reaches owners. The curve stays, and the (i) keeps the number with its range. No other number has this limit.
- **Every row** gets an ink mark of 2.5 where the edge of the other future stands, with 1.5 of plate colour on both sides so that it is seen between figures. It moves with the months.
- **Every place** gets one more line: the ink stroke of the chip and "851,000 in the other". Never "there": a newcomer took a while to see what it meant. Screen readers hear the name of the other future instead of "the other", and the number stands only once in the text of the page.
- **Look closer** gets a fifth tab, *Two futures*. First the sentence: "If new jobs come in time, 9 million more people have work." Then ten rows of 40: name, a line from "as without the shock" to "further away" with a yellow dot and a white ring, and both numbers. Every row has its own scale, from no change to the worse of the two.
- At the end of a run with a comparison this tab opens by itself.
- No second stage. Two half stages would show both badly.

**Two countries.** The same pattern with another country instead of other curves. The curves are shares of each kind of work, so they fit every country. Drawn into the running app for the United States and Germany (task 313).
- **The way in** is the same menu. "Another scenario, same country" stands over the stories. Below them, behind a hairline: "Another country, same scenario", the search field, and under it three names: the country visited last, then Germany, the United States, India, without the own one. Month, pause and speed stay. One comparison at a time: a country takes an answer back, and the other way round. Not in a world run. The chip reads "Compared with **Germany** ×".
- **Only shares are compared, never amounts.** The other run is scaled to this country: money times own start / other start, people times own workers / other workers at the start. So lines, ink marks and percentages work as they are. The first line of a money tile stays this country's amount.
- **The name stands instead of "in the other":** "1.0% lower in Germany". Only if it doesn't fit, "in the other".
- **Places are shares of the workers,** those who had work before the shock: "**8.1%** of workers", below it the ink stroke and "3.2% in Germany". Crime and died early count of 100,000. A place never changes its unit during a run and never loses it: "likely fewer" stands on a line of its own below the number. The amount stays in the (i). *Working people* does the same: "84%, 86% in Germany".
- **The middle belongs to the two.** In place of the caption and the one map: a heading of two lines at 14 in ink, "The economy in **October 2041**, / when the United States is lowest", because the large date above shows another month (a click on the month goes there and pauses), two outlines side by side, each as large as its half allows, below each the name at 14, "**7.4% smaller**" at 22 so that it stays on one line (20 below 860 high) for the economy, the ChangeBar of the economy (8 high, at most 136 wide, in the middle), and "13% of jobs gone" at 13. Where less than 60 is left for them, and below 800 high, the outlines go, never the words. An island or far part that the edge would cut is left out. Text lies above the walking figures. "What could be done?" stays, "What it does to other countries" gives up its place.
- **One sentence says why,** at 14, with an (i): "The same curves hit the United States harder. The largest reason: **it trades less with other countries, so more of the loss stays at home**." At 13 below 1360. Never "mainly because": the largest of three reasons can be a fifth of the difference. The reason comes from the model (`contrast`): the country runs again with one thing borrowed from the other. Nobody writes it by hand.
- **"Harder" means the economy, and the jobs may say the opposite.** In India far fewer people are without work than in Germany, but the economy shrinks more. If the two disagree, a second sentence says so and names the country: "But more people keep working in India." Where informal work is the reason, the (i) says it: "In India many who lose their job turn to informal work, which pays less. They count as working, though their job is gone."
- **It speaks of one month, and says which:** the one in which the economy of the country that is hit harder is lowest. It stays while the run plays, else sentence and numbers would flicker, or speak of different months.
- Without a clear difference: "The same curves hit both about alike." Only if the jobs are alike too. If the part of the people who still work differs by 3 points or more: "The economy shrinks about alike in both. But more people keep working in the Democratic Republic of the Congo." Without a clear reason: "The two countries differ in many ways at once. No single one explains it." Never a reason that the model doesn't give.
- **The (i)** shows up to three reasons as rows: what differs, the fact in both countries with its source and ≈ for an estimate, and what it changes: "With Germany's trade, the economy of the United States would be 4.7% smaller, not 7.4%." Above it: "We ran the United States again and changed one thing at a time. The parts don't add up exactly, because they act on each other."
- *Look closer* calls the tab *Two countries*, its rows in the same shares. The link carries the second country ("with=DEU"), and the saved picture names both.
- **On a phone the numbers stand side by side, in the place of the crowds** (`src/stage/PhonePair.tsx`), for two countries as for two scenarios. The rows there have room for the numbers of one run, and the other was only a stroke among the figures. Three columns: what it is, this one at 600, the other one, each 88 wide. Rows of 44, each a button to its (i): *Working people*, *Jobs gone* with "jobs lost, minus new jobs" under it, the four places, crime and early deaths. Then, under "People in each kind of work, since 2027", the eight kinds with "12% fewer", which open their occupations as always. What doesn't fit scrolls, the heads stay, and a shade at the lower edge says that there is more. Two countries in shares, two scenarios in people. Below stands the sentence about both countries, or the caption. "Stop comparing" is the first thing in the head.
- The way in on a phone is "Compare with" at the top of the menu. It opens the same list under the bar, over the whole width. The figures stay, with the stroke of the other run, when the comparison came by itself because someone changed the curves and watched again, and with an answer: there they walk to their new places, and the list of answers has the numbers.

**What could be done?** After a run every class asks it. Up to six answers, one click each, on the same stage, with the same job losses. No new input fields, no winner. How many there are is decided by the evidence (task 229), so no text counts them.
- **The way in** is an outlined pill of 40 in the middle column, always at the same place, above "What it does to other countries". 20 of clear ground lie between the country and the pill. The map gives up 68 for it. Only for one country, not for the world and not on the map of other countries. It is there from the first month in which jobs are lost, and never for a run without job losses. A run "Too extreme for this model" keeps it, and that notice stays in sight.
- **A click puts the list where the map was,** 28 below the date. Rows, places and charts stay in sight, because there the answer shows. Title at 18 with ×, then the choices in the order of `POLICIES`: *Longer, higher benefits, Help into other work, Share the work, The state hires people, Tax profits, pay everyone, Cheaper hiring*. Each is 36 high, in windows below 880 only 32, or six don't fit. Under each name stands in 12 / 14 what it is (the table below), so nobody has to choose one to learn that. Never a number there: it would rank them. Each has an (i), see "The bill" below. The chosen one is an ink pill, like *Watch* in the top bar.
- **One click runs it.** The month stays, the figures walk to their new places in 500 ms, and everything of *Two futures* appears: white line, ink marks, "in the other". The chip reads "Compared with **the same run without this answer**": it is read alone, so it says without what. Never "doing nothing": benefits and basic income support are paid in both runs. Yellow is the run with the answer. The answer begins in the first month of the job losses, not in the month on the screen.
- **Three sentences below, 13 / 18, over the whole width.** Labels beside them cost a third of the width, and with six answers the text was cut off. The bill in ink with its amounts at 600, the last in soft ink. Before a choice stands: "The same job losses, and one thing done about them."
  - Under the name: what it is, at most 45 characters, without the limit of 1% of GDP, which is the same for all and stands in the (i).
  1. "**$437bn** paid by 2045, **$176bn** comes back." All amounts in this section are examples from the model of 2026-12-29.
  2. "**$281bn more debt** in the end." If interest is over a tenth of it: "**$653bn more debt** in the end, $223bn of it interest."
  3. "Disputed: …", at most 60 characters, one point. Both sides stand in the (i).

| Answer | What it is | Disputed |
| --- | --- | --- |
| Longer, higher benefits | 60% of former pay for as long as people look. | how much longer people then look for work. |
| Help into other work | Training, and help with the search. | how many take a job others would have got. |
| Share the work | Fewer hours, part of the pay from the state. | if the work never returns, it only delays the move. |
| The state hires people | Care or school work at half of average pay. | how many other jobs then go. Here 5.7m are hired, 2.0m others go: 3.7m more work. |
| Tax profits, pay everyone | Half of the rise in profits, for everyone. | how much less companies invest. |
| Cheaper hiring | New hires at lower pay cost companies less. | how many would have been hired anyway. |

- **The bill is one sum over the whole run, never an amount of one month.** Only over the whole run do the parts add up: paid, minus what comes back (more tax, less for welfare, health and police), plus interest, plus what rescuing banks costs more, plus what prices do to the debt, is the debt that is added in the end. India shows why: benefits cost $464bn there, but add $653bn of debt. "A year" stands nowhere on the screen. So an answer that has ended needs no words of its own: the sum says what it cost.
  - **If the range of the debt goes from less to more, no best guess is written as a result.** Then: "**$121bn** paid by 2045. What comes back is open." and "Debt then: **$205bn less to $103bn more**." In Germany and the United States that holds for *Share the work*, *The state hires people* and *Tax profits*. Never "pays for itself".
  - **If the whole range says less debt, it is open too.** It happened with *Cheaper hiring* before the model was corrected, and it can happen again with any country or curve. The range only holds what the studies leave open, not that our model lets state spending do too much (MODEL.md). So: "What comes back is open." and "Debt then: **open**. Our model says less, but it is too hopeful here." In the table "open", thin, with its bar. In the (i) the range, then that reason. So a debt is only ever written as a number when the whole range says more.
  - Until the ranges are there, the second sentence reads "Working out the debt". An amount that is taken back after ten seconds is worse than a short wait.
  - *Tax profits*: "**$698bn** paid by 2045, by companies.", always, also when the debt is open. The tax itself never counts as coming back.
  - If nothing comes back: "**$19bn** paid by 2045, nothing comes back."
- **In a sheet from below (phone, tablet, low window) the three sentences always stand,** also while the run plays: the sheet covers the pause button, so nobody could ever read them.
- **The caption moves below the list while it is open.** While the run plays, it stands where the three sentences are. Paused, the sentences stand there. So there is never both, and at 1280 x 800 everything fits.
- "Change its curve", *Look closer* and the map of other countries close the list and keep the choice.
- **Closed with a choice** the pill reads "With **Share the work** ×". A click on the name opens the list again, × takes the answer back. A comparison chosen before returns then.
- **"All side by side"** opens the panel of *Look closer* with one table. First row: "Without any of them", in plain numbers. Then the answers: name at 600, below it at 13 "$437bn paid, $176bn back", "$121bn paid, back: open", "$698bn, companies pay". Four columns show one moment: *Out of work, No income, Highest to lowest 20%, Economy*. In each cell the difference to the first row at 14 / 600, below it a line of 12: a white mark for "no difference", the range of 90% of runs as a bar of 10 (`#7fb0b5`, at least 3 wide), and our best guess as a yellow stroke of 3 x 14 on it. A dot would hide the narrow ranges. One scale per column. A click on a row chooses it, and the figures on the left move.
  - **The moment is chosen in the title row,** where the date stood: "Most out of work, **January 2041**" and "At the end, **December 2045**". The same moment for every row. It opens on the first. Where most people are out of work in the last month both would be the same table: then there is no choice, only "Most out of work at the end, December **2045**". The title is "All side by side", because "What could be done?" breaks into two lines beside them at 1280.
  - **The debt has its own column at the right, behind a hairline: "Debt, end of 2045", in dollars, whatever moment is chosen.** This is the one exception to one moment for every column. The bill comes later than the help, and a view that hides it behind a switch would be a lie. Dollars, because the row's name has dollars. The share of GDP stands in the tooltip. If the range goes from less to more, both ends stand there in two thin lines of 14 / 18 ("−$836bn to +$8.32tn") and without a bar, which would say the same. If all of it says less: "open" above its bar. Until the ranges are there it says "…", and the line under the table begins with "Still working out the debt and how sure each number is."
  - The range is that of the difference: both runs with the same strong and weak effects. Two separate ranges would hide nearly every difference. It comes from `rangeOfDifference`, never from subtracting two ranges. The numbers stand there at once, the ranges follow when they are ready.
  - **A number is strong (600) only when its whole range lies on one side of the white mark.** Until the range is there and whenever it crosses, the number is thin (420), so none is ever taken back. Screen readers hear "could also go the other way" after a thin number.
  - **Early deaths are not a column.** In the model they follow from being laid off, because that is what the studies measured. So most answers can't move them, and "the same" would read as "saves nobody". The place on the stage stays. While an answer is on, its (i) says the same as the line under the table.
  - **"The same" only if there is no difference.** One that rounds to nothing is "hardly any", on one line. In narrow columns "6.13m", "−2.6%", "−0.1".
  - **The line under the table,** in full, two lines at 1280: "Bars: 90% of runs. Thin numbers could also go the other way. The order says nothing. Some answers help early, others late. Early deaths are left out: the studies only cover people who were laid off." The head of the first column reads "Same job losses, against the first row". An answer without a rule in the engine is not in the list.
  - **An answer that does nothing here** says "the same" in its cells, and the reason takes the place of *Disputed*: "Changes nothing here: profits don't rise in this run."
- **Nothing here judges.** The order never changes. No column is called better, no colour, no sum of points, no sentence that names a best one.
- **Room in low windows (below 880):** while the list is open, *Working people, Resentment, Unrest* and *Prices* make way for it. They stay from 880 high, whatever the width. "All side by side" stays at the lower end of the list, and the sentences scroll if they must. In the table the first column is 200, a row 46 (44 below 800 high), text 20 and 18 high, the head two lines of 20, and 4 of room above it. So seven rows, the head and the line below fit at 1280 x 800 and 1366 x 768. In lower windows the rows scroll below a head that stays. From 1360 wide the first column is 216.
- **The (i) of an answer: the bill.** Title: the answer's name, then "$281 billion more debt" at 25 and "at the end of 2045, Germany", below it the range of 90% of runs. If the range goes from less to more, the big line is the range. Then five parts:
  1. *The bill, 2027 to 2045*, as a sum with a line under it: paid; −comes back as more tax; −saved on welfare, health and police; +more interest; +more to rescue banks; +prices make debt weigh more; = more debt than without this answer. Each line is what the run says. Only what rounding leaves goes into "saved". If the debt is open, the title of the sum is "The bill, our best guess" and its numbers are thin. Parts that round to nothing are left out. The amounts are rounded once, here, so that they add up, and the list and the table take theirs from this sum.
  2. *What it does here, at the end of 2045*, never at the month on the screen, or it says "State debt: almost the same" right under "$310 billion more debt". In people: "5.7 million are hired. Companies hire 2 million fewer because of it. 3.7 million more people work." Every answer has such a line, from the run.
  3. *What it rests on*: one row for each study with its number, its range from low to high and a link, one click from the answer and not on another page.
  4. *What we set*: our own sizes (1% of GDP a year at most, 60%, half of average pay), apart from the studies and marked as our choice.
  5. *What economists argue about*: both sides, from `POLICIES`.
- **The (i) of any other number while an answer is on explains the difference between the two runs first.** "16.5 million fewer people work", below it "than without longer, higher benefits, in December 2045". Two pills of 32: *Than without this answer* (chosen) and *Than without the job losses* (the chain of causes as before).
  - *Where the difference comes from*: one row for each cause, the largest first, "−14.8m Companies hire more where pay fell", below it in soft ink "34.0 million instead of 48.8 million". The rows add up to the number above: the engine gives every cause of a metric as an amount, for both runs. The places on the stage have no causes, only "Change since then". There the part names both numbers and leaves the causes out until the engine has them. A cause that is equal in both comes last: "0 Jobs lost to the shock, the same in both", because every class blames it first.
  - *What the answer has to do with it*: one or two sentences for this answer and this number, from the engine. Without one, the part is left out, never filled with a general sentence.
  - *Welfare costs* never hold what the answer itself pays. While an answer is on that the state pays, the tile says so where it stands: "without the answer" after its change, and the (i) says how much that is.
- **Later isn't more.** If a place has more people at the end than in the other run, but its highest month is about the same (within a tenth), its line reads "as many as in the other, but later". So nobody learns that sharing work makes criminals.
- **A saved picture and its file name name the answer, its bill and the other run.** Under the title: "With **The state hires people**: $481bn paid by 2045, $521bn more debt in the end", or "the debt is open". Each chart gets the line of the run without the answer, in ink and thin, and under the change a second one: "4.1% lower without it". The legend: *With this answer, Without it, Without the job losses*. Never "compared with" over numbers that compare with something else. File: `job-shock-ind-the-state-hires-people-2045-12.png`.
- **Keyboard:** Enter on the pill leads to the chosen answer, else to the first. Up and down choose, and the run follows 250 ms after the last step. Escape closes and keeps the choice, focus goes back to the pill.
- **Links** hold the answer and the comparison, and open with the list closed.
- **Phone:** the pill stands under the caption. The list comes as a sheet from below over the charts, so rows and places stay in sight. The table shows one column at a time, chosen from a menu, the bars below each other. The debt is the last entry of that menu. The two moments, there "Most out of work, **2041**" and "End of **2045**", stand in a row of their own above it and make way for "End of 2045" when the debt is shown.

**Changes in words.** Up to twice as much is a percentage: "23% higher". Beyond that a percentage says nothing to a newcomer, so the start stands there: "was 1.0%", "was 9.3 times". It holds for every number of a run.

### Sharing, and curves of one's own
- **"Copy link"** is a text button in the top bar on Shape and Watch, left of *Tables*. After a click it reads "Link copied" for 2 seconds, in a fixed width, so that nothing beside it moves. If the browser doesn't allow copying, the link appears below in a field, selected.
- **GitHub's mark** is the last thing in the top bar on every page and opens the code in a new tab. In the menu of a narrow window it has its words beside it, "The code on GitHub".
- The link holds the country, curves, dials, years, seed and, on Watch, the month. It opens paused at that month and never through the first visit. **The comparison is part of it,** always in full, so that an old link still shows the same story. In an opened link own curves are called "other curves", because "your curves from before" is only true for the sender.
- **Whoever begins a visit with a link reads what it shows,** in a line of 40 under the top bar: "This link shows **“AI stops improving in 2027”**. What exists by then is enough to replace many people. Companies need years to use it." Curves or answers of somebody's own are "someone's own scenario". Up to 840 wide only the name. It is the same for a copied link and one from the address bar, and it doesn't come back after a reload, because then it is one's own run.
- **If data or model changed since,** the same line says: "The data is newer than this link. The curves are the same, some numbers may differ." Below 600 wide: "Newer data: some numbers may differ.", on one line. It can be closed. With both, the sentence of the scenario needs more than 1300, and on a phone they take two lines of 18. Its 40 come from the stage, never from the charts.
- **A damaged link** says "This link is incomplete, so we can't show what was sent", with the button "Choose a country". Never curves that could pass for the sender's.
- **"Yours, on this computer"** is the last part of the menu behind the title in Shape, below the stories: the last six, each with its small curve, the country and the date. One is kept when someone presses "Watch what happens", never while pulling, and the same curves only once. The × forgets one, and its row reads "Forgotten. **Undo**" until the menu closes.
- The same six stand in the menu of "Compared with", if country and years fit.

### Guess first: six questions
Watching teaches less than being surprised. So the learner draws a guess before the model answers. Drawn and tried with real runs: `#/questions` and `#/questions/spending`, `shops`, `profits`, `benefits`, `tenfold`, `mexico`. One to two minutes each. The word "lesson" stands nowhere, and there is no score and no "right" or "wrong".

**Ways in.** "Questions" in the top bar of every screen, before "Tables". At the end of the short story two buttons of the same size: "Guess first" (yellow) and "Pick a country" (outlined).

**On the map stands a question, not a link to questions.** In the empty sea below Africa, between South America and the legend, on the same bottom line as both: the question at 18 / 26 (25 / 32 from 1600), its 100 figures in two rows with the yellow ones, then "**Draw your guess**" (yellow, 40 high, the only yellow button on this screen) and "All six questions" as text. No card, no frame, no heading above it. 372 wide below 1360, then 400, 480 from 1600, its right edge 32 to 56 left of the legend. Drawn at 1280 x 800, 1366 x 768, 1440 x 900 and 1920 x 1080.
- The map stands 4.5% of the window height higher for it, where nothing was. No country is ever covered.
- It is the first question that this person hasn't guessed yet, in the order of the overview. After all six: "Your six guesses" as text, no figures and no button.
- As soon as someone zooms or moves the map it fades out in 200 ms, and comes back with the whole world. Below 1200 wide or 700 high, and on phones, one outlined pill under the search instead: "Guess first: six questions".

**The overview.** The same split as the question itself: left on `--ground` the title at 36 "Guess first, then see", one line of text, and six rows of equal height with a hairline above each, the question at 22 (25 from 1700, 18 below 1360). Right on `--deep`, without gaps or cards, one line for each row: a white dot at its start as long as nobody has guessed, afterwards the white guess and the yellow line of the model with both numbers at the end. So the page fills up with one's own guesses. They stay in this browser. The whole row can be clicked, and its line grows into the large chart in 500 ms.

**One question, one screen, and nothing on it moves its place.**
- Top bar: "All questions", then six short bars, the present one thicker.
- Left column, 496 wide (640 from 1700, 440 below 1360), on `--ground`: the question at 36 / 44 (25 below 1360), one line with country and year, then **100 figures** in 5 rows of 20: those whom the shock can hit, in the colours of their groups, from the facts of the country. As the months of the loss pass, some turn into ghost seats, spread by the seed and never in a pattern. Under them, 13: "100 people at desks. 10 lose their job." Below that the space for the answer, empty at first.
- Right on `--deep`: one chart. Title at 18, "compared with no job losses" at 13. Zero line in the middle, five marks from "10% higher" to "10% lower", years below. **The scale gives nothing away:** the same up and down, set for each question.

**1. Draw.** A white dot of 18 with a ring stands at the start of the zero line, beside it at 18: "Draw your guess from here to 2036". After 600 ms the dot slides 32 px along the zero line and back, once. It never shows a direction. The line follows the pointer, with the value 16 to the right of the pointer and on the side away from the line ("8.0% lower"), and runs on level and dotted to the last year. Letting go early is fine: the rest stays level. Drawing over a part changes that part. Then "See what happens" fades in at the lower right, where "Watch what happens" stands in Shape.
- Keyboard: the guess is a slider group with one value a year. Left and right choose the year, up and down change it by a twentieth of the scale, and the years after it follow. Enter plays.
- **White is the guess, yellow is the model,** as white is the other future in *Two futures*. A line that is given stands in `--map-3` from the start.

**2. Watch.** All 120 months in 7 seconds, evenly, without speeds or pause. The date runs at 36 in the upper right. Nothing else moves but the yellow line and the figures. With reduced motion the finished line fades in.

**3. Understand.** In this order, in the space that was kept free: why, at 18 / 26, three or four short sentences. The name that economists use, in 600. How sure it is: "In 90% of runs with weaker and stronger effects: 0.9% to 7.1% lower. Your guess lies within that. *How sure is this?*" At the same time the range fades in behind the lines at the strength of "less sure". It comes last on purpose, because before it would give the answer away. The second sentence appears whenever it is true: a guess far from the yellow line may be just as possible, and the learner should know. Where there is no range (pay of one group, trade between countries), the text says whether the effect comes from research or from our own judgement. The names and values stand at the ends of the lines, at least 44 apart. The date leaves.
- Buttons at the lower right: "Try it yourself" (yellow) opens Shape with this country and these curves. "Next question" (outlined). "Guess again" (text). After the sixth, "Next question" becomes "Choose a country".
- Below 1% a value has two digits ("0.35% lower"), so that "ten times that" can be checked in the head.
- An (i) beside the title of the chart, as everywhere.

**The six.** Each plays where its effect can be seen. Values from the model at 06f3bbb, only to show the size: the app never has them typed in.

| Question | Run | Line, scale | Why | Name | Must hold |
| --- | --- | --- | --- | --- | --- |
| 10% of desk jobs go. How much smaller does the economy get? | US, office and professionals lose 10% in 2027, output kept | GDP, 10% (2.7% lower) | People who lose their pay buy less. So others sell less, earn less, and buy less too. Companies that sell less build less, and banks lend them less. Each round is smaller than the one before. | Economists call this **the multiplier**. | GDP falls, by less than half of 10%. Spending and investment are its two largest causes |
| 30% of office workers lose their job. What happens to pay in shops? | US, office loses 30% in 2027. "No shop job is among them." | Pay of the group, 15% (3.9% lower) | Many of them look for work in shops. When more people want the same jobs, companies can pay less, also to those who were always there. | **the wage curve** | Pay in shops falls by 2% or more. At the end shops have at most 0.5% fewer people: none is drawn, a few go because others buy less |
| Companies can do without 10% of their people. What happens to their profits? | Germany, all groups lose 10% in 2027, output kept | Profits, 40% (24% higher) | The saved wages alone would raise profits by {33%}. But wages are also what customers spend: selling less takes {10} points away again. The rest stays with the owners. | What everyone buys together is called **aggregate demand**. | Both causes have these signs, and the whole range lies above zero |
| 10% of jobs go. How much spending do unemployment benefits save? | France, all groups lose 10% in 2027. Given: the line "without them" | Household spending, 6% (4.5% lower without, 3.0% lower with) | The gap between the two lines is what counts. Benefits replace a part of the lost pay, so people go on buying. Spending still falls, though the companies make as much as before and pay fewer wages: most of the higher profits stay in the companies, and owners spend only a small part of what they get. | **an automatic stabiliser** | With benefits spending falls by less in every month, and the gap is smaller at the end than after two years. Spending ends below the start, and owners get less than half of the higher profits |
| Ten times as many jobs go. Is the harm ten times as large? | US, all groups, 10% in 2027. Given: the line for 1%. After the run also a dotted line "ten times that" | GDP, 10% (0.5% and 7.6% lower) | A small loss is absorbed. In a large one people stop paying their loans, banks lend less and companies build less, and each makes the others worse. | **the financial accelerator** | More than 10 times. The text says that the strength of these effects is our own judgement |
| Jobs go only in the United States. What happens to Mexico? | `Simulator.world()` with the US, all groups 10% in 2027. Given: the line of the US | GDP of Mexico, 10% (2.6% lower) | The United States buys less from Mexico, so companies there sell less, and let people go in turn. | **spillover** | Mexico falls, by less than the US |

- **A test holds every question to its text.** It runs all six with the real data and checks the last column and that every line stays within 90% of the scale. Data and model still change. If a claim is no longer true, the build fails and the question is rewritten, never the number.
- The run starts when the question opens. The one about Mexico needs all countries, about as long as a guess takes. If it isn't ready, the button reads "Working it out" with the bar of the world run in it.

### Save this run
A menu under "Save this run" in Watch with two lines: every month as a table (CSV), this month as a picture (PNG, 1920 x 1080). Both leave the app, so they must be honest without it.
- **The picture names what was added.** "Where the people are" ends with *Too ill to work*. *Living from crime* and *Died early* stand apart below it, headed "Because of the job losses", as "6,460 more" and "80,700 more", without bars: on the scale of the groups they say nothing. "likely fewer" stays wherever the app says it.
- **The range comes along:** under each number "7.0% lower (3.9% to 15% in 90% of runs)". If it isn't worked out yet, the button waits for it. The whole world has none.
- Three lines, three looks: with the job losses solid, what comes later the same colour at 40%, without them `--ink-soft` and thin. Never the same grey for what comes later and for "without them".

### Tables
Ground `--plate`. Left a list 200 wide: *People* (Occupations, Income bands, Where income comes from), *Economy* (Kinds of business, Who makes the GDP, Spending and saving, The state), *World* (Countries). Right of it, from x = 256: a title that is a sentence, "What people in the **United States** do", in which the country is a button, one line of explanation, and "Download as CSV", which contains source, year and quality for every number. A table of few columns narrows the whole page to what it needs, at least 832, so that this button and the line at the bottom stay beside it. No column is cut off while there is room.

- **Groups first.** A group row is 44 high, 600, with its figure and a bar in the colour of the group. Its members follow, 32 high, indented by 32, grey bars. Every group row is the sum or the average of its members, and the explanation says which.
- **At most six columns.** Numbers right-aligned with equal digits. One or two of them are shares with a bar in the cell, all bars of a column on one scale. Units stand in every cell ("44.9 million"), not in the header. One decimal, also for "1.4 billion".
- **Sorting** by a click on a header: groups change places among each other, members only inside their group. The sorted header is ink and 600 with an arrow.
- **Last column: the quality mark.** Its meaning stands in one line that stays at the bottom. A click anywhere on a row opens the sheet "Where it comes from" for that row.
- No number: "no number" in soft ink, never 0 and never a dash. Placeholders count as no number.
  - A row without a single number is left out, and the explanation says how many: "8 occupations have no number for this country."
  - If a column is known for the groups only, the cells of the members stay empty, and the explanation says it once: "Pay is known only for whole groups."
- **Never show our own assumption as a result.** If an estimate was made by dividing by a number, no column may divide it by that number again. Example: the GDP of a single kind of business is split by its workers, so "For each worker" exists only for the groups that were really measured.
- **Three digits are enough:** $90,700, 683,000, 12.5 million. More looks exact and isn't.
- Bars of one column share a scale only if they are parts of the same whole. The debt of the state has no bar beside taxes.
- The five fifths are called *Lowest 20%, Second 20%, Middle 20%, Fourth 20%, Highest 20%* everywhere.
- The header stays while scrolling. Countries has a search, and a click on a name leads to the country. Under 1024 the list becomes a menu in the title, and only the name and the sorted column stay, the rest unfolds.
- Income bands use the five fifths and add the highest 1% if the data has it.

### How it works
One picture that holds the whole model, and nine sentences that walk through it.
- Left, 416 wide: the title "How one lost job moves everything else", then nine numbered sentences from `docs/MODEL.md`. Pointing at one or moving through them with the arrow keys lights its links and boxes in ink, the rest stays pale.
- Right, 912 wide: twelve boxes of 164 x 64 on a grid of 236 x 176. *Your scenario* is yellow. The loop jobs, people out of work, what people spend, what companies sell, back to jobs is always readable as a circle.
- **A solid line was found by research, a dotted one is our own judgement so far.** That comes from the source of each effect, never by hand, and a link of several effects is solid only if all are. The page gets better by itself when a study replaces a guess.
- A click on a link shows its effect below the picture: the number as a sentence, "People without pay spend 22% less", the range, where it was measured, how sure we are, the study.
- Below, by scrolling: *Does it match what really happened?*, what is held still, what the model can't say, every effect, every source.
- ***Every effect* is folded by what it is about** ("Prices and the central bank, 11 effects"), all groups closed. The search above opens what it finds, looks at the sentence, the topic and the study, and closes them again when it is empty. Two parts: "In the simulation" and "Looked up, but not in the simulation". Which is which the build reads from the code of the engine, never by hand. Inside a group a table in the style of *Tables* (on a phone each one a paragraph: the sentence, its range and how sure, its sources; a publisher once, however many of its tables were used). The limits do the same on a phone.

**Does it match what really happened?** The model beside seven real crises, from `Simulator.comparison()`. The misses are as visible as the hits.
- One row for each figure (56 high, name and what it is a share of), one column for each crisis, headed "Greece, 2008 to 2013, 24% of jobs gone". No tabs: the names of the rows stay while the crises scroll past them.
- In each cell a line 184 wide: **an ink dot for what really happened, a yellow bar for the model,** from `model` to `modelOutputKept`. The bar is a dot where both are the same. Beside it the real number in 600 and the model's in soft ink. Columns have fixed widths, so that lines stand below each other.
- Two groups with one scale each, the same for all crises: "How high it got, in %" (0 to 100) and "How far it moved" (with a mark at zero). Small differences look small, and that is right.
- `fitted` gets an asterisk and the line "We set one of our own rules so that this fits. It proves nothing about the model." No real record: "no record", and no dot.
- The text above it, checked by the model architect whenever the model changes. One line: "Partly. We gave the model the job losses of 7 real crises and compared the rest." Then two columns of 432 with short lines, then the last sentence over the full width at 18:
  - **What fits, and what doesn't, follows from the numbers, never by hand.** A line stands under *What fits* if the real value lies inside the model's range, with an asterisk if we set a rule for it. All others stand under *What doesn't*, a wrong direction first. "GDP in the United States: really 2.5% lower, in the model 1.2% to 2.0% lower."
  - **"It doesn't show a crash like 2008.** There banks and sales fell first and took the jobs with them. Here companies let people go because they need fewer."
- The model's range always runs from the smaller to the larger number: "67 to 68", "−12 to −10".
- While it calculates (about 2 seconds), the rows stand there with the real dots, and the yellow bars grow in when they are ready.
- A click on a cell opens the sheet with the records behind the real number.
- **Prices are tested on their own,** below that table, from `Simulator.priceCrises()`: only the unemployment of four real crises goes in. One row for each crisis, 57rem wide at most, because there is one number and so nothing scrolls sideways on a phone. The marks are the same, ink for what happened and yellow for the model, on one scale with a mark at zero. Which ones come close (within 2 points) follows from the numbers. The three crises by which we set the rule have the asterisk, and a sentence says that nobody knows how prices would have gone on.
- On a phone the sentences stand alone, each with its small part of the picture.

### Other sizes
- **Under 1360:** names 160 and set in 13, places 336, country 300. Plates of 160 pad 8 at the sides, so that the unit fits on one line.
- **Prices** are the last of the rows under the country: "**27.7% lower** than without the shock", without a bar, since the words need its room. A newcomer read "27.7% lower" and didn't know than what. It would also read as if shops had cut their prices, so the line below says what the same prices are against the first year and what they would have been: "up 13% since 2027, not 56%", or "down 11% since 2027, not up 27%". Within 1% it says "about the same as in 2027". Where prices at least double without the shock it says "twice as high as in 2027, not 2.4 times". The rise without the shock is the one expected for that country, and the (i) says both numbers and how they belong together. On a tablet the name of each row stands above its number, or four wouldn't fit. A country without prices in the model says "not simulated here", without a bar and without 0%, and its (i) gives the reason that is true for it: no rule for its kind of central bank, no record of its interest rate, or no record of how its money works. The world has no row, because nobody adds up prices in different money.
  - A row is 26 high. Where the country would become lower than 120, the four rows stand closer, 19.5 each, so that they take no more than three did. On a phone a row is 24 and the band is 10 higher. A phone lower than 644 has rows of 19.5, and its band is 30 higher, so that the range of unrest isn't cut.
- **Low windows (under 800):** the charts keep at least 48, and the stage gives up height for them. A country that would be lower than 64 isn't drawn. Under 700 the list of answers comes from below on laptops too, because its sentences have no room in the middle column.
- **Tablet, 1024 and below:** Watch puts the country away. The path of the figures stays, 80 wide. The band starts with one row: the date, the sentence, "What could be done?" at the right. Below it stand working people, resentment, unrest and prices in one row, then the timeline and the numbers, in three columns up to 919 wide.
  - **The charts matter more than that row.** Below 800 high it gives way, so that the six charts keep at least 48.
  - The list of answers is a sheet from below, 576 wide, on plate, without another ground behind its sentences. It closes with Escape wherever the focus is, and when *Look closer* opens.
  - *Look closer* shows kinds of business in one column with their full names, and scrolls. It has no date of its own there, because the date stands in the band, so its tabs have the whole row.
  - "What it does to other countries" stands under the places.
  - "Simulation, not a forecast" has a line of its own on top of the stage, 20 high, at the left margin. *Look closer* never covers it.
  - The top bar puts its links behind the menu as soon as one doesn't fit, also when the chip appears. Below 900 the chip reads "With **the same run without this answer**", and the country's name is never cut to a letter.
- **Shape and Country on a tablet:** Shape becomes 2 x 4 and scrolls, the deep band stays in view. Country puts the map on top, 240 high.
- **Phone, 640 and below, built last** (lead, 2026-12-28). Until then a simple fallback under 1024: one column that scrolls, nothing overlaps or leaves the screen, and where Watch doesn't fit it says "Watch needs a wider window" with the way back to Shape. The full layout: margins 16, everything a finger touches is at least 44 high. Drawn at 390 x 760, the room that is left between the browser's bars.
  - **The way to other countries** is the first line of the menu on Watch: "What it does to other countries". The band has no room for another button there.
  - **Top bar, 56:** left the name on World and Country, but the country as a button in Shape and Watch. Then the switch. Right a button with two lines, which holds Tables, How it works and the way back to the world. Nothing ever breaks into two lines: a long country name ends with "...".
  - **World:** the search on top, then the map over the full width. The map is as high as the room and wider than the screen: it opens on Europe and Africa, a finger pushes it sideways, two fingers zoom. Legend in one narrow block at the bottom left (196 wide). The search opens over the whole screen.
  - **Country:** one column that scrolls. 192 of deep ground with the name at 40 left and the country in yellow right, then the light part: the 100 people in 5 rows of 20, figures 28 high, the list below in one column, rows of 32, then the four facts in 2 x 2. The tabs scroll sideways. On the three about money each fifth has its people and its coins under its own name, so amount and people stay together (Dev's solution, better than a list below). "Shape a job shock" stays at the bottom over the full width.
  - **Shape:** one group at a time. It opens on the group with the largest loss, not on the first. A finger on the figures changes it.
  - **What it does to other countries:** date, map over the full width, legend below it, then the list and its sentence, in one column that scrolls. *Map / People* stands above the map. The country with the shock is named in the menu, not in the top bar.
  - **A question:** question, figures, chart, answer, in one column. When the model has finished, the page moves up by itself in 400 ms until the first sentence of the answer stands below the chart, else nobody knows that there is one. With reduced motion it jumps.
  - **Watch, without scrolling:** four places in one row on top (92 high): *With benefits, No income, Stopped, Too ill*. Eight rows below, the names in one or two words (*Farming, Factory, Building, Shops, food, Care, health, Office, Professionals, Managers*), "24.7m, pay −7%" under each at 12 and below it the bar of the pay, in all eight rows or in none (from rows of 33 on), plates from x = 120. Then crime and early deaths as numbers without marks. Then the deep band, 196: play, date, timeline, speed as one button that changes on each touch, and the six charts in pairs to swipe.
    - People walk through the rows from the plate to the place, over everything else but the headers. The country is left out.
    - A touch on a row, a place or a chart opens its (i). There is no room for twelve small ones.
    - Working people, resentment, unrest and prices are the last page of the charts. The caption takes the place of crime and early deaths while it shows. "Simulation, not a forecast" and "1 figure = 400,000 people" share a line of their own at 12 above the four places and never leave.
    - **Look closer:** one column that scrolls inside the panel, never two beside each other. The sentence runs over two or three lines and is never cut. *Business*: name and jobs, one kind under the other, each 32 high. *The state*: "Comes in", then "Goes out". *Homes and banks*: homes, then offices, then the charts in pairs. *Society*: pay, then the shares of all income, then three numbers and below them three. The date leaves the row of tabs, because it stands in the band below. The tabs scroll sideways.
    - Under 700 high the charts lose their curve, never the stage a row.
  - **Look closer** and the sheet cover the whole screen.

## The figure

A box of 10 x 20, drawn by `drawFigure`. Hat, hard hat, cap and toolbox, apron, cross, folder, open collar, tie and briefcase tell the groups apart.

- A seat is 1 wide and 1.72 high. The figure takes 0.9 of its height.
- **A seat is never narrower than 7 px.** If it would be, raise the people per figure one step (1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10 ...) instead. At 1440 x 900 the United States has about 1,500 figures of 120,000 people, at 1280 x 800 about 900 of 200,000.
- "1 figure = 120,000 people" stands under the rows of people at all times, with one figure in front of it.
- **Places close ranks.** Who came first leaves first, so gaps open at the front. A gap is filled at once by the figure from the last seat, which slides over without walking poses. A place at rest never has holes. **The same holds for rows of work:** no ghost ever stands to the left of a person. If the own people of a group leave beside newcomers, the newcomers move up to the edge.
- Places may pack their seats closer, down to 60%, if the highest month of the run needs it.
- Draw each group and pose once into a sprite at the pixel density of the screen. Two canvases: standing people, redrawn only when a seat changes, and walkers, redrawn every frame. 2D is enough: 60 frames a second at 1920 x 1080 and pixel density 2 with 1,700 standing and 447 walking (Apple M1). Without a graphics chip that size drops to 30.

### Walking
- A walk goes from the edge of the row through the country to the lowest seat that is free on arrival: one smooth curve with a soft start and a soft end. Each walker has its own lane, spread over the middle third of the country, so many read as a stream and not as a swarm. Between two places the way is direct and takes 70% of the time.
- Two leg poses, 7 changes a second, body 0.8 px up on every other one. White outline of 1.15 px while walking.
- **A walk takes 4 months at every speed:** 4 s at Slow, 1.3 s at Normal, 0.33 s at Fast. So the picture depends on the month alone, and nobody leaves a place before sitting down. (Changed after building it: walks of fixed length left the places full of holes at Fast.)
- Departures spread over the whole month. Two people from one row never leave in the same frame.
- More than 350 at once: the rest of that month's people change seats without walking, ghost and figure fading over 200 ms. The counters are exact at all times.
- Position is a function of time alone. Pausing freezes people mid-step, and scrubbing back gives the same picture.
- **While scrubbing** nobody walks: people are where that month has them.
- **Between screens** the old one stays until the next can stand complete, then both cross in 200 ms. Never an empty frame, a jump or a second fade. Two changes tell something and take longer: from the country to Shape the map and the page open like a curtain (520 ms) while the hundred people walk to the cards of their work (700 ms), and only then the curves draw themselves; back the same way. A question grows out of its row. With reduced motion only the 200 ms remain.
- **Reduced motion:** nobody walks. Seats fade over 200 ms and Fast is 3 months a second. The number of people who moved this month stands in the middle: "In March 2031, 412,000 people lost their job, 280,000 found one."

Counters change once a month and never roll. Nothing pulses, glows or bounces.

## The curve editor

Eight graphs, about 330 x 286. Header (44): figure, short name, people. Footer: "53% of its jobs lost by 2040" and "37% new by 2045, at 63% of old pay".

- **A line of zero with losses below and new jobs above**, both on the same scale: share of the starting jobs, per year. The zero line stands at 42% of the height. All eight graphs share one scale, 10% a year at first. It grows in steps (10, 20, 50, 100) when a line is pulled against the edge, and only after letting go does it shrink.
- **Pay sits inside the yellow.** The outline is the number of new jobs, the solid part is the pay that comes back. Solid to half the height means half the old pay. Pay above the old one rises over the outline.
- **Pull the line anywhere.** There are no points to find. The year under the pointer follows, its neighbours follow less: `weight = exp(-(d / r)^2)` with r = 1.6 years. With Shift r = 0 and only that year moves. Within 10 px of the line the pointer takes the line, else the nearest of the three that can be taken.
- While pulling: a ring of 14 on the line and a label with two lines, "2034 alone: 4.6% of jobs" and, soft, "All years: 16%". With one number only, people read it as the sum. The label stays inside the graph and flips sides.
- **A click chooses a year, a pull changes the curve.** Press and release within 4 px changes nothing. After a click, and after letting go of a pull, a label with a minus and a plus stands at the foot of the card, over the two footer lines, and a ring marks the year: they change only this year, to the next half percent, pay to the next 5%. So "2% in 2027, 5% in 2028" can be entered exactly, without an input box.
  - It is always at the same place and never in the drawing: following the line the buttons would run away from the pointer, and beside the line they cover the year one wants to click next. It goes with Escape, a press on another year or outside the card.
  - New jobs have both numbers in one label, "2030 alone: 1% new jobs" and "Paid 50% of old pay", each with its two buttons, because the pay line of few jobs is too thin to hit.
  - Buttons 28, on touch 40. Holding repeats.
- **Moving sideways draws.** Up and down pulls the bump. After 12 px sideways every year the pointer passes gets its height, and within 6 px up or down it stays level, so that a trembling hand draws a flat line in one stroke. Nothing else changes.
- The line under the title says what the area is: "The dark area is the jobs lost in each year: pull it down, or draw along it. Yellow is new jobs: pull it up. Solid yellow is what they pay. Click a year to set only that one." The dotted line reads "3% a year".
- **Start and end** are two flags on the time axis, hit area 24. Dragging stretches the curve between them. New jobs have their own two flags above the line, shown on hover and focus.
- **Presets** are seven small drawings with a name. The first is "None", a flat line on zero, and clears. In a graph's menu it stands beside the heading. The row on top says "All 8 groups at once" and keeps how hard each is hit. Its switch, Jobs lost or New jobs, decides which line the shapes change: they are drawn as in the graphs, losses hanging down in their colour, new jobs rising in theirs. The menu in a graph's header sets one.
- Double-click or Backspace on a line sets it to zero. Undo and redo with the usual keys, 50 steps.
- **Keyboard:** each line is a slider group. Left and right choose a year, up and down change only that year, to the next half percent, with Shift by 5, pay to the next 5%. Screen readers hear "2031, 8.4% of jobs lost a year".
- In Watch, "Change its curve" in an opened group shows the same graph at 440 x 320 over the country. The run follows while pulling.

## Charts

- Each chart draws two lines: yellow **with the shock**, pale **without it**. The area between them is filled with `--deep-raised`. That gap is the message.
- Lines are 2 px, the pale one 1.5. What has not been played yet is a dim line. A dot marks now.
- **How sure it is, without a word.** From `Simulator.range()`: the area from the pale line to the nearer end of the range keeps `--deep-raised`, for that much changes in 90% of runs. The rest of the range has the same colour at half strength, on both sides of the yellow line. Tried in motion: yellow turns to olive on the dark ground, hatching flickers in six small charts, and a range that grows with the months moves six shapes at once. This one stands still from the start, and only the dot moves.
  - If the range reaches across the pale line, nothing is sure, not even the direction. Then all of it has half strength.
  - Its one explanation stands right of the timeline, 14, soft: a swatch of 24 x 12 at half strength and "less sure". It opens the sheet of the GDP at *How sure is this?*
  - **The line stays the main thing.** Real ranges are wide and lopsided: GDP of the US ends 6% lower, but 3.5% to 14% in 90% of runs, China 6%, but 3% to 27%. If the scale covered all of that, some lines would be nearly flat. So the scale covers the range only until the line's furthest point has 45% of the height. A range that goes further fades out over the last quarter of the chart. Then the numbers have to say how far: with the pointer in the chart, the line of the change reads "6.3% lower (3.5% to 14%)", and the sheet always says it. Without decimals from 10% up.
  - It is calculated from Shape on, in the background after the last pull, so it is mostly there when Watch opens. If it comes later, scale and range ease in once within 400 ms, and never while someone drags in a chart.
  - The words are "in 90% of runs", never "with a probability of 90%". Asked why the bad end is so far away, the sheet says: "Bad loans, less lending and less investment feed each other, so strong effects add up."
  - Not with a comparison: the same assumptions hold in both futures, so two ranges would make their difference look less sure than it is.
  - **The whole world has a rough range.** It ran 16 times, every cause drawn within its range and the same way in all countries, and the band goes from the lowest to the highest of those runs. It looks like that of a country and comes some time after the last month, never with the first months alone. The sheet says how it was made and that it is rough: "about 4% to 11% lower in 16 runs". Until then "The range is still being worked out." A phone or a computer with fewer than four cores has none, and there the sheet says so. The saved picture of the world has none either.
- Text, each on its own line: name (14), value (20, 600), change against "without the shock" in words (14). No axes in the small charts, except for a zero line when values cross zero. Opened large, a chart has 4 round marks at the left and hairlines.
- The vertical scale runs from the lowest to the highest value of both lines, and never less than 4% of the value, so a tiny change looks tiny. Large charts say so when the axis does not start at zero.
- One time for all: hover or drag in any chart moves the playhead in every one.
- A click on a chart opens the sheet at "Why it moved".
- Never two scales in one chart. A pie only as the small sign of a share beside its number, never as a chart.
- In the tables, bars stand inside the cells in `--ink-soft`.

## The sheet: why it moved, and where it comes from

One sheet for every number, chart and table. 480 wide, from the right, full height, over a veil. Under 640 px it fills the screen. It opens in 240 ms, Escape and a click on the veil close it, focus goes back to where it was. Two tabs, for simulated numbers. For a plain fact there is no tab bar, only its origin.

**The (i)** is a ring of 16 with a hit area of 32, 4 px behind the name of the number, in the soft ink of its ground. A click on (i) always opens "Where it comes from".

**Where it comes from,** from the top:
1. Name, the number at 36, its month and the change in one line, then what it is in one or two sentences.
2. **How it was worked out:** the steps as a sum. Amounts right-aligned, a plain reason beside each, a line, the result.
3. **Records used:** one entry each. Name and value. Then quality mark, quality in words, link to the source, year. Then the most telling check in words. A click unfolds two blocks (the user, 2026-12-29: "more legible spacing across sections and some icons in the front of the properties"):
   - **Properties** in two columns, an icon of 16 before each name: source, place in it, year, day read, licence. The values begin on one line, 128 from the left. A method and a long note stand under their names and use the full width. Of a method only the gist is there, the rest behind "The method in full": short paragraphs, each with a bold title where the data gives one. The icons are of the family of the menu.
   - **Checks,** 16 below, one row each with a line between them: sign, who says it (link) or what was done, what was found, and at the right the other number in our unit with its year. Signs: a tick agrees, ≠ differs and we know why, ? differs and nobody knows why, a dash has nothing to compare with. The words always say it too. The day stands once beside the heading when all share it. Technical notes are behind "More".
   - **Like with like:** a number of another year is compared with ours of that year, "for 2024 both say $29.3 trillion". What counts in another money or measure says so and shows no number. Two checks that found the same are one row with the notes of both. No check is left out.
4. **Effects behind it:** the sentence from *How it works* with its number in it, a line from low to high with the value we use as a dot, how sure we are in words, the study. For our own rules: "Our own judgement. No study we found measures this."

**No sign of the workshop.** No names of files or fields, no units such as "log odds", no arrows, no "awaiting a study". Codes of a source stand only behind "Exact place and checks". Many records of one kind are one entry, "What each kind of business buys from the others: 784 numbers", and open as a small table.

**One thing has one number.** The sheet shows it in the form of the stage: resentment "85%", the chance of unrest "5%" with "This is our best guess. Likely is anything between 0.6% and 29%." below. A box that counts only what the shock adds says "more": "744,000 more".

**A note directly beneath a table** (16, `--ink-soft`, at most 46rem wide, 24 below the last row) says what the simulation does not do with these numbers, and why. Only *Religion* has one: "Losing work may change religious life, but the evidence is thin." The same words stand in *How it works*. The table is called "Religion in the United States", never what people "believe": the source counts who belongs to which religion, or to none.

**Quality marks,** the same everywhere: full circle *published*, half circle *modelled by the publisher*, empty circle *our estimate*. Always with the words in the sheet, alone with a tooltip in tables.

**"≈" stands only before an estimate with a method.** A value without one never ships: the build refuses it. On *Watch* the sign also stands before a number that begins with an estimate of ours.

**Estimates in place:** "≈" before the number, "our estimate" for screen readers, and a tooltip with the method in one line. In charts and on the map an estimate gets a fine diagonal hatch. Simulated numbers don't get the "≈" one by one: the notice at the top says it for all of them.

**The notice at the top of Watch** (the user, 2026-12-29): an icon of 16 and one line of 14, close under the date, on the map of the world and in *What it does to other countries* too. On tablets and phones, where the date stands in the band, it is the first line of the stage. While a panel lies over the date it stands at the right end of the row "1 figure = 120,000 people", as in the short story.
- **Normal:** a circled i and "Simulation, not a forecast" in `--ink-soft`. **Outside the model:** a triangle and "Too extreme for this model" in ink and 600. Words, icon and weight tell them apart, never a colour, and no alarm red. The line keeps its height and place, so nothing moves when it changes.
- **A click opens a short text below it** on plate, at most 352 wide, with "How it works" at its end. Normal: what the simulation shows, what it leaves out, and when the line warns. Both name the figures that have no limit yet. Outside: a list of the figures that went further than any real crisis, each with its first month and what it was there ("**GDP** from February 2031. In Greece from 2008 to 2013 it fell by 27%."), then "**Read the direction, not the numbers.**" Both also count the effects that are used further than their studies looked: "3 effects in the model are used further than the studies behind them looked, the first since March 2028. That makes the numbers less sure." That alone changes nothing in the line itself, because it happens in most runs. In the (i) the same stands at the effect itself, with what went further: "Since October 2028 this run goes further than the study looked: unemployment is above 10.8%. So here the effect is less sure." A world run also says in how many countries. With the shock in one country the warning comes when that country is outside, even if the world isn't.

From the month on that is beyond what the model can say, the time axis is a broken line. The limits are read from the records of the real crises. **What can only be said roughly is said roughly,** never refused: an exact amount with "too extreme to say" below it contradicts itself. When jobs are outside, the welfare tile says "about $2.4 trillion" with two digits and, behind the triangle of the notice, "about 20% higher" in steps of 5. The (i) says since when and why. The slide does the same.

**Why it moved shows the whole chain at once,** from the result down to what the person drew. Nobody has to click to understand.
1. At 25: "Tax collected is 10.7% lower", below it "than without the shock, in May 2033".
2. "because", a bar and "62% of it" in soft ink, close above the largest cause at 18, to which they belong, and 24 below what stands above: "Less pay is taxed", with its own number in a line below: "People earn $1.1 trillion less in a year".
3. And so on, always the largest cause, at most five steps, until "It starts with the job losses in your scenario" (or "the new jobs") and "Most of them: Professionals, 24% of its jobs lost by 2040, as the ready-made scenario 'Software takes the desk work' has it", with "Changed by hand: …" below if a curve was changed, and the yellow button "Change this curve". It leads to that graph in Shape. The group named is the one with the most people, not the highest share. Never "You drew it": in a story or a link that isn't so.
- **When output kept hardly matters,** a line under the reasons for GDP says so: "Companies could make more than people buy. So if they made a little more or less without the workers, it would hardly matter here." It only stands there if the app has tried it: 20 points more and 20 less move GDP by less than 5% of its change.
- **Every cause has two sentences, and the sign of its own push picks one:** "Households spend less", "Households spend more". One function for the chain, the chips beside it, the steps of the sum and the sentences of *Look closer*. All sentences stand on task 206.
- **The number below a reason has to go the same way as the reason.** If it doesn't, because an effect takes months or its series is only a stand-in, the number is left out and the chain ends there. For pay, house prices and state debt it ends with "This still comes from the months before."
- **The other causes stand in one line under each step:** "Also: Shops sell less 24%, Companies earn less 14%". A click takes that way instead, and everything below it is exchanged in 240 ms. Back with the arrow key left or by a click on the earlier step.
- Percentages are parts of everything that moved it. If something pushed the other way, the line says so: "Against it: new jobs 9%".
- **How sure is this?** Under the big number stands "2% to 9% lower in 90% of runs", at 14. Below the chain of causes follows the section:
  - 90% of runs are not all runs, so nothing here says "sure", "at least" or "at most". The first sentence: "It falls in nearly every run. How far is less sure: we ran this 200 times with weaker and stronger effects, and in 90% of runs it is **4.1% to 27% lower** than without the shock." Under the bar stand "from 4.1%", "to 27% lower" and "our best guess: 7.6% lower". If the range crosses zero: "Not even the direction is sure."
  - One bar of 432 x 16: from "no change", solid (`--map-3`) to the nearer end, at half strength to the further end, and the yellow dot with an ink rim at our best guess. All four numbers below it.
  - *What it depends on most*, three rows: the effect in words without a number ("How much less banks lend when loans fail"), at the right the result at its weak and strong end ("2.1% to 8.4%"), below "our own judgement" or the study.
  - Last, 14, soft: "What the model leaves out isn't in this range. In real crises it was sometimes far off: **see some of them**", which leads to *How it works*.
  - Never "probability", "confidence" or "margin of error". It is about our assumptions, not about the future.
- **The stage shows where each step happens.** Pointing at a step outlines its row or chart, as the caption does. So in Watch this sheet has no veil, and opening it pauses. Closing it plays on if it played before.
- A chain that comes round to itself ends with "and so on, round and round" and a link to *How it works*.

## Hard subjects

- **Early deaths and crime are tiny beside employment.** They get their own unit, 100 times finer, on a ground of a different tone, with the unit under the count: "24,000 more" / "1 mark = 1,000 people". If the highest month wouldn't fit the plate, the unit grows to 2,000, 5,000 or 10,000 for the whole run. Marks are never cut off: marks times unit is always the count, rounded down. The tooltip of the plate and its (i) hold the true proportion: "At the size used on the left, all of them together:", followed by the matching part of one figure.
- Both show only what the shock adds compared with the same country without it. The sheet has the total.
- **Say it beside the number when it is probably too high.** Early deaths, illness and crime rest on studies from richer countries (`EffectRecord.borrowed`). Where the country isn't one of those, the header says "38,000, likely fewer" instead of "38,000 more", and the (i) explains why. On the world map the legend of these facts has the line "Probably too high in poorer countries".
- **An early death is a plain upright stroke.** It fades in over 700 ms. Nobody walks there, falls or disappears in view. When the big figures lose one, its seat turns into a ghost.
- Crime uses small slate figures, `plain`, without colour or trade. We have no evidence that would name a trade, and none may be suggested.
- **Unrest is a chance, not an event, and the least certain number of all.** So the middle never stands without its range, in words or as the filled part of its bar: "Unrest within a year: 5%, between 0.6% and 29%". While the run is "Too extreme for this model", the words are "51%, not to be read as likely" instead, on Watch and in *Look closer*: "between 1% and over 99%" beside that notice read as if somebody knew. The bar still shows the range, and the (i) says it. The (i) says why it is so wide. This holds for every screen, and for *Two futures*, where both columns show ranges and the row gets two bands instead of dots. No sentence of the caption or of *Two futures* is built on it. No crowds, no fire, no alarm colour. Resentment deepens the tone of the land, in one hue. While unrest lasts, an outline and a line of text say so.
- No sound, no counters that race, no praise for a result. A run never ends with a score.

## Words

Say what the number is, then what it did. "Tax income", not "fiscal revenue". "The highest 20% earn 18 times as much as the lowest 20%", not "Gini 43.9". People, not "units" or "agents". Round to what we know: three digits at most. "million" and "trillion" in full, "m" only beside the rows. Buttons say what happens: "Watch what happens", "Change this curve".

**The short story.** Until 2026-12-29 the first visit began with it. Now the app opens with the map, and "Play the short story" in its menu starts it. It opens in Watch and builds the stage piece by piece while the first ready-made scenario, *AI stops improving in 2027*, plays in the United States. It takes 30 seconds. Four steps, shown as four short bars beside "Skip" in the top bar:
  1. Only the rows, standing still. At 36: "Each figure is 120,000 working people in the United States." The number follows the size of the window. "United States" also stands in the bar above. At 18: "The colour is the work they do." 5 seconds.
  2. The country and the first four places fade in, months begin. "AI takes over desk work. It stopped improving in 2027. Companies are still catching up. The empty seats stay pale. Some people find other work, some find none." Under the country, from here to the last part: "A figure that walks changes its work, not its home." 10 seconds.
  3. The deep band slides up. "People without pay buy less. Shops sell less, and the state collects less tax." The two charts it speaks of are outlined. 10 seconds.
  4. The run goes on for 7.5 seconds: "It reaches everyone. Desk work was hit hardest. Now every kind of work pays less, because more people look for the same jobs." If prices fall about as much as pay, so that most rows beside it show no loss: "It reaches everyone. More people look for the same jobs, so all work pays less than it would have. But things cost less than they would have, too, so most pay buys about the same." If pay isn't lower in all eight groups: "It spreads. … but most kinds of work now pay less." Then it stops, the country fades to make room: "Now you. Guess what follows, or pick a country and decide how AI changes its work." The yellow button "Choose a country" zooms out to the world, "Change this one" opens the questions of *Scenario* with the same answers.
  - Under the text of steps 2 to 4 stands the date, at 14, year in 600, as it runs. The story jumps over the years in which nothing happens yet, and without a date nobody could know.
  - Text at 25 / 32 and 18 / 26 in the middle column, where the date stands otherwise. At the end the two buttons stand side by side, clear of the country. Enter or a click goes to the next step, Escape skips.
  - **Every sentence is checked against the run.** If shops gain sales in it, the sentence isn't shown. That holds for captions too.
  - Crime and early deaths are left out here. They need more words than a first minute has.
  - With reduced motion the four steps are still pictures with a button "Next".
  - It isn't called "how it works", because that is the page about the model.

## States

- Hover: the ground one step darker (plate to near). Press: `--sun-press` on yellow. Focus: 2 px `--focus` with 2 px distance, on deep ground in `--sun`. Disabled: 45% and a tooltip with the reason.
- Loading: plates and rows stand at once, people fill in from the left within 400 ms. No spinner.
- No data for a country: "We have no number for this. Here is what we used instead", with the method.
- Click targets at least 40 high, 32 for the (i).

## Checking a screen

Screenshots at 1440 x 900, 1920 x 1080, 1280 x 800 and 1024 x 768, at pixel density 1 and 2. For motion, 6 seconds of video at Fast with a sudden 10% loss, looked at frame by frame: no jump of a standing person, no text that moves, no plate that changes size.

## Open

- Drawn as stills at 1440 x 900 but not in motion: Look closer, the caption, the world run, the first visit, the chain of causes, two futures, the stories, Tables and How it works.
- Not tried yet: tablet and phone, reduced motion, pulling a curve by hand, the walk of the 100 figures.
- The chance of unrest and the resentment scale depend on what the model can carry.
- The colour of group 2 (factory) and pure red are close. Nothing else on the screen may be red.
