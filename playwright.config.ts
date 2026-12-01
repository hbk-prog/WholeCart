import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [['html', { outputFolder: 'reports/playwright' }], ['list']],
  use: {
    baseURL: `${(process.env.BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49').replace(/\/$/, '')}/`,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
});