// How a second reader works out jobs with an end date by kind of work. Written from the method texts, shares no code with temporary_jobs.mjs.
import { middle } from './middle.ts';
import { skillOf } from './migrant-groups.ts';

type Cells = ReadonlyMap<string, number>;
/** The nine large groups of ISCO-08 without soldiers. */
export const MAJORS: readonly string[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
const sum = (values: Iterable<number>) => [...values].reduce((a, b) => a + b, 0);

/** Our group -> large group of occupations -> people, without soldiers and without occupations that no group of ours has. */
export function mixOfMajors(
  people: Cells,
  groupOf: ReadonlyMap<string, string>,
): Map<string, Map<string, number>> {
  const mix = new Map<string, Map<string, number>>();
  for (const [code, count] of people) {
    const group = groupOf.get(code);
    const major = code[0]!;
    if (group && MAJORS.includes(major)) {
      const inside = mix.get(group) ?? new Map<string, number>();
      mix.set(group, inside.set(major, (inside.get(major) ?? 0) + count));
    }
  }
  return mix;
}

/** Employees with an end date by large group. What is left of the total is spread over the hidden ones, by their employees. */
export function hiddenFilled(ending: Cells, employees: Cells): Map<string, number> {
  const hidden = MAJORS.filter(major => !ending.has(major));
  const shown = sum([...ending].filter(([code]) => code !== 'TOTAL').map(([, n]) => n));
  const left = Math.max(0, ending.get('TOTAL')! - shown);
  const among = sum(hidden.map(major => employees.get(major) ?? 0));
  return new Map(
    MAJORS.map(major => [
      major,
      ending.get(major) ?? (among > 0 ? (left * (employees.get(major) ?? 0)) / among : 0),
    ]),
  );
}

/** Jobs with an end date over all workers of a group, where its large groups count by people. */
export function groupsFromMajors(
  mix: ReadonlyMap<string, Cells>,
  ending: Cells,
  workers: Cells,
  groups: readonly string[],
): Map<string, number> {
  return new Map(
    groups.map(group => {
      const parts = [...(mix.get(group) ?? [])].filter(([major]) => (workers.get(major) ?? 0) > 0);
      const people = sum(parts.map(([, n]) => n));
      const jobs = sum(parts.map(([major, n]) => (n * ending.get(major)!) / workers.get(major)!));
      return [group, people > 0 ? jobs / people : 0];
    }),
  );
}

/** How many of the workers of a group are employees. A large group without a number takes its level of skill, or else everybody. */
export function employeesOfGroup(mix: Cells | undefined, employees: Cells, workers: Cells): number {
  const ratio = (code: string | undefined) => {
    const [some, all] = [employees.get(code ?? ''), workers.get(code ?? '')];
    return some !== undefined && all ? Math.min(1, some / all) : undefined;
  };
  const hasMajors = MAJORS.some(major => (workers.get(major) ?? 0) > 0);
  const counted = [...workers.keys()].filter(
    code =>
      ratio(code) !== undefined && (MAJORS.includes(code) || (!hasMajors && code.startsWith('L'))),
  );
  const everybody =
    sum(counted.map(code => employees.get(code)!)) / sum(counted.map(code => workers.get(code)!));
  const people = sum(mix?.values() ?? []);
  return people > 0
    ? sum([...mix!].map(([major, n]) => n * (ratio(major) ?? ratio(skillOf(major)) ?? everybody))) /
        people
    : everybody;
}

/** The share of each group as the branches have it in which its people work. */
export function shareOfBranches(
  groups: readonly string[],
  jobsOf: Cells,
  groupInside: Cells,
  shareOf: (sector: string) => number,
  all: number,
): Map<string, number> {
  return new Map(
    groups.map(group => {
      const jobs = [...jobsOf].map(
        ([sector, n]) => [sector, n * (groupInside.get(sector + '|' + group) ?? 0)] as const,
      );
      const people = sum(jobs.map(([, n]) => n));
      return [
        group,
        people > 0 ? sum(jobs.map(([sector, n]) => n * shareOf(sector))) / people : all,
      ];
    }),
  );
}

/** The middle country for each group, among those that have a number. */
export function middleByGroup(
  groups: readonly string[],
  countries: readonly ((group: string) => number | undefined)[],
): Map<string, number> {
  return new Map(
    groups.map(group => [
      group,
      middle(countries.map(of => of(group)).filter(step => step !== undefined)),
    ]),
  );
}
