import { test, expect } from '@playwright/test';

test('recheck: login page renders on WholeCart', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
});