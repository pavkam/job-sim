import type { PriceCrisis } from '../contract';
import { InfoButton } from '../provenance/InfoButton';
import { useSheet } from '../provenance/openSheet';
import { comparedNumber, placeOn, type Scale } from './compared';
import { againstNone, behindPrices, behindWorst, pointsOf, priceScale } from './priceWords';
import styles from './Crises.module.css';

const MODEL = [styles.bar, styles.point].join(' ');

/** Prices alone beside real crises: one row for each, since there is one number, and all fit on a phone. */
export function Prices({ crises }: { readonly crises: readonly PriceCrisis[] }) {
  const scale = priceScale(crises);
  return (
    <>
      <p className={styles.legend}>
        <span>
          <i className={styles.dot} /> what really happened
        </span>
        <span>
          <i className={MODEL} /> the model
        </span>
      </p>
      <table className={styles.prices}>
        <thead>
          <tr>
            <td />
            <th scope="col">Prices at the end, in %, against prices without the crisis</th>
          </tr>
        </thead>
        <tbody>
          {crises.map(crisis => (
            <tr key={crisis.iso3}>
              <th scope="row">
                {crisis.name}
                <small>
                  {crisis.from} to {crisis.to}, unemployment up to {pointsOf(crisis.worst)} points{' '}
                  <span className={styles.end}>
                    higher
                    <InfoButton
                      question={{ kind: 'facts', iso3: crisis.iso3, keys: [] }}
                      name={`More unemployment, ${crisis.name}`}
                      known={() => behindWorst(crisis)}
                    />
                  </span>
                </small>
              </th>
              <td>
                <OnePrice crisis={crisis} scale={scale} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {crises.some(({ fitted }) => fitted) && (
        <div className={styles.notes}>
          <p>
            * We set the limit in our rule for prices by these crises. Where they fit, that proves
            little.
          </p>
        </div>
      )}
    </>
  );
}

function OnePrice({ crisis, scale }: { readonly crisis: PriceCrisis; readonly scale: Scale }) {
  const open = useSheet();
  const { model, real } = againstNone(crisis);
  const [really, inModel] = [real, model].map(value => comparedNumber('change', value));
  const known = behindPrices(crisis);
  return (
    <button
      type="button"
      className={styles.cell}
      aria-haspopup="dialog"
      aria-label={`Prices at the end, ${crisis.name}: really ${really}, in the model ${inModel}${crisis.fitted ? ', fitted' : ''}`}
      onClick={() =>
        open({
          question: { kind: 'facts', iso3: crisis.iso3, keys: [] },
          name: known.title,
          tab: 'origin',
          known,
        })
      }
    >
      <span className={styles.line}>
        <i className={styles.zero} style={{ left: `${placeOn(scale, 0)}%` }} />
        <i className={MODEL} style={{ left: `${placeOn(scale, model)}%` }} />
        <i className={styles.dot} style={{ left: `${placeOn(scale, real)}%` }} />
      </span>
      <strong>{really}</strong>
      <span className={styles.model}>
        {inModel}
        {crisis.fitted && '*'}
      </span>
    </button>
  );
}
