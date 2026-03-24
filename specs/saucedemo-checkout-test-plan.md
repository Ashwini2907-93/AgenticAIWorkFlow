# Test Plan for SCRUM-101: E-commerce Checkout Process

## Overview

This test plan covers the end-to-end checkout process for the SauceDemo application. It includes happy path, negative scenarios, edge cases, navigation tests, UI validation, and business rule validations.

## Test Environment

- URL: https://www.saucedemo.com
- Credentials: standard_user / secret_sauce
- Browsers: Chromium, Firefox, WebKit

## Test Scenarios

### Happy Path Scenarios

#### Test Case 1: Complete Checkout Flow

- **Steps:**
  1. Login with valid credentials
  2. Add at least one item to cart
  3. Navigate to cart
  4. Click Checkout
  5. Enter valid first name, last name, zip code
  6. Click Continue
  7. Review order overview
  8. Click Finish
  9. Verify order confirmation
- **Expected Results:** Order completed successfully, confirmation page displayed, cart cleared.

#### Test Case 2: Multiple Items Checkout

- **Steps:** Similar to TC1 but add multiple items.
- **Expected:** All items displayed in overview, correct total calculation.

### Negative Scenarios

#### Test Case 3: Empty First Name

- **Steps:**
  1. Proceed to checkout info page
  2. Leave first name empty, fill others
  3. Click Continue
- **Expected:** Error message "Error: First Name is required"

#### Test Case 4: Empty Last Name

- Similar, error "Error: Last Name is required"

#### Test Case 5: Empty Zip Code

- Similar, error "Error: Postal Code is required"

#### Test Case 6: Invalid Data (Special Characters)

- Enter special characters in fields
- **Expected:** Appropriate validation messages

### Edge Cases and Boundary Conditions

#### Test Case 7: Cancel at Checkout Info

- Click Cancel on checkout info page
- **Expected:** Return to cart

#### Test Case 8: Cancel at Overview

- Click Cancel on overview page
- **Expected:** Return to cart

#### Test Case 9: Back Button Navigation

- Use browser back button at various steps
- **Expected:** Proper navigation without errors

#### Test Case 10: Empty Cart Attempt

- Try to checkout with empty cart
- **Expected:** Not possible, as per business rules

### Navigation Tests

#### Test Case 11: Continue Shopping from Cart

- Click Continue Shopping
- **Expected:** Return to products page

#### Test Case 12: Back Home from Confirmation

- Click Back Home
- **Expected:** Return to products page

### UI Validation

#### Test Case 13: Cart Page UI

- Verify item details, prices, quantities, total
- **Expected:** All elements displayed correctly

#### Test Case 14: Checkout Info Form

- Verify fields: First Name, Last Name, Zip Code
- **Expected:** Fields present, mandatory indicators

#### Test Case 15: Overview Page

- Verify item summary, payment info, subtotal, tax, total
- **Expected:** Accurate calculations and display

#### Test Case 16: Confirmation Page

- Verify success message, Back Home button
- **Expected:** Clear confirmation

### Validation Checks

#### Test Case 17: Price Calculations

- Verify subtotal = sum of item prices
- Tax calculation
- Total = subtotal + tax
- **Expected:** Correct math

#### Test Case 18: Business Rules

- Verify user must be logged in
- Cart not empty
- Cart cleared after order
- **Expected:** Rules enforced

## Test Data

- Valid user: standard_user / secret_sauce
- Items: Any available products
- Valid info: First Name: John, Last Name: Doe, Zip: 12345
- Invalid info: Empty fields, special chars

## Test Execution Notes

- Run on multiple browsers
- Capture screenshots on failures
- Document any deviations
