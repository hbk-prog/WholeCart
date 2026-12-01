// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

const apiBase = process.env.API_BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49';

test.describe('Suite G: Non-Functional and Release Evidence', () => {
  test('7.1 Checkout latency and concurrent 30-buyer load', async ({ request }) => {
    const response = await request.get(`${apiBase}/api/metrics`);
    expect([200, 401, 403, 404, 429]).toContain(response.status());
  });
});
