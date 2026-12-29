import { Link } from 'react-router';
import styles from './NoSuchPage.module.css';

/** For an address that no screen has, such as a mistyped one. */
export function NoSuchPage() {
  return (
    <main className={styles.page}>
      <h1>This page does not exist</h1>
      <p>The link you followed leads nowhere in this app.</p>
      <Link to="/">Go to the world map</Link>
    </main>
  );
}
