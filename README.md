# If AI Works

[![CI](https://github.com/pavkam/job-sim/actions/workflows/ci.yml/badge.svg)](https://github.com/pavkam/job-sim/actions/workflows/ci.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-0d3b45)](LICENSE)
[![Data: see licences](https://img.shields.io/badge/data-see%20licences-ffc62e)](data/LICENCES.md)
![Node 24](https://img.shields.io/badge/Node-24-019285)

**Try it: https://pavkam.dev/job-sim/**

**What happens to us if AI works?** Pick a country or the whole world, draw how many jobs go and how many new ones come, and press play. Month by month you watch people lose work, live on benefits, take worse jobs or give up looking, and what that does to companies, banks, homes, the state and society.

It is made for teaching: someone who never studied economics should understand it within a minute.

> **How to read a run.** Each result depends on the assumptions you choose. Historical comparisons show how far the simulation can miss. Compared with seven real crises, <!-- n:crises-fit -->7 of 46 numbers fit, and 2 of those were used to set the model<!-- /n -->. A number fits when the real one lies between two runs of the model, one in which a lost job takes its output with it and one in which it doesn't. *How it works* in the app says what fits, what doesn't and what is our own judgement.

## What you can do

- **Look at a country as 100 people:** what they do, what they earn, who pays the tax and who owns the wealth.
- **Draw the shock** for eight kinds of work, by pulling curves with the mouse. Ready-made stories are there to start from.
- **Watch it move.** Each small figure stands for thousands of people and walks from work to unemployment, to other work, or out.
- **Ask why.** Open (i) for the sources and what changed. For supported figures, follow [the calculation for that month](docs/engine/explain.md). An ≈ marks an estimate.
- **Compare** two futures, two countries, or answers such as longer benefits, training and shorter hours.
- **See it spread** from one country to the others through trade.
- **Guess first:** six questions in which you draw your guess before the model shows its own.
- **Share a run** with a link that holds the curves, the settings and the month. Works offline after the first visit.

You can run a simulation for 180 countries and for the world. The data also cover 56 places with too little evidence for a simulation.

## Start

You need [Node 24](https://nodejs.org). Once, with internet:

```sh
git clone https://github.com/pavkam/job-sim.git
cd job-sim
npm install
```

Then, also offline:

```sh
npm start
```

It checks the data, builds the app and opens it at http://localhost:5190 (or the next free port). Ctrl+C stops it.

## Put it on a web server

Every push to `main` that passes the checks goes to https://pavkam.dev/job-sim/ by itself. To host a copy of your own:

```sh
SITE_URL=https://example.org/job-shock npm run build
```

Copy the folder `dist` to any static host, into any folder. The app makes no calls to other sites and has no server part. `SITE_URL` is where it will stand: social networks need the whole address to show the picture beside a shared link. Without it everything else still works.

A double click on `dist/index.html` doesn't work, because browsers don't let a page read files next to it. A link that you copy from `localhost` works only on your own computer.

## How it works

```mermaid
flowchart LR
  A[Jobs go] --> B[People earn less]
  B --> C[They spend less]
  C --> D[Companies sell less]
  D -->|more jobs go| A
  B --> E[Less tax, more benefits]
  B --> F[Loans aren't paid, homes lose value]
  E --> G[The state owes more]
  F --> C
  B --> H[Health, crime, unrest]
  A --> I[Others look for the same work, pay falls]
  I --> B
```

The engine is plain TypeScript, runs in a Web Worker and gives the same result every time. Every effect has a default, a low and a high value and says where it comes from. The aim is that the rules come from economic theory and accounting and their size from each country's own facts, while studies and real crises only test the result ([why](docs/decisions/theory-first.md)). Many of the strongest links are still lines fitted to old data: [which ones, and what replaces them](docs/model/effects-by-kind.md).

| What | Where |
| --- | --- |
| How the model works, with its limits | [docs/MODEL.md](docs/MODEL.md) |
| How the engine is built, and where it goes | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Prices, interest rates and central banks | [docs/model/money.md](docs/model/money.md) |
| How people lose work, find work and fall back on informal work | [docs/model/work.md](docs/model/work.md) |
| What is missing or weak | [docs/LATER.md](docs/LATER.md) |
| Where the data comes from and what it can't say | [docs/research/](docs/research) |
| How it should look and speak | [DESIGN.md](DESIGN.md) |

**Which rules run?** The app uses a common set of rules with [country-specific inputs](docs/engine/countries.md). Some alternatives can be run in controlled comparisons, including how businesses close, how banks rebuild capital and how a state adjusts spending. [The model overview](docs/MODEL.md) separates these from the rules visitors see. See [the latest results](docs/model/bench/latest.md) and [the open questions](docs/LATER.md).

## The data

About 341,000 numbers from the ILO, World Bank, OECD, IMF, Eurostat, the UN and others, as code in `model/`: one file for each country, and beside them the sources, the methods (how estimates were made), the checks (the second look at each number) and the effects (how strongly one thing pulls on another, with the studies). A number without a source doesn't compile. [How it is laid out](docs/engine/countries.md#countries-as-code).

**AI agents collected and checked the data.** Of about 341,000 numbers, about 287,000 were checked by an agent that hadn't entered them. Some checks cover only a range or total. The other 54,000, most of them estimates, still need a current check from a different agent. They include 21,900 estimates of ours and 7,762 from publishers' models. A second calculation can confirm the arithmetic even when the underlying assumption is weak. For about 2,000 published numbers another source differs for reasons we have yet to explain. The app shows both. See the [exact counts and methods](docs/research/second_checks.md) for 1 January 2027. If you find a mistake, please [tell us](https://github.com/pavkam/job-sim/issues/new/choose).

**Refresh it**

1. The scripts in `scripts/data/` read the publishers' sites and put the numbers into `model/`. Each says at its top what it reads and how to run it. They need internet. What a person wrote beside a number stays, and where both changed the same line the script stops and shows it.
2. `npm run data` checks every record and writes what the app loads (`public/data`) and a database for your own questions (`data/build/job-shock.sqlite`). A record without a source stops it, and the files from before stay.
3. `npm start` shows the result.

**Change a country's facts**

1. Open its file, such as `model/countries/kenya.ts`. It says from top to bottom who lives there, what they earn, what the state does and what it owes. Large tables, such as the pay of every occupation, stand in `model/tables/`, one file for each, with a line for each country.
2. Change the number and its year. If it comes from another source than the list says, name that: `measured(share(0.31), from.worldBank.at('…', 2025))`. `measured` is published for that country, `modelled` is the publisher's own estimate and `estimated` is ours and names its method. The app marks an estimate wherever it stands.
3. A new source goes into `model/sources.ts`: title, publisher, address, the day you read it and its licence.
4. Look a second time, best in another source, and write what you found in `model/checks/`, also when there is no second source.
5. `npx tsc -b` says where a number lacks its source, its unit or its method. `npm run data` names every record in which something else is missing or doesn't fit.

A script in `scripts/data/` that brings the same number would change it back. Change it there too.

## Work on it

```sh
npm run dev      # the app, updated while you edit, at http://localhost:5180
npm run check    # types, lint, format and tests
npm run e2e      # the whole app in a browser
```

Code: `src/engine` is the model, without any interface. `src/contract` is all that the two share. The rest of `src` is the interface, one folder for each part. [CONTRIBUTING.md](CONTRIBUTING.md) says how to send a change.

## Licence

The code and our texts are under the [MIT licence](LICENSE). **The data isn't:** it belongs to its publishers and stays under their terms, some of which don't allow commercial use. [data/LICENCES.md](data/LICENCES.md) lists them. The font is [Jost](src/design/fonts/OFL.txt), under the SIL Open Font License.
