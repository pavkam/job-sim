// Reads the public yearly file of the US survey SIPP as people, without putting more than a few columns on the disk.
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createInterface } from 'node:readline';

const WANTED =
  /^(SSUID|PNUM|SPANEL|SWAVE|MONTHCODE|TPEARN|WPFINWGT|TAGE|ESEX|EJB[1-7]_(JBORSE|BMONTH|EMONTH)|TMWKHRS|RMWKWJB)$/;
const RAW = 'data/raw/sipp/';
/** `zip`: the release as the Census Bureau has it. Its 3 GB go through a pipe and only these columns stay, in data/raw, which Git ignores. */
export function columnsOf(release, zip) {
  const path = RAW + release + '.psv';
  if (!existsSync(path)) {
    mkdirSync(RAW, { recursive: true });
    const shell = (script, args) =>
      execFileSync('sh', ['-c', script, 'sh', ...args], { encoding: 'utf8', maxBuffer: 2 ** 24 });
    const head = shell('unzip -p "$1" 2>/dev/null | head -1', [zip]).trim().split('|');
    const places = head.flatMap((name, k) => (WANTED.test(name) ? [k + 1] : []));
    shell('unzip -p "$1" | cut -d"|" -f"$2" > "$3.part" && mv "$3.part" "$3"', [
      zip,
      places.join(),
      path,
    ]);
  }
  return path;
}
export async function peopleIn(path) {
  let at;
  const people = new Map();
  for await (const line of createInterface({ input: createReadStream(path) })) {
    const cells = line.split('|');
    if (!at) {
      at = Object.fromEntries(cells.map((name, k) => [name, k]));
      continue;
    }
    const of = name => (cells[at[name]] === '' ? undefined : Number(cells[at[name]]));
    const id = [cells[at.SSUID], cells[at.PNUM], cells[at.SPANEL]].join('/');
    const one = people.get(id) ?? { id, months: [], jobs: [] };
    people.set(id, one);
    // A job stands only in the rows of the months in which it ran.
    for (let k = 1; k <= 7; k++) {
      const [kind, from, to] = ['JBORSE', 'BMONTH', 'EMONTH'].map(name =>
        of('EJB' + k + '_' + name),
      );
      if (
        from !== undefined &&
        to !== undefined &&
        !one.jobs.some(
          job => job.place === k && job.from === from && job.to === to && job.kind === kind,
        )
      ) {
        one.jobs.push({ place: k, from, to, kind });
      }
    }
    one.months.push({
      month: of('MONTHCODE'),
      earned: of('TPEARN'),
      hours: of('TMWKHRS'),
      weeks: of('RMWKWJB'),
      age: of('TAGE'),
      weight: of('WPFINWGT') ?? 0,
      sex: of('ESEX'),
    });
  }
  return [...people.values()];
}
