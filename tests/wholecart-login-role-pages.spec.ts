// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Suite A: Authentication and Role Isolation', () => {
  test('1.1 Login and role landing pages', async ({ page }) => {
    // 1. Start from /login with a logged-out context.
    const login = new LoginPage(page);
    await login.open();
    await expect(login.username).toBeVisible();
    await expect(login.password).toBeVisible();
    await expect(login.submitButton).toBeVisible();

    // 2. Log in with each valid account and verify role isolation.
    const password = process.env.TEST_PASSWORD ?? 'Test@123';
    const accounts = [
      { username: 'buyer1', landing: /\/catalogue(?:[?#]|$)/ },
      { username: 'buyer2', landing: /\/catalogue(?:[?#]|$)/ },
      { username: 'buyer3', landing: /\/catalogue(?:[?#]|$)/ },
      { username: 'seller1', landing: /\/seller\/orders(?:[?#]|$)/ },
      { username: 'seller2', landing: /\/seller\/orders(?:[?#]|$)/ },
      { username: 'seller3', landing: /\/seller\/orders(?:[?#]|$)/ },
      { username: 'operator', landing: /\/operator\/settings(?:[?#]|$)/ },
    ];

    for (const account of accounts) {
      await login.open();
      await login.login(account.username, password);
      await expect(page).toHaveURL(account.landing);

      // 3. Log out between accounts.
      await page.getByRole('link', { name: 'Log out' }).click();
      await expect(page).toHaveURL(/\/login(?:[?#]|$)/);
    }
  });
});
