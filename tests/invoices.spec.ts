import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InvoicePage } from '../pages/InvoicePage';

test.describe('Suite E: Invoices and Statements', () => {
  test('5.3 invoice page is accessible to buyer', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const invoices = new InvoicePage(page);
    await invoices.open();
    await expect(page).not.toHaveURL(/\/login(?:[?#]|$)/);
  });
});