// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ShopPage } from '../pages/ShopPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

test.describe('E-Commerce Cart Flow', () => {
  test('Login, add iPhone to cart, and verify checkout', async ({ page }) => {
    // Set longer timeout for the test
    test.setTimeout(120000);

    // Initialize page objects
    const loginPage = new LoginPage(page);
    const shopPage = new ShopPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.navigate();
    await loginPage.login('rahulshettyacademy', 'Learning@830$3mK2');

    // Add iPhone to cart
    await shopPage.waitForProducts();
    await shopPage.addProductToCart('iphone');
    await shopPage.goToCart();

    // Verify cart and proceed to checkout
    await cartPage.waitForCart();
    await cartPage.verifyProductInCart('iphone');
    await cartPage.proceedToCheckout();

    // Complete checkout
    await checkoutPage.waitForCheckoutForm();
    await checkoutPage.selectCountry('India');
    await checkoutPage.agreeToTerms();
    await checkoutPage.completePurchase();

    // Verify success
    const successMessage = await checkoutPage.getSuccessMessage();
    console.log('SUCCESS MESSAGE:', successMessage);
    await checkoutPage.verifyOrderSuccess();
  });
});
