/** Substitution elsewhere is possible only when the country hit is on its own. */
import type { RunBorder, ShortTrade } from '../../contract';
import { sumOf } from './numbers';

export interface BorderProduct {
  /** Annual domestic value embodied in the starting exports of this kind, including suppliers. */
  readonly exportValue: number;
  readonly id: string;
  readonly traded: boolean;
}

export type Border = ReturnType<typeof beginBorder>;
export function beginBorder(
  products: readonly BorderProduct[],
  months: number,
  kept: number,
  returnMonths: number,
) {
  const line = () => new Float64Array(months + 1);
  const records = products.map((): ShortTrade => ({
    away: line(),
    diverted: line(),
    imported: line(),
  }));
  const lostExports = line();
  const extraImports = line();
  const premium = line();
  const price = line().fill(1);
  const gone = new Float64Array(products.length);
  const sought = new Float64Array(products.length);
  let missing = 0;
  // An order already withdrawn cannot be lost a second time. Nor can more be taken away
  // than was ordered after the response to the exchange rate and the buyers' own slump.
  function order(month: number, remaining: number, buysAbroad: number) {
    if (!(buysAbroad > 0 && Number.isFinite(buysAbroad))) {
      throw new Error('A price abroad needs the current worth of the currency');
    }
    price[month] = 1 / buysAbroad;
    missing = 0;
    products.forEach(({ exportValue }, s) => {
      const requested = exportValue * Math.max(0, remaining);
      const absent = Math.min(requested, gone[s]!);
      records[s]!.away[month] = absent;
      sought[s] = requested - absent;
      missing += absent;
    });
    return missing / kept;
  }
  function fill(
    month: number,
    orders: number,
    short: ArrayLike<number>,
    atHome?: ArrayLike<number>,
  ) {
    // Costs on local inputs may have changed what buyers abroad want from all industries.
    const still = sumOf(sought);
    const scale = still > 0 ? (Math.max(0, orders) * kept) / still : 0;
    let diverted = 0;
    let imported = 0;
    for (let s = 0; s < products.length; s++) {
      if (!products[s]!.traded) {
        continue;
      }
      const row = records[s]!;
      const needs = Math.max(0, short[s]!);
      const turn = Math.min(needs, sought[s]! * scale);
      row.diverted[month] = turn;
      // A shortfall with no funded order behind it stays in the queue.
      const buy = atHome ? Math.min(needs - turn, atHome[s]!) : needs - turn;
      row.imported[month] = buy;
      diverted += turn;
      imported += buy;
      gone[s] = gone[s]! * (1 - 1 / returnMonths) + turn;
    }
    const lost = (missing + diverted) / kept;
    lostExports[month] = lost;
    extraImports[month] = imported - (1 - kept) * lost;
    // The ordinary price of substitutes is in real imports already. The extra payment at
    // the world price belongs abroad, even though a domestic buyer placed the order.
    premium[month] = imported * (price[month]! - 1);
    return { replaced: diverted + imported, diverted: diverted / kept };
  }
  function told(until: number): RunBorder {
    const cut = (v: Float64Array) => v.slice(0, until + 1);
    const kinds = Object.fromEntries(
      products.flatMap(({ id, traded }, s) => {
        const { away, diverted, imported } = records[s]!;
        return traded
          ? [[id, { away: cut(away), diverted: cut(diverted), imported: cut(imported) }] as const]
          : [];
      }),
    );
    return {
      kinds,
      lostExports: cut(lostExports),
      extraImports: cut(extraImports),
      premium: cut(premium),
      price: cut(price),
    };
  }
  return { order, fill, price, records, lostExports, extraImports, premium, told };
}
