import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly checkoutButton: Locator;
  readonly quantitySelects: Locator;

  constructor(private readonly page: Page) {
    this.checkoutButton = page.getByRole('button', { name: /checkout/i });
    this.quantitySelects = page.getByRole('combobox');
  }

  async open(): Promise<void> {
    await this.page.goto('/cart');
  }
}
