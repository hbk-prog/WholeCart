import { test, expect } from '@playwright/test';

test.describe('Seed', () => {
  test('WholeCart login is reachable', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveURL(/\/login(?:[?#]|$)/);
  });
});