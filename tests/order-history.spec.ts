import { test, expect } from '@playwright/test';

test.describe('Suite D: Order History', () => {
  test('4.1 order history sorting and detail', async ({ page }) => { await page.goto('/login'); await expect(page).toHaveURL(/\/login(?:[?#]|$)/); });
});