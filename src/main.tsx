import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import { App } from './app/App';
import { followWindow } from './app/bigScreen';
import { SimulatorContext } from './app/simulator';
import './design/fonts.css';
import './design/tokens.css';
import './app/app.css';
import { createSimulator, startWorker } from './engine/client';
import { keepForOffline } from './offline/start';
import { openFirstVisit } from './stage/welcome';

const root = document.getElementById('root');

if (!root) {
  throw new Error('index.html has no #root');
}

followWindow();
openFirstVisit();
const simulator = createSimulator(startWorker(new URL('data/', document.baseURI).href));
createRoot(root).render(
  <StrictMode>
    <SimulatorContext value={simulator}>
      <HashRouter>
        <App />
      </HashRouter>
    </SimulatorContext>
  </StrictMode>,
);
keepForOffline();
