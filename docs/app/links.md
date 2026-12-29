# Links, offline use and the way back

## A link carries a whole run

"Copy link" in the top bar puts the address of what you see on the clipboard and says "Link copied". Everything that makes a run fits in that address: the years, the two dials, the curves of all groups, and the month you are looking at. Because the engine gives the same run for the same input (see [Determinism and tests](../engine/tests.md)), the receiver sees exactly what the sender saw, without any numbers being stored.

```text
#/country/USA/watch?s=CURVES&v=STAMP&at=2033-07&c=OTHER&p=POLICY&with=DEU
```

- `s`: the setup. A link names the ready-made story it began with and says only what is different from it, in a short text of letters and digits.
- `v`: a stamp of the data and the engine. If either changed since the link was made, the app opens it and says that the numbers may differ.
- `at`: the month, or `end`.
- `c`, `p`, `with`: a second future, a policy answer, or another country shown beside it.

Numbers have fixed widths, so a link that was cut or changed on its way doesn't fit and is refused rather than shown wrong. Old link formats still open: the stories are numbered in the order they were added, and none is ever changed.

## Saving a run

"Save this run" on the Watch screen gives every month as a table (CSV for a spreadsheet, with what it shows and the data version), or this month as a picture for a slide.

## The way back

Pages beside the app (tables, questions, how it works, sources) have a way back in their top bar. It leads to the last screen of the app itself, with its curves and at its month, as if from a link someone copied there. Someone who came from outside goes to the map.

## Offline

Once the app has been opened, it opens again without the internet. A service worker keeps what every screen needs at once, and after a few seconds the facts, outlines and records of every country, about 10 MB on the way and packed in the store (the records alone are 100 MB unpacked). Code and fonts, whose names change with their content, come from the store. Everything else is asked for anew, and the store answers when there is no internet. A new version drops the store of the old one. Browsers offer this only over https and on the computer itself, and private windows may refuse; then the app needs the internet like any page. Where the browser asks to save data, the countries are not fetched ahead.

## In the code

- The address: [`toSearch`](../../src/share/address.ts) and [`fromSearch`](../../src/share/address.ts), the setup as text: [`code.ts`](../../src/share/code.ts), the link: [`linkTo`](../../src/share/link.ts).
- Saving a run: [`SaveRun`](../../src/export/SaveRun.tsx).
- The way back: [`BackToApp`](../../src/app/BackToApp.tsx).
- Offline: [`keepForOffline`](../../src/offline/start.ts) and the [service worker](../../src/offline/serviceWorker.ts).
