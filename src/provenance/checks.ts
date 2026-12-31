/** What the checks of a record found, one line for each finding, with like compared with like. */
import type { CheckRecord, FactRecord, SourceRecord } from '../contract';
import { formatValue } from '../app/format';
import { plainText, sourceName } from './plain';
import { sayValue, shortTitle } from './words';

/** agrees; differs and we know why; differs and nobody knows why; nothing to compare with. */
export type Sign = 'agrees' | 'explained' | 'open' | 'none';

export interface CheckLine {
  readonly kind: CheckRecord['check'];
  readonly sign: Sign;
  /** What was done, or who says the other number. */
  readonly title: string;
  readonly source?: SourceRecord;
  /** What was found: "Agrees: 0.3% higher than ours". */
  readonly text: string;
  /** The same in few words, for the one line at first sight. */
  readonly brief: string;
  /** The other number, in our unit. Left out where it counts something else, such as another currency. */
  readonly value?: string;
  readonly year?: number;
  /** How far apart the two are: "0.3%". */
  readonly size?: string;
  /** For those who want the details. */
  readonly notes: readonly string[];
  readonly days: readonly string[];
  /** Done by the person who entered the number. */
  readonly own: boolean;
  /** Of a number that has been changed since, so it says nothing about the one that stands here. */
  readonly outlived?: true;
}

/** A number of this record, said as the record says its own. */
export function sayFact({ unit, key }: Pick<FactRecord, 'unit' | 'key'>, amount: number): string {
  return unit === 'index' && key !== 'gini'
    ? formatValue(amount, unit)
    : sayValue(amount, unit, key === 'gini' ? 'gini' : undefined);
}

/** The name without the table in it, which the whole title under the pointer has. */
export function shortSource(source: SourceRecord): string {
  const name = sourceName(source).replace(/\s*\([^()]*\)/g, '');
  const [first = name] =
    /^(.{20,}?)(?=: |, (?:GDP and its|[A-Z][a-z]+ \d{4} release))/.exec(name) ?? [];
  return /\(\d{4}\)\. /.test(source.title) ? shortTitle(source) : first;
}

interface Size {
  readonly amount: number;
  readonly in: '%' | 'points';
}

interface Comparison {
  /** The other number in our unit. */
  readonly theirs?: number;
  /** Compared with the number that we show or with the one the check names, not with one we don't know. */
  readonly like: boolean;
  readonly size?: Size;
}

/** These compare a whole table by one number of it, so that number says nothing about the single part. */
const WHOLE = /^Top tenth of income:|partners in common|^IRR, /;
const POINTS = /percentage points|absolute terms|\bpoints?\b/i;
const isShare = ({ unit }: Pick<FactRecord, 'unit'>) => unit === 'share' || unit === 'share_of_gdp';

/** Further apart than this, two sources don't agree in plain words, even if the check allows for it. */
const FAR: Readonly<Record<Size['in'], number>> = { '%': 10, points: 5 };

/**
 * The checks note a difference in percent, in points or in parts of 1, and the second number as its publisher prints it, such as
 * 54.07 for a share of 0.54. So the difference is worked out again from the two numbers. Only where that gives what the check
 * noted were these two numbers compared with each other.
 */
