import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/ui-tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 1,
  reporter: [['html', { outputFolder: './test-results' }], ['list']],
  use: {
    baseURL: "https://practicesoftwaretesting.com",
    testIdAttribute: "data-test",
    trace: 'on',
  },
  projects: [
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: '.auth/customer01.json' },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: '.auth/customer01.json' },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: '.auth/customer01.json' },
      dependencies: ['setup'],
    },
  ],
});
