const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'results/results.json' }],
  ],
  use: {
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
  {
    name: 'setup',
    testMatch: /.*\.setup\.js/,
    use: { baseURL: 'https://www.saucedemo.com' },
  },
  {
    name: 'chromium',
    testIgnore: /api[\\/].*/,
    dependencies: ['setup'],
    use: {
      ...devices['Desktop Chrome'],
      baseURL: 'https://www.saucedemo.com',
      storageState: 'playwright/.auth/user.json',
    },
  },
  {
    name: 'api',
    testMatch: /api[\\/].*\.spec\.js/,
    use: {
      baseURL: 'https://jsonplaceholder.typicode.com',
      extraHTTPHeaders: { Accept: 'application/json' },
    },
  },
],
});