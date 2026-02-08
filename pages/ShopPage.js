// @ts-check

export class ShopPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('.card');
    this.cardTitle = '.card-title a';
    this.addToCartButton = 'button.btn-info';
    this.checkoutButton = page.locator('a[class*="btn-primary"]');
  }

  async waitForProducts(timeout = 60000) {
    await this.page.locator('.card-title a').first().waitFor({ state: 'visible', timeout });
  }

  async addProductToCart(productName) {
    const cardCount = await this.productCards.count();

    for (let i = 0; i < cardCount; i++) {
      const title = await this.productCards.nth(i).locator(this.cardTitle).textContent();
      if (title && title.toLowerCase().includes(productName.toLowerCase())) {
        await this.productCards.nth(i).locator(this.addToCartButton).click();
        return true;
      }
    }
    return false;
  }

  async goToCart() {
    await this.checkoutButton.click();
  }
}
