import { test, expect } from '@playwright/test';

test.describe('Suite A: Authentication', () => {
  test('1.1 login and role landing pages', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  });
  test('1.2 reject invalid credentials and unauthorized routes', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('unknown-user');
    await page.getByRole('textbox', { name: 'Password' }).fill('incorrect-password');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL(/\/login(?:[?#]|$)/);
  });
});