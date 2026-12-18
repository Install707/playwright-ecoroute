import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['html'], ['list']],
  use: {
    baseURL: process.env.BASE_URL || 'https://ecorouteai.com',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.ts/ },
    {
      name: 'logged-out',
      testMatch: /[\\/]e2e[\\/]auth[\\/].*\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'logged-in',
      testMatch: /[\\/]e2e[\\/](routes|booking-or-trips|profile-or-settings)[\\/].*\.spec\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
    },
  ],
});