// Reads the three tables that lib/households/soleEarners.ts needs: two of Eurostat and the savings of the OECD.
import { readFileSync } from 'node:fs';

/** A table of Eurostat: one number for each of the categories asked for, and the mark it carries. Undefined where there is none. */
export function table(path) {
  const { id, size, dimension, value, status = {} } = JSON.parse(readFileSync(path, 'utf8'));
  return wanted => {
    const place = id.reduce((sum, key, i) => {
      const { index } = dimension[key].category;
      if (!(key in wanted) && size[i] !== 1) {
        throw new Error(path + ': say which ' + key);
      }
      if (key in wanted && index[wanted[key]] === undefined) {
        throw new Error(path + ' has no ' + key + ' ' + wanted[key]);
      }
      return sum * size[i] + (key in wanted ? index[wanted[key]] : 0);
    }, 0);
    return Number.isFinite(value[place])
      ? { value: value[place], status: status[place] ?? '' }
      : undefined;
  };
}
/** The homes of a country in a year, and all marks on them. `where`: what else names a cell, such as its geo and time. Undefined where a number is missing. */
export function homesOf(people, homes, where) {
  const cells = {
    all: people({ ...where, phhcomp: 'TOTAL' }),
    alone: people({ ...where, phhcomp: 'A1' }),
    couples: people({ ...where, phhcomp: 'A_CPL' }),
    others: people({ ...where, phhcomp: 'A_OTH' }),
    allCouples: homes({ ...where, hhwkstat: 'WRK', phhcomp: 'A_CPL' }),
    allOthers: homes({ ...where, hhwkstat: 'WRK', phhcomp: 'A_OTH' }),
    someCouples: homes({ ...where, hhwkstat: 'GE1_WRK_A1_NWRK', phhcomp: 'A_CPL' }),
    someOthers: homes({ ...where, hhwkstat: 'GE1_WRK_A1_NWRK', phhcomp: 'A_OTH' }),
  };
  if (Object.values(cells).includes(undefined)) {
    return undefined;
  }
  const of = name => cells[name].value;
  return {
    status: [...new Set(Object.values(cells).flatMap(({ status }) => [...status]))].sort().join(''),
    working: { all: of('all'), alone: of('alone'), couples: of('couples'), others: of('others') },
    everybody: { couples: of('allCouples'), others: of('allOthers') },
    some: { couples: of('someCouples'), others: of('someOthers') },
  };
}
/** Of all people, who has less than three and six months at the line of poverty: by place, all years. */
export function savingsIn(path) {
  const [head, ...lines] = readFileSync(path, 'utf8')
    .trim()
    .split(/\r?\n/)
    .map(line => line.split(','));
  const at = name => head.indexOf(name);
  const byPlace = {};
  for (const cells of lines) {
    const line = { PL_25: 'three', PL_50: 'six' }[cells[at('THRESHOLD')]];
    if (cells[at('MEASURE')] === 'SH_LFA_B' && cells[at('OBS_VALUE')] !== '' && line) {
      const year = Number(cells[at('TIME_PERIOD')]);
      const status = cells[at('OBS_STATUS')];
      const one = ((byPlace[cells[at('REF_AREA')]] ??= {})[year] ??= { year, status: '' });
      one[line] = Number(cells[at('OBS_VALUE')]) / 100;
      // A is a normal value.
      one.status = [...new Set(one.status + (status === 'A' ? '' : status))].sort().join('');
    }
  }
  return Object.fromEntries(
    Object.entries(byPlace).map(([place, years]) => [
      place,
      Object.values(years).sort((a, b) => a.year - b.year),
    ]),
  );
}
/** The American count by level of work, from the model. */
export function americanLevels(facts, errors) {
  const cell = (rows, indicator, category) => {
    const found = rows.find(
      one => one.iso3 === 'USA' && one.indicator === indicator && one.category === category,
    );
    if (!found) {
      throw new Error('No American ' + indicator + ' for ' + category);
    }
    return found;
  };
  return [1, 2, 3, 4].map(level => ({
    alone: Number(cell(facts, 'nobody_else_earns', 'level' + level).value),
    after: Object.fromEntries(
      [1, 3, 6, 12, 24].map(months => {
        const name = 'no_choice_after_' + months + (months === 1 ? '_month' : '_months');
        const { low, high } = cell(errors, name, 'level' + level);
        return [
          months,
          {
            low: Number(low),
            value: Number(cell(facts, name, 'level' + level).value),
            high: Number(high),
          },
        ];
      }),
    ),
  }));
}
