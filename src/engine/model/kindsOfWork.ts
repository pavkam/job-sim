/**
 * Kinds of work: a group of the engine, cut where it holds work of more than one level of schooling. Worked out from the occupations, so
 * there is no table of kinds. The screen keeps the groups. See docs/model/pay-by-kind.md.
 */
import { factOf, type Country, type GroupId, type Occupation } from '../../contract';

/** 1: learned on the spot. 2: a trade or secondary school. 3: a diploma. 4: a degree. 0: the armed forces, who the state takes in. */
export type Schooling = 0 | 1 | 2 | 3 | 4;

export interface KindOfWorkHere {
  readonly group: GroupId;
  readonly schooling: Schooling;
  /** The occupations it is made of, without their details. */
  readonly of: readonly string[];
}

/** The level that ISCO-08 itself gives each main group. */
const BY_FIRST_DIGIT: Readonly<Record<string, Schooling>> = {
  0: 0,
  1: 4,
  2: 4,
  3: 3,
  4: 2,
  5: 2,
  6: 2,
  7: 2,
  8: 2,
  9: 1,
};

/**
 * Of several codes the first one counts, that of most of the people. Managers of shops, hotels and restaurants are the one exception that
 * the list makes among managers: a diploma, not a degree.
 */
export function schoolingOf(isco08: string): Schooling {
  const level = isco08.startsWith('14') ? 3 : BY_FIRST_DIGIT[isco08.charAt(0)];
  if (level === undefined) {
    throw new Error(`No level of schooling for the code "${isco08}"`);
  }
  return level;
}

export function kindsOfWork(occupations: readonly Occupation[]): KindOfWorkHere[] {
  const kinds: { group: GroupId; schooling: Schooling; of: string[] }[] = [];
  for (const { id, group, parent, isco08 } of occupations) {
    if (parent !== undefined) {
      continue;
    }
    const schooling = schoolingOf(isco08);
    const same = kinds.find(kind => kind.group === group && kind.schooling === schooling);
    if (same) {
      same.of.push(id);
    } else {
      kinds.push({ group, schooling, of: [id] });
    }
  }
  return kinds;
}

/** Who does this work at the start, as a part of all who work, and what they earn on average, 1 as the average of all. */
export interface WorkHere {
  readonly kind: KindOfWorkHere;
  readonly people: number;
  readonly pay: number;
}

/**
 * The kinds of work that anybody does in this country. People by occupation add up to those of the group. Pay by occupation may come from
 * another survey than pay by group, so it says only how the pay of a group is spread over its kinds, and the group says how much it is.
 * Undefined where a group or a kind has people but no pay.
 */
export function workHere(
  country: Country,
  occupations: readonly Occupation[],
): WorkHere[] | undefined {
  const all = kindsOfWork(occupations).flatMap(kind => {
    let [people, paid, known] = [0, 0, 0];
    for (const id of kind.of) {
      const here = factOf(country, 'employment_by_occupation', id)?.value ?? 0;
      const pay = factOf(country, 'pay_by_occupation', id)?.value;
      people += here;
      paid += here * (pay ?? 0);
      known += pay === undefined ? 0 : here;
    }
    return people > 0 ? [{ kind, people, pay: known > 0 ? paid / known : undefined }] : [];
  });
  const here: WorkHere[] = [];
  for (const { kind, people, pay } of all) {
    const group = all.filter(one => one.kind.group === kind.group);
    const [heads, paid] = group.reduce(
      ([h, p], one) => [h + one.people, p + one.people * (one.pay ?? 0)],
      [0, 0],
    );
    const ofGroup = factOf(country, 'pay_by_group', kind.group)?.value;
    if (pay === undefined || ofGroup === undefined || paid <= 0) {
      return undefined;
    }
    here.push({ kind, people, pay: (pay * ofGroup * heads) / paid });
  }
  return here;
}
