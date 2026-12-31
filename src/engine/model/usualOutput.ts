/**
 * How far a country is from what all its people would make in normal times, each as much as they can. Machines count as there, since they
 * can be bought. That decides what trade brings in the end, and so what the money is worth: docs/model/lasting-shortage.md, question 2.
 *
 * A bank looks at less (gapSeen.ts): it leaves out what people at work could make on top once nobody is idle. By today's rules it also leaves
 * out whoever fell back on informal work, since they aren't out of work.
 */
import { withFellBack, type FellBack, type Goods } from './gapSeen';

/**
 * GDP against that, a share of GDP at the start: below 0 more could be made. What companies can't sell is missing, less what is made in
 * informal work instead. On top come the idle, and those in informal work, beyond the staff that the same companies would call back.
 */
export function againstUsual(
  now: Pick<Goods, 'goods' | 'byHired' | 'byLetGo' | 'people' | 'perPerson' | 'fuller'>,
  fellBack: FellBack,
): number {
  const { goods, byHired, byLetGo, people, perPerson, fuller } = withFellBack(now, fellBack);
  return goods + Math.min(0, people * perPerson + fuller - byHired + byLetGo);
}
