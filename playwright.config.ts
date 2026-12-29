import { defineConfig, devices } from '@playwright/test';

// A port of its own: several worktrees and another team share this computer.
const port = Number(process.env.E2E_PORT ?? 5195);

/** The engines of Firefox and Safari take one walk through the whole app, not every test. */
const EVERYWHERE = 'everywhere.spec.ts';
/** Opens every (i) of the app. The numbers are the same in every window, so one size is enough. */
const EVERY_SIGN = 'explained.spec.ts';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${port}`,
    // Otherwise every test would load all countries in the background. The offline test allows it for itself.
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'laptop',
      testIgnore: EVERYWHERE,
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'desktop',
      testIgnore: [EVERYWHERE, EVERY_SIGN],
      use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } },
    },
    {
      name: 'firefox',
      testMatch: EVERYWHERE,
      use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'webkit',
      testMatch: EVERYWHERE,
      use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${port}`,
    port,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
