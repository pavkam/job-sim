/** All monthly series of a run as one table, with a header that says what it is. */
import {
  dateOf,
  fifthsRatio,
  GROUP_IDS,
  GROUP_NAMES,
  METRICS,
  NODE_IDS,
  PLACE_NAMES,
  isGroup,
} from '../contract';
import type { Run } from '../contract';
import { NAME } from '../app/name';

export interface About {
  /** The country or "the whole world". */
  readonly place: string;
  /** The shock in words, as on the slide. */
  readonly shock: string;
  /** Day of saving, YYYY-MM-DD. */
  readonly saved: string;
  readonly dataVersion: string;
  /** The address that opens the same run again. */
  readonly link: string;
}

const UNIT_WORDS: Readonly<Record<string, string>> = {
  people: 'people',
  usd: 'US dollars',
  usd_per_year: 'US dollars a year',
  share: 'share, 0 to 1',
  share_of_gdp: 'share of GDP, 0 to 1',
  ratio: 'times',
  index: 'index',
  per_100k: 'in 100,000',
  per_year: 'a year',
  count: 'count',
};

/** A cell as a spreadsheet reads it: quoted when it holds a comma, a quote or a line break. */
export function cell(value: string | number): string {
  const text = typeof value === 'number' ? (Number.isFinite(value) ? String(value) : '') : value;
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function round(value: number): number {
  return Number.isFinite(value) ? Number(value.toPrecision(8)) : Number.NaN;
}

export function runCsv(run: Run, about: About): string {
  const header = [
    `${NAME}, a saved run: ${about.place}`,
    `Shock: ${about.shock}`,
    `Unemployment benefits: ${Math.round(run.scenario.benefits * 100)}% of today. Output kept by companies that let people go: ${Math.round(run.scenario.outputKept * 100)}%.`,
    `Months: January ${run.scenario.from} to December ${run.scenario.to}. Money in US dollars of the data year, without inflation.`,
    `Saved ${about.saved}. Data version ${about.dataVersion}. Seed ${run.scenario.seed}.`,
    'Simulation, not a forecast: it shows what follows from the data and the assumed effects, not what will happen.',
    `Open it again: ${about.link}`,
  ];
  const ratio = fifthsRatio(run);
  const columns: { name: string; at: (m: number) => number }[] = [
    ...METRICS.map(metric => ({
      name: `${metric.name} (${UNIT_WORDS[metric.unit] ?? metric.unit})`,
      at: (m: number) => run.metrics[metric.id].values[m]!,
    })),
    ...NODE_IDS.map((id, index) => ({
      name: `${isGroup(id) ? `Working in ${GROUP_NAMES[id]}` : PLACE_NAMES[id]} (people)`,
      at: (m: number) => run.people[index]![m]!,
    })),
    ...GROUP_IDS.map(id => ({
      name: `Average pay in ${GROUP_NAMES[id]} (US dollars a year)`,
      at: (m: number) => run.groups[id].pay[m]!,
    })),
    ...['Lowest', 'Second', 'Middle', 'Fourth', 'Highest'].map((name, fifth) => ({
      name: `Share of all income, ${name.toLowerCase()} 20% (share, 0 to 1)`,
      at: (m: number) => run.fifths[fifth]![m]!,
    })),
    { name: 'Highest to lowest 20% (times)', at: (m: number) => ratio[m]! },
    {
      name: 'Chance of unrest within a year, lowest (share, 0 to 1)',
      at: (m: number) => run.unrestRange.low[m]!,
    },
    {
      name: 'Chance of unrest within a year, highest (share, 0 to 1)',
      at: (m: number) => run.unrestRange.high[m]!,
    },
    {
      name: 'Unrest in this one example run (1 yes, 0 no)',
      at: (m: number) => (run.unrest.some(({ from, to }) => from <= m && m <= to) ? 1 : 0),
    },
    { name: 'Out of work for a year or longer (people)', at: (m: number) => run.longOut[m]! },
    { name: 'In informal work after losing a job (people)', at: (m: number) => run.informal[m]! },
  ];
  const rows = Array.from({ length: run.months + 1 }, (_, m) => {
    const { year, month } = dateOf(run.scenario, m);
    return [
      `${year}-${String(month).padStart(2, '0')}${m === 0 ? ' (before the shock)' : ''}`,
      ...columns.map(column => round(column.at(m))),
    ]
      .map(cell)
      .join(',');
  });
  const baseline = [
    'without the shock',
    ...columns.map((_, k) =>
      k < METRICS.length ? round(run.metrics[METRICS[k]!.id].baseline) : '',
    ),
  ]
    .map(cell)
    .join(',');
  return [
    ...header.map(line => cell(`# ${line}`)),
    ['Month', ...columns.map(column => column.name)].map(cell).join(','),
    baseline,
    ...rows,
  ].join('\r\n');
}
