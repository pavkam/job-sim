// Reading the IMF's table of exchange rates by place on the page, and the sums behind rates, prices and funds. Nothing here reads files.
export const fixed = (value, places) => Number(value.toFixed(places));
export const digits = (value, places) => Number(value.toPrecision(places));
export function median(list) {
  const sorted = list.toSorted((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}

/** Where each row ends. The name of a row stands in the middle of it, so each end follows from the one before. */
export function rowEnds(top, middles) {
  const ends = [];
  let last = top;
  for (const middle of middles) {
    last = 2 * middle - last;
    ends.push(last);
  }
  return ends;
}

/** The words of `pdftotext -bbox`: what stands where. */
export const wordsOf = text =>
  [...text.matchAll(/<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)<\/word>/g)].map(
    ([, x, y, right, bottom, word]) => ({
      x: Number(x),
      y: Number(y),
      right: Number(right),
      bottom: Number(bottom),
      text: word.replace(/&amp;/g, '&').normalize('NFC'),
    }),
  );

const LINE = 11.5;
const NOT_BEFORE = new Set(['New', 'Equatorial', 'South', 'Papua', 'Dem.', 'Democratic']);
/** The marks for notes are smaller than the names. */
export const isMark = w => /^\d+,?$/.test(w.text) && w.bottom - w.y < 6.5;

/** Where a name stands, and the notes behind it. A name may run over several lines of one column. */
export function findName(words, name) {
  const whole = placesOf(words, name.split(/\s+/));
  return whole.length || !name.includes('-') ? whole : placesOf(words, name.replace(/-/g, '- ').split(/\s+/));
}
function placesOf(words, parts) {
  const names = words.filter(w => !isMark(w));
  const next = (from, text, left) =>
    names.find(
      w =>
        w.text === text &&
        ((Math.abs(w.y - from.y) < 2 && w.x > from.x && w.x - from.right < 6) ||
          (w.y - from.y > 2 && w.y - from.y < LINE && Math.abs(w.x - left) < 3)),
    );
  const found = [];
  for (const first of names.filter(w => w.text === parts[0])) {
    const before = names.find(
      w =>
        NOT_BEFORE.has(w.text) &&
        ((Math.abs(w.y - first.y) < 2 && first.x - w.right > 0 && first.x - w.right < 6) ||
          (first.y - w.y > 2 && first.y - w.y < LINE && first.x - w.x > -1 && first.x - w.x < 25)),
    );
    if (before && !NOT_BEFORE.has(parts[0])) {
      continue;
    }
    let last = first;
    for (const part of parts.slice(1)) {
      last = last && next(last, part, first.x);
    }
    if (last) {
      const marks = [];
      let right = last.right;
      for (;;) {
        const mark = words.find(w => isMark(w) && Math.abs(w.y - last.y) < 2 && w.x - right > -1 && w.x - right < 3);
        if (!mark) {
          break;
        }
        marks.push(Number(mark.text.replace(',', '')));
        right = mark.right;
      }
      found.push({ x: (first.x + first.right) / 2, y: (first.y + last.y) / 2, marks });
    }
  }
  return found;
}

/** The row and the column of every name on one page. The heads carry the count that the IMF prints for each column. */
export function tablePage(words, rows, heads) {
  const line = count => words.filter(w => w.text === '(' + count + ')' && w.x > 130 && w.y < 230)[0];
  const columns = heads.map(({ column, count }) => ({ column, at: (line(count).x + line(count).right) / 2 }));
  const foot = words.find(w => w.text === 'Source:')?.y ?? 700;
  const inside = words.filter(w => w.y > line(heads[0].count).bottom + 3 && w.y < foot - 3);
  const top = Math.min(...inside.filter(w => !isMark(w)).map(w => w.y)) - 4;
  const middles = rows.map(({ first, last }) => {
    const label = inside.filter(w => w.x < 130);
    const from = label.find(w => w.text === first);
    const to = label.find(w => w.text === last && w.y >= from.y);
    return (from.y + to.bottom) / 2;
  });
  const ends = rowEnds(top, middles);
  return name =>
    findName(inside.filter(w => w.x > 105), name).map(hit => ({
      row: rows[ends.findIndex(end => hit.y < end)]?.row ?? rows.at(-1).row,
      column: columns.toSorted((a, b) => Math.abs(a.at - hit.x) - Math.abs(b.at - hit.x))[0].column,
      marks: hit.marks,
    }));
}

/** Prices over all years, as one rate a year. */
export const yearly = rates => rates.reduce((a, r) => a * (1 + r), 1) ** (1 / rates.length) - 1;

/** How many points loans moved for each point of the bank, over twelve months. Both are month to rate. */
export function follows(bank, loans) {
  let both = 0;
  let squares = 0;
  let pairs = 0;
  for (const [month, rate] of Object.entries(bank)) {
    const later = Number(month.slice(0, 4)) + 1 + month.slice(4);
    const moved = bank[later] - rate;
    const answer = loans[later] - loans[month];
    if (Number.isFinite(moved) && Number.isFinite(answer)) {
      both += moved * answer;
      squares += moved * moved;
      pairs += 1;
    }
  }
  return { points: both / squares, pairs };
}

/** The mean rate of all other moneys, each with the trade of everybody on it. */
export function ratesElsewhere(places, mine) {
  const others = places.filter(p => p.money !== mine);
  const trade = others.reduce((sum, p) => sum + p.trade, 0);
  return {
    rate: others.reduce((sum, p) => sum + p.trade * p.rate, 0) / trade,
    moneys: new Set(others.map(p => p.money)).size,
  };
}

/** How far the price of an anchor ever was from its mean. */
export function drift(ratios) {
  const mean = ratios.reduce((a, b) => a + b, 0) / ratios.length;
  return { mean, most: Math.max(...ratios.map(r => Math.abs(r / mean - 1))) };
}

/** Foreign money bought a year, where each month is given at a yearly pace of GDP over twelve. */
export const boughtYearly = months => (12 * months.reduce((a, b) => a + b, 0)) / months.length;
