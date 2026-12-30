/** Words and numbers for prices alone against real crises. */
import type { Explanation, PriceCrisis } from '../contract';
import { comparedNumber, NAMED, sheetOf, type Scale } from './compared';

/** How far prices ended from where they would have been without the crisis, as shares: -0.1 is 10% lower. */
export const againstNone = ({ without, model, real }: PriceCrisis) => ({
  model: (1 + model) / (1 + without) - 1,
  real: (1 + real) / (1 + without) - 1,
});

/** Nearer than this to what happened is close. */
const CLOSE = 0.02;

/** Zero is always on it, and it is the same for all, so that the same length means the same everywhere. */
export function priceScale(crises: readonly PriceCrisis[]): Scale {
  const values = crises.flatMap(crisis => Object.values(againstNone(crisis)));
  const [low, high] = [Math.min(0, ...values), Math.max(0, ...values)];
  const rim = (high - low) * 0.05;
  return { from: low - rim, to: high + rim };
}

function listed(all: readonly PriceCrisis[]): string {
  const names = all.map(({ iso3, name }) => NAMED[iso3] ?? name);
  return names.length < 2
    ? names.join('')
    : [names.slice(0, -1).join(', '), names.at(-1)].join(' and ');
}

/** Why its prices end too high there, where we know a reason that the model leaves out. */
const TOO_HIGH_BECAUSE: Readonly<Record<string, string>> = {
  JPN: 'There people came to expect falling prices, and the model doesn’t know that.',
};

function missOf(crisis: PriceCrisis): number {
  const { model, real } = againstNone(crisis);
  return model - real;
}

/** Where the model comes close and where it doesn't. Follows from the numbers, never by hand. */
export function sayPrices(crises: readonly PriceCrisis[]): string {
  const close = crises.filter(crisis => Math.abs(missOf(crisis)) <= CLOSE);
  const tooLow = crises.filter(crisis => missOf(crisis) < -CLOSE);
  const tooHigh = crises.filter(crisis => missOf(crisis) > CLOSE);
  return [
    close.length > 0 && 'It comes close in ' + listed(close) + '.',
    tooLow.length > 0 && 'In ' + listed(tooLow) + ' its prices end too low.',
    tooHigh.length > 0 && 'In ' + listed(tooHigh) + ' its prices end too high.',
    tooHigh.length === 1 && TOO_HIGH_BECAUSE[tooHigh[0]!.iso3],
  ]
    .filter(Boolean)
    .join(' ');
}

const percent = (share: number): string => `${comparedNumber('level', Math.abs(share))}%`;
const moved = (share: number): string => `${percent(share)} ${share < 0 ? 'lower' : 'higher'}`;
/** "20" and "5.0" points: as exact as the table. */
export const pointsOf = (share: number): string => comparedNumber('level', share);

const usualWords = ({ usual, usualFrom }: PriceCrisis): string =>
  usualFrom === 'target'
    ? `${percent(usual)} a year, what its central bank aims at today`
    : `${percent(usual)} a year, the mean of ${usualFrom.from} to ${usualFrom.to}, because its central bank had no aim yet`;

/** For the sheet of one crisis: what really happened, what the model says, and everything that went in. */
export function behindPrices(crisis: PriceCrisis): Explanation {
  const { name, from, to, model, real, without, fitted, records, effects } = crisis;
  const against = againstNone(crisis);
  return {
    ...sheetOf(
      `Prices, ${name}`,
      `From ${from} to ${to} prices ended ${moved(real)} in reality and ${moved(model)} in the model. Without the crisis they would have ended ${moved(without)}. Against that they were ${moved(against.real)} in reality and ${moved(against.model)} in the model.`,
      [
        `Without the crisis prices rise by ${usualWords(crisis)}. Nobody knows how they would really have gone on.`,
        'We gave the model how many people were really out of work, spread evenly over the months between the yearly numbers. Nothing else of the crisis.',
        'With more people out of work, more goods find no buyer, and that slows prices down. Where pay would have to be cut for it, a part of the cuts never comes, and prices fall by less. What people expect follows slowly.',
        'What really happened is the rise of consumer prices of each year, one after another.',
        fitted
          ? 'We set the limit in our rule by this crisis and others, so it proves little that this fits.'
          : 'We didn’t use this crisis to set our rule.',
      ],
      records,
    ),
    quality: 'simulated',
    effects,
  };
}

/** For the sheet of how many more were out of work, which the model is given. */
export const behindWorst = ({ name, from, to, worst, records }: PriceCrisis): Explanation =>
  sheetOf(
    `More unemployment, ${name}`,
    `Between ${from} and ${to} unemployment was at most ${pointsOf(worst)} points higher than in ${from}. The model was given this. It is not one of its results.`,
    ['The year with the highest unemployment, against the first year.'],
    records.filter(({ indicator }) => indicator === 'unemployment_rate_national'),
  );

/** For the sheet of "It comes close in Greece and Spain". */
export function behindClose(crises: readonly PriceCrisis[]): Explanation {
  const close = crises.filter(crisis => Math.abs(missOf(crisis)) <= CLOSE).length;
  return sheetOf(
    'Where prices come close',
    `In ${close} of ${crises.length} real crises the prices of the model end close to the real ones.`,
    [
      `Close means at most ${CLOSE * 100} points apart at the end, against prices without the crisis. We chose that limit.`,
      ...crises.map(
        crisis =>
          `${crisis.name}: ${pointsOf(Math.abs(missOf(crisis)))} points ${missOf(crisis) < 0 ? 'too low' : 'too high'}.`,
      ),
      'The records are behind the numbers in the table below.',
    ],
  );
}
