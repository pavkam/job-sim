/** Gets one file of facts. A line that broke off or a busy server gets another try, because a world run ends without its facts. */

/** Milliseconds before each further try. */
const WAITS = [400, 1500, 4000];

/** The server is busy or has a moment of trouble. Anything else, such as a missing file, stays as it is. */
const passes = (status: number): boolean => status === 408 || status === 429 || status >= 500;

const sleep = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

/** The parts of a response that count here. */
type Answer = Pick<Response, 'ok' | 'status' | 'json'>;

export async function download(
  path: string,
  get: (path: string) => Promise<Answer>,
  waits: readonly number[] = WAITS,
): Promise<unknown> {
  for (let turn = 0; ; turn++) {
    let trouble: string;
    try {
      const response = await get(path);
      if (response.ok) {
        // Also a body that breaks off half way is worth another try.
        return await response.json();
      }
      trouble = String(response.status);
      if (!passes(response.status)) {
        throw new MissingFile(path, trouble);
      }
    } catch (error) {
      if (error instanceof MissingFile) {
        throw error;
      }
      trouble = error instanceof Error ? error.message : String(error);
    }
    const wait = waits[turn];
    if (wait === undefined) {
      throw new Error(`${NOT_LOADED} ${path}: ${trouble}`);
    }
    await sleep(wait);
  }
}

/** How every message about a file begins that didn't come. */
export const NOT_LOADED = 'Could not load';

class MissingFile extends Error {
  constructor(path: string, status: string) {
    super(`${NOT_LOADED} ${path}: ${status}`);
  }
}
