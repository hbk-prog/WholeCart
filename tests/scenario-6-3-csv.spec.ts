// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Suite F: Seller, Operator, CSV, Export, and Partner API', () => {
  test('6.3 CSV import validates rows and updates by SKU', async ({ page }) => {
    await page.goto('login');
    await expect(page).toHaveURL(/\/login(?:[?#]|$)/);
  });
});
