/** A foreign purchase of the same good may be used here, stored or sold abroad.
 * Match at six digits. This is a sensitivity calculation, never a count of re-exports. */
interface Good {
  sold: number;
  bought: number;
  from: Map<string, number>;
  to: Map<string, number>;
  tonnes: number;
  missingMass: boolean;
}
const add = (shares: Map<string, number>, key: string, v: number) =>
  shares.set(key, (shares.get(key) ?? 0) + v);
const biggest = (shares: Map<string, number>) =>
  [...shares].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
export function mineralFlows(countries: readonly string[]) {
  const accounts = new Map(countries.map(country => [country, new Map<string, Good>()]));
  const cell = (iso: string, code: string) => {
    const data = accounts.get(iso);
    if (!data) {
      return;
    }
    const current = data.get(code);
    if (current) {
      return current;
    }
    const good: Good = {
      sold: 0,
      bought: 0,
      from: new Map(),
      to: new Map(),
      tonnes: 0,
      missingMass: false,
    };
    data.set(code, good);
    return good;
  };
  const include = (seller: string, buyer: string, code: string, value: number, mass?: string) => {
    if (!Number.isFinite(value) || value < 0 || !/^\d{6}$/.test(code)) {
      throw new Error('Invalid trade flow');
    }
    const sale = cell(seller, code),
      purchase = cell(buyer, code);
    if (sale) {
      sale.sold += value;
      add(sale.to, buyer, value);
      if (mass && Number.isFinite(Number(mass)) && Number(mass) > 0) {
        sale.tonnes += Number(mass);
      } else if (value > 0) {
        sale.missingMass = true;
      }
    }
    if (purchase) {
      purchase.bought += value;
      add(purchase.from, seller, value);
    }
  };
  const summary = (iso: string) => {
    const byGood = accounts.get(iso);
    if (!byGood) {
      throw new Error('Missing country ' + iso);
    }
    let sold = 0,
      bought = 0,
      overlap = 0;
    const ranking = new Map<string, number>();
    for (const [code, good] of byGood) {
      sold += good.sold;
      bought += good.bought;
      overlap += Math.min(good.sold, good.bought);
      if (good.sold > 0) {
        ranking.set(code, good.sold);
      }
    }
    const first = biggest(ranking);
    if (!first) {
      throw new Error('No recorded exports for ' + iso);
    }
    const [code, value] = first;
    const product = byGood.get(code)!;
    return {
      sold,
      bought,
      overlap,
      remaining: sold - overlap,
      leading: {
        code,
        value,
        bought: product.bought,
        from: biggest(product.from),
        to: biggest(product.to),
        tonnes: product.missingMass ? undefined : product.tonnes,
      },
    };
  };
  return { include, summary };
}

export interface NationalSeries {
  year: number;
  currency: string;
  system: string;
  series: number;
  calendar: string;
  gdp?: number;
  added?: number;
  output?: number;
  purchases?: number;
  industryAdded?: number;
}
const positive = (v?: number): v is number => v !== undefined && Number.isFinite(v) && v > 0;
/** Two reports from the same country need a common vintage, calendar and currency.
 * Keep the newest series for value added and the newest matched output separately. */
export function pairedOutput(rows: readonly NationalSeries[], year: number) {
  const annual = rows
    .filter(r => r.year === year && r.calendar === 'Western calendar year' && positive(r.gdp))
    .sort((a, b) => b.series - a.series);
  const added = annual.find(r => positive(r.added));
  const direct = annual.find(
    r =>
      positive(r.output) && positive(r.purchases) && positive(r.industryAdded) && positive(r.added),
  );
  if (
    direct &&
    Math.abs(direct.output! - direct.purchases! - direct.industryAdded!) > direct.output! * 0.0001
  ) {
    throw new Error('Mining account does not balance');
  }
  return { added, direct };
}
