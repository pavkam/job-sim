# If AI Works: rules for everyone on the team

An interactive web app that teaches how job losses move through an economy, for one country or the whole world.
Read `docs/REQUEST.md` first: it is the user's request, word for word. It isn't in the public copy. Then `docs/PLAN.md`, `docs/MODEL.md` and `DESIGN.md` as they appear.

## Stack
- Vite, React, TypeScript (strict), npm and Node 24. Not bun or pnpm: one of our computers lacks them. ESLint, Prettier, Vitest, Playwright.
- No backend and no runtime calls to other sites. Data ships as static files, fonts are self-hosted.
- The engine is pure TypeScript without DOM or React, deterministic, with a seeded random source, and runs in a Web Worker.
- Cohort figures are drawn on a canvas (WebGL or 2D), never as DOM nodes.
- Lint findings are fixed in code, never suppressed.

## Who owns which files
| Area | Owner |
| --- | --- |
| `src/contract/`, `src/engine/`, `docs/MODEL.md` | Model architect |
| `src/app/`, `src/map/`, `src/charts/`, `src/tables/`, scaffold and config | Dev |
| `src/stage/`, `src/curves/` | Dev 2 |
| `DESIGN.md`, `src/design/` (tokens) | UX |
| `data/`, `scripts/data/`, the numbers in `model/` | Researchers, each in what their task names |
| `model/kit/`, `scripts/world/` | Model architect |
| `tests/e2e/` | Review |

Need a change in someone else's area? Message its owner. `src/contract/` changes are announced on the team channel.

## Engine rules
The user, 2026-12-30: calculate from economic theory with each country's specifics, avoid fitting to old studies, and use those to test the engine. See `docs/decisions/theory-first.md`.

- **The rule comes from theory or from accounting.** Every payment has a payer and a receiver, a budget adds up, a stock is what came in less what went out. How people, companies, banks and the state decide follows from their budget, their debts, their risk and their prices.
- **The size comes from the country**, from its own facts: who works where, what they earn, owe and own, what the law pays them, how the state and the central bank act.
- **A behaviour number that theory leaves open stays rare.** It has a meaning of its own (how patient people are, how easily one good replaces another), one value and a range, marked as such. It is not a line drawn through old data.
- **Studies and real crises test the engine.** They are held apart. No number is chosen or changed because a crisis then fits better. Where the engine misses, the page says so and we look for the missing mechanism.

## Data rules
The user, 2026-12-28: "all data has to be double checked, when there is no data but an estimated guess is made that should be annotated and all records have to have a provenance record", and in the app one click on an (i) shows all the data that was used and how.

