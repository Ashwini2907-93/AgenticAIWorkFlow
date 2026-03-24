# SauceDemo Checkout Workflow Test Plan (SCRUM-101)

## Application Overview

This comprehensive test plan covers the SauceDemo (saucedemo.com) e-commerce checkout workflow. The plan includes functional testing of the complete happy path flow, validation of negative scenarios, edge cases, UI validation, and business rule verification. Test coverage spans from user login through successful order completion, including form validation, price calculations, navigation flows, and post-order state verification.

## Test Scenarios

### 1. Happy Path - Complete Checkout Workflow

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC1: Successful checkout with single item

**File:** `tests/checkout/tc1-single-item-checkout.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com
    - expect: Login page displays with username and password fields
  2. Enter username 'standard_user' in the Username field
    - expect: Username is entered and visible in the field
  3. Enter password 'secret_sauce' in the Password field
    - expect: Password field is filled (masked for security)
  4. Click the Login button
    - expect: User is logged in and redirected to the inventory page
    - expect: Products list is displayed with 6 items
  5. Click 'Add to cart' button for 'Sauce Labs Backpack' ($29.99)
    - expect: Item is added to cart
    - expect: Cart badge displays '1'
    - expect: Button changes to 'Remove'
  6. Click on the cart badge/icon in the header
    - expect: Cart page loads
    - expect: Cart displays 1 item: 'Sauce Labs Backpack'
    - expect: Item price shows $29.99
    - expect: 'Checkout' button is visible
  7. Click the 'Checkout' button
    - expect: Checkout form page loads (Checkout: Your Information)
    - expect: Three form fields are visible: First Name, Last Name, Zip/Postal Code
  8. Enter 'John' in the First Name field
    - expect: First Name field displays 'John'
  9. Enter 'Doe' in the Last Name field
    - expect: Last Name field displays 'Doe'
  10. Enter '12345' in the Zip/Postal Code field
    - expect: Zip/Postal Code field displays '12345'
  11. Click the 'Continue' button
    - expect: Form validation passes and user is taken to Checkout: Overview page
    - expect: No error messages appear
  12. Verify order overview displays correctly
    - expect: Item 'Sauce Labs Backpack' is shown with quantity 1 and price $29.99
    - expect: Payment Information shows 'SauceCard #31337'
    - expect: Shipping Information shows 'Free Pony Express Delivery!'
    - expect: Item total shows $29.99
    - expect: Tax shows $2.40
    - expect: Total shows $32.39
  13. Click the 'Finish' button
    - expect: Order confirmation page loads
    - expect: Page displays 'Checkout: Complete!' heading
    - expect: Thank you message is shown: 'Thank you for your order!'
    - expect: Confirmation text: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
  14. Click 'Back Home' button
    - expect: User is redirected to inventory page
    - expect: Cart is empty (no cart badge visible)
    - expect: All products show 'Add to cart' button (not 'Remove')

#### 1.2. TC2: Successful checkout with multiple items

**File:** `tests/checkout/tc2-multiple-items-checkout.spec.ts`

**Steps:**
  1. Login with credentials standard_user / secret_sauce
    - expect: User is logged in and on the inventory page
  2. Add 'Sauce Labs Backpack' ($29.99) to cart
    - expect: Item added to cart
    - expect: Cart badge shows '1'
  3. Add 'Sauce Labs Bolt T-Shirt' ($15.99) to cart
    - expect: Item added to cart
    - expect: Cart badge shows '2'
  4. Add 'Sauce Labs Onesie' ($7.99) to cart
    - expect: Item added to cart
    - expect: Cart badge shows '3'
  5. Click cart badge to view cart
    - expect: Cart page displays 3 items
    - expect: Items shown: Sauce Labs Backpack ($29.99), Sauce Labs Bolt T-Shirt ($15.99), Sauce Labs Onesie ($7.99)
  6. Click 'Checkout' button
    - expect: Checkout form page loads
  7. Complete checkout form with First Name='Jane', Last Name='Smith', Zip='54321'
    - expect: Form fields are filled with provided data
  8. Click 'Continue' button
    - expect: Checkout overview page loads
    - expect: No validation errors appear
  9. Verify order overview for multiple items
    - expect: All 3 items are displayed in the overview
    - expect: Item total calculation: $29.99 + $15.99 + $7.99 = $53.97
    - expect: Tax calculation is correct based on item total
    - expect: Total price is correctly calculated
  10. Click 'Finish' button
    - expect: Order confirmation page displays
    - expect: Confirmation message is shown
  11. Click 'Back Home' and verify cart is cleared
    - expect: Cart is empty
    - expect: No cart badge is visible

### 2. Negative Scenarios - Form Validation

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC3: Validation error - empty first name

**File:** `tests/checkout/tc3-empty-first-name.spec.ts`

**Steps:**
  1. Login and add an item to cart (Sauce Labs Backpack)
    - expect: User is logged in and item is added to cart
  2. Navigate to cart and click Checkout
    - expect: Checkout form page loads
  3. Leave First Name field empty
    - expect: First Name field remains empty
  4. Enter 'Smith' in Last Name field
    - expect: Last Name field displays 'Smith'
  5. Enter '12345' in Zip/Postal Code field
    - expect: Zip/Postal Code field displays '12345'
  6. Click 'Continue' button
    - expect: Form validation fails
    - expect: Error message appears: 'Error: First Name is required'
    - expect: User remains on the same checkout form page
  7. Close the error message
    - expect: Error notification is dismissed
    - expect: Form fields retain their values
  8. Enter 'John' in First Name field
    - expect: First Name field displays 'John'
  9. Click 'Continue' button again
    - expect: Form validation passes
    - expect: User is taken to checkout overview page

#### 2.2. TC4: Validation error - empty last name

**File:** `tests/checkout/tc4-empty-last-name.spec.ts`

**Steps:**
  1. Login and add an item to cart
    - expect: User is on inventory page with item in cart
  2. Navigate to checkout form
    - expect: Checkout form page loads with empty fields
  3. Enter 'John' in First Name field
    - expect: First Name field displays 'John'
  4. Leave Last Name field empty
    - expect: Last Name field is empty
  5. Enter '12345' in Zip/Postal Code field
    - expect: Zip/Postal Code field displays '12345'
  6. Click 'Continue' button
    - expect: Form validation fails
    - expect: Error message appears: 'Error: Last Name is required'
    - expect: Form data is preserved
  7. Enter 'Doe' in Last Name field and click Continue
    - expect: Form validation passes and user proceeds to overview

#### 2.3. TC5: Validation error - empty zip code

**File:** `tests/checkout/tc5-empty-zip-code.spec.ts`

**Steps:**
  1. Login and navigate to checkout form with item in cart
    - expect: Checkout form page is displayed
  2. Enter 'John' in First Name field
    - expect: First Name field displays 'John'
  3. Enter 'Doe' in Last Name field
    - expect: Last Name field displays 'Doe'
  4. Leave Zip/Postal Code field empty
    - expect: Zip/Postal Code field remains empty
  5. Click 'Continue' button
    - expect: Form validation fails
    - expect: Error message appears: 'Error: Postal Code is required'
  6. Enter '67890' in Zip/Postal Code field and click Continue
    - expect: Form validation passes and user proceeds to overview

#### 2.4. TC5b: Validation error - all fields empty

**File:** `tests/checkout/tc5b-all-fields-empty.spec.ts`

**Steps:**
  1. Login and navigate to checkout form
    - expect: Checkout form page loads with all fields empty
  2. Click 'Continue' button without entering any data
    - expect: Form validation fails
    - expect: Error message is displayed for first missing field
    - expect: First Name field is identified as required
  3. Close error and verify form state
    - expect: All fields remain empty
    - expect: User is still on checkout form

### 3. Edge Cases - Navigation and Button Actions

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC7: Cancel at checkout info - return to cart

**File:** `tests/checkout/tc7-cancel-at-checkout-info.spec.ts`

**Steps:**
  1. Login and add items to cart (total of 2 items)
    - expect: Items are added to cart
    - expect: Cart badge shows '2'
  2. Navigate to checkout form
    - expect: Checkout form page loads
  3. Click the 'Cancel' button
    - expect: User is taken back to cart page
    - expect: Cart still contains 2 items
    - expect: Item prices and quantities are unchanged
  4. Verify cart items are intact
    - expect: All items in cart are displayed with correct prices and quantities

#### 3.2. TC8: Cancel at overview - return to cart

**File:** `tests/checkout/tc8-cancel-at-overview.spec.ts`

**Steps:**
  1. Login and add items to cart
    - expect: Items are in cart with correct badge count
  2. Navigate to checkout and complete the information form
    - expect: User is on checkout overview page
  3. Click the 'Cancel' button on overview page
    - expect: User is taken back to cart page
    - expect: Cart items are preserved
    - expect: All item quantities and prices are intact
  4. Verify ability to proceed to checkout again
    - expect: User can click Checkout and return to the form

#### 3.3. TC9: Back button navigation - verify proper flow

**File:** `tests/checkout/tc9-back-button-navigation.spec.ts`

**Steps:**
  1. Navigate to inventory page and add item to cart
    - expect: Item is added, cart badge shows quantity
  2. Click on cart icon, then use browser back button
    - expect: Browser navigates back to inventory page
    - expect: Cart badge still shows the item count
  3. Navigate to cart again using cart badge
    - expect: Cart page displays with all items intact
  4. Navigate to checkout, then use browser back button from checkout form
    - expect: User is taken back to cart page
    - expect: Cart contents are preserved
  5. Proceed to checkout again, fill form, reach overview page
    - expect: Overview page displays order details
  6. Use browser back button from overview
    - expect: User is taken back to checkout form
    - expect: Form fields retain entered data

#### 3.4. TC9b: Continue Shopping button returns to inventory

**File:** `tests/checkout/tc9b-continue-shopping.spec.ts`

**Steps:**
  1. Add item to cart and navigate to cart page
    - expect: Cart page displays with item
  2. Click 'Continue Shopping' button
    - expect: User is redirected to inventory page
    - expect: Cart badge still shows item count
  3. Verify ability to add more items
    - expect: Can add additional items to the existing cart

### 4. UI Validation - Forms, Fields, and Displays

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC6: Price and total calculation validation

**File:** `tests/checkout/tc6-price-calculations.spec.ts`

**Steps:**
  1. Login and add 'Sauce Labs Backpack' ($29.99) to cart
    - expect: Item is added to cart
  2. Navigate to cart and verify pricing
    - expect: Item price displays as $29.99
    - expect: Quantity shows as 1
  3. Click Checkout and complete the information form
    - expect: Form is submitted successfully
  4. Verify overview page calculations for single item
    - expect: Item total: $29.99
    - expect: Tax: $2.40 (approximately 8% of $29.99)
    - expect: Total: $32.39
    - expect: Calculations are mathematically correct
  5. Use browser back button to return to cart
    - expect: Cart page is displayed
  6. Add 'Sauce Labs Bolt T-Shirt' ($15.99) to cart
    - expect: Cart badge updates to '2'
    - expect: Second item appears in cart
  7. Navigate to checkout again with the same form data
    - expect: Form retains data (optional test of form persistence)
  8. Verify overview page calculations for multiple items
    - expect: Item total: $45.98 ($29.99 + $15.99)
    - expect: Tax: $3.68 (approximately 8% of item total)
    - expect: Total: $49.66
    - expect: All calculations are correct

#### 4.2. TC6b: Form fields display and formatting

**File:** `tests/checkout/tc6b-form-field-validation.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: All three form fields are visible and focused
    - expect: Field labels are clear: 'First Name', 'Last Name', 'Zip/Postal Code'
  2. Test First Name field with alphanumeric input
    - expect: Field accepts letters
    - expect: Field accepts numbers
    - expect: Input is displayed as typed
  3. Test Last Name field with special characters
    - expect: Field accepts hyphens and apostrophes (e.g., 'O'Brien', 'Smith-Jones')
    - expect: Field displays input correctly
  4. Test Zip/Postal Code with numeric input
    - expect: Field accepts 5-digit zip codes
    - expect: Field accepts alphanumeric postal codes from other regions
  5. Verify Continue button is always visible and clickable
    - expect: Button is active and responsive
  6. Verify Cancel button is present and clickable
    - expect: Button is active and can be clicked to return to cart

#### 4.3. TC6c: Success and error message display

**File:** `tests/checkout/tc6c-message-validation.spec.ts`

**Steps:**
  1. Attempt checkout with empty First Name field
    - expect: Error message displays clearly
    - expect: Message text is: 'Error: First Name is required'
    - expect: Error message has close button
  2. Close error message
    - expect: Error notification disappears
    - expect: Form is still visible and ready for input
  3. Complete successful checkout
    - expect: Success page displays 'Checkout: Complete!' heading
    - expect: Confirmation message: 'Thank you for your order!'
    - expect: Dispatch message is shown: 'Your order has been dispatched...'
  4. Verify all UI elements on confirmation page
    - expect: Page has Swag Labs logo
    - expect: Page has 'Back Home' button
    - expect: Footer is visible

### 5. Business Rules Verification

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC10: Verify cart clears after successful order

**File:** `tests/checkout/tc10-cart-clearing-after-order.spec.ts`

**Steps:**
  1. Login and add multiple items to cart (minimum 3 items)
    - expect: Items are added
    - expect: Cart badge displays correct count (3 or more)
  2. Verify cart contains all items
    - expect: Cart page shows all added items
    - expect: Total items match the cart badge
  3. Proceed through full checkout process to order confirmation
    - expect: Order is completed successfully
    - expect: Confirmation page is displayed
  4. Click 'Back Home' button
    - expect: User is redirected to inventory page
  5. Verify cart is completely empty
    - expect: No cart badge is visible (or badge shows 0)
    - expect: Cart does not display any items from the previous order
  6. Click on cart icon to open cart page
    - expect: Cart page is empty
    - expect: No items are listed in the cart
    - expect: 'Checkout' button is disabled or not visible (or message indicates empty cart)
  7. Verify products show 'Add to cart' button
    - expect: All products in inventory show 'Add to cart' button
    - expect: No products show 'Remove' button

#### 5.2. TC11: Login required to proceed with checkout

**File:** `tests/checkout/tc11-login-required.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/inventory.html without logging in
    - expect: User is redirected to login page
    - expect: Login form is displayed
  2. Attempt to navigate directly to https://www.saucedemo.com/cart.html
    - expect: User is redirected to login page
  3. Attempt to navigate directly to https://www.saucedemo.com/checkout-step-one.html
    - expect: User is redirected to login page
  4. Log out after a successful login, then try to access cart
    - expect: User is redirected to login page
    - expect: Session is terminated

#### 5.3. TC12: Mandatory fields enforcement

**File:** `tests/checkout/tc12-mandatory-fields.spec.ts`

**Steps:**
  1. Navigate to checkout form with item in cart
    - expect: Checkout form is displayed
  2. Attempt submission with only First Name filled
    - expect: Form validation fails
    - expect: Error for missing Last Name or Zip/Postal Code
  3. Fill First Name and Last Name, but leave Zip/Postal Code empty
    - expect: Form submission fails
    - expect: Error for missing Zip/Postal Code appears
  4. Verify all three fields are required
    - expect: Each field must be filled for successful form submission
    - expect: Missing any field triggers appropriate error message
