// Work in integer parts of a billion so rounding cannot create people.
export function withinSection(rows) {
  const whole = 1_000_000_000;
  const total = rows.reduce((s, r) => s + Math.round(r.share * whole), 0);
  const missing = rows.filter(r => r.share === 0);
  const reported = rows.filter(r => r.share > 0);
  if (
    !total ||
    reported.length + missing.length !== rows.length ||
    new Set(rows.map(r => r.key)).size !== rows.length
  ) {
    throw new Error('Review the section and its original workers');
  }
  const fixed = missing.map(r => Math.round(r.estimate * whole));
  if (fixed.some(n => !Number.isSafeInteger(n) || n <= 0)) {
    throw new Error('Every missing industry needs a positive estimate');
  }
  const left = total - fixed.reduce((a, b) => a + b, 0);
  if (left <= 0) {
    throw new Error('Estimates exhaust the section');
  }
  const shares = new Map(missing.map(({ key }, i) => [key, fixed[i] / whole]));
  const ordered = reported.toSorted((a, b) => a.share - b.share);
  let rest = left;
  for (const [i, row] of ordered.entries()) {
    const value =
      i === ordered.length - 1 ? rest : Math.round((Math.round(row.share * whole) * left) / total);
    if (value <= 0) {
      throw new Error('Lost a reported industry');
    }
    shares.set(row.key, value / whole);
    rest -= value;
  }
  return { total: total / whole, left: left / whole, shares };
}
export function flagFor(cells) {
  if (cells.some(cell => cell.value !== '')) {
    throw new Error('A reported value must not be filled, even a zero');
  }
  if (cells.length === 0) {
    return 'absent';
  }
  if (!cells.some(cell => cell.status === 'U')) {
    throw new Error('Review the reason for the missing count');
  }
  return 'unreliable';
}
