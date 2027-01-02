import { parseLine } from './csv.mjs';

export const activities = ['MAN', 'CON', 'MEL', 'MKT'];
const detail = ['S1', 'S2-4', 'S5-9', 'S10-19', 'S20-49', 'SGE50'];
const broad = ['S1-4', 'S5-49', 'SGE50'];
const total = (cells, bands) => bands.reduce((all, name) => all + (cells[name]?.people ?? 0), 0);
const missing = cell => cell?.people === undefined;
const sizes = { DETAILS: detail, AGGREGATE: broad };

export function observation(raw, flag) {
  if (raw === undefined) {
    return { state: 'absent' };
  }
  if (!raw.trim()) {
    return { state: 'blank', flag };
  }
  const people = Number(raw) * 1000;
  if (!Number.isFinite(people) || people < 0) {
    throw new Error('Invalid workplace count ' + raw);
  }
  return { state: flag ? 'flagged' : 'reported', people: Math.round(people), flag };
}
function summarise(rows, kind) {
  const bands = sizes[kind];
  const wide = kind === 'AGGREGATE';
  const result = { small: 0, middle: 0, large: 0, unknown: 0, five: 0 };
  const byActivity = {};
  const unavailable = [];
  const flagged = [];
  const absent = [];
  for (const a of activities) {
    const cells = Object.fromEntries(
      [...bands, 'X', 'TOTAL'].map(b => [b, rows[a]?.[kind]?.[b] ?? observation()]),
    );
    const blanks = bands.filter(b => missing(cells[b]));
    if (blanks.length === bands.length && missing(cells.TOTAL)) {
      absent.push(a);
    }
    for (const band of [...bands, 'X']) {
      if (missing(cells[band])) {
        unavailable.push({ a, band, ...cells[band] });
      } else if (cells[band].flag) {
        flagged.push({ a, band, ...cells[band] });
      }
    }
    const unknown = cells.X.state === 'blank';
    const known = total(cells, bands);
    const difference = missing(cells.TOTAL)
      ? undefined
      : cells.TOTAL.people - known - (cells.X.people ?? 0);
    const residual = Math.abs(difference) > (wide ? 3 : 4) ? difference : undefined;
    byActivity[a] = { cells, blanks, unknown, difference, residual };
    result.small += total(cells, wide ? ['S1-4'] : detail.slice(0, 3));
    result.middle += total(cells, wide ? ['S5-49'] : detail.slice(3, 5));
    result.large += cells.SGE50.people ?? 0;
    result.five += cells['S5-9']?.people ?? 0;
    result.unknown += cells.X.people ?? 0;
  }
  const whole = bands.filter(b => activities.every(a => missing(byActivity[a].cells[b])));
  const known = result.small + result.middle + result.large;
  const usable =
    result.small > 0 && result.middle > 0 && result.large > 0 && result.unknown <= known / 3;
  return { ...result, known, byActivity, absent, flagged, unavailable, whole, usable };
}

