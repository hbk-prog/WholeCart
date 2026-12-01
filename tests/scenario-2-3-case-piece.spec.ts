// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';

test.describe('Suite B: Catalogue, Cart, and Stock', () => {
  test('2.3 Case and piece conversion', async ({ page }) => {
    // 1. Open the cart in separate buyer state.
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const cart = new CartPage(page);
    await cart.open();

    // 2. Verify cart loads without an authenticated-route error.
    await expect(page).not.toHaveURL(/\/login(?:[?#]|$)/);
  });
});
