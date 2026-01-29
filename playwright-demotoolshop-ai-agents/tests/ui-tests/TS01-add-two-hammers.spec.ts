// spec: test-plan/add-two-hammers.md
// generated: from plan Scenario 1 — Happy Path: Add Two Hammers From Product Listing
// spec: test-plan/add-two-hammers.md
// generated: from plan Scenario 1 — Happy Path: Add Two Hammers From Product Listing

import { test, expect } from '@playwright/test';

test.describe('Add Two "Hammer" Products - Test Plan', () => {
  test('Add Two Hammers From Product Listing', async ({ page }) => {
    // 1. Navigate to the homepage (`https://practicesoftwaretesting.com/`).
    await page.goto('https://practicesoftwaretesting.com/');
    await page.waitForLoadState('networkidle');

    // 2. Verify the homepage title loads (e.g., contains "Toolshop").
    await expect(page).toHaveTitle(/Toolshop/);

    // 3. Locate the site search input or product list filter and search for `Hammer`.
    await page.getByTestId('search-query').fill('Hammer');
    await page.getByTestId('search-submit').click();
    await page.waitForLoadState('networkidle');

    // 4. Wait for search results or listing to render and confirm at least one result contains "Hammer" in the name or alt text.
    await expect(page.getByAltText('Thor Hammer')).toBeVisible();

    // 5. From the product listing, open product detail then add to cart twice.
    await page.getByAltText('Thor Hammer').click();
    await page.waitForLoadState('networkidle');
    // Click Add to cart twice (quick-add or to increment quantity)
    await page.getByTestId('add-to-cart').click();
    await page.getByTestId('add-to-cart').click();

    // 6. Open or view the cart and validate the Hammer product quantity is `2`.
    await expect(page.getByTestId('cart-quantity')).toHaveText('2');
});
});
