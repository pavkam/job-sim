/**
 * The places to work of one kind of business: what companies build new, what wears out, and what is closed. A place is people and
 * the capital they work with, in the mix that was cheapest on the day it was built, and it keeps that mix. So dearer capital or
 * dearer people change only what is built from then on. Everything against the start. Not tied into the run yet. See rule 1 of
 * docs/model/workplaces.md.
 *
 * Which part of the new places pays, and which businesses close, is decided elsewhere and comes in as a part of all: businesses of
 * one kind differ in what they earn, so one average can't tell. Work that machines do alone isn't in the people counted here.
 */
import type { Mix } from './capitalCost';

export interface PlacesSetup {
  /** Part of the capital that wears out in a year, and the place with it. */
  readonly wear: number;
  /** Months until most of a gap between what can be made and what is expected to be sold has been closed. */
  readonly gapMonths: number;
}

export interface PlacesMonth {
  /** What companies of this kind expect to sell for good, read from what is asked for. */
  readonly expected: number;
  /** The cheapest mix for places that are built today. */
  readonly mix: Pick<Mix, 'people' | 'capital'>;
  /** Of the places that are needed, the part that earns what it costs. The others aren't built. */
  readonly pays: number;
  /** Part of all places whose business closes this month, with everybody in them. */
  readonly closed: number;
}

export interface PlacesNow {
  /** What all places together can make, the people who have one, and the capital in them. */
  readonly makes: number;
  readonly people: number;
  readonly capital: number;
  /** What is paid for new places and for replacing old ones, against what was paid at the start. */
  readonly invested: number;
  /** What could be made in the places that are needed and that nobody builds, because they don't pay. */
  readonly notBuilt: number;
}

export interface Places {
  /** Months in order. */
  step(month: PlacesMonth): PlacesNow;
}

export function beginPlaces({ wear, gapMonths }: PlacesSetup): Places {
  const aMonth = wear / 12;
  let [makes, people, capital] = [1, 1, 1];
  return {
    step({ expected, mix, pays, closed }) {
      const open = 1 - closed;
      [makes, people, capital] = [makes * open, people * open, capital * open];
      // What wears out is replaced and the gap closed bit by bit. Where less is expected, less is replaced, and never less than nothing.
      const needed = Math.max(0, makes * aMonth + (expected - makes) / gapMonths);
      const built = needed * pays;
      makes += built - makes * aMonth;
      people += built * mix.people - people * aMonth;
      capital += built * mix.capital - capital * aMonth;
      return {
        makes,
        people,
        capital,
        invested: (built * mix.capital) / aMonth,
        notBuilt: needed - built,
      };
    },
  };
}
