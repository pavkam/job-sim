import { Suspense } from 'react';
import { Route, Routes, useMatch } from 'react-router';
import { WELCOME } from '../stage/welcome';
import { SheetHost } from '../provenance/SheetHost';
import { SharedLink } from '../share/SharedLink';
import { Landing } from './Landing';
import { NoSuchPage } from './NoSuchPage';
import {
  ABROAD,
  FIRST,
  HOW,
  MAP,
  NUMBERS,
  FORMULAS,
  QUESTION,
  QUESTIONS,
  SCENARIO,
  SHAPE,
  SOURCES,
  TABLES,
  WATCH,
} from './screens';
import { TopBar } from './TopBar';
import { Travel } from './Travel';
import styles from './App.module.css';

export function App() {
  return (
    <Travel>
      <Page />
    </Travel>
  );
}

/** The bar and the screen at the address. */
function Page() {
  const welcome = useMatch(WELCOME);
  const step = useMatch('/country/:iso3/:step');
  const tables = useMatch('/tables/*');
  return (
    <SheetHost>
      <div className={styles.app} data-fills={step !== null || tables !== null}>
        {!welcome && <TopBar />}
        <Suspense>
          <Routes>
            {/* One element for the world and every country, so that the map stays and can fly between them. */}
            <Route element={<MAP.Screen />}>
              <Route index element={null} />
              <Route path="country/:iso3" element={null} />
            </Route>
            <Route element={<SharedLink />}>
              <Route path="country/:iso3/scenario" element={<SCENARIO.Screen />} />
              <Route path="country/:iso3/shape" element={<SHAPE.Screen />} />
              <Route path="country/:iso3/watch" element={<WATCH.Screen />} />
              <Route path="country/:iso3/abroad" element={<ABROAD.Screen />} />
            </Route>
            <Route path={WELCOME} element={<FIRST.Screen />} />
            <Route path="tables/:table?/:iso3?" element={<TABLES.Screen />} />
            <Route path="questions" element={<QUESTIONS.Screen />} />
            <Route path="questions/:id" element={<QUESTION.Screen />} />
            <Route path="how-it-works" element={<HOW.Screen />} />
            <Route path="sources" element={<SOURCES.Screen />} />
            {NUMBERS && <Route path="numbers" element={<NUMBERS.Screen />} />}
            <Route path="formulas" element={<FORMULAS.Screen />} />
            <Route path="*" element={<NoSuchPage />} />
          </Routes>
          <Landing />
        </Suspense>
      </div>
    </SheetHost>
  );
}