export function surveys(text) {
  const [head, ...lines] = text.trim().split(/\r?\n/);
  const fields = Object.fromEntries(parseLine(head).map((field, i) => [field, i]));
  for (const label of [
    'ref_area',
    'source',
    'time',
    'sex',
    'classif1',
    'classif2',
    'obs_value',
    'obs_status',
  ]) {
    if (!(label in fields)) {
      throw new Error('Missing ILO column ' + label);
    }
  }
  const places = {};
  for (const line of lines) {
    if (!line.includes('ECO_AGGREGATE_') || !line.includes('SEX_T')) {
      continue;
    }
    const row = parseLine(line);
    if (row[fields.sex] !== 'SEX_T') {
      continue;
    }
    const group = /^ECO_AGGREGATE_(MAN|CON|MEL|MKT)$/.exec(row[fields.classif1])?.[1];
    const size = /^EST_(DETAILS|AGGREGATE)_(.+)$/.exec(row[fields.classif2]);
    if (!group || !size) {
      continue;
    }
    const [, kind, band] = size;
    if (![...sizes[kind], 'TOTAL', 'X'].includes(band)) {
      continue;
    }
    const iso = row[fields.ref_area] === 'KOS' ? 'XKX' : row[fields.ref_area];
    const key = row[fields.time] + '|' + row[fields.source];
    const table = ((places[iso] ??= {})[key] ??= {});
    const cells = ((table[group] ??= {})[kind] ??= {});
    if (cells[band]) {
      throw new Error('Duplicate workplace count ' + [iso, key, group, kind, band].join(' '));
    }
    cells[band] = observation(row[fields.obs_value], row[fields.obs_status]);
  }
  return Object.fromEntries(
    Object.entries(places).map(([iso, all]) => [
      iso,
      Object.keys(all)
        .sort()
        .reverse()
        .map(key => {
          const [year, survey] = key.split('|');
          const detailed = summarise(all[key], 'DETAILS');
          const wide = summarise(all[key], 'AGGREGATE');
          const conflicts = [];
          for (const a of activities) {
            const d = detailed.byActivity[a].cells;
            const w = wide.byActivity[a].cells;
            for (const [name, parts] of [
              ['S1-4', detail.slice(0, 2)],
              ['S5-49', detail.slice(2, 5)],
              ['SGE50', ['SGE50']],
            ]) {
              if (!missing(w[name]) && Math.abs(w[name].people - total(d, parts)) > 2) {
                conflicts.push({ a, name, difference: w[name].people - total(d, parts) });
              }
            }
          }
          return { iso, year, survey, detailed, wide, conflicts };
        }),
    ]),
  );
}

// A partial activity may still give a usable reported count. Never put its
// residual into a size. An absent 10–19 or 20–49 subgroup stays within the
// middle band. Losing every 5–9 observation removes the boundary between the
// first two bands, even when the displayed totals still happen to agree.
export function workplaceSurvey(text) {
  const all = surveys(text);
  const pool = Object.values(all)
    .map(rows => rows.find(r => r.detailed.known + r.detailed.unknown > 0))
    .filter(r => r && r.detailed.five > 0 && r.detailed.middle > 0)
    .map(({ iso, year, survey, detailed: d }) => ({
      iso,
      year,
      survey,
      small: d.five,
      middle: d.middle,
      ratio: d.five / (d.five + d.middle),
      complete: activities.every(a => !missing(d.byActivity[a].cells['S5-9'])),
    }))
    .sort((a, b) => a.ratio - b.ratio);
  const median = pool[Math.floor(pool.length / 2)];
  const choices = {};
  for (const [iso, rows] of Object.entries(all)) {
    const row =
      rows.find(r => r.detailed.usable && !r.detailed.whole.includes('S5-9')) ??
      rows.find(r => r.wide.usable && r.wide.whole.length === 0);
    if (!row) {
      continue;
    }
    const split = !(row.detailed.usable && !row.detailed.whole.includes('S5-9'));
    if (split && !median) {
      throw new Error('No observed split of 5–49');
    }
    const part = split ? row.wide : row.detailed;
    const move = split ? median.ratio * part.middle : 0;
    const shares = {
      small: (part.small + move) / part.known,
      middle: (part.middle - move) / part.known,
      large: part.large / part.known,
    };
    const range = split
      ? {
          small: [part.small / part.known, (part.small + part.middle) / part.known],
          middle: [0, part.middle / part.known],
        }
      : undefined;
    choices[iso] = { ...row, part, shares, range, split };
  }
  return { all, pool, median, choices };
}

const names = {
  MAN: 'manufacturing',
  CON: 'construction',
  MEL: 'mining and utilities',
  MKT: 'market services',
};
const bandName = b =>
  b === 'X' ? 'unknown size' : b === 'SGE50' ? '50 or more' : b.slice(1).replace('-', '–');
