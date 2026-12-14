import { Page, Locator } from '@playwright/test';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export interface Product {
  name: string;
  price: number; // em centavos, evita erro de ponto flutuante
}

export const parsePriceToCents = (text: string): number =>
  Math.round(parseFloat(text.replace(/[^0-9.]/g, '')) * 100);

export class InventoryPage {
  readonly title: Locator;
  readonly appLogo: Locator;
  readonly menuButton: Locator;
  readonly menuPanel: Locator;
  readonly closeMenuButton: Locator;
  readonly sortSelect: Locator;
  readonly items: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.appLogo = page.locator('.app_logo');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.menuPanel = page.locator('.bm-menu-wrap');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.items = page.getByTestId('inventory-item');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async sortBy(option: SortOption) {
    await this.sortSelect.selectOption(option);
  }

  /** Lê nome e preço dos N primeiros produtos na ordem atual da lista. */
  async getFirstProducts(count: number): Promise<Product[]> {
    const products: Product[] = [];
    for (let i = 0; i < count; i++) {
      const item = this.items.nth(i);
      products.push({
        name: (await item.getByTestId('inventory-item-name').innerText()).trim(),
        price: parsePriceToCents(await item.getByTestId('inventory-item-price').innerText()),
      });
    }
    return products;
  }

  async addFirstProducts(count: number) {
    for (let i = 0; i < count; i++) {
      await this.items.nth(i).locator('button[data-test^="add-to-cart"]').click();
    }
  }

  async openCart() {
    await this.cartLink.click();
  }
}
