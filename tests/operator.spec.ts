import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OperatorSettingsPage } from '../pages/OperatorSettingsPage';
import { SellerOrdersPage } from '../pages/SellerOrdersPage';

test.describe('Suite F: Seller and Operator', () => {
  test('6.1 seller order page is accessible', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('seller1', process.env.TEST_PASSWORD ?? 'Test@123');
    const seller = new SellerOrdersPage(page);
    await seller.open();
    await expect(seller.heading).toBeVisible();
  });

  test('6.2 operator settings page exposes its controls', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('operator', process.env.TEST_PASSWORD ?? 'Test@123');
    const settings = new OperatorSettingsPage(page);
    await settings.open();
    await expect(settings.heading).toBeVisible();
    await expect(settings.cutOffTime).toBeVisible();
    await expect(settings.saveButton).toBeVisible();
  });
});