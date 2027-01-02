/** The public extract of the US Survey of Consumer Finances: who owns shares, by income and by class of work. docs/research/us_finances_2025.md */
export interface Family {
  /** One family. Each stands in the file five times, with other guesses for what it didn't answer. */
  readonly id: number;
  readonly weight: number;
  readonly age: number;
  /** 1 works for somebody else, 2 for themselves. */
  readonly work: number;
  /** 1 managerial or professional, 2 technical, sales or services, 3 other work, 4 not working. */
  readonly kind: number;
  readonly usualIncome: number;
  readonly wages: number;
  readonly liquid: number;
  readonly shares: boolean;
  readonly homeLoan: boolean;
}
const COLUMNS = [
  'YY1',
  'WGT',
  'AGE',
  'OCCAT1',
  'OCCAT2',
  'NORMINC',
  'WAGEINC',
  'LIQ',
  'HEQUITY',
  'HNH_MORT',
] as const;

export function familiesIn(csv: string): Family[] {
  const [head, ...lines] = csv
    .trim()
    .split(/\r?\n/)
    .map(line => line.replaceAll('"', '').split(','));
  const at = COLUMNS.map(name => {
    const place = head!.indexOf(name);
    if (place < 0) {
      throw new Error(`The survey has no column ${name}`);
    }
    return place;
  });
  return lines.map(cells => {
    const [id, weight, age, work, kind, usualIncome, wages, liquid, shares, homeLoan] = at.map(k =>
      Number(cells[k]),
    ) as [number, number, number, number, number, number, number, number, number, number];
    return {
      id,
      weight,
      age,
      work,
      kind,
      usualIncome,
      wages,
      liquid,
      shares: shares === 1,
      homeLoan: homeLoan === 1,
    };
  });
}

const TENTHS = 10;
/**
 * Of each tenth of families by usual income, the part that owns shares. Families with exactly the same income stand in no order among
 * themselves. So where a border between tenths cuts through them, each side gets its part of all of them, owners and others alike.
 * `by middle` is the rule used until 2 January 2027: each row goes whole to where its middle falls, by its place in the file.
 */
export function ownersByTenth(
  families: readonly Family[],
  rule: 'ties shared' | 'by middle' = 'ties shared',
): number[] {
  const sorted = [...families].sort((a, b) => a.usualIncome - b.usualIncome);
  const all = sorted.reduce((sum, { weight }) => sum + weight, 0);
  const owners = new Array<number>(TENTHS).fill(0);
  const weights = new Array<number>(TENTHS).fill(0);
  let below = 0;
  const put = (tenth: number, weight: number, owning: number): void => {
    owners[tenth]! += owning;
    weights[tenth]! += weight;
  };
  if (rule === 'by middle') {
    for (const { weight, shares } of sorted) {
      put(
        Math.min(TENTHS - 1, Math.floor((TENTHS * (below + weight / 2)) / all)),
        weight,
        shares ? weight : 0,
      );
      below += weight;
    }
  } else {
    for (let from = 0, to = 0; from < sorted.length; from = to) {
      let weight = 0;
      let owning = 0;
      for (; to < sorted.length && sorted[to]!.usualIncome === sorted[from]!.usualIncome; to++) {
        weight += sorted[to]!.weight;
        owning += sorted[to]!.shares ? sorted[to]!.weight : 0;
      }
      for (let tenth = 0; tenth < TENTHS; tenth++) {
        const [start, end] = [tenth, tenth + 1].map(k => (k * all) / TENTHS) as [number, number];
        const inside = Math.max(0, Math.min(end, below + weight) - Math.max(start, below));
        put(tenth, inside, weight > 0 ? (owning * inside) / weight : 0);
      }
      below += weight;
    }
  }
  return owners.map((own, tenth) => own / weights[tenth]!);
}

const part = (families: readonly Family[], has: (one: Family) => boolean): number =>
  families.reduce((sum, one) => sum + (has(one) ? one.weight : 0), 0) /
  families.reduce((sum, { weight }) => sum + weight, 0);
export const ownersOfAll = (families: readonly Family[]): number =>
  part(families, ({ shares }) => shares);

/** Families whose head is 25 to 64 and works for somebody else, by class of work. */
export const employees = (families: readonly Family[], kind: number): Family[] =>
  families.filter(one => one.age >= 25 && one.age <= 64 && one.work === 1 && one.kind === kind);

function middleMonths(families: readonly Family[]): number {
  const sorted = families
    .filter(({ wages }) => wages > 0)
    .map(({ liquid, wages, weight }) => ({ months: (12 * liquid) / wages, weight }))
    .sort((a, b) => a.months - b.months);
  const half = sorted.reduce((sum, { weight }) => sum + weight, 0) / 2;
  let sum = 0;
  return sorted.find(({ weight }) => (sum += weight) >= half)!.months;
}
export const OF_CLASS = {
  liquid_savings_months: middleMonths,
  equity_holding_share: ownersOfAll,
  mortgage_share: (families: readonly Family[]): number =>
    part(families, ({ homeLoan }) => homeLoan),
} as const;

/**
 * From where to where nine in ten results fall when whole families are drawn anew, with all five rows of each. A rough range: the survey's
 * own weights for this purpose stand in another file, and they also count how the families were chosen.
 */
export function roughly(
  families: readonly Family[],
  measure: (drawn: readonly Family[]) => readonly number[],
  draws = 200,
): { readonly low: number; readonly high: number }[] {
  const byId = new Map<number, Family[]>();
  for (const one of families) {
    const rows = byId.get(one.id);
    if (rows) {
      rows.push(one);
    } else {
      byId.set(one.id, [one]);
    }
  }
  const each = [...byId.values()];
  let seed = 777;
  const next = (): number => {
    seed = (Math.imul(seed, 1_664_525) + 1_013_904_223) >>> 0;
    return seed / 2 ** 32;
  };
  const results = Array.from({ length: draws }, () =>
    measure(each.flatMap(() => each[Math.floor(next() * each.length)]!)),
  );
  return results[0]!.map((_, k) => {
    const sorted = results.map(one => one[k]!).sort((a, b) => a - b);
    return { low: sorted[Math.floor(draws * 0.05)]!, high: sorted[Math.floor(draws * 0.95)]! };
  });
}
