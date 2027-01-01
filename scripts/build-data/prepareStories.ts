/** Bundle the browser engine for this one build step. It uses the same relative imports as the worker. */
import { mkdtemp, mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { stampOf } from './stamp.ts';
import type { prepare } from './stories.ts';

const root = join(import.meta.dirname, '../..');
const temp = join(root, 'node_modules/.tmp');
await mkdir(temp, { recursive: true });
const outDir = await mkdtemp(join(temp, 'stories-'));
try {
  await build({
    root,
    configFile: false,
    publicDir: false,
    logLevel: 'warn',
    build: {
      ssr: 'scripts/build-data/stories.ts',
      outDir,
      rollupOptions: { output: { entryFileNames: 'make.mjs' } },
    },
  });
  const entry = (await import(pathToFileURL(join(outDir, 'make.mjs')).href)) as {
    prepare: typeof prepare;
  };
  await entry.prepare(root, stampOf(root));
} finally {
  await rm(outDir, { force: true, recursive: true });
}
