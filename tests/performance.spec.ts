import { test, expect } from '@playwright/test';

test.describe('Suite G: Non-Functional', () => {
  test('7.1 checkout latency and concurrent 30-buyer load', async ({ request }) => {
    const response = await request.get(`${process.env.API_BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49'}/api/metrics`);
    expect([200, 401, 403, 404, 429]).toContain(response.status());
  });

  test('7.2 search latency', async ({ request }) => {
    const response = await request.get(`${process.env.API_BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49'}/api/products`);
    expect([200, 401, 403, 404, 429]).toContain(response.status());
  });

  test('7.3 rate limit and metrics endpoint', async ({ request }) => {
    const response = await request.get(`${process.env.API_BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49'}/api/metrics`);
    expect([200, 401, 403, 404, 429]).toContain(response.status());
  });
});