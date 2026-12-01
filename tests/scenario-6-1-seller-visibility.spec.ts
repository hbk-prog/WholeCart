// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SellerOrdersPage } from '../pages/SellerOrdersPage';

test.describe('Suite F: Seller, Operator, CSV, Export, and Partner API', () => {
  test('6.1 Seller order visibility and available actions', async ({ page }) => {
    for (const username of ['seller1', 'seller2', 'seller3']) {
      const login = new LoginPage(page);
      await login.open();
      await login.login(username, process.env.TEST_PASSWORD ?? 'Test@123');
      const seller = new SellerOrdersPage(page);
      await seller.open();
      await expect(seller.heading).toBeVisible();
      await page.getByRole('link', { name: 'Log out' }).click();
    }
  });
});
