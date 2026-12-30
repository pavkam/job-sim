/** Writes model/checks/ from data/checks: who looked at which number, and what came out. Run by convert.mjs. */
import { readdirSync, readFileSync, rmSync } from 'node:fs';

const NUMBERS = {
  value: 'second_value',
  off: 'difference_pct',
  year: 'second_year',
  compared: 'compared_value',
};
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
/** A number inside words. The point or comma at the end of a sentence isn't part of it. */
const NUMBER = /-?\d(?:[\d.,]*\d)?/g;

/** Rows of a folder of tables, each with the file it stands in. */
export const rowsOf = (parseCsv, folder) =>
  readdirSync(`data/${folder}`)
    .filter(name => name.endsWith('.csv'))
    .sort()
    .flatMap(name =>
      parseCsv(readFileSync(`data/${folder}/${name}`, 'utf8')).map(cells => ({
        at: `${folder}/${name}`,
        cells,
      })),
    );
/** What a file imports of the checks, if it has any. */
export const importsOf = lines => {
  const uses = name => lines.some(line => new RegExp(`(?<![\\w'"])${name}`).test(line));
  return `import { check${uses('every\\(') ? ', every' : ''}, type Check } from`;
};
export const usesSources = lines => lines.some(line => /(?<![\w'"])from\./.test(line));

/** How checks are said in code. */
export function checkWriter({ sourceName, q, key }) {
  return { groupsOf, textOf };

  /** Checks that differ only in the place, the cell and the numbers. */
  function groupsOf(all) {
    const groups = new Map();
    for (const one of all) {
      if (/[{}]/.test(one.note)) {
        throw new Error(`A note of a check has a bracket: ${one.note}`);
      }
      const words = one.note.replace(NUMBER, '#');
      const head = [
        one.check,
        one.result,
        one.second_source_id,
        one.checked_by,
        one.checked_on,
        one.own,
        words,
      ].join('~');
      if (!groups.has(head)) {
        groups.set(head, []);
      }
      groups.get(head).push({ ...one, inWords: one.note.match(NUMBER) ?? [] });
    }
    return [...groups.values()];
  }

  function textOf(group, numbers) {
    const [first] = group;
    // What is the same in all of them stands in the words. The rest gets a column.
    const varies = first.inWords.map((one, k) => group.some(({ inWords }) => inWords[k] !== one));
    const letters = [];
    let k = -1;
    const note = first.note.replace(NUMBER, one => {
      k += 1;
      if (!varies[k]) {
        return one;
      }
      const letter = LETTERS[letters.length] ?? `a${LETTERS[letters.length - LETTERS.length]}`;
      letters.push([letter, k]);
      return `{${letter}}`;
    });
    const columns = [
      ...Object.entries(NUMBERS).filter(([, column]) =>
        group.some(one => (one[column] ?? '') !== ''),
      ),
      ...letters,
    ];
    const source =
      first.second_source_id === '' ? '' : `, from.${sourceName[first.second_source_id]}`;
    const head = `check(${[first.check, first.result, first.checked_by, first.checked_on, note].map(q).join(', ')}${source})${first.own ? '.own()' : ''}`;
    const places = {};
    for (const one of group) {
      (places[one.iso3] ??= []).push(one);
    }
    if (columns.length === 0) {
      const same = {};
      for (const [iso, own] of Object.entries(places)) {
        const cells = own.map(({ cell }) => cell);
        const there = Object.keys(numbers[iso]);
        const all =
          cells.length > 1 &&
          cells.length === there.length &&
          there.every(cell => cells.includes(cell));
        (same[all ? `every(${cells.length})` : q(cells.join(' '))] ??= []).push(iso);
      }
      return `${head}.of({ ${Object.entries(same)
        .map(([cells, isos]) => `${key(isos.join(' '))}: ${cells}`)
        .join(', ')} })`;
    }
    const cellText = text =>
      text === '' ? 'null' : String(Number(text)) === text ? text : q(text);
    const row = one =>
      `[${columns
        .map(([, at]) =>
          typeof at === 'number'
            ? cellText(one.inWords[at])
            : (one[at] ?? '') === ''
              ? 'null'
              : String(Number(one[at])),
        )
        .join(', ')}]`;
    return `${head}.with([${columns.map(([name]) => q(name)).join(', ')}], { ${Object.entries(
      places,
    )
      .map(([iso, own]) => {
        const cells = own.map(({ cell }) => cell);
        if (new Set(cells).size !== cells.length) {
          throw new Error(`${iso} ${first.indicator}: two checks of one number in the same words`);
        }
        if (cells.length === 1 && cells[0] === 'whole') {
          return `${iso}: ${row(own[0])}`;
        }
        return `${iso}: { ${own.map(one => `${key(one.cell)}: ${row(one)}`).join(', ')} }`;
      })
      .join(', ')} })`;
  }
}

/** `written` says which numbers model/ has: a check of another one has nothing to stand by. */
export async function writeChecks({
  parseCsv,
  isOwnCheck,
  CHECKED,
  sourceName,
  save,
  q,
  key,
  written,
}) {
  const { groupsOf, textOf } = checkWriter({ sourceName, q, key });
  const cellOf = category => (category === '' ? 'whole' : category.replaceAll('|', '.'));
  /** Each number with the file it came from, which says who entered it. */
  const facts = {};
  for (const row of rowsOf(parseCsv, 'facts')) {
    const { iso3, indicator, category } = row.cells;
    if (written(iso3, indicator, category)) {
      ((facts[indicator] ??= {})[iso3] ??= {})[cellOf(category)] = row;
    }
  }
  const byFact = {};
  let left = 0;
  for (const row of rowsOf(parseCsv, 'checks')) {
    const { iso3, indicator, category } = row.cells;
    const found = facts[indicator]?.[iso3];
    const cell = cellOf(category);
    const of = found?.[cell] ?? (cell === 'whole' ? found && Object.values(found)[0] : undefined);
    if (of === undefined) {
      left += 1;
      continue;
    }
    const covered = cell === 'whole' ? Object.entries(found) : [[cell, of]];
    const own = covered.map(([, one]) => isOwnCheck(one, row));
    // Two people may have entered one table. Then a check of the whole is a second pair of eyes for some of its numbers only.
    const all = own.every(one => one === own[0])
      ? [[cell, own[0]]]
      : covered.map(([name], k) => [name, own[k]]);
    for (const [name, isOwn] of all) {
      (byFact[indicator] ??= []).push({ ...row.cells, cell: name, own: isOwn });
    }
  }

  rmSync('model/checks', { recursive: true, force: true });
  const sections = [];
  for (const [section, names] of Object.entries(CHECKED)) {
    const own = [];
    for (const [fact, indicator] of Object.entries(names)) {
      const all = byFact[indicator];
      if (all === undefined) {
        continue;
      }
      own.push(fact);
      const lines = groupsOf(all).map(group => textOf(group, facts[indicator]));
      await save(
        `model/checks/${section}/${fact}.ts`,
        `${importsOf(lines)} '../../kit/check';\n${usesSources(lines) ? "import * as from from '../../sources';\n" : ''}\nexport const ${fact}: readonly Check[] = [\n${lines.join(',\n')}\n];\n`,
      );
    }
    if (own.length > 0) {
      sections.push(section);
      await save(
        `model/checks/${section}/index.ts`,
        own
          .sort()
          .map(fact => `export { ${fact} } from './${fact}';`)
          .join('\n'),
      );
    }
  }
  await save(
    'model/checks/index.ts',
    `/** Who looked at each number after it was entered, and what came out, by section and fact. */\n${sections
      .sort()
      .map(section => `export * as ${section} from './${section}';`)
      .join('\n')}\n`,
  );
  return left;
}
