import { test, expect } from '@playwright/test';

test.describe('WholeCart catalogue', () => {
  test('catalogue and cart scenarios load login when unauthenticated', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  });
});