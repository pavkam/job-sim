/** The month on screen as a picture for a slide: 1920 x 1080, title, people, six charts, legend and source line. */
import { formatPeople } from '../app/format';
import { fifthsRatio, GROUP_IDS, metricInfo, nodeIndex, PLACE_IDS } from '../contract';
import type { MetricId, PlaceId, Ranges, Run, Scenario } from '../contract';
import { namedDrafts } from '../curves/names';
import { scenarioFor } from '../curves/useScenario';
import { color, groupColor, groupShortName } from '../design/tokens';
import { rangeOf } from '../stage/ranges';
import { roughChange, roughFrom, roughMoney } from '../stage/rough';
import { dateWords, metricChange, metricWords, timesWords } from '../stage/words';
import { NAME } from '../app/name';

export const SLIDE = { width: 1920, height: 1080 } as const;

const FONT = "'Jost Variable', system-ui, sans-serif";
const CHARTS: readonly MetricId[] = [
  'gdp',
  'consumption',
  'taxRevenue',
  'welfareCost',
  'averagePay',
  'gini',
];
const PLACE_WORDS: Readonly<Record<(typeof PLACE_IDS)[number], string>> = {
  benefits: 'Out of work, with support',
  noIncome: 'Out of work, no income',
  leftWorkforce: 'Stopped looking or retired',
  ill: 'Too ill to work',
  crime: 'Living from crime',
  diedEarly: 'Died early',
};

export interface SlideText {
  /** The same run without the answer, or the one it is compared with, drawn as a thin ink line (UX, task 270). */
  readonly other?: Run | undefined;
  /** The name of the run it is compared with on the screen. Without a name, it is the same run without the answer. */
  readonly otherName?: string | undefined;
  /** Numbers that begin with an estimate of ours, marked as on the stage. */
  readonly guessed?: readonly MetricId[];
  /** "$481bn paid by 2045, $521bn more debt in the end". */
  readonly bill?: string | undefined;
  /** A range belongs to this run but wasn't ready in time. */
  readonly rangePending?: boolean | undefined;
  readonly place: string;
  readonly shock: string;
  readonly saved: string;
  readonly dataVersion: string;
  /** The answer chosen in "What could be done?": the picture says so, or a slide would make a wrong claim (task 270). */
  readonly answer?: string;
  /** The survey behind the gap counts what people spend, not what they earn: said where it stands, as on the stage. */
  readonly bySpending?: boolean;
  /** Places whose numbers rest on studies from richer countries, "likely fewer" as on the stage. */
  readonly borrowed?: readonly PlaceId[];
  /** The whole world, or a country inside it: no range, and the picture says so (DESIGN.md). */
  readonly rangeless?: boolean;
}

/** Places that count only the people the job losses added, "24,900 more", as on the stage. */
const ADDED: ReadonlySet<PlaceId> = new Set(['leftWorkforce', 'ill', 'crime', 'diedEarly']);

/** Whether the series still moves after this month: "no change yet" only then, else "no change", as on the stage. */
/**
 * The other run's series as changes from its own start, laid onto this run's start. Another country starts elsewhere
 * (its own gap between the highest and lowest 20, say), and only its change is comparable (UX, task 313).
 */
export function fromOwnStart(
  { values, baseline }: { readonly values: ArrayLike<number>; readonly baseline: number },
  ownStart: number,
): number[] {
  const scale = baseline !== 0 && Number.isFinite(baseline) ? ownStart / baseline : 1;
  return Array.from(values, value => value * scale);
}

export function movesLater(values: ArrayLike<number>, baseline: number, entry: number): boolean {
  for (let month = entry + 1; month < values.length; month++) {
    if (Math.abs((values[month] ?? baseline) / baseline - 1) >= 0.0005) {
      return true;
    }
  }
  return false;
}

/** The fonts of the app, so that the picture looks like it. */
export async function slideFonts(): Promise<void> {
  await Promise.all(
    ['420', '600'].map(weight => document.fonts.load(`${weight} 32px 'Jost Variable'`)),
  ).catch(() => undefined);
}

function font(ctx: CanvasRenderingContext2D, weight: number, size: number) {
  ctx.font = `${weight} ${size}px ${FONT}`;
}