export function compare(
  record: Pick<FactRecord, 'value' | 'unit'>,
  { secondValue: second, comparedValue, differencePct, note }: CheckRecord,
): Comparison {
  const value = comparedValue ?? record.value;
  const noted = differencePct === undefined ? undefined : Math.abs(differencePct);
  const inPoints = POINTS.test(note);
  const recorded: Size | undefined =
    noted === undefined || (isShare(record) && !inPoints && !/%|percent|^Same flow in/i.test(note))
      ? undefined
      : { amount: noted, in: inPoints ? 'points' : '%' };
  if (second === undefined || WHOLE.test(note)) {
    return { like: false, ...(recorded && { size: recorded }) };
  }
  const percent = (other: number) =>
    value === 0 ? (other === 0 ? 0 : Infinity) : Math.abs(other / value - 1) * 100;
  const points = (other: number) => Math.abs(other - value) * 100;
  if (noted === undefined) {
    return {
      theirs: second,
      like: true,
      size: isShare(record)
        ? { amount: points(second), in: 'points' }
        : { amount: percent(second), in: '%' },
    };
  }
  const near = (found: number, least = 0.3) => Math.abs(found - noted) <= least + noted * 0.05;
  const scaled =
    isShare(record) || record.unit === 'index'
      ? second / 100
      : second / 10 ** Math.round(Math.log10(Math.abs(second / value)) || 0);
  for (const other of [second, scaled]) {
    const asPercent =
      near(percent(other)) || (other !== 0 && near(Math.abs(value / other - 1) * 100));
    const asPoints =
      isShare(record) && (near(points(other)) || near(Math.abs(other - value), 0.006));
    if (asPercent || asPoints) {
      return {
        theirs: other,
        like: true,
        // Percent of a percentage confuses, and says "59% more" where 1.2% stands against 1.9%.
        size: isShare(record)
          ? { amount: points(other), in: 'points' }
          : { amount: percent(other), in: '%' },
      };
    }
  }
  // Of another year, or another thing altogether. As many people as a percentage has are no number of people.
  const isKin = (other: number) => other / value > 0.2 && other / value < 5;
  const theirs = [second, ...(isShare(record) && second <= 1 ? [] : [scaled])].find(isKin);
  return {
    like: false,
    ...(theirs !== undefined && { theirs }),
    ...(recorded && { size: recorded }),
  };
}

