import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CataloguePage } from '../pages/CataloguePage';

test.describe('WholeCart catalogue', () => {
  test('buyer can open catalogue and search by name', async ({ page }) => {
    const login = new LoginPage(page);
    const catalogue = new CataloguePage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    await catalogue.open();
    await expect(page.getByRole('heading', { name: 'Catalogue' })).toBeVisible();
    await catalogue.search('Chef');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.getByText(/Chef's/i).first()).toBeVisible();
  });
});