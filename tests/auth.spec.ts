import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const password = process.env.TEST_PASSWORD ?? 'Test@123';

test.describe('Suite A: Authentication', () => {
  test('1.1 valid buyers and role users reach their landing pages', async ({ page }) => {
    const login = new LoginPage(page);
    const accounts = [
      { username: 'buyer1', business: 'Spice Route Kitchen', url: /\/catalogue(?:[?#]|$)/ },
      { username: 'buyer2', business: 'Café Dosa Corner', url: /\/catalogue(?:[?#]|$)/ },
      { username: 'buyer3', business: 'शर्मा भोजनालय', url: /\/catalogue(?:[?#]|$)/ },
      { username: 'seller1', business: 'WholeCart Direct', url: /\/seller\/orders(?:[?#]|$)/ },
      { username: 'seller2', business: 'FreshFarm Foods', url: /\/seller\/orders(?:[?#]|$)/ },
      { username: 'seller3', business: 'Coastal Beverages', url: /\/seller\/orders(?:[?#]|$)/ },
      { username: 'operator', business: 'Marketplace Operations', url: /\/operator\/settings(?:[?#]|$)/ },
    ];

    for (const account of accounts) {
      await login.open();
      await login.login(account.username, password);
      await expect(page).toHaveURL(account.url);
      await expect(page.getByText(account.business, { exact: true }).first()).toBeVisible();

      await page.getByRole('link', { name: 'Log out' }).click();
      await expect(page).toHaveURL(/\/login(?:[?#]|$)/);
    }
  });

  test('1.2 invalid credentials remain on login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('unknown-user', 'incorrect-password');
    await expect(page).toHaveURL(/\/login(?:[?#]|$)/);
  });
});