/** Which year the other number is of, where the note says it plainly. */
const YEARS: readonly RegExp[] = [
  /second source year (\d{4})/i,
  /^Same flow in (\d{4})/,
  /\b(\d{4}) \((?:the last year the UN has|latest WHO year)/,
  /end one year earlier: (\d{4})/,
  /\(national currency, (\d{4})\)/,
  /CIA World Factbook [\d.]+ \((\d{4})\)/,
  /^WIOD (\d{4}) against/,
  /medium variant, (\d{4})/,
  /\b[A-Z]{2}(?:\.[A-Z0-9]+){2,} (\d{4})\./,
  /same year (\d{4})/i,
];

export function yearOf(note: string, ours: number): number | undefined {
  for (const pattern of YEARS) {
    const year = pattern.exec(note)?.[1];
    if (year) {
      return Number(year);
    }
  }
  return /\bsame year\b/i.test(note) ? ours : undefined;
}

/** Why a second source says something else, in one sentence about that source. The note of each check has the details. */
const REASONS: Readonly<Record<string, string>> = {
  'employment_by_occupation team_labour_groups':
    'It is only what the shares of the United States would give',
  'employment_by_occupation bls_oews_2025':
    'It counts only the jobs of employees, without the self-employed',
  'average_pay ilostat_earnings':
    'It is a survey that can leave out informal work or count part-time and net pay. Which of these it is here, we haven’t found out',
  'average_pay team_labour_groups':
    'It is what a worker costs the company, which is more than the pay',
  'suicide_rate eurostat_causes_of_death': 'It counts only the deaths registered as suicide',
  'participation_rate worldbank_wdi_via_data360': 'It is an earlier edition of the same estimates',
  'employment worldbank_wdi_via_data360': 'It is an earlier edition of the same estimates',
  'employment ilostat_lfs_isco2': 'It is a survey that covers other ages or areas',
  'employment_by_isic_section worldbank_wdi_via_data360':
    'It is an earlier edition of the same estimates',
  'unemployment_rate worldbank_wdi_via_data360': 'It is an earlier edition of the same estimates',
  'workforce worldbank_wdi_via_data360': 'It is an earlier edition of the same estimates',
  'tax_revenue imf_weo': 'It counts all income of the state, not only taxes',
  'pay_by_group bls_oews_2025': 'It puts the occupations together in another way',
};

const SIGNS: Readonly<Record<CheckRecord['result'], Sign>> = {
  agrees: 'agrees',
  differs_explained: 'explained',
  differs_open: 'open',
  no_second_source: 'none',
  unchecked: 'none',
};

export const sentenceCase = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
const small = (value: string) => value.charAt(0).toLowerCase() + value.slice(1);

/** Our notes begin with a small letter or end without a point here and there. */
export function sentence(text: string): string {
  const plain = plainText(text);
  if (plain === '') {
    return '';
  }
  const full = plain
    .replace(/[;,]$/, '')
    .replace(
      /(^|[.!?] )([a-z])/g,
      (_, before: string, letter: string) => before + letter.toUpperCase(),
    );
  return /[.!?]$/.test(full) ? full : `${full}.`;
}

const sayAmount = ({ amount, in: unit }: Size): string => {
  const text = amount.toLocaleString('en-US', { maximumFractionDigits: amount < 10 ? 1 : 0 });
  return unit === '%' ? `${text}%` : `${text} percentage point${text === '1' ? '' : 's'}`;
};
/** Less than anybody would see. */
const isNone = (size: Size) => size.amount < 0.05;

const RANGE =
  /^(?:Plausible range|Between) (-?(?:[\d.]+|Infinity)) (?:to|and) (-?(?:[\d.]+|Infinity))(.*)$/s;

/** "Between $10 million and $200 trillion". Undefined where the check had no limits, so that it says nothing. */
export function rangeWords(record: FactRecord, note: string): string | undefined {
  const bare = /^Every share lies between 0 and 1\.?$/.test(note) ? 'Between 0 and 1' : note;
  const [, from, to, rest = ''] = RANGE.exec(bare) ?? [];
  if (from === undefined || to === undefined) {
    return sentence(note);
  }
  const [low, high] = [Number(from), Number(to)];
  if (!Number.isFinite(low) && !Number.isFinite(high)) {
    return undefined;
  }
  // "0 and 150% of the buyer's sales" and "0 and 60 percent" are said already.
  if (/^(?:%| percent| \(per )/.test(rest)) {
    return sentence(note);
  }
  const of = /^ \(share of ([^()]+)\)/.exec(rest)?.[1];
  const more = of
    ? record.unit === 'share_of_gdp'
      ? ''
      : ` of ${of}`
    : record.unit === 'share_of_gdp'
      ? rest.replace(/^ of GDP/, '')
      : rest.replace(/^ \([^()]*\)/, '');
  // The unit once is enough: "between 0 and 75% of GDP".
  const [unit = ''] = /\D+$/.exec(sayFact(record, high)) ?? [];
  const least = sayFact(record, low);
  const from0 = unit !== '' && least.endsWith(unit) ? least.slice(0, -unit.length) : least;
  const limits = !Number.isFinite(low)
    ? `At most ${sayFact(record, high)}`
    : !Number.isFinite(high)
      ? `At least ${sayFact(record, low)}`
      : `Between ${from0} and ${sayFact(record, high)}`;
  return sentence(limits + more);
}

/** Said in the line itself, so nothing is left for "More". */
const LONG = 110;

function lineOf(record: FactRecord, check: CheckRecord): CheckLine {
  const { check: kind, result, note, secondSource: source, checkedOn, own = false } = check;
  const base = { kind, own, days: [checkedOn], ...(source && { source }) };
  const said = sentence(note);
  const shown = said.length <= LONG;
  const notes = said === '' ? [] : [said];
  const quiet = { notes: shown ? [] : notes };
  if (check.seenValue !== undefined) {
    const title = 'Not checked again since it was changed';
    return {
      ...base,
      sign: 'none',
      title,
      text: `When somebody looked, this number was ${sayFact(record, check.seenValue)}.`,
      brief: title,
      notes: [],
      outlived: true,
    };
  }
  const known = SIGNS[result];
  const why = known === 'open' ? 'and we don’t know why' : 'for a known reason';

  if (kind === 'range' || kind === 'total') {
    const isRange = kind === 'range';
    const words = isRange ? rangeWords(record, note) : said;
    if (known === 'agrees' && words === undefined) {
      return {
        ...base,
        sign: 'none',
        title: 'Plausible size',
        text: 'No limits were set, so this check says nothing yet.',
        brief: 'Not checked a second time yet',
        notes: [],
      };
    }
    const good = isRange ? 'Lies in a plausible range' : 'Adds up with the other parts';
    const bad = isRange ? 'Looks unusual' : 'Doesn’t add up with the other parts';
    const isBad = known === 'explained' || known === 'open';
    const brief = isBad
      ? `${bad}, ${known === 'open' ? 'reason not found' : why}`
      : known === 'none'
        ? 'No second source found'
        : good;
    const short = known === 'none' || (words ?? '').length <= LONG;
    return {
      ...base,
      sign: known,
      title: isRange ? 'Plausible size' : 'Sum of the parts',
      text:
        [isBad ? `${bad}, ${why}.` : '', short ? words : ''].filter(Boolean).join(' ') ||
        `${brief}.`,
      brief,
      notes: short ? [] : [words ?? ''],
    };
  }

  const again =
    kind === 'source_reread'
      ? 'Read again at the source'
      : kind === 'recalculated'
        ? 'Worked out again'
        : undefined;
  if (known === 'none') {
    const none =
      result === 'unchecked' ? 'Not checked a second time yet' : 'No second source found';
    return {
      ...base,
      sign: 'none',
      title: none,
      text: shown ? said : '',
      brief: none,
      ...quiet,
    };
  }

  const { theirs, like, size } = compare(record, check);
  const year = check.secondYear ?? yearOf(note, record.year);
  const ours = check.comparedValue ?? record.value;
  const isNamed = check.comparedValue !== undefined && like;
  const isOther = year !== undefined && year !== record.year;
  // The UN counts in the money of the country. Only for the United States are these our dollars.
  const isOwnMoney = /national currency/i.test(note) && record.iso3 !== 'USA' && !isNamed;
  const isShown = theirs !== undefined && !isOwnMoney && (like || isOther);
  const value = isShown ? sayFact(record, theirs) : undefined;
  const far = size !== undefined && size.amount > FAR[size.in];
  const reason = known !== 'open' && source && REASONS[`${record.indicator} ${source.id}`];
  const amount = size && !isNone(size) ? sayAmount(size) : undefined;
  const same = size !== undefined && amount === undefined;

  if (again) {
    const who = own ? '' : ' by someone else';
    const by = amount ? ` by ${amount}` : '';
    return {
      ...base,
      sign: known,
      title: `${again}${who}`,
      text: known === 'agrees' ? 'The same.' : `Differs${by}, ${why}.`,
      brief: `${again}${who}: ${known === 'agrees' ? 'the same' : `differs${by}, ${known === 'open' ? 'reason not found' : why}`}`,
      ...(value !== undefined && { value }),
      ...(year !== undefined && { year }),
      notes,
    };
  }

  // Within what the check allows, and still not the same: labour cost for each worker against pay, for example.
  const sign = known === 'agrees' && far ? 'explained' : known;
  const way = theirs !== undefined && theirs > ours ? 'higher' : 'lower';
  const found =
    like || !isShown
      ? undefined
      : same
        ? `for ${year} both say ${value}`
        : amount && `for ${year} the two are ${amount} apart`;
  const other =
    found ??
    (like
      ? [
          isNamed && isOther ? `for ${year}${same ? '' : ','}` : '',
          same
            ? isNamed
              ? `both say ${value}`
              : 'the same number'
            : amount
              ? `${amount} ${way} than ${isNamed ? `our ${sayFact(record, ours)}` : 'ours'}`
              : '',
        ]
          .filter(Boolean)
          .join(' ')
      : [
          isOther ? `for ${year}` : '',
          isOwnMoney
            ? 'in the money of the country'
            : check.secondValue === undefined
              ? ''
              : 'counted in another way',
          same ? 'the same number' : amount ? `${amount} apart` : '',
        ]
          .filter(Boolean)
          .join(', '));
  const verdict = sign === 'agrees' ? 'Agrees' : 'Differs';
  const end =
    sign === 'agrees'
      ? ''
      : reason
        ? `. ${reason}`
        : known === 'agrees'
          ? ', which this check allows'
          : `, ${why}`;
  const by = amount ? ` by ${amount}` : '';
  return {
    ...base,
    sign,
    title: source ? shortSource(source) : 'A second source',
    ...(amount && { size: amount }),
    text: `${verdict}${other ? `: ${other}` : ''}${end}.`,
    brief:
      sign === 'agrees'
        ? `Second source agrees${same ? ' exactly' : amount ? ` within ${amount}` : ''}`
        : `Differs from a second source${by}${
            known === 'open'
              ? ', reason not found'
              : reason
                ? `: ${small(reason)}`
                : known === 'agrees'
                  ? ', within what this check allows'
                  : ', for a known reason'
          }`,
    ...(value !== undefined && { value }),
    ...(year !== undefined && { year }),
    notes,
  };
}

/** "agrees within 5%" repeats the result. What it adds is how much the check allowed. */
const allowance = (note: string) =>
  note.replace(/^Agrees within ([\d.]+%?)\.$/, 'This check allows a difference of up to $1.');

/**
 * All checks of a record, the telling ones first. Two that found the same number at the same place are one line. It keeps the
 * notes of both.
 */
export function checkLines(record: FactRecord): CheckLine[] {
  const lines = new Map<string, CheckLine>();
  for (const line of record.checks.map(check => lineOf(record, check))) {
    const { kind, sign, title, value, text } = line;
    const what = value ?? (kind === 'second_source' && sign === 'none' ? '' : text);
    const key = [line.outlived ? 'outlived' : kind, sign, title, what].join('|');
    const twin = lines.get(key);
    // The one that names the year says more.
    const first =
      twin && twin.year === undefined && line.year !== undefined ? line : (twin ?? line);
    lines.set(key, {
      ...first,
      text: twin && sign === 'none' ? joined(twin.text, text) : first.text,
      own: line.own && (twin?.own ?? true),
      notes: [...new Set([...(twin?.notes ?? []), ...line.notes].map(allowance))],
      days: [...new Set([...(twin?.days ?? []), ...line.days])].sort(),
    });
  }
  const all = [...lines.values()];
  // Somebody left a difference open and somebody else then found out why: one line, which gives the reason.
  const answers = (open: CheckLine) => (one: CheckLine) =>
    one.sign === 'explained' &&
    one.kind === open.kind &&
    sameSource(one, open) &&
    one.value === open.value &&
    one.size === open.size;
  const open = all.filter(line => line.sign === 'open' && line.source && all.some(answers(line)));
  return all
    .filter(line => !open.includes(line))
    .map(line => {
      const asked = open.filter(one => answers(one)(line));
      return asked.length === 0
        ? line
        : {
            ...line,
            notes: [...new Set([...line.notes, ...asked.flatMap(one => one.notes)])],
            days: [...new Set([...line.days, ...asked.flatMap(one => one.days)])].sort(),
          };
    })
    .sort((a, b) => rank(a) - rank(b));
}

const sameSource = (a: CheckLine, b: CheckLine) => a.source?.id === b.source?.id;
const joined = (a: string, b: string) => (a.includes(b) ? a : [a, b].filter(Boolean).join(' '));

const ORDER: readonly CheckRecord['check'][] = [
  'second_source',
  'source_reread',
  'recalculated',
  'total',
  'range',
];
/** What nobody could explain stands on top, a search that found nothing at the end. */
const rank = ({ kind, sign }: CheckLine) =>
  ORDER.indexOf(kind) + (sign === 'open' ? -10 : sign === 'none' ? 10 : 0);

/**
 * The one check to show at first sight: the comparison with a second source says most. Somebody who found none doesn't hide the
 * comparison of somebody who did.
 */
export function mainCheck(lines: readonly CheckLine[]): Pick<CheckLine, 'sign' | 'brief'> {
  const found = lines.filter(({ sign }) => sign !== 'none');
  const second = found.filter(({ kind }) => kind === 'second_source');
  const again = found.filter(({ kind }) => kind === 'source_reread' || kind === 'recalculated');
  const isOpen = ({ sign }: CheckLine) => sign === 'open';
  // A difference that nobody could explain is never hidden behind a check that agrees.
  if (second.some(isOpen) && second.some(({ sign }) => sign === 'agrees')) {
    return { sign: 'open', brief: 'One source agrees, another differs, reason not found' };
  }
  return (
    [...second, ...again, ...found].find(isOpen) ??
    second[0] ??
    again.find(({ own }) => !own) ??
    // Somebody else had looked, but at another number. That says more than that nobody publishes a second one.
    (found.some(({ own }) => !own) ? undefined : lines.find(({ outlived }) => outlived)) ??
    lines.find(({ kind }) => kind === 'second_source') ??
    again[0] ??
    lines[0] ?? { sign: 'none', brief: 'Not checked a second time yet' }
  );
}
