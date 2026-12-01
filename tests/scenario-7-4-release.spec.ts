// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Suite G: Non-Functional and Release Evidence', () => {
  test('7.4 Release evidence and cross-browser smoke', async ({ page }) => {
    // 1. Run critical login smoke in the configured browser.
    const login = new LoginPage(page);
    await login.open();
    await expect(login.username).toBeVisible();
    await expect(login.password).toBeVisible();
    await expect(login.submitButton).toBeVisible();
  });
});
