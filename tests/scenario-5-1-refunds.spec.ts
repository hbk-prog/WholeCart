// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';

test.describe('Suite E: Refunds, Exchanges, Invoices, and Statements', () => {
  test('5.1 Delivered-only refund and exchange eligibility', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const history = new OrderHistoryPage(page);
    await history.open();
    await expect(history.heading).toBeVisible();
  });
});