const people = x => x.toLocaleString('en-US');
const percent = x => (x * 100).toFixed(2) + '%';
export function coverage(choice, pool, median) {
  const { part: p, range, split, detailed: d } = choice;
  const words = [
    'Workers by the size of their workplace, outside farming and government. A branch of a large company can be small.',
  ];
  if (split) {
    words.push(
      'Reported counts are ' +
        people(p.small) +
        ' in places with 1–4 people, ' +
        people(p.middle) +
        ' with 5–49 and ' +
        people(p.large) +
        ' with 50 or more. Only the large share is observed.',
    );
    if (d.usable && d.whole.includes('S5-9')) {
      words.push(
        'All four activities lack the 5–9 count. The earlier ' +
          percent(d.small / d.known) +
          ' used only 1–4 for the smallest band.',
      );
    }
    words.push(
      'We allocate ' +
        percent(median.ratio) +
        ' of the middle group to 5–9, the median of ' +
        pool.length +
        ' surveys. Allocating none or all puts the 1–9 share between ' +
        percent(range.small[0]) +
        ' and ' +
        percent(range.small[1]) +
        ', and 10–49 between 0% and ' +
        percent(range.middle[1]) +
        '.',
    );
  }
  if (p.unknown > 0) {
    words.push(
      'We exclude ' +
        people(p.unknown) +
        ' with unknown size. The shares cover ' +
        people(p.known) +
        ' with a known size.',
    );
  }
  for (const a of activities) {
    const { blanks, cells, residual, unknown } = p.byActivity[a];
    if (blanks.length && blanks.length < sizes[split ? 'AGGREGATE' : 'DETAILS'].length) {
      const details = blanks.map(
        b =>
          bandName(b) +
          (cells[b].state === 'absent'
            ? ' (no row)'
            : cells[b].flag
              ? ' (blank, ' + cells[b].flag + ')'
              : ' (blank)'),
      );
      words.push('The survey lacks these sizes in ' + names[a] + ' — ' + details.join(', ') + '.');
    } else if (p.absent.includes(a)) {
      words.push('No size counts for ' + names[a] + '.');
    }
    if (residual !== undefined) {
      words.push(
        'In ' +
          names[a] +
          ' the total differs from the counts shown by ' +
          people(Math.abs(residual)) +
          ' people' +
          (unknown ? ' and the unknown group is blank' : '') +
          '. We leave that difference unassigned.',
      );
    }
    const flags = (split && d.usable ? [...p.flagged, ...d.flagged] : p.flagged).filter(
      (x, i, items) =>
        x.a === a &&
        x.flag === 'U' &&
        items.findIndex(other => other.a === a && other.flag === 'U' && other.band === x.band) ===
          i,
    );
    if (flags.length) {
      words.push(
        'ILO flags ' +
          flags.map(x => bandName(x.band)).join(', ') +
          ' in ' +
          names[a] +
          ' as unreliable (U).',
      );
    }
  }
  return words.join(' ');
}
export function splitDescription(pool, median) {
  return (
    'The survey counts workers in places with 1–4, 5–49 and 50 or more people. For the first two shares we estimate how the middle band divides. Among ' +
    pool.length +
    ' surveys giving both parts, the middle ratio comes from ' +
    (median.iso === 'TON' ? 'Tonga' : median.iso) +
    ' in ' +
    median.year +
    ' (' +
    median.survey +
    '). It puts ' +
    people(median.small) +
    ' of ' +
    people(median.small + median.middle) +
    ' workers in places with 5–9 people. We add this fraction to the smallest band and leave the rest in 10–49. We divide each count by the workers with a reported size. The share in places with at least 50 people comes directly from the survey.'
  );
}
export const formula =
  '1–9 share = (workers in 1–4 + fraction × workers in 5–49) / known workers. 10–49 share = (1 − fraction) × workers in 5–49 / known workers.';
export const splitMaths = {
  method_id: 'm_workplace_size_split',
  formula_tex: String.raw`\begin{aligned}s_1 &= \dfrac{N_{1-4} + a N_{5-49}}{K} \\ s_2 &= \dfrac{(1-a)N_{5-49}}{K}\end{aligned}`,
  where:
    's_1: share in workplaces with 1 to 9 people [people_by_workplace_size]|s_2: share in workplaces with 10 to 49 people [people_by_workplace_size]|N_b: workers in a reported size band b|K: workers with a known workplace size|a: fraction of workers in the 5 to 49 band assigned to 5 to 9',
};
export function allocationRange(iso3, category, choice) {
  const [low, high] = choice.range[category];
  return {
    iso3,
    indicator: 'people_by_workplace_size',
    category,
    low,
    high,
    locator:
      'Allocate none or all of the reported 5–49 group to 5–9. Workers with unknown size stay outside both limits.',
  };
}
