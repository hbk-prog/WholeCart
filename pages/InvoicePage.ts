import { Locator, Page } from '@playwright/test';

export class InvoicePage {
  readonly heading: Locator;
  readonly invoiceTable: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: /invoice/i });
    this.invoiceTable = page.getByRole('table');
  }

  async open(): Promise<void> {
    await this.page.goto('/invoices');
  }
}
