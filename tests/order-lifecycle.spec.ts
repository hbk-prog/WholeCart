import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';
import { SellerOrdersPage } from '../pages/SellerOrdersPage';

test.describe('Suite D: Order Lifecycle', () => {
  test('4.2 buyer can open order history', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const history = new OrderHistoryPage(page);
    await history.open();
    await expect(history.heading).toBeVisible();
  });

  test('4.3-4.5 seller order lifecycle page is accessible', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('seller1', process.env.TEST_PASSWORD ?? 'Test@123');
    const seller = new SellerOrdersPage(page);
    await seller.open();
    await expect(seller.heading).toBeVisible();
  });
});