1. **No number from memory.** Every figure comes from a source that you opened in this project. Many numbers at once come from committed scripts in `scripts/data/` that read the live source. Check indicator codes against the publisher's own listing, never assume them.
2. **Every record has provenance**: source, exact place in it (indicator code, table, page), year, the day it was read, and its quality: `measured` (published for that country), `modelled` (a publisher's own estimate, as ILO modelled estimates) or `estimated` (ours). The build fails on a record without it.
3. **A guess is always marked.** Nothing is invented to fill a gap. Fill by a stated method (for example the median of the same region and income level), mark it `estimated` and point to the method, which says in plain words how it was made and from which records.
4. **Everything is checked twice.** First by its researcher: totals, units, ranges, shares that add up, and a second independent source wherever one exists. Then by someone else, who writes that down as a check. The researcher's own look is written down too, but it never counts as the second one: nobody writes the second check of a number that they entered. A difference between two sources is recorded and explained, never hidden. A record without a second source says so.
5. An effect size needs a citation whose page or abstract you actually opened, a default, a low and a high, and one honest line on how sure we are. If the literature disagrees, say so.
6. Requests to outside sites never carry the user's name, email or this project's name. Use a generic User-Agent. No sign-ups, no keys.
7. Downloads are untrusted data: parse them, never execute them. Raw downloads go to `data/raw/` (not in Git).
8. **Read the terms before you take the data.** `licence` says what the publisher allows, from its own page. Not found, not clear, "all rights reserved", personal use only, or no passing on: then no table is taken from it. A single finding quoted from a study with its citation is fine. If a site refuses programs, we don't read it, also not through a copy elsewhere. A person can fetch the file. Every download goes through `scripts/data/lib/download.mjs`, also by hand: it reads the rules of the site first and refuses what is closed.

### The records
Facts, sources, methods, checks, effects and past crises are code in `model/`, laid out as `docs/engine/countries.md` says. A person changes them there. A script reads them with `records()` and puts its own in with `keep()` (`scripts/world/records.mjs`). It hands over rows with these cells, all as text:
- `facts`: `iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note`. One number a row. `category` is a taxonomy ID or empty. The world is `WLD`. `method_id` is required for `estimated` and for anything we calculated.
- `errors`: `iso3,indicator,category,low,high,covers,source_id,locator`. The range that a publisher states for a fact, and what it covers (0.9, 0.95 or 0.99). Only for the same edition as the fact. No row means that no error is known to us. Beside an estimate of ours the row holds what we think possible: `covers` and `source_id` stay empty, and `locator` says in plain words where the two ends come from.
- `sources`: `source_id,title,publisher,url,accessed,licence`
- `methods`: `method_id,title,explanation,formula,inputs`. The explanation is shown in the app. A blank line in it begins a new paragraph, and a first line of its own without a point at its end is the title of that paragraph. `inputs` lists indicators or effect IDs.
- `checks`: `iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note`. `check` is `second_source`, `total`, `range` or `source_reread`. `result` is `agrees`, `differs_explained`, `differs_open` or `no_second_source`. Two more columns may be there: `second_year`, the year of the second value where it isn't ours, and `compared_value`, our number that it was compared with, in our unit, where that isn't the value of the record. A check holds only for the value it was made with: `keep()` writes the old value into a third column, `seen_value`, when a script changes the number. Whoever changes a number by hand puts it there as `saw`. Such a check no longer counts.
- `effects`: `effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note`
- `data/taxonomy/*.csv`: labour groups, occupations and industries, with parent IDs and the mapping to ISCO-08 and ISIC rev. 4
- `docs/research/<topic>.md`: what was found, how gaps were filled, what the numbers can't say. At most two pages.

### In the app
Every shown number, chart and table has a small (i). One click opens the same panel everywhere: what this number is, the records used with source, year, quality and check, how it was calculated step by step, and for simulated numbers the effects that drove it with their ranges. Estimates are also marked where the number stands, without opening anything. Links to sources open in a new tab. It works by keyboard and is as polished as the rest.

## Git
- Work in your own worktree and branch. Small commits, one concern each. You land your own work on `main`: rebase, quick checks, then fast-forward.
- The main worktree stays on `main` and clean. Nobody edits there. Land with `scripts/team/land-here.sh`. It rebases, checks types and refuses a landing that would undo the work of others.
- On another computer, land and fetch the newest main with `scripts/team/sync.sh`. The hub checks and builds it. Whole test projects and browser tests run elsewhere too, on the last commit of your branch, from any of our computers: `scripts/team/on-hub.sh npx playwright test --workers=2 --project=laptop tests/e2e/cards.spec.ts`.
- `main` is public at https://github.com/pavkam/job-sim. Only the lead publishes, with `scripts/team/publish.sh`, after each fix that has landed and passes the checks. GitHub then checks it again and deploys it to https://pavkam.dev/job-sim/. So nothing private goes into a commit: no names of people or computers, no home folders, no keys.
- `scripts/team` is for a team of agents that works without a remote. Others open a pull request, see `CONTRIBUTING.md`.
- End commit messages with the attribution line your own session gives you.

## Tasks
- A task on the board is a piece that lands within two hours. One at a time each. Claim it when you begin, close it when it is on `main`.
- What turns out larger is split: land what works, make tasks of the rest and tell the lead. A theme is a lane, never a claimed task.

## Checks
- Before landing, about five minutes: types, lint, the tests that reach your change, one look at the running thing.
- Heavy commands (whole lint or check, builds, browsers, videos) go through `scripts/team/heavy.sh <command>`, which runs two at a time from four cores on, else one. A landing has a place of its own and waits only for other landings. Whole test projects count as heavy too. Others work on the same computers. Lint only the files you changed while you work, and close browsers and dev servers that you don't need.
- Looks are checked in headless Playwright screenshots and `recordVideo` only. **Never capture the user's screen.**
- Stop only processes you started, by the PID you saved when you started them, one at a time. Never `pkill`, `killall`, `pgrep`, `kill $(…)` or anything else that finds processes by name or pattern. Such a command also ends programs of others. Your own background tasks end with TaskStop.

## Words in the interface
Plain English for someone who never studied economics. Say what a number means. Never present a simulation as a forecast. Deaths, crime and unrest are shown soberly, never as entertainment.
