import type { SourcesFile } from './file';

let loading: Promise<SourcesFile> | undefined;

/** Loaded once. After a failure the next one who asks tries again. */
export function loadSources(): Promise<SourcesFile> {
  loading ??= fetch(new URL('data/sources.json', document.baseURI)).then(
    async response => {
      if (!response.ok) {
        loading = undefined;
        throw new Error(`sources.json: ${response.status}`);
      }
      return (await response.json()) as SourcesFile;
    },
    (error: unknown) => {
      loading = undefined;
      throw error;
    },
  );
  return loading;
}
