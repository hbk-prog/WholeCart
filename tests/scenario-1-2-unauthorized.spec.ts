// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Suite A: Authentication and Role Isolation', () => {
  test('1.2 Reject invalid credentials and unauthorised routes', async ({ page, context }) => {
    // 1. Submit unknown credentials.
    const login = new LoginPage(page);
    await login.open();
    await login.login('unknown-user', 'incorrect-password');
    await expect(page).toHaveURL(/\/login(?:[?#]|$)/);

    // 2. Open protected seller and operator routes as a buyer.
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    await page.goto('seller/orders');
    await expect(page).not.toHaveURL(/\/seller\/orders(?:[?#]|$)/);
    await page.goto('operator/settings');
    await expect(page).not.toHaveURL(/\/operator\/settings(?:[?#]|$)/);

    // 3. Clear storage and open a protected route directly.
    await context.clearCookies();
    await page.goto('orders');
    await expect(page).toHaveURL(/\/login(?:[?#]|$)/);
  });
});
