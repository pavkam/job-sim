// How many people work in a kind of business in which a country's newest labour survey finds nobody. A survey asks some thousands of
// people, so nobody means few, seldom none. Where it puts two kinds of business into one, nobody means nothing at all.

const middle = numbers => {
  const line = [...numbers].sort((a, b) => a - b);
  return line.length === 0 ? 0 : (line[Math.floor((line.length - 1) / 2)] + line[Math.ceil((line.length - 1) / 2)]) / 2;
};
/** Older surveys tell of another economy. */
const NEWEST = 5;
/** So many of the similar countries find people in a kind of business that nobody at all in a single survey is a matter of how it was sorted. */
const NEARLY_ALL = 0.9;

/**
 * @param surveys the country's own surveys, the newest first, each with the part of the kind in its section
 * @param similar the same part in the surveys of countries with a similar income
 * @param section the people in the whole section, as a part of all workers
 * @param smallest the smallest kind of business that the newest survey does count, as a part of all workers
 */
export function fewPeople({ surveys, similar, section, smallest }) {
  const own = surveys.slice(0, NEWEST);
  const parts = own.map(({ part }) => part);
  if (parts.some(part => part > 0)) {
    const usual = middle(parts) || parts.reduce((sum, part) => sum + part, 0) / parts.length;
    return { people: usual * section, by: 'own', years: own.map(({ year }) => year) };
  }
  const counted = similar.filter(part => part > 0).length / similar.length;
  const theirs = middle(similar) * section;
  if (surveys.length <= 1 && counted >= NEARLY_ALL) {
    return { people: theirs, by: 'similar', years: [] };
  }
  const below = smallest / 2;
  return { people: theirs > 0 ? Math.min(theirs, below) : below, by: 'smallest', years: own.map(({ year }) => year) };
}

/** What the record says about it. */
export function fewNote({ people, by, years }) {
  const share = `${(people * 1000).toPrecision(2)} of 1,000 workers`;
  const from = years.length > 1 ? `its ${years.length} newest surveys, ${years.at(-1)} to ${years[0]}` : 'its survey';
  return {
    own: `The newest survey finds nobody here. We took ${share}, from ${from}`,
    similar: `The survey finds nobody here, but nearly every country with a similar income has people in it. We took ${share}, by the part of the section that they have`,
    smallest: `Nobody is found here in ${from}. We took ${share}, no more than half of the smallest kind of business that it counts`,
  }[by];
}
