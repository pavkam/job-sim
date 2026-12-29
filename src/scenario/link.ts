/** The answers as a short text for an address: ?a=1_25_27_0_0_50_0_0_50_40_3_70. Every number is whole and checked when it is read. */
import { DIALS } from './dials';
import type { Answers } from './draw';

/** Changes when the format does. Old links must still open then. */
const VERSION = '1';
const CENTURY = 2000;

export function writeAnswers(answers: Answers): string {
  const { growth, stops, leap, useYears, robots, costsJobs, newWork } = answers;
  return [
    VERSION,
    growth * 100,
    stops === null ? 0 : stops - CENTURY,
    leap ? leap.year - CENTURY : 0,
    leap ? leap.times * 10 : 0,
    useYears,
    robots ? robots.year - CENTURY : 0,
    robots ? robots.useYears : 0,
    costsJobs * 100,
    newWork.share * 100,
    newWork.later,
    newWork.pay * 100,
  ]
    .map(value => (typeof value === 'number' ? Math.round(value) : value))
    .join('_');
}

/** Undefined when it is damaged. Nothing in it is trusted. */
export function readAnswers(text: string): Answers | undefined {
  if (!/^1(_\d{1,3}){11}$/.test(text)) {
    return undefined;
  }
  const [
    ,
    growth,
    stops,
    leapYear,
    times,
    useYears,
    robotYear,
    robotUse,
    costs,
    share,
    later,
    pay,
  ] = text.split('_').map(Number) as [number, ...number[]] & { length: 12 };
  const answers: Answers = {
    growth: growth! / 100,
    stops: stops === 0 ? null : CENTURY + stops!,
    leap: leapYear === 0 ? null : { year: CENTURY + leapYear!, times: times! / 10 },
    useYears: useYears!,
    robots: robotYear === 0 ? null : { year: CENTURY + robotYear!, useYears: robotUse! },
    costsJobs: costs! / 100,
    newWork: { share: share! / 100, later: later!, pay: pay! / 100 },
  };
  const fits = DIALS.every(({ read, min, max }) => {
    const value = read(answers);
    return value === undefined || (value >= min && value <= max);
  });
  return fits ? answers : undefined;
}
