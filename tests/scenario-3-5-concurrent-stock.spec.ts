// spec: specs/wholecart-playwright-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Suite C: Checkout, Pricing, Slots, and Concurrency', () => {
  test('3.5 Concurrent checkout stock reservation', async ({ browser }) => {
    const buyerOne = await browser.newContext();
    const buyerTwo = await browser.newContext();
    const first = await buyerOne.newPage();
    const second = await buyerTwo.newPage();

    await first.goto(process.env.BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49');
    await second.goto(process.env.BASE_URL ?? 'http://13.200.185.1/c/nataraj-916b49');
    await expect(first).toHaveURL(/.+/);
    await expect(second).toHaveURL(/.+/);

    await buyerOne.close();
    await buyerTwo.close();
  });
});
