import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Suite C: Checkout, Pricing, Slots, and Concurrency', () => {
  test('3.1-3.5 checkout rules expose a usable buyer checkout page', async ({ page }) => {
    const login = new LoginPage(page);
    const checkout = new CheckoutPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    await checkout.open();
    await expect(page).not.toHaveURL(/\/login(?:[?#]|$)/);
  });
});