/** Writes model/effects/ and model/past/: what studies found, and what happened in past crises. Run by convert.mjs. */
import { rmSync } from 'node:fs';
import { checkWriter, importsOf, rowsOf } from './checks.mjs';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER = /-?\d(?:[\d.,]*\d)?/g;

/** One file for each topic, with every effect in it, and one each for the ties and the spans. */
export async function writeEffects({ parseCsv, listOf, toEffect, sourceName, save, q, camel }) {
  rmSync('model/effects', { recursive: true, force: true });
  const from = ids => `[${ids.map(id => `from.${sourceName[id] ?? unknown(id)}`).join(', ')}]`;
  const unknown = id => {
    throw new Error(`No source ${id}`);
  };
  const file = (path, what, maker, lines, type) =>
    save(
      `model/effects/${path}.ts`,
      `/** ${what} */\nimport { ${maker}, type ${type} } from '../kit/effect';\nimport * as from from '../sources';\n\nexport const ${path}: readonly ${type}[] = [\n${lines.join(',\n')}\n];\n`,
    );
  const topics = {};
  for (const { at, cells } of rowsOf(parseCsv, 'effects')) {
    const { sources, ...own } = toEffect(cells);
    const said = Object.entries({ ...own, ...(cells.cohort && { cohort: cells.cohort }) }).map(
      ([field, one]) => `${field}: ${typeof one === 'number' ? one : q(one)}`,
    );
    (topics[camel(at.slice(8, -4))] ??= []).push(
      `effect({ ${said.join(', ')}, sources: ${from(sources)} })`,
    );
  }
  for (const [topic, lines] of Object.entries(topics)) {
    await file(
      topic,
      'What studies found, or what we judge, each with its range.',
      'effect',
      lines,
      'Effect',
    );
  }
  await file(
    'ties',
    'Effects that are likely wrong together, and so are drawn together.',
    'tie',
    Object.entries(
      Object.groupBy(rowsOf(parseCsv, 'ties'), ({ cells }) =>
        [
          cells.tie_id,
          cells.rho,
          cells.rho_low,
          cells.rho_high,
          cells.basis,
          cells.reason,
          cells.source_ids,
        ].join('~'),
      ),
    ).map(([, own]) => {
      const [{ cells }] = own;
      const members = own.map(
        ({ cells: one }) => `[${q(one.effect_id)}, ${q(one.applies_to)}, ${Number(one.direction)}]`,
      );
      return `tie({ tie: ${q(cells.tie_id)}, loading: ${Number(cells.rho)}, low: ${Number(cells.rho_low)}, high: ${Number(cells.rho_high)}, basis: ${q(cells.basis)}, reason: ${q(cells.reason)}, sources: ${from(listOf(cells.source_ids))}, members: [${members.join(', ')}] })`;
    }),
    'Tie',
  );
  await file(
    'spans',
    'What the studies behind single effects saw of their inputs. A run that goes further leaves what they measured.',
    'span',
    rowsOf(parseCsv, 'spans').map(({ cells }) => {
      const end = name => (cells[name] === '' ? '' : `${name}: ${Number(cells[name])}, `);
      return `span({ effect: ${q(cells.effect_id)}, input: ${q(cells.input)}, ${end('low')}${end('high')}unit: ${q(cells.unit)}, at: ${q(cells.locator)}, note: ${q(cells.note)}, sources: ${from(listOf(cells.source_ids))} })`;
    }),
    'StudySpan',
  );
  const names = Object.keys(topics);
  await save(
    'model/effects/index.ts',
    `/** Every effect, in the order of the topics. */\nimport type { Effect } from '../kit/effect';\n${names.map(name => `import { ${name} } from './${name}';`).join('\n')}\n\nexport { spans } from './spans';\nexport { ties } from './ties';\n/** Rules of ours. One gives way as soon as a study gives an effect with the same ID. */\nexport const OWN_RULES = model;\nexport const EFFECTS: readonly Effect[] = [${names.map(name => `...${name}`).join(', ')}];\n`,
  );
}

/** Numbers with the same source and the same words but for their own numbers. */
function groupsOf(rows) {
  const groups = new Map();
  for (const row of rows) {
    const { iso3, year, unit, locator, note, quality } = row.cells;
    const { source_id: source, method_id: method } = row.cells;
    if (/[{}]/.test(locator + note)) {
      throw new Error(`A past number has a bracket in its words: ${locator}`);
    }
    const plain = text => text.replaceAll(iso3, '{code}').replaceAll(year, '{year}');
    const words = [plain(locator), plain(note)];
    const head = [
      quality,
      unit,
      source,
      method,
      ...words.map(text => text.replace(NUMBER, '#')),
    ].join('~');
    if (!groups.has(head)) {
      groups.set(head, []);
    }
    groups
      .get(head)
      .push({ ...row.cells, words, told: words.flatMap(text => text.match(NUMBER) ?? []) });
  }
  return [...groups.values()];
}

