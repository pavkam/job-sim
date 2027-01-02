// Pay over value added of a kind of business, from the industries that an account publishes. Shares no code with labour_kind_pay.mjs.
import assert from 'node:assert/strict';

/** The two-digit industries behind a published code such as C, C10T12, N80-N82 or M69_M70. `every` lists all there are. */
export function industriesIn(code: string, every: readonly string[]): string[] {
  const inSection = every.filter(one => one.startsWith(code.charAt(0)));
  if (code.length === 1) {
    return inSection;
  }
  const ends = [...code.matchAll(/\d\d/g)].map(([number]) => Number(number));
  const isRange = /T|-/.test(code.slice(1));
  return inSection.filter(one => {
    const number = Number(one.slice(1));
    return isRange ? number >= ends[0]! && number <= ends[1]! : ends.includes(number);
  });
}

/**
 * How much of each code belongs to a kind: all of it, or the part of its industries that do, each counted the same. Throws where the codes
 * leave out one of its industries or have one twice. Households as employers (T) and bodies of many states (U) are often not published.
 */
export function partsOf(
  own: readonly string[],
  codes: readonly string[],
  every: readonly string[],
): number[] {
  const inside = codes.map(code => industriesIn(code, every));
  for (const one of own.filter(name => !/^[TU]/.test(name))) {
    assert.equal(
      inside.filter(list => list.includes(one)).length,
      1,
      one + ' in ' + codes.join(' '),
    );
  }
  return inside.map((list, k) => {
    const part = list.filter(one => own.includes(one)).length / list.length;
    assert(part > 0, codes[k]! + ' holds nothing of this kind');
    return part;
  });
}

/** Pay over value added, both as functions of a code. Nothing where a cell is missing. */
export function payShare<Code extends string>(
  codes: readonly Code[],
  parts: readonly number[],
  paid: (code: Code) => number | undefined,
  added: (code: Code) => number | undefined,
): number | undefined {
  const sum = (of: (code: Code) => number | undefined) =>
    codes.reduce((all, code, k) => all + parts[k]! * (of(code) ?? NaN), 0);
  const share = sum(paid) / sum(added);
  return Number.isFinite(share) ? share : undefined;
}
