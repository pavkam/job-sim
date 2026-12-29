/**
 * Answers from the browser's own store when there is no internet. The build writes the lists (see scripts/build-data/offline.ts).
 * Only the names of code and fonts change with their content, so those come from the store. Everything else is asked for anew.
 */
declare const self: ServiceWorkerGlobalScope;
declare const __OFFLINE__: {
  readonly version: string;
  /** What every screen needs. */
  readonly first: readonly string[];
  /** Facts, outlines and records of every country: 10 MB on the way, and as much in the store. */
  readonly later: readonly string[];
};

const { version, first, later } = __OFFLINE__;
const { scope } = self.registration;
/** Several copies of the app may lie on the same site. */
const OURS = `job-shock ${scope} `;
const NAME = OURS + version;
const AT_ONCE = 4;

const urlOf = (path: string) => new URL(path, scope).href;

async function keepFirst(): Promise<void> {
  const store = await caches.open(NAME);
  await store.addAll(first.map(path => new Request(urlOf(path), { cache: 'no-cache' })));
  // Code of an older version that a page still asks for comes from the network, as without us.
  await self.skipWaiting();
}

async function dropOlder(): Promise<void> {
  const names = await caches.keys();
  await Promise.all(
    names.filter(name => name.startsWith(OURS) && name !== NAME).map(name => caches.delete(name)),
  );
  await self.clients.claim();
}

const PACKED = 'x-packed';
const JSON_TYPE = 'application/json';

/** The records of all countries take 100 MB as they are, and a thirtieth of that packed. */
function packed(response: Response): Response {
  if (!response.body || !response.headers.get('content-type')?.startsWith(JSON_TYPE)) {
    return response;
  }
  return new Response(response.body.pipeThrough(new CompressionStream('gzip')), {
    headers: { 'content-type': JSON_TYPE, [PACKED]: 'gzip' },
  });
}

function unpacked(response: Response): Response {
  if (!response.body || !response.headers.has(PACKED)) {
    return response;
  }
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip')), {
    headers: { 'content-type': JSON_TYPE },
  });
}

/** Goes on where it stopped the last time. */
async function keepLater(): Promise<void> {
  const store = await caches.open(NAME);
  const known = new Set((await store.keys()).map(({ url }) => url));
  const missing = later.map(urlOf).filter(url => !known.has(url));
  const next = async (): Promise<void> => {
    for (let url = missing.shift(); url !== undefined; url = missing.shift()) {
      const response = await fetch(url);
      if (response.ok) {
        await store.put(url, packed(response));
      }
    }
  };
  await Promise.all(Array.from({ length: AT_ONCE }, next));
}

async function answer(event: FetchEvent): Promise<Response> {
  const { request } = event;
  const store = await caches.open(NAME);
  // The part behind # and ? is for the app. There is only one page.
  const key = request.mode === 'navigate' ? urlOf('./') : request.url;
  if (key.startsWith(urlOf('assets/'))) {
    const kept = await store.match(key);
    if (kept) {
      return kept;
    }
  }
  try {
    const fresh = await fetch(request);
    // A busy server is no answer either.
    const kept = fresh.ok ? undefined : await store.match(key);
    if (kept) {
      return unpacked(kept);
    }
    if (fresh.ok && !fresh.redirected) {
      // A full store must not cost the answer, which is there already.
      event.waitUntil(store.put(key, packed(fresh.clone())).catch(() => undefined));
    }
    return fresh;
  } catch (error) {
    const kept = await store.match(key);
    if (kept) {
      return unpacked(kept);
    }
    throw error;
  }
}

self.addEventListener('install', event => event.waitUntil(keepFirst()));
self.addEventListener('activate', event => event.waitUntil(dropOlder()));
self.addEventListener('message', event => {
  if (event.data === 'all countries') {
    // Without internet it goes on at the next visit.
    event.waitUntil(keepLater().catch(() => undefined));
  }
});
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method === 'GET' && request.url.startsWith(scope)) {
    event.respondWith(answer(event));
  }
});

export {};
