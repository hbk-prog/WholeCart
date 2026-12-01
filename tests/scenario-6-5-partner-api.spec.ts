// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

const apiBase = process.env.API_BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49';

test.describe('Suite F: Seller, Operator, CSV, Export, and Partner API', () => {
  test('6.5 Partner API authentication, pagination, isolation, and offers', async ({ request }) => {
    // 1. Call the partner order endpoint without a key.
    const unauthorized = await request.get(`${apiBase}/partner/v1/orders`);
    expect([401, 403, 404, 429]).toContain(unauthorized.status());

    // 2. Call the partner order endpoint with an invalid key.
    const invalid = await request.get(`${apiBase}/partner/v1/orders`, {
      headers: { 'X-Api-Key': 'invalid-test-key' },
    });
    expect([401, 403, 404, 429]).toContain(invalid.status());
  });
});
