import { Page, Locator } from '@playwright/test';

export class CheckoutCompletePage {
  readonly title: Locator;
  readonly completeHeader: Locator;
  readonly completeImage: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.completeHeader = page.getByTestId('complete-header');
    this.completeImage = page.getByTestId('pony-express');
  }
}
