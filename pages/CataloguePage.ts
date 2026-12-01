import { Page, Locator } from '@playwright/test';

export class CataloguePage {
  readonly searchInput: Locator;
  readonly catalogueItems: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByRole('textbox', { name: 'Search name or SKU' });
    this.catalogueItems = page.getByRole('article');
  }

  async open(): Promise<void> {
    await this.page.goto('catalogue');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }
}
