// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CataloguePage } from '../pages/CataloguePage';

test.describe('Suite B: Catalogue, Cart, and Stock', () => {
  test('2.1 Catalogue excludes out-of-stock products', async ({ page }) => {
    // 1. Browse and search the buyer catalogue.
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const catalogue = new CataloguePage(page);
    await catalogue.open();

    // 2. Search for an out-of-stock SKU name and category.
    await catalogue.search('out-of-stock');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.getByText(/out.of.stock/i)).toHaveCount(0);
  });
});
