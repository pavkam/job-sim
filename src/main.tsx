import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import { App } from './app/App';
import { followWindow } from './app/bigScreen';
import { SimulatorContext } from './app/simulator';
import './design/fonts.css';
import './design/tokens.css';
import './app/app.css';
import { createSimulator, startWorker, sparesFor } from './engine/client';
import { keepForOffline } from './offline/start';

const root = document.getElementById('root');

if (!root) {
  throw new Error('index.html has no #root');
}

followWindow();
const data = new URL('data/', document.baseURI).href;
// The world's rough range takes spare workers, one for each two cores; never on a phone.
const agent = navigator as Navigator & { readonly userAgentData?: { readonly mobile?: boolean } };
const simulator = createSimulator(
  startWorker(data),
  sparesFor(data, {
    cores: navigator.hardwareConcurrency || 1,
    phone: agent.userAgentData?.mobile ?? /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent),
  }),
);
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
