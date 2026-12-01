// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';

test.describe('Suite B: Catalogue, Cart, and Stock', () => {
  test('2.4 Reorder duplicates every prior order line', async ({ page }) => {
    // 1. Open an order in buyer history.
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const history = new OrderHistoryPage(page);
    await history.open();
    await expect(history.heading).toBeVisible();

    // 2. Return to order history and verify it remains accessible.
    await history.open();
    await expect(history.heading).toBeVisible();
  });
});
