/** The part of an address behind the question mark: ?s=CURVES&v=DATA&at=2033-07&c=CURVES_COMPARED_WITH&with=DEU */
import { POLICY_IDS, type PolicyId } from '../contract';
import type { Answers } from '../scenario/draw';
import { readAnswers, writeAnswers } from '../scenario/link';
import { decode, encode, type Setup } from './code';
import { STAMP } from './stamp';

export interface Shared {
  readonly setup: Setup;
  /** Months since the start, when the link points at one. */
  readonly month?: number;
  /** Data or model changed since the link was made. */
  readonly older: boolean;
  /** The future that stands beside it. */
  readonly other?: Setup;
  /** The answer from "What could be done?" that the run has, beside the same without it. */
  readonly policy?: PolicyId;
  /** Another country under the same curves, beside this one. */
  readonly beside?: string;
  /** The answers about AI that drew the curves. */
  readonly answers?: Answers;
}

export type Opened = Shared | 'damaged' | undefined;

const monthsOf = ({ draft: { from, to } }: Setup) => (to - from + 1) * 12;

/** The stage names the month that is under way: after 0 months it is January of the first year. */
function monthWords(from: number, month: number): string {
  return `${from + Math.floor(month / 12)}-${String((month % 12) + 1).padStart(2, '0')}`;
}

/** The country with the shock, when the screen shows another one inside that world. */
export function shockIn(search: string): string | undefined {
  const iso3 = new URLSearchParams(search).get('within');
  return iso3 !== null && /^[A-Z]{3}$/.test(iso3) ? iso3 : undefined;
}

/** The other future, where one shows it: on Watch, but not for a country inside the world of another one's shock. */
export const comparedIn = (
  pathname: string,
  within: string | undefined,
  other: Setup | null,
): Setup | undefined =>
  other && within === undefined && pathname.endsWith('/watch') ? other : undefined;

/** The answer from "What could be done?", where it is shown: on Watch for one country, not inside another one's shock. */
export const policyIn = (
  pathname: string,
  within: string | undefined,
  policy: PolicyId | null,
): PolicyId | undefined =>
  policy && within === undefined && pathname.endsWith('/watch') && !pathname.includes('/WLD/')
    ? policy
    : undefined;

/** The other country, where one is shown: on Watch for one country, not inside another one's shock. */
export const besideIn = (
  pathname: string,
  within: string | undefined,
  beside: string | null,
): string | undefined =>
  beside && within === undefined && pathname.endsWith('/watch') && !pathname.includes('/WLD/')
    ? beside
    : undefined;

export function toSearch(
  setup: Setup,
  month = 0,
  within?: string,
  other?: Setup,
  policy?: PolicyId,
  beside?: string,
  answers?: Answers,
): string {
  // After the last month the stage still shows it, so the end needs a word of its own.
  const at = month >= monthsOf(setup) ? 'end' : monthWords(setup.draft.from, Math.floor(month));
  return `?s=${encode(setup)}&v=${STAMP}${month > 0 ? `&at=${at}` : ''}${within ? `&within=${within}` : ''}${other ? `&c=${encode(other)}` : ''}${policy ? `&p=${policy}` : ''}${beside ? `&with=${beside}` : ''}${answers ? `&a=${writeAnswers(answers)}` : ''}`;
}

export function fromSearch(search: string): Opened {
  const query = new URLSearchParams(search);
  const code = query.get('s');
  if (code === null) {
    return undefined;
  }
  const setup = decode(code);
  if (!setup) {
    return 'damaged';
  }
  const beside = query.get('c');
  const other = beside === null ? undefined : decode(beside);
  if (beside !== null && !other) {
    return 'damaged';
  }
  const answer = query.get('p');
  const policy = POLICY_IDS.find(id => id === answer);
  // An answer that the evidence no longer carries can't be shown, and showing the run without it would pass for the sender's.
  if (answer !== null && !policy) {
    return 'damaged';
  }
  const country = query.get('with');
  if (country !== null && !/^[A-Z]{3}$/.test(country)) {
    return 'damaged';
  }
  const text = query.get('a');
  const answers = text === null ? undefined : readAnswers(text);
  if (text !== null && !answers) {
    return 'damaged';
  }
  const shared = {
    setup,
    older: query.get('v') !== STAMP,
    ...(other && { other }),
    ...(policy && { policy }),
    ...(country !== null && { beside: country }),
    ...(answers && { answers }),
  };
  const at = query.get('at');
  if (at === null) {
    return shared;
  }
  const months = monthsOf(setup);
  if (at === 'end') {
    return { ...shared, month: months };
  }
  const [, year, number] = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(at) ?? [];
  const month = (Number(year) - setup.draft.from) * 12 + Number(number) - 1;
  return month >= 0 && month < months ? { ...shared, month } : 'damaged';
}
