import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { StatementPage } from '../pages/StatementPage';

test.describe('Suite E: Statements', () => {
  test('5.4 monthly statement page is accessible to buyer', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const statement = new StatementPage(page);
    await statement.open();
    await expect(page).not.toHaveURL(/\/login(?:[?#]|$)/);
  });
});