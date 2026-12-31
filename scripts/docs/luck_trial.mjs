/**
 * Does one kind of luck explain who loses money year after year, or are there two? The numbers of "4. Luck changes" in
 * docs/model/closing.md. Places draw their luck, 38% of them lose money in a year, and seven years are counted as they are and as the tax
 * return counts them. Run: node scripts/docs/luck_trial.mjs
 */
import { random } from '../../src/engine/random.ts';

const PLACES = 200_000;
/** 38% of a bell curve lie below it. */
const LINE = -0.3055;
const YEARS = 7;
/** Years after which an old loss can't be set off any more. */
const SET_OFF = 9;
const draw = random(7);
const bell = () => Math.sqrt(-2 * Math.log(1 - draw())) * Math.cos(2 * Math.PI * draw());

/** `lasting`: the part of the differences that lasts. Of the places, `anew` draw that part again in a year. */
const luck = (lasting, anew) => {
  const part = () => Math.sqrt(lasting) * bell();
  const year = a => ({ a, z: a + Math.sqrt(1 - lasting) * bell() });
  return { begin: () => year(part()), next: ({ a }) => year(draw() < anew ? part() : a) };
};

/** Years without a taxable profit, when old losses are set against new profits first. */
function byTaxReturn({ begin, next }) {
  const old = [];
  let place = begin();
  let without = 0;
  for (let y = -SET_OFF; y < YEARS; y++) {
    let left = place.z - LINE;
    old.push(Math.max(0, -left));
    for (let k = 0; k < old.length && left > 0; k++) {
      const used = Math.min(old[k], left);
      old[k] -= used;
      left -= used;
    }
    if (old.length > SET_OFF) {
      old.shift();
    }
    without += y >= 0 && left <= 0 ? 1 : 0;
    place = next(place);
  }
  return without;
}

function tell(title, kind) {
  const seen = { lost: 0, again: 0, others: 0, never: 0, always: 0, taxNever: 0, taxAlways: 0 };
  for (let k = 0; k < PLACES; k++) {
    let place = kind.begin();
    const bad = Array.from({ length: YEARS }, () => {
      const loses = place.z < LINE;
      place = kind.next(place);
      return loses;
    });
    const losses = bad.filter(Boolean).length;
    const taxed = byTaxReturn(kind);
    seen.lost += bad[0] ? 1 : 0;
    seen.again += bad[0] && bad[1] ? 1 : 0;
    seen.others += !bad[0] && bad[1] ? 1 : 0;
    seen.never += losses === 0 ? 1 : 0;
    seen.always += losses === YEARS ? 1 : 0;
    seen.taxNever += taxed === 0 ? 1 : 0;
    seen.taxAlways += taxed === YEARS ? 1 : 0;
  }
  const of = (part, all = PLACES) => ((100 * part) / all).toFixed(0).padStart(3);
  console.log(
    title.padEnd(48),
    `lose ${of(seen.lost)}, again ${of(seen.again, seen.lost)}, of the others ${of(seen.others, PLACES - seen.lost)}`,
    `| seven years never ${of(seen.never)}, always ${of(seen.always)}`,
    `| by tax return never ${of(seen.taxNever)}, always ${of(seen.taxAlways)}`,
  );
}

tell('one, 0.2 drawn anew a year', luck(1, 0.2));
tell('one, 0.68 drawn anew a year', luck(1, 0.68));
tell('two, half of it lasts for good', luck(0.5, 0));
// Two years hang together by 0.5, and what lasts is drawn anew as in the rule. That leaves no choice: part * (1 - anew) = 0.5.
for (const anew of [0.1, 0.2, 0.3]) {
  tell(`two, ${(0.5 / (1 - anew)).toFixed(2)} of it lasts, ${anew} drawn anew a year`, luck(0.5 / (1 - anew), anew));
}
console.log('Japan'.padEnd(48), 'lose  38, again  58, of the others  25 | by tax return never  14, always  37');
