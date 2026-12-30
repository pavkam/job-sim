# If AI Works

[![CI](https://github.com/pavkam/job-sim/actions/workflows/ci.yml/badge.svg)](https://github.com/pavkam/job-sim/actions/workflows/ci.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-0d3b45)](LICENSE)
[![Data: see licences](https://img.shields.io/badge/data-see%20licences-ffc62e)](data/LICENCES.md)
![Node 24](https://img.shields.io/badge/Node-24-019285)

**Try it: https://pavkam.dev/job-sim/**

**What happens to us if AI works?** Pick a country or the whole world, draw how many jobs go and how many new ones come, and press play. Month by month you watch people lose work, live on benefits, take worse jobs or give up looking, and what that does to companies, banks, homes, the state and society.

It is made for teaching: someone who never studied economics should understand it within a minute.

> **A simulation, not a forecast.** It shows how things hang together, not what will happen. Compared with seven real crises, <!-- n:crises-fit -->6 of 46 numbers fit, and 2 of those were used to set the model<!-- /n -->. A number fits when the real one lies between two runs of the model, one in which a lost job takes its output with it and one in which it doesn't. *How it works* in the app says what fits, what doesn't and what is our own judgement.

## What you can do

- **Look at a country as 100 people:** what they do, what they earn, who pays the tax and who owns the wealth.
- **Draw the shock** for eight kinds of work, by pulling curves with the mouse. Ready-made stories are there to start from.
- **Watch it move.** Each small figure stands for thousands of people and walks from work to unemployment, to other work, or out.
- **Ask why.** Every number has a small (i) with the records, the steps and the studies behind it. Estimates are marked with ≈.
- **Compare** two futures, two countries, or answers such as longer benefits, training and shorter hours.
- **See it spread** from one country to the others through trade.
- **Guess first:** six questions in which you draw your guess before the model shows its own.
- **Share a run** with a link that holds the curves, the settings and the month. Works offline after the first visit.

181 places can be simulated. 59 more only show what is known about them.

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

**What comes next:** each country, industry and kind of worker defined as code, because Singapore and Ghana don't differ only in numbers. After that tourism, wealth and money that moves between countries. Prices, interest rates and central banks are built, except for exchange rates and what home loans cost.

## The data

About 170,000 numbers from the ILO, World Bank, OECD, IMF, Eurostat, the UN and others, in plain CSV files in `data/`: `facts` (one number a row), `sources`, `methods` (how estimates were made), `checks` (the second look at each number) and `effects` (how strongly one thing pulls on another, with the studies).

**The data was collected and checked by AI agents, not by economists.** Of about 322,000 numbers, about 188,000 were checked by an agent that hadn't entered them, some of them only by total or range. The other 134,000, most of them estimates, still wait for that check, and the app says so at each one. For 822 numbers another source differs and we found no reason. The app shows both. If you find a mistake, please [tell us](https://github.com/pavkam/job-sim/issues/new/choose).

**Refresh it**

1. The scripts in `scripts/data/` read the publishers' sites and write the CSV files. Each says at its top what it reads and how to run it. They need internet.
2. `node scripts/world/convert.mjs --anew all` writes them as typed objects into `model/`, which the app is built from.
3. `npm run data` checks every record of `model/` and writes what the app loads (`public/data`) and a database for your own questions (`data/build/job-shock.sqlite`). A record without a source stops it, and the files from before stay.
4. `npm start` shows the result.

**Add or change a country's facts**

1. Find the row in `data/facts`, for example with `grep "^KEN,gdp," data/facts/*.csv`. Each fact may be there only once, so change that row. If there is none, add one to a file of the same topic: country (ISO code of three letters), indicator, kind, value, unit, year, source and the exact place in it.
2. Say how good it is: `measured` (published for that country), `modelled` (the publisher's own estimate) or `estimated` (ours). An estimate also names its method from `data/methods`, and the app marks it wherever it stands.
3. A new source gets a row in `data/sources`: title, publisher, address, the day you read it and its licence.
4. Look a second time, best in another source, and write what you found in `data/checks`, also when there is no second source.
5. `node scripts/world/convert.mjs --anew all` writes your change into `model/`. Then `npm run data` names every record in which something is missing or doesn't fit. All columns are listed in `AGENTS.md`, under *File formats*.

A script in `scripts/data/` that writes the same file would overwrite a row changed by hand. Change it there too.

## Work on it

```sh
npm run dev      # the app, updated while you edit, at http://localhost:5180
npm run check    # types, lint, format and tests
npm run e2e      # the whole app in a browser
```

Code: `src/engine` is the model, without any interface. `src/contract` is all that the two share. The rest of `src` is the interface, one folder for each part. [CONTRIBUTING.md](CONTRIBUTING.md) says how to send a change.

## Licence

The code and our texts are under the [MIT licence](LICENSE). **The data isn't:** it belongs to its publishers and stays under their terms, some of which don't allow commercial use. [data/LICENCES.md](data/LICENCES.md) lists them. The font is [Jost](src/design/fonts/OFL.txt), under the SIL Open Font License.
