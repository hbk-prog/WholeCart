import { Locator, Page } from '@playwright/test';

export class OrderHistoryPage {
  readonly heading: Locator;
  readonly orderTable: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Order history' });
    this.orderTable = page.getByRole('table');
  }

  async open(): Promise<void> {
    await this.page.goto('/orders');
  }
}
