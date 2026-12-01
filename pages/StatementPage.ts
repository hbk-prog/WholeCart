import { Locator, Page } from '@playwright/test';

export class StatementPage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: /statement/i });
  }

  async open(): Promise<void> {
    await this.page.goto('/statements');
  }
}
