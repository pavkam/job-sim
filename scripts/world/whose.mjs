/**
 * Which records of model/ a script of research means by the name of a table that once held them (scripts/data/lib/parts.mjs). A name
 * stands for them by what tells them apart: 'indicator', 'indicator source_id' and so on, or 'by place' where only the country does.
 */
const FINEST = ['indicator', 'source_id', 'method_id'];
const idOf = (cells, columns) => columns.map(column => cells[column] ?? '').join('|');

/** Whether a record belongs to a name, from its entry in parts.mjs. */
export function partOf(entry = {}) {
  const ways = Object.entries(entry).map(([way, ids]) => {
    if (way === 'by place') {
      const places = new Map(Object.entries(ids).map(([id, own]) => [id, new Set(own.split(' '))]));
      return cells => places.get(idOf(cells, FINEST))?.has(cells.iso3) ?? false;
    }
    const [columns, own] = [way.split(' '), new Set(ids)];
    return cells => own.has(idOf(cells, columns));
  });
  return cells => ways.some(way => way(cells));
}

/**
 * Whether somebody may have entered a record: everybody who wrote a table that it came from, and anybody where no name is known for the
 * table. Undefined for a record that came later and is of no table.
 */
export function enteredBy(parts, entered) {
  const tables = Object.entries(parts).map(([name, entry]) => ({
    isOf: partOf(entry),
    byPlace: entry['by place'] ?? {},
    who: Object.keys(entered).filter(one => entered[one].includes(name)),
  }));
  const known = new Map();
  return (cells, person) => {
    const id = idOf(cells, FINEST);
    const key = tables.some(({ byPlace }) => id in byPlace) ? `${id}|${cells.iso3}` : id;
    if (!known.has(key)) {
      known.set(
        key,
        tables.filter(({ isOf }) => isOf(cells)).map(({ who }) => who),
      );
    }
    const wrote = known.get(key);
    return wrote.length === 0
      ? undefined
      : wrote.some(who => who.length === 0 || who.includes(person));
  };
}

/**
 * Whether a look is that of whoever entered the number. A number of no old table was signed by whoever put it in, and where nobody did,
 * nothing better is claimed. A look at a whole table is their own as soon as one of its numbers is theirs.
 */
export function ownLooks({ numbers, looks, mayBeOf, numberOf }) {
  const wholeOf = cells => numberOf({ ...cells, category: '' });
  const inTable = new Map();
  for (const cells of numbers) {
    const id = wholeOf(cells);
    inTable.set(id, [...(inTable.get(id) ?? []), cells]);
  }
  const signed = new Map();
  for (const cells of looks.filter(({ own }) => own === 'yes')) {
    const id = numberOf(cells);
    signed.set(id, (signed.get(id) ?? new Set()).add(cells.checked_by));
  }
  const isOf = (cells, person) => {
    const signers = [numberOf(cells), wholeOf(cells)].flatMap(id => [...(signed.get(id) ?? [])]);
    return mayBeOf(cells, person) ?? (signers.length === 0 || signers.includes(person));
  };
  return look =>
    (inTable.get(wholeOf(look)) ?? [])
      .filter(({ category = '' }) => (look.category ?? '') === '' || category === look.category)
      .some(cells => isOf(cells, look.checked_by));
}

/** The entry for these records, so that it holds none of the others. */
function entryOf(own, others) {
  const taken = new Set(others.map(cells => idOf(cells, FINEST)));
  const [alone, shared] = [new Set(), {}];
  for (const cells of own) {
    const id = idOf(cells, FINEST);
    if (taken.has(id)) {
      (shared[id] ??= new Set()).add(cells.iso3);
    } else {
      alone.add(id);
    }
  }
  const places = Object.entries(shared).map(([id, all]) => [id, [...all].sort().join(' ')]);
  return {
    ...(alone.size > 0 && { [FINEST.join(' ')]: [...alone].sort() }),
    ...(places.length > 0 && { 'by place': Object.fromEntries(places) }),
  };
}

/**
 * The entries after tables came, changed or went. `tables` gives the records of each name that did, none for one that went, `all` every
 * record there is now. A name that would also hold some of theirs is told apart more finely.
 */
export function partsAfter(parts, tables, all, numberOf) {
  const claimed = new Set([...tables.values()].flat().map(numberOf));
  const after = { ...parts };
  for (const [name, entry] of Object.entries(parts).filter(([one]) => !tables.has(one))) {
    const mine = all.filter(partOf(entry));
    const rest = mine.filter(cells => !claimed.has(numberOf(cells)));
    if (rest.length < mine.length) {
      const numbers = new Set(rest.map(numberOf));
      after[name] = entryOf(
        rest,
        all.filter(cells => !numbers.has(numberOf(cells))),
      );
    }
  }
  for (const [name, own] of tables) {
    delete after[name];
    if (own.length > 0) {
      const numbers = new Set(own.map(numberOf));
      after[name] = entryOf(
        own,
        all.filter(cells => !numbers.has(numberOf(cells))),
      );
    }
  }
  return Object.fromEntries(Object.entries(after).sort(([a], [b]) => (a < b ? -1 : 1)));
}
