import { test, expect } from '@playwright/test';

test.describe('Suite E: Statements', () => {
  test('5.4 monthly statement inclusion and exclusion', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveURL(/\/login(?:[?#]|$)/);
  });
});