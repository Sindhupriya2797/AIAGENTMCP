// @ts-check
import { expect } from '@playwright/test';

export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.countryInput = page.locator('#country');
    this.termsCheckbox = page.locator('label[for="checkbox2"]');
    this.purchaseButton = page.getByRole('button', { name: /Purchase/i });
    this.successAlert = page.locator('.alert');
  }

  async waitForCheckoutForm(timeout = 15000) {
    await this.countryInput.waitFor({ state: 'visible', timeout });
  }

  async selectCountry(country) {
    await this.countryInput.pressSequentially(country.substring(0, 3), { delay: 200 });
    await this.page.waitForTimeout(1500);
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
  }

  async agreeToTerms() {
    await this.termsCheckbox.waitFor({ state: 'visible', timeout: 15000 });
    await this.termsCheckbox.click();
  }

  async completePurchase() {
    await this.purchaseButton.click();
  }

  async getSuccessMessage() {
    await this.successAlert.waitFor({ state: 'visible', timeout: 15000 });
    return await this.successAlert.textContent();
  }

  async verifyOrderSuccess() {
    await expect(this.successAlert).toContainText(/success|thank/i);
  }
}
