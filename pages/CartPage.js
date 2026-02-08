// @ts-check
import { expect } from '@playwright/test';

export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartTable = page.locator('table');
    this.cartRows = page.locator('table tbody tr');
    this.checkoutButton = page.getByRole('button', { name: /Checkout/i });
  }

  async waitForCart(timeout = 20000) {
    await this.cartRows.first().waitFor({ state: 'visible', timeout });
  }

  async verifyProductInCart(productName) {
    await expect(this.cartTable).toContainText(new RegExp(productName, 'i'));
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
