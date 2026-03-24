// spec: specs/saucedemo-checkout-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Form Validation Errors', () => {
  /**
   * Setup helper function to login and add item to cart
   */
  async function setupCheckoutForm(page) {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Add an item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    
    // Navigate to checkout form
    await page.goto('https://www.saucedemo.com/cart.html');
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  }

  test('TC3: Validation error - empty first name', async ({ page }) => {
    // 1. Login and add an item to cart (Sauce Labs Backpack)
    await setupCheckoutForm(page);
    // expect: User is logged in and item is added to cart

    // 2. Navigate to cart and click Checkout
    // expect: Checkout form page loads

    // 3. Leave First Name field empty
    // expect: First Name field remains empty (default state)

    // 4. Enter 'Smith' in Last Name field
    await page.locator('[data-test="lastName"]').fill('Smith');
    // expect: Last Name field displays 'Smith'
    await expect(page.locator('[data-test="lastName"]')).toHaveValue('Smith');

    // 5. Enter '12345' in Zip/Postal Code field
    await page.locator('[data-test="postalCode"]').fill('12345');
    // expect: Zip/Postal Code field displays '12345'
    await expect(page.locator('[data-test="postalCode"]')).toHaveValue('12345');

    // 6. Click 'Continue' button
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation fails
    // expect: Error message appears: 'Error: First Name is required'
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
    // expect: User remains on the same checkout form page
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');

    // 7. Close the error message
    const closeButton = page.locator('[data-test="error-button"]');
    if (await closeButton.isVisible()) {
      await closeButton.click();
    }
    // expect: Error notification is dismissed
    // expect: Form fields retain their values
    await expect(page.locator('[data-test="lastName"]')).toHaveValue('Smith');
    await expect(page.locator('[data-test="postalCode"]')).toHaveValue('12345');

    // 8. Enter 'John' in First Name field
    await page.locator('[data-test="firstName"]').fill('John');
    // expect: First Name field displays 'John'
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('John');

    // 9. Click 'Continue' button again
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation passes
    // expect: User is taken to checkout overview page
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  });

  test('TC4: Validation error - empty last name', async ({ page }) => {
    // 1. Login and add an item to cart
    await setupCheckoutForm(page);
    // expect: User is on inventory page with item in cart

    // 2. Navigate to checkout form
    // expect: Checkout form page loads with empty fields

    // 3. Enter 'John' in First Name field
    await page.locator('[data-test="firstName"]').fill('John');
    // expect: First Name field displays 'John'
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('John');

    // 4. Leave Last Name field empty
    // expect: Last Name field is empty

    // 5. Enter '12345' in Zip/Postal Code field
    await page.locator('[data-test="postalCode"]').fill('12345');
    // expect: Zip/Postal Code field displays '12345'
    await expect(page.locator('[data-test="postalCode"]')).toHaveValue('12345');

    // 6. Click 'Continue' button
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation fails
    // expect: Error message appears: 'Error: Last Name is required'
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Last Name is required');
    // expect: Form data is preserved
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('John');

    // 7. Enter 'Doe' in Last Name field and click Continue
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation passes and user proceeds to overview
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  });

  test('TC5: Validation error - empty zip code', async ({ page }) => {
    // 1. Login and navigate to checkout form with item in cart
    await setupCheckoutForm(page);
    // expect: Checkout form page is displayed

    // 2. Enter 'John' in First Name field
    await page.locator('[data-test="firstName"]').fill('John');
    // expect: First Name field displays 'John'
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('John');

    // 3. Enter 'Doe' in Last Name field
    await page.locator('[data-test="lastName"]').fill('Doe');
    // expect: Last Name field displays 'Doe'
    await expect(page.locator('[data-test="lastName"]')).toHaveValue('Doe');

    // 4. Leave Zip/Postal Code field empty
    // expect: Zip/Postal Code field remains empty

    // 5. Click 'Continue' button
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation fails
    // expect: Error message appears: 'Error: Postal Code is required'
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');

    // 6. Enter '67890' in Zip/Postal Code field and click Continue
    await page.locator('[data-test="postalCode"]').fill('67890');
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation passes and user proceeds to overview
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  });

  test('TC5b: Validation error - all fields empty', async ({ page }) => {
    // 1. Login and navigate to checkout form
    await setupCheckoutForm(page);
    // expect: Checkout form page loads with all fields empty

    // 2. Click 'Continue' button without entering any data
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation fails
    // expect: Error message is displayed for first missing field
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    // expect: First Name field is identified as required
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');

    // 3. Close error and verify form state
    const closeButton = page.locator('[data-test="error-button"]');
    if (await closeButton.isVisible()) {
      await closeButton.click();
    }
    // expect: All fields remain empty
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('');
    await expect(page.locator('[data-test="lastName"]')).toHaveValue('');
    await expect(page.locator('[data-test="postalCode"]')).toHaveValue('');
    // expect: User is still on checkout form
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  });
});