/** The ready-made scenario that the run began with, if nobody has changed its curves. */
function storyName({ scenario }: Run): string | undefined {
  const asText = ({ groups, from, to, lossesWithin, lossesByOccupation }: Scenario) =>
    JSON.stringify([
      from,
      to,
      lossesWithin ?? '',
      lossesByOccupation ?? '',
      GROUP_IDS.map(id => groups[id]),
    ]);
  const { outputKept, benefits } = scenario;
  return namedDrafts().find(
    ({ draft }) =>
      asText(scenarioFor(scenario.where, { draft, outputKept, benefits })) === asText(scenario),
  )?.name;
}

/** The shock in a few words: the name of its scenario, then what the run did. */
export function shockWords(run: Run): string {
  const end = run.months;
  const lost = run.metrics.jobsLostShock.values[end] ?? 0;
  const created = run.metrics.jobsCreated.values[end] ?? 0;
  const years = run.scenario.to - run.scenario.from + 1;
  const active = Array.from({ length: years }, (_, k) =>
    GROUP_IDS.some(id => (run.scenario.groups[id].lost[k] ?? 0) > 0),
  );
  const first = active.indexOf(true);
  const last = active.lastIndexOf(true);
  const when =
    first < 0
      ? ''
      : first === last
        ? ` in ${run.scenario.from + first}`
        : ` from ${run.scenario.from + first} to ${run.scenario.from + last}`;
  const lostWords = `${formatPeople(lost)} jobs lost to the shock${when}`;
  const what = created >= 1 ? `${lostWords}, ${formatPeople(created)} new jobs filled` : lostWords;
  return `${storyName(run) ?? 'Curves drawn by hand'}: ${what}`;
}

function shown(run: Run, id: MetricId) {
  if (id === 'gini') {
    const values = fifthsRatio(run);
    return { name: 'Highest to lowest 20%', values, baseline: values[0]! };
  }
  return { name: metricInfo(id).name, ...run.metrics[id] };
}

