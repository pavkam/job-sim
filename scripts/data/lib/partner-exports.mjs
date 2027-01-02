/** Round only after ranking dollar values and applying the common national limit. */
export function partnerShares(flows, gdp, ceiling) {
  if (!(Number.isFinite(gdp) && gdp > 0 && Number.isFinite(ceiling) && ceiling > 0))
    {throw new Error('Need positive GDP and total exports');}
  const amounts = [...flows];
  if (amounts.some(([partner, dollars]) => !partner || !(Number.isFinite(dollars) && dollars >= 0)))
    {throw new Error('Invalid partner amount');}
  const top = amounts
    .filter(([, v]) => v > 0)
    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
    .slice(0, 15);
  const sum = top.reduce((n, [, v]) => n + v, 0);
  if (!Number.isFinite(sum) || sum === 0) {throw new Error('No positive exports');}
  const rawTotal = sum / gdp;
  const scale = Math.min(1, ceiling / rawTotal);
  const rows = top.map(([partner, dollars]) => ({
    partner,
    raw: dollars / gdp,
    weight: dollars / sum,
    value: (dollars / gdp) * scale,
  }));
  return { rows, scale, rawTotal };
}
export function measuresByYear(dates, commodity, merchandise, total) {
  if (!dates.length || new Set(dates).size !== dates.length)
    {throw new Error('Expected distinct observation years');}
  return (
    dates.reduce((sum, y) => {
      const pct = commodity(y),
        goods = merchandise(y),
        all = total(y);
      if (
        ![pct, goods, all].every(Number.isFinite) ||
        pct < 0 ||
        pct > 100 ||
        goods < 0 ||
        !(all > 0)
      )
        {throw new Error('Incomplete merchandise and total exports for ' + y);}
      return sum + (pct * goods) / (100 * Math.max(goods, all));
    }, 0) / dates.length
  );
}
