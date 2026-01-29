import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    
    // Navigate to the homepage
    await page.goto('https://practicesoftwaretesting.com/');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveTitle(/Toolshop/);
    await page.getByText('Home').click();
    // Search for Thor Hammer
    await page.getByTestId('search-query').fill('Thor Hammer');
    await page.getByTestId('search-submit').click();

    // Wait for search results and verify product
    await page.waitForLoadState('networkidle');
    await expect(page.getByAltText('Thor Hammer')).toBeVisible();

    //** Open product details and add to cart
    //await page.getByAltText('Thor Hammer').click();
    //await page.waitForLoadState('networkidle');
    //await page.getByTestId('add-to-cart').click();

    // Verify cart quantity is 1
    //await expect(page.getByTestId('cart-quantity')).toHaveText('1');
  });
});
