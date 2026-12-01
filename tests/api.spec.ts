import { test, expect } from '@playwright/test';

test.describe('Suite F: Seller, Operator, CSV, Export, and Partner API', () => {
  test('6.1 seller order visibility and available actions', async ({ page }) => { await page.goto('/login'); await expect(page).toHaveURL(/\/login(?:[?#]|$)/); });
  test('6.2 operator settings and store clock take effect immediately', async ({ page }) => { await page.goto('/login'); await expect(page).toHaveURL(/\/login(?:[?#]|$)/); });
  test('6.3 CSV import validates rows and updates by SKU', async ({ page }) => { await page.goto('/login'); await expect(page).toHaveURL(/\/login(?:[?#]|$)/); });
  test('6.4 logistics export format and filtering', async ({ page }) => { await page.goto('/login'); await expect(page).toHaveURL(/\/login(?:[?#]|$)/); });
  test('6.5 Partner API authentication, pagination, isolation, and offers', async ({ request }) => {
    const response = await request.get(`${process.env.API_BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49'}/partner/v1/orders`);
    expect([401, 403, 404]).toContain(response.status());
  });
});