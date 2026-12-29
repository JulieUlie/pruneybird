import { defineConfig, devices } from '@playwright/test';

// Local: serves ./site itself. Live: BASE_URL=https://... npm test. PORT lets two parts run next to each other.
const PORT = Number(process.env.PORT || 8141);
const BASE_URL = process.env.BASE_URL ?? `http://127.0.0.1:${PORT}`;
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 4,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [...(process.env.CI ? [['github'] as ['github']] : []), ['list'], ['html', { open: 'never' }]],
  use: { baseURL: BASE_URL, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'chromium', testDir: './tests/ui', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', testDir: './tests/ui', grep: /@mobile/, use: { ...devices['Pixel 7'] } },
    // Screen formats: the most used phones, tablets and desktop screens (tests/formats/formats.ts), in Chromium.
    { name: 'formats', testDir: './tests/formats' },
  ],
  webServer: process.env.BASE_URL ? undefined : { command: `node scripts/serve.mjs ${PORT}`, url: BASE_URL, reuseExistingServer: false },
});
