# Test Plan - Calculate Total Price of Cart

## Application Overview
The application allows users to add products to their cart and view the total price of the items added. This test plan focuses on verifying the total price calculation functionality in the cart.

## Test Scenarios

### 1. Calculate Total Price of Cart

#### 1.1 Add Products to Cart
**Steps:**
1. Navigate to the homepage (`https://practicesoftwaretesting.com/`).
2. Search for `Hammer` in the search input.
3. Click on the product `Thor Hammer` from the search results.
4. Click the `Add to cart` button twice.

**Expected Results:**
- The cart should reflect that `2` Hammer products have been added.

#### 1.2 Verify Total Price Calculation
**Steps:**
1. Open the cart view.
2. Verify that the total price displayed is correct based on the price of `Thor Hammer` multiplied by `2`.

**Expected Results:**
- The total price should equal `2 * price_of_Thor_Hammer`.

### Assumptions
- The price of `Thor Hammer` is known and fixed.
- The cart is empty before starting the test.

### Success Criteria
- The total price displayed in the cart matches the expected total price based on the quantity of products added.

### Failure Conditions
- If the total price does not match the expected value, the test should fail and log the discrepancy.

---