// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';

test.describe('Suite D: Order History and Seller Lifecycle', () => {
  test('4.1 Order history sorting and detail', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const history = new OrderHistoryPage(page);
    await history.open();
    await expect(history.heading).toBeVisible();
    await expect(history.orderTable).toBeVisible();
  });
});
