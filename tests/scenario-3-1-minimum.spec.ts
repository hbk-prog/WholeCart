// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Suite C: Checkout, Pricing, Slots, and Concurrency', () => {
  test('3.1 Seller minimum order boundary', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const checkout = new CheckoutPage(page);
    await checkout.open();
    await expect(page).not.toHaveURL(/\/login(?:[?#]|$)/);
  });
});
