# Plan

Lead decisions of 2026-12-28. Challenge them on the board with a reason. A changed decision is written here.

## What we make
Open the app, see the world. Pick a country (or the whole world), see its economy at a glance, draw how jobs disappear and how new ones appear, press play and watch people move through the economy month by month. Someone new understands it within a minute, without typing a number.

## The path of a session
1. **World.** A world map that is good to look at and coloured by a chosen fact. On a first visit a short example already runs, so it is clear what the app does.
2. **Country summary.** GDP, people, who works in what, income bands, who pays the tax, inequality.
3. **Shape the shock.** One small graph for each labour group. The horizontal axis is time, start and end can be dragged. One line for jobs lost, one of another colour for jobs created. Presets (steady, slow start, fast start, S-curve, sudden, wave) give a curve that is then modelled by dragging. The pay of the new jobs (income factor) is shaped on the same graph too. One preset can apply to all groups. A few general dials: how much output companies keep after layoffs, how generous benefits are.
4. **Play.** The country map in the middle, groups of working people around it, and the places people move to. Figures walk between them. Play, pause, speed, scrub to any month.
5. **Understand.** Charts for GDP, tax, welfare and the rest, and in plain words why each moves.
6. **Look things up.** Grouped data tables with a source on every number, and a page that explains the model and what it can't tell.

## Decisions
- **Loss curve:** the share of the group's starting jobs lost *in that year*, as the user described (2027 2%, 2028 5%). The running total is always shown beside it. Created jobs likewise, with their income factor (1 = same pay as before).
- **Output kept after layoffs:** 100% means companies produce as much without the people they let go. They can still lose sales, because customers earn less.
- **Labour groups (at most 8):** farming and fishing. Factory and production. Building, trades and transport. Shops, food and hospitality. Care, health and teaching. Office and clerical. Professionals and knowledge workers. Executives, managers and lawmakers. Below them about 40 occupations, the big ones on their own (fast food, shop floor, delivery and lorry drivers, cleaners, nurses, teachers, software, legal), and 20 to 30 kinds of business.
- **Where people can be:** working (by group), out of work with benefits, out of work without income, left the workforce (retired early or gave up), too ill to work, living from crime or in prison, died early. Everyone is in exactly one place and the total is conserved, births and ageing aside.
- **Steps are months.** The whole run is computed at once, so the timeline can be scrubbed.
- **A figure is a round number of people**, chosen per country so that the screen stays legible. Deaths and crime are small beside employment: such places may use a smaller unit, which is written beside them. Counters always show the exact number.
- **World:** all countries run together, with trade between them. Linked by a small spill-over, not a full trade model.
- **Every country on the map runs.** Rich detail for the largest economies, standard occupation groups for most, filled by region for the rest. The app says which.

## Must all be there (the check before we finish)
- [x] World map, country summary, world as a whole (seen, 180 countries can be run)
- [x] A graph per labour group with loss and creation lines, presets, dragging, start and end, income factor (seen, a single year can be set exactly, tested)
- [x] Output-kept dial ("Companies produce without them")
- [x] Monthly run with play, pause, speed and scrub (seen, also by keyboard)
- [x] Figures by group moving to: benefits, no income, ill, crime, died early, left the workforce, and back to work in another, usually lower paid group (seen in the film)
- [x] Wages fall where displaced people crowd in, more or less by group ("pay 16% lower" beside each group)
- [x] Spending, sales by kind of business, second-round job losses (Look closer, Business)
- [x] Tax, welfare, health, police and prison costs, debt, insurers' losses (Look closer, The state. Theft losses stand under Homes and banks)
- [x] Empty offices, mortgage and loan defaults, house prices (Look closer, Homes and banks)
- [x] Inequality (Gini), resentment, chance of civil unrest, and their damage to business (Look closer, Society)
- [x] Religion and social ties, if the evidence supports it, else said plainly (shown as a table, not simulated: the evidence is thin, and How it works says so)
- [x] Grouped tables: occupations, income bands, share of GDP, consumption, investment, income sources (nine tables, each with sources and CSV)
- [x] An (i) on every number, chart and table: records used, source, year, quality, second check, and how it was calculated. Estimates marked in place (scan for numbers without an (i) finds none)
- [ ] Every record has provenance and was checked twice. Every effect with its range (provenance: all. Second reader: 188,223 of 321,809 numbers, open again since many were added. 45 of 113 effects are our own judgement and marked so. See `docs/LATER.md`)
- [x] Looks checked in screenshots and videos: no flicker, no jumps, sensible motion (Chromium, Firefox and WebKit, 390 to 2560 wide)

## Order
1. Contract and stub engine, scaffold, design direction, first data (about an hour)
2. A thin version of the whole path with stub numbers
3. Real data and engine in, every item above
4. The surprise: comparing two futures side by side, and following one effect through the chain of causes
5. Freeze, full check, polish
