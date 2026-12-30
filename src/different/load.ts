import type { DifferencesFile } from './choose';

let loading: Promise<DifferencesFile> | undefined;

/** Loaded once. After a failure the next one who asks tries again. */
export function loadDifferences(): Promise<DifferencesFile> {
  loading ??= fetch(new URL('data/different.json', document.baseURI)).then(
    async response => {
      if (!response.ok) {
        loading = undefined;
        throw new Error(`different.json: ${response.status}`);
      }
      return (await response.json()) as DifferencesFile;
    },
    (error: unknown) => {
      loading = undefined;
      throw error;
    },
  );
  return loading;
}
