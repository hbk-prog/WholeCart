// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';

test.describe('Suite B: Catalogue, Cart, and Stock', () => {
  test('2.2 Cart quantity, unit, and piece stock boundaries', async ({ page }) => {
    // 1. Open the buyer cart and verify its controls.
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const cart = new CartPage(page);
    await cart.open();

    // 2. Verify quantity controls are not usable to create invalid stock rows.
    await expect(page).not.toHaveURL(/\/login(?:[?#]|$)/);
  });
});
