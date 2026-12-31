/**
 * How far a country is from what all its people would make in normal times, each as much as they can. Machines count as there, since they
 * can be bought. That decides what trade brings in the end, and so what the money is worth: docs/model/lasting-shortage.md, question 2.
 *
 * A bank looks at less (gapSeen.ts): it leaves out what people at work could make on top once nobody is idle, and whoever fell back on
 * informal work, since they aren't out of work.
 */
import type { Goods } from './gapSeen';

export interface FellBack {
  /** People who lost their job and do informal work now, a share of all at work at the start. */
  readonly people: number;
  /** What companies sell less because buyers go to them, a share of GDP. It is made all the same, so GDP counts it. */
  readonly sells: number;
}

/**
 * GDP against that, a share of GDP at the start: below 0 more could be made. What companies can't sell is missing, less what is made in
 * informal work instead. On top come the idle, and those in informal work, beyond the staff that the same companies would call back.
 */
export function againstUsual(
  {
    goods,
    byHired,
    byLetGo,
    people,
    perPerson,
    fuller,
  }: Pick<Goods, 'goods' | 'byHired' | 'byLetGo' | 'people' | 'perPerson' | 'fuller'>,
  fellBack: FellBack,
): number {
  const free = (people - fellBack.people) * perPerson + fuller;
  return goods + fellBack.sells + Math.min(0, free - byHired + byLetGo);
}
