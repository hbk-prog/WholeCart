import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';

test.describe('Suite D: Order History', () => {
  test('4.1 order history page is accessible', async ({ page }) => {
    const login = new LoginPage(page);
    const history = new OrderHistoryPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    await history.open();
    await expect(history.heading).toBeVisible();
  });
});