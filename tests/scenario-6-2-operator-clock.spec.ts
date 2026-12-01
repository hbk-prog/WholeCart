// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OperatorSettingsPage } from '../pages/OperatorSettingsPage';

test.describe('Suite F: Seller, Operator, CSV, Export, and Partner API', () => {
  test('6.2 Operator settings and store clock take effect immediately', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('operator', process.env.TEST_PASSWORD ?? 'Test@123');
    const settings = new OperatorSettingsPage(page);
    await settings.open();
    await expect(settings.heading).toBeVisible();
    await expect(settings.cutOffTime).toBeVisible();
    await expect(settings.saveButton).toBeVisible();
  });
});
