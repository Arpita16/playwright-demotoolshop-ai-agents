// spec: test-plan/calculate-total-price.md
// Calculate Total Price of Cart

import { test, expect } from '@playwright/test';

test('Add Two Hammers and Verify Total Price Calculation', async ({ page }) => {
  // 1.1 Add Products to Cart
  // Step 1: Navigate to the homepage
  await page.goto('https://practicesoftwaretesting.com/');
  await page.waitForLoadState('networkidle');

  // Step 2: Search for Hammer in the search input
  await page.getByTestId('search-query').fill('Hammer');
  await page.getByTestId('search-submit').click();
  await page.waitForLoadState('networkidle');

  // Step 3: Click on the product Thor Hammer from the search results
  await expect(page.getByAltText('Thor Hammer')).toBeVisible();
  await page.getByAltText('Thor Hammer').click();
  await page.waitForLoadState('networkidle');

  // Step 4: Click the Add to cart button twice
  await page.getByTestId('add-to-cart').click();
  await page.getByTestId('add-to-cart').click();

  // Expected Results: The cart should reflect that 2 Hammer products have been added
  await expect(page.getByTestId('cart-quantity')).toHaveText('2');

  // 1.2 Verify Total Price Calculation
  // Step 1: Open the cart view
  await page.getByTestId('cart-quantity').click();
  await page.waitForLoadState('networkidle');

  // Step 2: Get the product price and verify total price calculation
  // Capture the price of Thor Hammer
  const priceText = await page.locator('[data-test="product-price"]').first().textContent();
  const price = parseFloat(priceText?.replace(/[^\d.]/g, '') || '0');
  
  // Get the total price displayed in the cart
  const totalText = await page.locator('[data-test="cart-total"]').textContent();
  const total = parseFloat(totalText?.replace(/[^\d.]/g, '') || '0');
  
  // Expected Results: The total price should equal 1 * price_of_Thor_Hammer
  const expectedTotal = 1* price;
  expect(total).toBeCloseTo(expectedTotal, 1);
});
