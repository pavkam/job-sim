import { useMemo, type CSSProperties } from 'react';
import type { Iso3, Run } from '../contract';
import { useCountry, useLoaded, useSimulator } from '../app/simulator';
import { withArticle } from '../app/names';
import { DifferentButton } from '../different/DifferentButton';
import { windowSize } from '../app/bigScreen';
import { BothCountries, TwoWhy } from '../world/BothCountries';
import { harderMonth, sizeWords } from '../world/twoCountries';
import styles from './stage.module.css';
import { dateWords } from './words';
import type { StageClock } from './clock';
import type { OtherFuture } from './other';
import { contrastFor } from './runs';

/** The two in one sentence, where a phone or a tablet has no middle. It speaks of the same month as the middle does. */
export function PairLine({
  run,
  other,
  phone = false,
}: {
  readonly run: Run;
  readonly other: OtherFuture;
  /** Two short lines at most, the reasons behind the (i). */
  readonly phone?: boolean;
}) {
  const small = phone || windowSize().width <= 640;
  const simulator = useSimulator();
  const { value: country } = useCountry(run.scenario.where);
  const name = country?.name ?? run.scenario.where;
  const iso3 = other.iso3;
  // The same answer as the middle's: only through contrastFor (a second direct call empties the first).
  const { value: contrast } = useLoaded(
    useMemo(
      () => (iso3 ? contrastFor(simulator, run.scenario, iso3) : Promise.resolve(undefined)),
      [simulator, run, iso3],
    ),
  );
  const { month: at } = harderMonth(run, other.run);
  const { month, year } = dateWords(run, at);
  return (
    <div className={styles.caption}>
      {small
        ? `${month.slice(0, 3)} ${year}: economy ${sizeWords(run, at)}, ${withArticle(other.name)} ${sizeWords(other.run, at, run)}.`
        : `In ${month} ${year} the economy is ${sizeWords(run, at)}, in ${withArticle(other.name)} ${sizeWords(other.run, at, run)}.`}{' '}
      <TwoWhy
        own={run}
        other={other.run}
        ownName={name}
        otherName={other.name}
        contrast={contrast}
        small
        brief={small ? 'icon' : 'head'}
        inline
        className={styles.pairWhy}
      />
    </div>
  );
}

/** The middle while another country goes through the same curves. The reasons come a little later than the numbers. */
export function Pair({
  run,
  name,
  other,
  iso3,
  clock,
  width,
  height,
  className,
  style,
}: {
  readonly run: Run;
  readonly name: string;
  readonly other: OtherFuture;
  readonly iso3: Iso3;
  readonly clock: StageClock;
  readonly width: number;
  readonly height: number;
  readonly className: string | undefined;
  readonly style: CSSProperties;
}) {
  const simulator = useSimulator();
  const { value: contrast } = useLoaded(
    useMemo(() => contrastFor(simulator, run.scenario, iso3), [simulator, run, iso3]),
  );
  return (
    <div className={className} style={style}>
      <BothCountries
        own={run}
        other={other.run}
        ownIso3={run.scenario.where}
        otherIso3={iso3}
        ownName={name}
        otherName={other.name}
        width={width}
        height={height}
        onMonth={month => {
          clock.pause();
          clock.seek(month);
        }}
        contrast={contrast}
      />
      <div className={styles.ways}>
        <DifferentButton isPair />
      </div>
    </div>
  );
}
