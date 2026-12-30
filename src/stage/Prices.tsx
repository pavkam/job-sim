import { useCountry } from '../app/simulator';
import type { Explanation, Run } from '../contract';
import { ChangeBar } from '../design/values';
import { InfoButton } from '../provenance/InfoButton';
import { Explain } from './Explain';
import { usePlaceIn } from './place';
import { priceWords, regimeKey, sinceWords, whyNoPrices } from './priceWords';
import styles from './stage.module.css';

const NAME = 'Prices';

/** The record says which kind of money it is, not a number of prices. */
const withoutNumber = ({ title, what, quality, facts, effects, causes, limits }: Explanation) => ({
  title,
  what,
  quality,
  steps: [],
  facts,
  effects,
  causes,
  limits,
});

/** Prices against the same country without the shock and, below, against the first year. Or that the model leaves them out here, and why. */
export function Prices({ run, entry }: { readonly run: Run; readonly entry: number }) {
  const inPlace = usePlaceIn();
  const { where } = run.scenario;
  const { value: country } = useCountry(where);
  const words = priceWords(run, entry);
  const since = country && sinceWords(run, country, entry);
  const key = country && regimeKey(country);
  return (
    <div data-ranged={words === undefined ? undefined : true}>
      <dt>
        {NAME}
        {words !== undefined && (
          <Explain run={run} entry={entry} figure={{ of: 'money', id: 'priceLevel' }} name={NAME} />
        )}
        {words === undefined && country && (
          <InfoButton
            name={inPlace(NAME)}
            beside
            what={whyNoPrices(country)}
            question={{ kind: 'facts', iso3: where, keys: key === undefined ? [] : [key] }}
            derive={withoutNumber}
          />
        )}
      </dt>
      {words === undefined ? (
        <dd className={styles.leftOut}>not simulated here</dd>
      ) : (
        <dd className={styles.prices}>
          <ChangeBar
            now={run.money!.priceLevel.values[entry]!}
            start={run.money!.priceLevel.baseline}
          />
          {words}
          {since !== undefined && <span className={styles.since}>{since}</span>}
        </dd>
      )}
    </div>
  );
}
