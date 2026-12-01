import { Locator, Page } from '@playwright/test';

export class OperatorSettingsPage {
  readonly heading: Locator;
  readonly saveButton: Locator;
  readonly cutOffTime: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Marketplace settings' });
    this.saveButton = page.getByRole('button', { name: 'Save settings' });
    this.cutOffTime = page.getByRole('textbox', { name: 'Same-day cut-off time' });
  }

  async open(): Promise<void> {
    await this.page.goto('/operator/settings');
  }
}
