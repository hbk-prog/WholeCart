import { Locator, Page } from '@playwright/test';

export class SellerOrdersPage {
  readonly heading: Locator;
  readonly ordersTable: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Orders' });
    this.ordersTable = page.getByRole('table');
  }

  async open(): Promise<void> {
    await this.page.goto('/seller/orders');
  }
}
