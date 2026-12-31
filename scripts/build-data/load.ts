/** Reads model/ in plain Node. Its files name each other without an ending, as the app's do, and Vite knows how to find them. */
import { createServer } from 'vite';
import { inForce, type Data } from './data.ts';

export async function loadTables(root: string): Promise<Data['tables']> {
  const server = await createServer({
    ...{ root, configFile: false, logLevel: 'error', appType: 'custom' },
    server: { middlewareMode: true, watch: null, ws: false, hmr: false },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const own = await server.ssrLoadModule('/model/rows.ts');
    const tables = (own as { readonly tablesOfModel: () => Data['tables'] }).tablesOfModel();
    return { ...tables, effects: inForce(tables.effects) };
  } finally {
    await server.close();
  }
}
