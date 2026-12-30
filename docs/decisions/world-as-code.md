# The world is a graph of typed objects, not a pile of tables

The user, 2026-12-30: "data/* should have been converted into typescript objects with strongly typed relationships and interfaces to glue all that stuff. And each country can be an object that then builds on top of others."

**Why.** Agents maintain this project, and in the user's words they "are much better at writing code than maintaining CSVs". A wrong name, unit or missing source in code is an error at once, in the place where it is.

**Decision.** Countries, currencies, central banks, taxes, industries and trade become objects in `model/`. They refer to each other directly, so a missing or misspelled link fails in the type check. The engine receives the graph and nothing else:

```ts
// model/countries/brazil.ts
export const brazil = countryModel({
  name: 'Brazil',
  population: { size: measured(212_000_000, { source: ibge.census, year: 2024 }), /* … */ },
  taxes: normalTaxation.adjusted({ /* only what differs, each with its reason */ }),
  currency: real, // real.bank is the Banco Central do Brasil: a centralBankModel({ … })
  industries: { farming: [mechanizedFarming({ share }), ruralFarming({ share: 'rest' })] },
});

// the engine
simulation({ countries: [brazil], scenario });
```

The numbers in this example only show the form.

**Rules**

- **Names are types.** Groups, industries, occupations and kinds of tax are unions such as `'farming' | 'factory'`. No free text as a key.
- **A number carries where it comes from.** `measured`, `modelled` or `estimated`, with its source object, place, year and check. A plain number in a country doesn't compile. The (i) reads the same objects.
- **An estimate is calculated, not stored.** What is filled from similar countries is a function in the graph, so it follows when they change.
- **What several countries share is written once**, such as the euro, the ECB or a kind of taxation, and adjusted where one differs.
- **A link says how it works.** Trade, a currency tied to another, or debt held abroad are objects between two countries. What follows from them, such as how far the real moves with the dollar, comes from theory and the facts of the link. It is not typed in as a correlation.
- **People write the country, scripts write the large tables.** A script that reads a source writes a typed file beside the country and never touches the part written by hand.

**The way there.** Brazil, the United States and Germany with the euro and the ECB first, side by side with the tables. The results must be the same to the last bit. Then all countries are converted by one script, the engine reads only the graph, and the CSV files of facts, methods, sources, ties and effects go.

**What we watch.** The time of the type check and the build, and how much a visitor downloads. The site still loads one country at a time.
