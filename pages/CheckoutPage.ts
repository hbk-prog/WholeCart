import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly heading: Locator;
  readonly checkoutButton: Locator;
  readonly deliverySlotRadios: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Checkout' });
    this.checkoutButton = page.getByRole('button', { name: /place order|checkout|submit/i });
    this.deliverySlotRadios = page.getByRole('radio');
  }

  async open(): Promise<void> {
    await this.page.goto('/checkout');
  }
}
