/** What the scripts of model/ need of the app and of model/ itself, whose files name each other without an ending. */
import { createServer } from 'vite';

export async function load() {
  const server = await createServer({
    ...{ configFile: false, logLevel: 'error', appType: 'custom' },
    server: { middlewareMode: true, watch: null, ws: false, hmr: false },
    optimizeDeps: { noDiscovery: true },
  });
  const from = path => server.ssrLoadModule(path);
  const [
    { parseCsv },
    { INDICATORS },
    { SECTIONS, CHECKED },
    { listOf, toEffect },
    { isOwnCheck },
  ] = await Promise.all([
    from('/src/engine/csv.ts'),
    from('/src/contract/indicators.ts'),
    from('/model/bridge.ts'),
    from('/src/engine/files.ts'),
    from('/scripts/build-data/entered.ts'),
  ]);
  const tools = { parseCsv, INDICATORS, SECTIONS, CHECKED, listOf, toEffect, isOwnCheck };
  /** Every record of model/ as rows. */
  const rowsOfModel = async () => (await from('/model/rows.ts')).tablesOfModel();
  return { tools, rowsOfModel, close: () => server.close() };
}
