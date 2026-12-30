/**
 * The trial behind docs/model/closing.md: one kind of business with invented numbers, apart from the engine. It prints the tables of
 * that page. Run: node scripts/docs/closing_trial.mjs
 */
const STEPS = 241;
const WIDEST = 3.5;
const MONTHS = [1, 6, 12, 24, 60, 600];

/** What everything costs, for a dollar of normal sales, and how often things happen. All invented. */
const USUAL = {
  followsSales: 0.2,
  smallestStaff: 0.55,
  rent: 0.15,
  leaseYears: 5,
  /** Part of a year's fixed costs. */
  reserves: 0.15,
  /** Part of all places that closes in a normal year, and the part of all places that does so for reasons other than money. */
  closing: 0.08,
  otherReasons: 0.04,
  /** Part of the places that draws new luck in a year. */
  newLuck: 0.2,
  /** Months in which news about sales is taken for lasting, and in which a gap in places is closed. */
  learnMonths: 37,
  buildMonths: 11,
};

const total = (places, each) => places.reduce((sum, count, k) => sum + count * (each ? each[k] : 1), 0);

function trial(changes = {}) {
  const at = { ...USUAL, ...changes };
  const left = 1 - at.followsSales;
  const fixed = at.smallestStaff + at.rent;
  const steps = Array.from({ length: STEPS }, (_, k) => -WIDEST + (2 * WIDEST * k) / (STEPS - 1));
  const bell = steps.map(x => Math.exp(-x * x / 2));
  const drawn = bell.map(y => y / total(bell));
  const luck = at.newLuck / 12;

  /** The part of each step that is open. The least able shut first, and their customers go to the others. */
  const openAt = (places, sells, sales) => {
    let served = 0;
    for (let k = STEPS - 1; k >= 0; k--) {
      const all = served + places[k] * sells[k];
      if (places[k] > 0 && left * (sales / all) * sells[k] < at.smallestStaff) {
        const stay = Math.max(0, Math.min(1, ((left * sales * sells[k]) / at.smallestStaff - served) / (places[k] * sells[k])));
        return { each: sales / (served + stay * places[k] * sells[k]), part: places.map((_, j) => (j < k ? 0 : j === k ? stay : 1)) };
      }
      served = all;
    }
    return { each: sales / served, part: places.map(() => 1) };
  };

  /** One month: who closes for good, then new luck, then new places. */
  const month = (places, sells, sales, expected, opened) => {
    const { each, part } = openAt(places, sells, sales);
    const chance = (loss, ends) =>
      Math.min(1, at.otherReasons / 12 + (ends ? 1 / (12 * at.leaseYears) : 0) + Math.max(0, loss) / (12 * at.reserves * fixed));
    const stay = places.map((count, k) => {
      const ends = left * expected * sells[k] < fixed;
      const closes = part[k] * chance(fixed - left * each * sells[k], ends) + (1 - part[k]) * chance(at.rent, ends);
      return count * (1 - closes);
    });
    const kept = total(stay);
    const next = stay.map((count, k) => count * (1 - luck) + (luck * kept + opened) * drawn[k]);
    return { next, open: places.map((count, k) => count * part[k]), closed: total(places) - kept };
  };

  /** Where nothing changes: as many open as close. It is found with the same month that the run uses. */
  const rest = (sells, from) => {
    let places = from;
    let closed = 0;
    for (let m = 0; m < 4000; m++) {
      const found = month(places, sells, total(places, sells), 1, 0);
      closed = found.closed;
      const next = found.next.map((count, k) => count + closed * drawn[k]);
      const moved = next.reduce((most, count, k) => Math.max(most, Math.abs(count - places[k])), 0);
      places = next;
      if (moved < 1e-15) {break;}
    }
    return { places, closed };
  };
  /** The level at which the average place sells 1. */
  const levelFor = (width, from) => {
    let [low, high, found, sells] = [0.5, 1.2];
    for (let k = 0; k < 40; k++) {
      const level = (low + high) / 2;
      sells = steps.map(x => level * Math.exp(width * x));
      found = rest(sells, found ? found.places : from);
      if (total(found.places, sells) > 1) {high = level;}
      else {low = level;}
    }
    return { ...found, sells };
  };
  let [low, high, start] = [0.02, 0.6];
  for (let k = 0; k < 30; k++) {
    const width = (low + high) / 2;
    start = { ...levelFor(width, start ? start.places : drawn), width };
    if (start.closed * 12 > at.closing) {high = width;}
    else {low = width;}
  }
  const { places: places0, sells, closed: usual, width } = start;
  const whole = total(places0, sells);
  const newSells = total(drawn, sells);

  // Also in normal times a few places are shut and wait for the end of their lease.
  const open0 = total(month(places0, sells, whole, 1, 0).open);

  const run = customers => {
    let [places, expected] = [places0, 1];
    const open = [];
    for (let m = 1; m <= MONTHS.at(-1); m++) {
      const sales = customers(m) * whole;
      expected += (customers(m) - expected) / at.learnMonths;
      const could = total(places, sells);
      const opened = Math.max(0, usual * total(places) + (expected * whole - could) / newSells / at.buildMonths);
      const now = month(places, sells, sales, (expected * whole) / could, opened);
      open.push(total(now.open));
      places = now.next;
    }
    return MONTHS.map(m => (100 * (open[m - 1] / open0 - 1)).toFixed(1));
  };
  const allAtOnce = customers =>
    100 * total(places0.map((count, k) => (left * customers * sells[k] < at.smallestStaff ? count : 0)));
  const losing = 100 * total(places0.map((count, k) => (left * sells[k] < fixed ? count : 0)));
  return { width, closing: usual * 12, losing, run, allAtOnce };
}

const STORIES = {
  'no shock': () => 1,
  '-1%': () => 0.99,
  '-10%': () => 0.9,
  '-30%': () => 0.7,
  '-50%': () => 0.5,
  '-30% for six months': m => (m <= 6 ? 0.7 : 1),
};
const KINDS = {
  'half of the closures have other reasons': {},
  'all closures are about money': { otherReasons: 0 },
  'luck lasts ten years': { newLuck: 0.1 },
  'luck lasts three years': { newLuck: 0.3 },
};
for (const [name, changes] of Object.entries(KINDS)) {
  const kind = trial(changes);
  console.log(`${name}: spread ${kind.width.toFixed(3)}, closing a year ${kind.closing.toFixed(4)}, losing money ${kind.losing.toFixed(0)}%`);
  console.log(`  shut if all decided at once: ${[0.9, 0.7, 0.5].map(s => kind.allAtOnce(s).toFixed(1)).join(', ')}% at 10, 30, 50% fewer customers`);
  console.log(`  ${'months'.padEnd(22)}${MONTHS.join('  ')}`);
  for (const [story, customers] of Object.entries(STORIES)) {console.log(`  ${story.padEnd(22)}${kind.run(customers).join('  ')}`);}
}
