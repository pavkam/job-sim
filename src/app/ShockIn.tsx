import { Link, useLocation, useMatch } from 'react-router';
import { shockIn } from '../share/address';
import { useArrival } from '../share/arrival';
import { withArticle } from './names';
import { useCountries } from './simulator';
import styles from './TopBar.module.css';

/** In the top bar while the jobs go in one country and the screen shows the others: where, and the way back to the map. */
export function ShockIn({ className = '' }: { readonly className?: string | undefined }) {
  const abroad = useMatch('/country/:iso3/abroad')?.params.iso3;
  const { search } = useLocation();
  const month = useArrival(state => Math.floor(state.month));
  const { value: countries = [] } = useCountries();
  const iso3 = abroad ?? shockIn(search);
  if (iso3 === undefined) {
    return null;
  }
  const name = countries.find(country => country.iso3 === iso3)?.name ?? iso3;
  const words = (
    <>
      Shock in <b>{withArticle(name)}</b>
    </>
  );
  return abroad ? (
    <p className={`${styles.shock} ${className}`}>{words}</p>
  ) : (
    <Link
      to={`/country/${iso3}/abroad${month > 0 ? `?month=${month}` : ''}`}
      className={`${styles.shock} ${className}`}
      title="Back to the map of all countries"
    >
      {words}
    </Link>
  );
}
