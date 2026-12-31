/**
 * Does the function for closing (src/engine/model/openPlaces.ts), which knows only shares, say the same as single places do? 30,000 of
 * them, each with its lasting luck and a year of its own that begins in its own month, shut and close by the rule of
 * docs/model/closing.md, worked out here apart from the function. Only the spread is taken from it. Costs are invented. Run:
 * node scripts/docs/single_places_trial.mjs
 */
import { beginOpenPlaces } from '../../src/engine/model/openPlaces.ts';
import { random } from '../../src/engine/random.ts';

const PLACES = 30_000;
/** Months to come to rest before the shock, and months of it. */
const [WARM, MONTHS] = [240, 24];
const LEARN_MONTHS = 37;
const SAME = { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 };
/** Nothing is built beyond what closes in a normal year, so that only the closing is compared. */
const kind = {
  costs: { followsSales: 0.2, endsWithDoor: 0.55, rent: 0.15, debts: 0.04 },
  leaseYears: 5,
  reserves: 0.11,
  closing: 0.08,
  otherReasons: 0.044,
  newLuck: 0.2,
  lasts: 0.625,
  buildMonths: 1e9,
  asked: 0.1,
};
const { rent, debts } = kind.costs;
const perSale = 1 - kind.costs.followsSales;
const draw = random(3);
const bell = () => Math.sqrt(-2 * Math.log(1 - draw())) * Math.cos(2 * Math.PI * draw());
/** Where a rising function crosses zero. */
const crossing = (f, low, high) => {
  for (let k = 0; k < 40; k++) {
    const x = (low + high) / 2;
    [low, high] = f(x) < 0 ? [x, high] : [low, x];
  }
  return high;
};
const YEARS = Array.from({ length: 41 }, (_, j) => -4 + 0.2 * j);
const weights = YEARS.map(x => Math.exp(-(x * x) / 2));
const all = weights.reduce((sum, one) => sum + one, 0);

/** `yearMonths`: how long a good or bad year lasts. The function counts as if each month drew its own. */
function single(customersThen, spread, yearMonths = 12) {
  const [wideLasting, wideYear] = [spread * Math.sqrt(kind.lasts), spread * Math.sqrt(1 - kind.lasts)];
  const born = () => ({ a: wideLasting * bell(), e: wideYear * bell(), month: Math.floor(yearMonths * draw()) });
  let places = Array.from({ length: PLACES }, born);
  let [expected, openPart, usual] = [1, 1, 0];
  const run = [];
  for (let m = 1; m <= WARM + MONTHS; m++) {
    const customers = m > WARM ? customersThen : 1;
    expected += (customers - expected) / LEARN_MONTHS;
    const door = kind.costs.endsWithDoor / openPart;
    const sellsEach = wanted =>
      crossing(
        each =>
          places.reduce((sum, { a, e }) => {
            const sells = each * Math.exp(a + e);
            return perSale * sells >= door ? sum + sells : sum;
          }, 0) -
          wanted * PLACES,
        0.3,
        5,
      );
    const each = sellsEach(customers);
    const later = customers === expected ? each : sellsEach(expected);
    const renewed = crossing(
      a =>
        YEARS.reduce(
          (sum, x, j) =>
            sum + (weights[j] / all) * Math.max(0, perSale * later * Math.exp(a + wideYear * x) - door),
          0,
        ) - rent,
      -2,
      2,
    );
    let [open, closed] = [0, 0];
    const stay = [];
    for (const place of places) {
      const brings = perSale * each * Math.exp(place.a + place.e);
      const isOpen = brings >= door;
      open += isOpen ? 1 : 0;
      const loss = isOpen ? door + rent - brings : rent;
      const money = loss > 0 ? Math.min(1, (loss + debts) / (12 * kind.reserves * (door + rent))) : 0;
      const lease = place.a < renewed ? 1 / (12 * kind.leaseYears) : 0;
      if (draw() < kind.otherReasons / 12 + lease + money) {
        closed++;
        continue;
      }
      stay.push({
        ...place,
        a: draw() < kind.newLuck / 12 ? wideLasting * bell() : place.a,
        e: m % yearMonths === place.month ? wideYear * bell() : place.e,
      });
    }
    if (m <= WARM) {
      openPart += (open / places.length - openPart) / 20;
      usual += m > WARM / 2 ? closed / places.length / (WARM / 2) : 0;
    } else {
      run.push(open / (PLACES * openPart));
    }
    const come = m <= WARM ? closed : Math.round(usual * places.length);
    places = [...stay, ...Array.from({ length: come }, born)];
  }
  return { run, closing: 12 * usual };
}

const { spread } = beginOpenPlaces(kind);
console.log(
  `Closing in a normal year if every month drew its own luck: ${(100 * single(1, spread, 1).closing).toFixed(1)}%`,
);
for (const customers of [0.9, 0.7]) {
  const places = beginOpenPlaces(kind);
  const { run, closing } = single(customers, places.spread);
  let expected = 1;
  const shares = run.map(() => {
    expected += (customers - expected) / LEARN_MONTHS;
    return places.step({ customers, expected, price: 1, dearer: SAME, setUp: 1 }).open;
  });
  console.log(
    `${(100 * (1 - customers)).toFixed(0)}% fewer customers. Closing in a normal year: single places ${(100 * closing).toFixed(1)}%, the function ${(100 * places.closing).toFixed(1)}%`,
  );
  for (const m of [1, 3, 6, 12, 24]) {
    const [one, other] = [run[m - 1], shares[m - 1]].map(open => (100 * (open - 1)).toFixed(1));
    console.log(`  open after ${m} months: single places ${one}%, the function ${other}%`);
  }
}
