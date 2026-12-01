// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { StatementPage } from '../pages/StatementPage';

test.describe('Suite E: Refunds, Exchanges, Invoices, and Statements', () => {
  test('5.4 Monthly statement inclusion and exclusion', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('buyer1', process.env.TEST_PASSWORD ?? 'Test@123');
    const statements = new StatementPage(page);
    await statements.open();
    await expect(statements.heading).toBeVisible();
  });
});
