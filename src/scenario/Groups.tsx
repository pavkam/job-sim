import { GROUP_IDS } from '../contract';
import { groupShortName } from '../design/tokens';
import { ChangeBar, sayWhole } from '../design/values';
import { FigureIcon } from '../stage/FigureIcon';
import type { Drawn } from './draw';
import styles from './scenario.module.css';

/** What is left of the jobs of each kind of work at the end. */
export function Groups({ groups }: Pick<Drawn, 'groups'>) {
  return (
    <ul className={styles.groups}>
      {GROUP_IDS.map(id => {
        const lost = groups[id].lost.at(-1)!;
        return (
          <li key={id}>
            <FigureIcon group={id} size={24} />
            <span>{groupShortName[id]}</span>
            <ChangeBar now={1 - lost} start={1} title={`${sayWhole(1 - lost)} of its jobs left`} />
            <b>{sayWhole(lost)}</b>
          </li>
        );
      })}
    </ul>
  );
}
