# Add Two "Hammer" Products - Test Plan

## Executive Summary

This document contains a comprehensive test plan for verifying the behavior of adding two units of a Hammer product from the product listing into the shopping cart on the Toolshop demo site. It covers the happy path, alternate flows (add from listing vs product detail), boundary and negative cases, and persistence/cleanup checks. The plan is written for manual or automated execution using Playwright.

## Application / Page Under Test

- Application: Practice Software Testing - Toolshop (demo)
- Typical entry URL: https://practicesoftwaretesting.com/
- Area: Product listing (search/category results) and shopping cart

## Assumptions (Starting State)

- Tester starts from a fresh browser state (no prior session or cart items).
- Tests may be run as an anonymous user (not signed in) unless otherwise specified.
- The product listing contains at least one Hammer product (named or labelled with "Hammer").
- Network connectivity is stable and the test environment serves deterministic content.

## Test Data

- Search term: `Hammer`
- Product name(s): any product listing with the word "Hammer" (e.g., "Thor Hammer").
- Quantity to add: `2`

## Success Criteria

- After adding two units of the Hammer product, the cart displays quantity `2` for that product and the cart quantity/count UI shows the correct aggregated number.
- Prices and subtotals update correctly when quantity changes (if price is shown).
- Cart persists the added items across a page refresh (if persistence is expected).

## Failure Conditions

- Cart quantity does not increase to 2 after the steps are followed exactly.
- Incorrect product added (different product) or missing product name in cart.
- UI displays errors or crashes during the scenario.

---

## Scenarios

### Scenario 1 — Happy Path: Add Two Hammers From Product Listing

Assumption: Starting with empty cart on homepage.

Steps:
1. Navigate to the homepage (`https://practicesoftwaretesting.com/`).
2. Verify the homepage title loads (e.g., contains "Toolshop").
3. Locate the site search input or product list filter and search for `Hammer`.
4. Wait for search results or listing to render and confirm at least one result contains "Hammer" in the name or alt text.
5. From the product listing, if a quantity control is present, set quantity to `2`; otherwise, for each of two iterations click the listing's `Add to cart` (or equivalent) control for the Hammer product.
6. Open or view the cart (click cart icon / cart link).

Expected Results:
- The cart shows the Hammer product with quantity `2`.
- The cart's overall item count indicator (if present) shows `2` or the correct aggregated total.
- Subtotal reflects price * 2 (if price is shown and stable).

Success Criteria:
- Quantity in cart equals `2` and product name matches the selected Hammer.

Failure Conditions:
- Quantity shows `1` or a value other than `2`.
- Different product appears in cart or product missing.

Notes:
- If the listing uses a quick-add flow (no quantity control), repeat the add action twice and verify the summed quantity.

---

### Scenario 2 — Add Two Hammers From Product Detail Page

Assumption: Product detail page contains quantity selector or single add control.

Steps:
1. From the homepage, search or navigate to the Hammer product details page by clicking the product in the listing.
2. On the product detail page, verify product title contains "Hammer" and page fully loads.
3. If a quantity selector exists, set quantity to `2` and click `Add to cart` once; otherwise click `Add to cart` twice.
4. Navigate to the cart and validate the Hammer product quantity.

Expected Results:
- Cart shows Hammer quantity `2` and correct product name.

Success Criteria:
- Product and quantity match the request (2 units).

Failure Conditions:
- Quantity incorrect, missing product, or inconsistent price calculations.

---

### Scenario 3 — Edge Case: Insufficient Stock / Max Quantity Enforcement

Assumption: The product may be limited by stock or a max-per-order constraint.

Steps:
1. Locate the Hammer product on product detail or listing.
2. Attempt to set a quantity higher than a typical small limit (e.g., `999`), or increment until the UI prevents further increases.
3. Observe validation or error messages after attempting to add the requested quantity.

Expected Results:
- UI shows helpful validation (e.g., "only X items in stock" or disables increase control).
- The cart only contains the allowed number of items.

Success Criteria:
- The system gracefully handles requests exceeding stock limits and communicates limits.

Failure Conditions:
- System accepts an invalid quantity causing incorrect inventory state or server errors.

---

### Scenario 4 — Negative: Add With Invalid Quantity Input

Steps:
1. On product detail page, try entering invalid quantity values (e.g., `0`, `-1`, `abc`, `1.5`).
2. Attempt to add the product with the invalid quantity.

Expected Results:
- The UI prevents the invalid input or shows a validation error.
- Cart remains unchanged after invalid attempts.

Success Criteria:
- Validation prevents invalid quantities from being added.

Failure Conditions:
- Invalid values accepted resulting in unexpected cart contents.

---

### Scenario 5 — Persistence: Cart Maintains Items After Refresh

Assumption: The site supports session/cart persistence for unauthenticated users (or document the expected behavior).

Steps:
1. Add two Hammer products to the cart (use Scenario 1 or 2).
2. Refresh the page or navigate away and return to the cart.

Expected Results:
- Cart still contains the two Hammer items after refresh.

Success Criteria:
- Cart state persists for the duration expected by the application.

Failure Conditions:
- Cart is emptied after refresh when persistence is expected.

---

### Scenario 6 — Cart Update & Removal

Steps:
1. Add two Hammer products to the cart.
2. In the cart, change the quantity from `2` to `1` and verify UI updates.
3. Remove the Hammer product from the cart.

Expected Results:
- Quantity updates reflect immediately and prices recalculate correctly.
- After removal, product is no longer in the cart and cart count updates to reflect zero items.

Success Criteria:
- Cart behaves consistently and updates UI immediately.

Failure Conditions:
- Quantity change is not saved, or remove action fails silently.

---

## Test Execution Notes

- Each scenario is independent; ensure the cart is emptied before running the next scenario.
- If running in a CI or automation environment, prefer using a clean browser context for each scenario (no saved `storageState`).
- If the site requires authentication for cart persistence, add an authentication step or use an authenticated seed state.

## Cleanup

- Remove items from cart, or clear browser storage to return to an empty start state.
- If tests created accounts or test data, delete or revert that data per environment policies.

## Reporting

- Log steps and attach screenshots for failures.
- Capture network and console logs where possible for intermittent issues.

---

## Attachments / Automation Hints

- Playwright selectors that may be present in this project (examples from existing tests):
  - Search input: `data-testid="search-query"`
  - Search submit: `data-testid="search-submit"`
  - Product image alt text: check `alt` attribute for product name (e.g., `Thor Hammer`)
  - Add to cart: `data-testid="add-to-cart"`
  - Cart quantity: `data-testid="cart-quantity"`

If you want, I can convert Scenario 1 into a Playwright test file and add it under `tests/ui-tests/` next.  


---

*End of Test Plan*
