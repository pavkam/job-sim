/** Keeps the app in the browser, so that it opens again without the internet. */

/** The first screen goes first. */
const AFTER_MS = 3000;

interface Connection {
  readonly connection?: { readonly saveData?: boolean };
}

export function keepForOffline(): void {
  // Browsers offer this only for https and localhost.
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
    return;
  }
  setTimeout(() => {
    void keep().catch(() => {
      // Private windows may refuse. Then the app needs the internet, as any other page.
    });
  }, AFTER_MS);
}

async function keep(): Promise<void> {
  const { serviceWorker } = navigator;
  await serviceWorker.register(new URL('offline.js', document.baseURI));
  const { active } = await serviceWorker.ready;
  if (!(navigator as Connection).connection?.saveData) {
    active?.postMessage('all countries');
  }
}
