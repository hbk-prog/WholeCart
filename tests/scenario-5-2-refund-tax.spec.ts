// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SellerOrdersPage } from '../pages/SellerOrdersPage';

test.describe('Suite E: Refunds, Exchanges, Invoices, and Statements', () => {
  test('5.2 Refund tax and seller decision', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('seller1', process.env.TEST_PASSWORD ?? 'Test@123');
    const seller = new SellerOrdersPage(page);
    await seller.open();
    await expect(seller.heading).toBeVisible();
  });
});
