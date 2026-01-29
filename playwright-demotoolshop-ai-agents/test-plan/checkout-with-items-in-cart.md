# Checkout Process with Items in Cart – Test Plan

## Executive Summary

This test plan covers the end-to-end checkout flow for a user with items already in their cart in the Demo Tool Shop application. The plan ensures that the checkout process is robust, user-friendly, and handles both typical and edge-case scenarios. It includes validation of cart contents, user authentication, address and payment entry, order review, and order confirmation.

---

## Test Scenarios

### 1. Happy Path: Successful Checkout

**Assumptions:**  
- User is logged in  
- Cart contains at least one item

**Steps:**
1. Navigate to the cart page.
2. Verify that all added items are listed with correct details (name, quantity, price).
3. Click the "Checkout" button.
4. Fill in valid shipping address details.
5. Fill in valid payment information.
6. Review the order summary.
7. Click "Place Order".
8. Verify that a confirmation message and order summary are displayed.

**Expected Results:**  
- All items and prices are correct throughout  
- No validation errors  
- Order confirmation is shown with order number

---

### 2. Checkout with Empty Cart

**Assumptions:**  
- User is logged in  
- Cart is empty

**Steps:**
1. Navigate to the cart page.
2. Click the "Checkout" button.

**Expected Results:**  
- User is prevented from proceeding  
- Message indicates the cart is empty

---

### 3. Checkout as Guest (Not Logged In)

**Assumptions:**  
- User is not logged in  
- Cart contains items

**Steps:**
1. Navigate to the cart page.
2. Click the "Checkout" button.

**Expected Results:**  
- User is prompted to log in or register before proceeding

---

### 4. Invalid Shipping Address

**Assumptions:**  
- User is logged in  
- Cart contains items

**Steps:**
1. Navigate to the checkout page.
2. Enter invalid or incomplete shipping address (e.g., missing required fields).
3. Attempt to proceed to payment.

**Expected Results:**  
- Appropriate validation errors are displayed  
- User cannot proceed until errors are fixed

---

### 5. Invalid Payment Information

**Assumptions:**  
- User is logged in  
- Cart contains items

**Steps:**
1. Navigate to the checkout page.
2. Enter valid shipping address.
3. Enter invalid payment details (e.g., expired card, wrong format).
4. Attempt to place order.

**Expected Results:**  
- Payment validation errors are shown  
- User cannot complete checkout until valid payment info is provided

---

### 6. Cart Modification During Checkout

**Assumptions:**  
- User is logged in  
- Cart contains items

**Steps:**
1. Begin checkout process.
2. Open cart in another tab or via navigation.
3. Add or remove items.
4. Return to checkout and review order summary.

**Expected Results:**  
- Order summary updates to reflect cart changes  
- User is notified if items are no longer available

---

### 7. Price Change or Out-of-Stock During Checkout

**Assumptions:**  
- User is logged in  
- Cart contains items

**Steps:**
1. Begin checkout process.
2. Simulate a price change or item going out of stock (admin or backend action).
3. Attempt to place order.

**Expected Results:**  
- User is notified of changes  
- Checkout is blocked until user reviews and accepts new terms

---

### 8. Session Timeout During Checkout

**Assumptions:**  
- User is logged in  
- Cart contains items

**Steps:**
1. Begin checkout process.
2. Wait for session to expire (simulate timeout).
3. Attempt to continue checkout.

**Expected Results:**  
- User is prompted to log in again  
- Cart state is preserved if possible

---

## Notes

- Each scenario is independent and can be run in any order.
- All validation and error messages should be clear and actionable.
- Test both desktop and mobile views if responsive design is supported.