export async function writePast({
  parseCsv,
  isOwnCheck,
  sourceName,
  methodName,
  INDICATORS,
  save,
  q,
  key,
  camel,
}) {
  rmSync('model/past', { recursive: true, force: true });
  const cellOf = ({ year, category }) =>
    category === '' ? year : `${year}.${category.replaceAll('|', '.')}`;
  const rows = Object.groupBy(rowsOf(parseCsv, 'episodes'), ({ cells }) => cells.indicator);
  const checks = Object.groupBy(
    rowsOf(parseCsv, 'episodes/checks'),
    ({ cells }) => cells.indicator,
  );
  const unitOf = indicator => INDICATORS.find(({ id }) => id === indicator)?.unit;
  const writer = checkWriter({ sourceName, q, key });
  const value = text => (String(Number(text)) === text ? text : String(Number(text)));
  const said = group => {
    const [first] = group;
    const varies = first.told.map((one, k) => group.some(({ told }) => told[k] !== one));
    const columns = varies.flatMap((yes, k) => (yes ? [k] : []));
    let k = -1;
    const [at, note] = first.words.map(text =>
      text.replace(NUMBER, one => {
        k += 1;
        return varies[k] ? `{${LETTERS[columns.indexOf(k)]}}` : one;
      }),
    );
    if (columns.length > LETTERS.length) {
      throw new Error(`Too many numbers in the words: ${first.locator}`);
    }
    const more = [
      note && `note: ${q(note)}`,
      first.unit !== unitOf(first.indicator) && `unit: ${q(first.unit)}`,
      first.method_id && `method: method.${methodName[first.method_id]}`,
    ].filter(Boolean);
    const lines = Object.entries(Object.groupBy(group, ({ iso3 }) => iso3)).map(
      ([iso, own]) =>
        `${iso}: { ${own
          .map(one => {
            const told = columns.map(at =>
              String(Number(one.told[at])) === one.told[at] ? one.told[at] : q(one.told[at]),
            );
            return `${key(cellOf(one)).replace(/^"(\d+)"$/, '$1')}: ${told.length > 0 ? `[${[value(one.value), ...told].join(', ')}]` : value(one.value)}`;
          })
          .join(', ')} }`,
    );
    const head = `...past(${q(first.quality)}, from.${sourceName[first.source_id]}, ${q(at)}${more.length > 0 ? `, { ${more.join(', ')} }` : ''})`;
    return columns.length === 0
      ? `${head}.of({ ${lines.join(', ')} })`
      : `${head}.with([${columns.map((_, n) => q(LETTERS[n])).join(', ')}], { ${lines.join(', ')} })`;
  };
  const names = [];
  for (const [indicator, own] of Object.entries(rows)) {
    const there = {};
    for (const row of own) {
      (there[row.cells.iso3] ??= {})[cellOf(row.cells)] = row;
    }
    const looks = (checks[indicator] ?? []).map(row => {
      const cell = cellOf(row.cells);
      const of = there[row.cells.iso3]?.[cell];
      if (of === undefined) {
        throw new Error(
          `A check of ${row.cells.iso3} ${indicator} ${cell}, and there is no such number`,
        );
      }
      return { ...row.cells, cell, own: isOwnCheck(of, row) };
    });
    const lines = writer.groupsOf(looks).map(group => writer.textOf(group, there));
    const numbers = groupsOf(own).map(said);
    const name = camel(indicator);
    names.push([name, indicator]);
    // Some numbers are only known of the past, such as what the world bought less in a crisis.
    const what =
      INDICATORS.find(({ id }) => id === indicator)?.what ??
      indicator.replace(/_/g, ' ').replace(/^./, one => one.toUpperCase());
    await save(
      `model/past/${name}.ts`,
      `/** ${what}: what it was in past crises. */
${lines.length > 0 ? `${importsOf(lines)} '../kit/check';` : ''}
import { past, type Then } from '../kit/past';
${numbers.some(one => one.includes('method: method.')) ? "import * as method from '../methods';" : ''}
import * as from from '../sources';

export const numbers: readonly Then[] = [
${numbers.join(',\n')}
];
${lines.length > 0 ? `export const checks: readonly Check[] = [\n${lines.join(',\n')}\n];` : 'export const checks = [];'}
`,
    );
  }
  await save(
    'model/past/index.ts',
    `/** What happened in past crises, by indicator. It only tests the engine. */
import type { Check } from '../kit/check';
import type { Then } from '../kit/past';
${names
  .map(([name]) => `import * as ${name} from './${name}';`)
  .sort()
  .join('\n')}

export interface PastFact {
  readonly numbers: readonly Then[];
  /** Their cells are years: \`2008\`, or \`2008.y1\` in a table. */
  readonly checks: readonly Check[];
}
export const PAST: Readonly<Record<string, PastFact>> = { ${names.map(([name, indicator]) => `${indicator}: ${name}`).join(', ')} };
`,
  );
}
