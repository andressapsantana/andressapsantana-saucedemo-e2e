import { Page, Locator } from '@playwright/test';
import { parsePriceToCents } from './InventoryPage';

export class CheckoutOverviewPage {
  readonly title: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly subtotalLabel: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.finishButton = page.getByTestId('finish');
  }

  /** Soma dos preços dos itens listados (em centavos). */
  async sumItemPrices(): Promise<number> {
    const texts = await this.itemPrices.allInnerTexts();
    return texts.reduce((acc, t) => acc + parsePriceToCents(t), 0);
  }

  /** Valor do campo "Item total" (em centavos). */
  async getSubtotal(): Promise<number> {
    return parsePriceToCents(await this.subtotalLabel.innerText());
  }

  async finish() {
    await this.finishButton.click();
  }
}
