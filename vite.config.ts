import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { effectsRead } from './scripts/build-data/effectsRead.ts';
import { notedEngine } from './scripts/build-data/noted.ts';
import { offline, OFFLINE } from './scripts/build-data/offline.ts';
import { site } from './scripts/build-data/site.ts';
import { stampOf } from './scripts/build-data/stamp.ts';

/** Changes there don't touch the app. From the root, because a worktree has ".worktrees" in its own path. */
const UNWATCHED = ['.worktrees', 'data/raw', 'tests'].map(folder =>
  join(import.meta.dirname, folder, '**'),
);

/** Counted by `npm run data`. */
const COVERAGE = join(import.meta.dirname, 'public/data/coverage.json');
const readCoverage = () => (existsSync(COVERAGE) ? readFileSync(COVERAGE, 'utf8') : '');
const coverage = readCoverage();

/** The counts are read once, when the server starts. So it starts anew when they change, or How it works would show old ones. */
const freshCoverage: Plugin = {
  name: 'fresh-coverage',
  configureServer(server) {
    server.watcher.on('all', (_, path) => {
      if (path === COVERAGE && ![coverage, ''].includes(readCoverage())) {
        void server.restart();
      }
    });
  },
};

// Port 5180 shows merged main. In your own worktree: npm run dev -- --port 518x
export default defineConfig({
  // The build runs from any folder and on any static host.
  base: './',
  plugins: [notedEngine(), react(), offline(), freshCoverage, site(process.env.SITE_URL)],
  build: {
    rollupOptions: {
      input: { index: 'index.html', offline: 'src/offline/serviceWorker.ts' },
      output: {
        entryFileNames: ({ name }) => (name === 'offline' ? OFFLINE : 'assets/[name]-[hash].js'),
      },
    },
  },
  define: {
    __STAMP__: JSON.stringify(stampOf(import.meta.dirname)),
    __COVERAGE__: coverage || 'undefined',
    __EFFECTS_READ__: JSON.stringify(effectsRead(import.meta.dirname)),
  },
  server: { port: 5180, strictPort: true, watch: { ignored: UNWATCHED } },
  preview: { port: 5190 },
  worker: { format: 'es', plugins: () => [notedEngine()] },
  test: {
    passWithNoTests: true,
    // A test that hangs still fails, but one on a busy computer gets its time.
    testTimeout: 600_000,
    hookTimeout: 600_000,
    // Several people test on one computer, so a run takes a quarter of its cores. heavy.sh gives more to those that queue.
    ...(process.env.CI ? {} : { maxWorkers: '25%' }),
    projects: [
      // Logic runs in plain Node, so the engine can't lean on a browser by accident.
      {
        extends: true,
        test: { name: 'logic', environment: 'node', include: ['{src,scripts,model}/**/*.test.ts'] },
      },
      {
        extends: true,
        test: {
          name: 'ui',
          environment: 'jsdom',
          include: ['src/**/*.test.tsx'],
          setupFiles: ['scripts/test/noComplaints.ts'],
        },
      },
    ],
  },
});
