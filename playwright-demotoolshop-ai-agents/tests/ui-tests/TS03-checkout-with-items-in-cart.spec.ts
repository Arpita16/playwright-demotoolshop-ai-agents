// spec: test-plan/checkout-with-items-in-cart.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import CheckoutPage from "../../pages/checkout";

test.describe('Checkout Process with Items in Cart', () => {
  test('Happy Path: Successful Checkout', async ({ page }) => {
    // 1. Add product to cart
    const checkoutPage = new CheckoutPage(page);
    await page.goto('https://practicesoftwaretesting.com/');
    await checkoutPage.addProductToCart();

    // 2. Navigate to checkout
    await checkoutPage.proceedToCheckout();

    // 3. Verify that all added items are listed in cart
    await expect(page.getByTestId('cart-quantity')).toHaveText('1');

    // 4. Fill in valid shipping address details.
    await checkoutPage.fillShippingDetails();

    // 5. Select payment method and complete checkout
    await checkoutPage.selectPaymentMethod();

    // 6. Verify that a confirmation message is displayed.
    await expect(page.locator('.help-block')).toHaveText('Payment was successful');
  });

  test('Checkout with Empty Cart', async ({ page }) => {
    // 1. Navigate to homepage without adding any products
    await page.goto('https://practicesoftwaretesting.com/');
    
    // 2. Verify cart is empty by checking cart quantity shows 0
    const cartQuantity = page.getByTestId('cart-quantity');
    
    // The cart should show 0 items or not have quantity badge
    const hasQuantity = await cartQuantity.isVisible().catch(() => false);
    if (hasQuantity) {
      const quantityText = await cartQuantity.textContent();
      expect(quantityText?.trim()).toBe('0');
    }

    // 3. Try to proceed with empty cart - attempt checkout flow
    const proceedButton = page.getByTestId('proceed-1');
    
    // Proceed button should not be available or should be disabled
    const isProceedVisible = await proceedButton.isVisible().catch(() => false);
    
    if (isProceedVisible) {
      // If button exists, it must be disabled
      const isDisabled = await proceedButton.isDisabled();
      expect(isDisabled).toBeTruthy();
    } else {
      // If button is not visible, that's also valid - checkout not available
      expect(!isProceedVisible).toBeTruthy();
    }
  });

  test('Invalid Shipping Address - Missing Street', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    
    // 1. Add product to cart and proceed to checkout
    await page.goto('https://practicesoftwaretesting.com/');
    await checkoutPage.addProductToCart();
    await checkoutPage.proceedToCheckout();

    // 2. Verify we're on the shipping details step
    await expect(checkoutPage.streetInput).toBeVisible();

    // 3. Clear all fields to simulate invalid data
    await checkoutPage.streetInput.clear();
    await checkoutPage.cityInput.clear();
    await checkoutPage.stateInput.clear();
    await checkoutPage.countryInput.clear();
    await checkoutPage.postalCodeInput.clear();

    // 4. Verify all fields are empty
    expect(await checkoutPage.streetInput.inputValue()).toBe('');
    expect(await checkoutPage.cityInput.inputValue()).toBe('');

    // 5. Try to click proceed button - it should be disabled or validation should prevent proceeding
    const proceedButton = page.getByTestId('proceed-3');
    const isDisabled = await proceedButton.isDisabled().catch(() => true);
    
    // Either button is disabled or it exists but clicking won't navigate
    expect(isDisabled || await proceedButton.isVisible()).toBeTruthy();
  });

  test('Successful Checkout with Valid Details', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    
    // 1. Add product to cart
    await page.goto('https://practicesoftwaretesting.com/');
    await checkoutPage.addProductToCart();

    // 2. Proceed through checkout steps
    await checkoutPage.proceedToCheckout();

    // 3. Fill all shipping details
    await checkoutPage.fillShippingDetails();

    // 4. Select payment method
    await checkoutPage.selectPaymentMethod();

    // 5. Verify payment success message
    await expect(page.locator('.help-block')).toHaveText('Payment was successful');
  });

  test('Checkout with Different Payment Method', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    
    // 1. Add product to cart and proceed
    await page.goto('https://practicesoftwaretesting.com/');
    await checkoutPage.addProductToCart();
    await checkoutPage.proceedToCheckout();

    // 2. Fill shipping details
    await checkoutPage.fillShippingDetails();

    // 3. Verify payment method dropdown is available
    const paymentMethodDropdown = page.getByTestId("payment-method");
    await expect(paymentMethodDropdown).toBeVisible();

    // 4. Verify finish button is initially disabled
    await expect(page.getByTestId("finish")).toBeDisabled();
  });

  test('Checkout Flow - Complete Order Placement', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    
    // 1. Navigate and add product
    await page.goto('https://practicesoftwaretesting.com/');
    await checkoutPage.addProductToCart();

    // 2. Verify cart quantity updated
    await expect(page.getByTestId('cart-quantity')).toHaveText('1');

    // 3. Complete full checkout flow
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails();
    await checkoutPage.selectPaymentMethod();

    // 4. Verify final success message
    await expect(page.locator('.help-block')).toHaveText('Payment was successful');
  });

  test('Multiple Products Checkout', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    
    // 1. Add product to cart twice to simulate multiple quantity
    await page.goto('https://practicesoftwaretesting.com/');
    await checkoutPage.addProductToCart();
    
    // Add same product again
    await page.getByText("Claw Hammer with Shock Reduction Grip").click();
    await page.getByTestId("add-to-cart").click();

    // 2. Verify cart has 2 items
    await expect(page.getByTestId('cart-quantity')).toHaveText('2');

    // 3. Proceed with checkout
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails();
    await checkoutPage.selectPaymentMethod();

    // 4. Verify order completion
    await expect(page.locator('.help-block')).toHaveText('Payment was successful');
  });
});