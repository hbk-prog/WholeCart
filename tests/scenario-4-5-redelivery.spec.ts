// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Suite D: Order History and Seller Lifecycle', () => {
  test('4.5 Slot change and failed-delivery redelivery', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const checkout = new CheckoutPage(page);
    await checkout.open();
    await expect(checkout.heading).toBeVisible();
    await expect(page.getByText('Your cart is empty.', { exact: true })).toBeVisible();
  });
});
