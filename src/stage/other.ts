/** The second run beside the one that plays: another future of the same country, or another country with the same curves. */
import { createContext, use } from 'react';
import { withArticle } from '../app/names';
import type { Iso3, Run } from '../contract';

export interface OtherFuture {
  readonly name: string;
  /** Another country is scaled to the size of this one, because only shares can be compared (src/world/twoCountries.ts). */
  readonly run: Run;
  /** Set for another country. */
  readonly iso3?: Iso3;
}

export const OtherContext = createContext<OtherFuture | null>(null);

/** Null as long as nothing is compared. */
export function useOther(): OtherFuture | null {
  return use(OtherContext);
}

/** " in Germany" after a number where the name of the country fits, or else " in the other". */
export const whereWords = ({ iso3, name }: OtherFuture, said: string, room: number): string => {
  const named = ` in ${withArticle(name)}`;
  return iso3 !== undefined && said.length + named.length <= room ? named : ' in the other';
};

/** "88 in Germany" */
export const inOther = (other: OtherFuture, said: string, room: number) =>
  said + whereWords(other, said, room);