function chart(
  ctx: CanvasRenderingContext2D,
  run: Run,
  ranges: Ranges | undefined,
  id: MetricId,
  entry: number,
  x: number,
  y: number,
  width: number,
  text: SlideText,
) {
  const { other, otherName, guessed } = text;
  const { name, values, baseline } = shown(run, id);
  const otherValues = other && fromOwnStart(shown(other, id), baseline);
  const now = values[entry]!;
  font(ctx, 420, 24);
  ctx.fillStyle = color.inkSoft;
  ctx.fillText(name, x, y);
  font(ctx, 600, 36);
  ctx.fillStyle = color.ink;
  const isRough = roughFrom(run, id, entry) !== undefined;
  const words = isRough ? roughMoney(now) : id === 'gini' ? timesWords(now) : metricWords(id, now);
  const change = isRough
    ? roughChange(now, baseline)
    : metricChange(id, now, baseline, undefined, movesLater(values, baseline, entry));
  ctx.fillText(!isRough && guessed?.includes(id) ? `≈ ${words}` : words, x, y + 44);
  font(ctx, 420, 22);
  ctx.fillStyle = color.inkSoft;
  ctx.fillText(`${change}${id === 'gini' && text.bySpending ? ', by spending' : ''}`, x, y + 76);
  if (otherValues) {
    // Every number compares with no job losses; this one says where the run without the answer stands.
    font(ctx, 420, 20);
    const said =
      other && roughFrom(other, id, entry) !== undefined
        ? roughChange(otherValues[entry]!, baseline)
        : metricChange(
            id,
            otherValues[entry]!,
            baseline,
            undefined,
            movesLater(otherValues, baseline, entry),
          );
    ctx.fillText(`${said} ${otherName ? 'in the other' : 'without it'}`, x, y + 102);
  }

  const top = otherValues ? y + 116 : y + 100;
  const height = otherValues ? 82 : 96;
  let low = baseline;
  let high = baseline;
  const range = ranges && rangeOf(ranges, id);
  for (const series of [values, otherValues ?? [], range?.low ?? [], range?.high ?? []]) {
    Array.from(series).forEach(value => {
      low = Math.min(low, value);
      high = Math.max(high, value);
    });
  }
  const least = Math.abs(baseline) * 0.04;
  if (high - low < least) {
    const missing = (least - (high - low)) / 2;
    low -= missing;
    high += missing;
  }
  const px = (m: number) => x + (m / run.months) * width;
  const py = (value: number) => top + (1 - (value - low) / Math.max(1e-12, high - low)) * height;
  if (range) {
    // How far it may be off: 90% of runs with weaker and stronger effects lie in the lighter band.
    ctx.fillStyle = color.createdPale;
    ctx.beginPath();
    for (let m = 0; m <= run.months; m += 1) {
      ctx.lineTo(px(m), py(range.high[m]!));
    }
    for (let m = run.months; m >= 0; m -= 1) {
      ctx.lineTo(px(m), py(range.low[m]!));
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.lineWidth = 2;
  ctx.strokeStyle = color.line;
  ctx.beginPath();
  ctx.moveTo(x, py(baseline));
  ctx.lineTo(x + width, py(baseline));
  ctx.stroke();
  const line = (from: number, to: number, series: ArrayLike<number> = values) => {
    ctx.beginPath();
    for (let m = from; m <= to; m += 1) {
      if (m === from) {
        ctx.moveTo(px(m), py(series[m]!));
      } else {
        ctx.lineTo(px(m), py(series[m]!));
      }
    }
    ctx.stroke();
  };
  if (otherValues) {
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = color.ink;
    line(0, entry, otherValues);
  }
  // What comes later is dashed and paler: the picture shows one month, the rest of the run is still to come.
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = color.inkSoft;
  line(entry, run.months);
  ctx.setLineDash([]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = color.createdLine;
  line(0, entry);
  ctx.fillStyle = color.sun;
  ctx.strokeStyle = color.createdLine;
  ctx.beginPath();
  ctx.arc(px(entry), py(now), 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

export function drawSlide(
  ctx: CanvasRenderingContext2D,
  run: Run,
  entry: number,
  text: SlideText,
  ranges?: Ranges,
) {
  const { width, height } = SLIDE;
  ctx.fillStyle = color.plate;
  ctx.fillRect(0, 0, width, height);
  ctx.textBaseline = 'alphabetic';

  const left = 96;
  // The title gives way to the date: a long one gets smaller rather than run into it.
  const room = width - 2 * left - 480;
  let size = 60;
  font(ctx, 600, size);
  while (size > 36 && ctx.measureText(text.place).width > room) {
    size -= 2;
    font(ctx, 600, size);
  }
  ctx.fillStyle = color.ink;
  ctx.fillText(text.place, left, 140);
  font(ctx, 420, 32);
  ctx.fillStyle = color.inkSoft;
  ctx.fillText(text.shock, left, 192);
  const { month, year } = dateWords(run, entry);
  ctx.textAlign = 'right';
  font(ctx, 420, 60);
  ctx.fillStyle = color.ink;
  const yearText = ` ${year}`;
  font(ctx, 600, 60);
  const yearWidth = ctx.measureText(yearText).width;
  ctx.fillText(yearText, width - left, 140);
  font(ctx, 420, 60);
  ctx.fillText(month, width - left - yearWidth, 140);
  ctx.textAlign = 'left';

  // People, left: where everyone is in this month.
  font(ctx, 600, 28);
  ctx.fillStyle = color.ink;
  ctx.fillText('Where the people are', left, 300);
  const rows = [
    ...GROUP_IDS.map(id => ({
      name: groupShortName[id],
      people: run.people[nodeIndex(id)]![entry]!,
      start: run.people[nodeIndex(id)]![0]!,
      fill: groupColor[id],
    })),
    ...PLACE_IDS.map(id => ({
      // Only people added by the job losses are counted here, as on the stage.
      more: ADDED.has(id),
      fewer: text.borrowed?.includes(id) ?? false,
      name: PLACE_WORDS[id],
      people: run.people[nodeIndex(id)]![entry]!,
      start: run.people[nodeIndex(id)]![0]!,
      fill: color.markSober,
    })),
  ];
  const most = Math.max(...rows.map(row => Math.max(row.people, row.start)), 1);
  const barLeft = left + 300;
  const barWidth = 320;
  rows.forEach((row, k) => {
    const y = 336 + k * 44 + (k >= GROUP_IDS.length ? 16 : 0);
    font(ctx, 420, 22);
    ctx.fillStyle = color.ink;
    ctx.fillText(row.name, left, y + 18);
    ctx.fillStyle = color.plateNear;
    ctx.fillRect(barLeft, y, barWidth, 24);
    ctx.fillStyle = row.fill;
    ctx.fillRect(barLeft, y, Math.max(row.people > 0 ? 2 : 0, (row.people / most) * barWidth), 24);
    ctx.fillStyle = color.ink;
    ctx.fillText(
      `${formatPeople(row.people, 'short')}${'fewer' in row && row.fewer && row.people > 0 ? ', likely fewer' : 'more' in row && row.more ? ' more' : ''}`,
      barLeft + barWidth + 16,
      y + 18,
    );
  });

  // Six charts, right.
  const chartsLeft = 1000;
  const chartWidth = 380;
  CHARTS.forEach((id, k) => {
    chart(
      ctx,
      run,
      ranges,
      id,
      entry,
      chartsLeft + (k % 2) * (chartWidth + 64),
      300 + Math.floor(k / 2) * 236,
      chartWidth,
      text,
    );
  });

  // Legend and source. With an answer the run without it is drawn too.
  const legendY = 232;
  const later = entry < run.months - 1;
  const key = (
    at: number,
    words: string,
    stroke: string,
    width: number,
    dash: number[] = [],
    row = 0,
  ) => {
    const y = legendY + row * 30;
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(chartsLeft + at, y - 8);
    ctx.lineTo(chartsLeft + at + 36, y - 8);
    ctx.stroke();
    ctx.setLineDash([]);
    font(ctx, 420, 22);
    ctx.fillStyle = color.ink;
    ctx.fillText(words, chartsLeft + at + 48, y);
  };
  if (text.other) {
    key(0, text.otherName ? 'This run' : 'With this answer', color.createdLine, 4);
    key(250, text.otherName ? 'The other' : 'Without it', color.ink, 1.5);
    key(440, 'Without the job losses', color.line, 4);
  } else {
    key(0, 'With the job losses', color.createdLine, 4);
    key(300, 'Without them', color.line, 4);
    if (later) {
      key(540, 'Later in the run', color.inkSoft, 2, [6, 6]);
    }
  }
  font(ctx, 420, 22);
  if (ranges) {
    ctx.fillStyle = color.createdPale;
    ctx.fillRect(chartsLeft, legendY + 16, 36, 14);
    ctx.fillStyle = color.ink;
    ctx.fillText('90% of runs with weaker and stronger effects', chartsLeft + 48, legendY + 30);
  } else if (text.rangePending) {
    ctx.fillStyle = color.inkSoft;
    ctx.fillText('How sure this is, we haven’t worked out yet.', chartsLeft, legendY + 30);
  }
  if (text.other && later) {
    key(text.otherName ? 0 : 580, 'Later in the run', color.inkSoft, 2, [6, 6], 1);
  }
  font(ctx, 420, 20);
  ctx.fillStyle = color.inkSoft;
  const sourceY = 1024;
  ctx.fillText(
    `${NAME}. Simulation, not a forecast. Money in US dollars of the data year. Data version ${text.dataVersion}, saved ${text.saved}.`,
    left,
    sourceY,
  );
  ctx.fillText(
    'Data from public statistics (OECD, Eurostat, ILO, IMF, World Bank and others); every source is listed in the app.',
    left,
    sourceY + 30,
  );
  if (text.answer) {
    // "With The state hires people, compared with the same without it", the name strong.
    font(ctx, 420, 26);
    ctx.fillStyle = color.ink;
    const lead = 'With ';
    ctx.fillText(lead, left, 232);
    let at = left + ctx.measureText(lead).width;
    font(ctx, 600, 26);
    ctx.fillText(text.answer, at, 232);
    at += ctx.measureText(text.answer).width;
    if (text.bill) {
      font(ctx, 420, 26);
      ctx.fillText(':', at, 232);
      font(ctx, 420, 22);
      ctx.fillStyle = color.inkSoft;
      ctx.fillText(text.bill, left, 262);
    }
  }
  if (text.otherName) {
    font(ctx, 420, 26);
    ctx.fillStyle = color.ink;
    const lead = 'Compared with ';
    ctx.fillText(lead, left, 232);
    const at = left + ctx.measureText(lead).width;
    font(ctx, 600, 26);
    ctx.fillText(text.otherName, at, 232);
  }
  if (text.rangeless && !ranges) {
    font(ctx, 420, 22);
    ctx.fillStyle = color.inkSoft;
    ctx.fillText(
      'No range here: it belongs only to a country’s own run.',
      chartsLeft,
      legendY + 30,
    );
  }
}
