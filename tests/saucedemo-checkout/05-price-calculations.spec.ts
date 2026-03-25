// spec: specs/saucedemo-checkout-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect, type Page } from "@playwright/test";

test.describe("Price Calculations & Business Rules", () => {
  /**
   * Helper function to login and navigate directly to inventory
   */
  async function login(page: Page): Promise<void> {
    await page.goto("https://www.saucedemo.com");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  }

  /**
   * Helper function to complete checkout with given form data
   */
  async function completeCheckout(
    page: Page,
    firstName: string,
    lastName: string,
    zipCode: string,
  ): Promise<void> {
    await page.goto("https://www.saucedemo.com/cart.html");
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill(firstName);
    await page.locator('[data-test="lastName"]').fill(lastName);
    await page.locator('[data-test="postalCode"]').fill(zipCode);
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );
  }

  test("TC6: Price and total calculation validation", async ({ page }) => {
    // 1. Login and add 'Sauce Labs Backpack' ($29.99) to cart
    await login(page);
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // expect: Item is added to cart
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );

    // 2. Navigate to cart and verify pricing
    await page.goto("https://www.saucedemo.com/cart.html");
    // expect: Item price displays as $29.99
    const cartItem = page.locator('[data-test="inventory-item"]').first();
    await expect(cartItem).toContainText("$29.99");
    // expect: Quantity shows as 1
    await expect(cartItem).toContainText("1");

    // 3. Click Checkout and complete the information form
    await completeCheckout(page, "John", "Doe", "12345");
    // expect: Form is submitted successfully

    // 4. Verify overview page calculations for single item
    // expect: Item total: $29.99
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText(
      "$29.99",
    );
    // expect: Tax: $2.40 (approximately 8% of $29.99)
    await expect(page.locator('[data-test="tax-label"]')).toContainText(
      "$2.40",
    );
    // expect: Total: $32.39
    await expect(page.locator('[data-test="total-label"]')).toContainText(
      "$32.39",
    );
    // expect: Calculations are mathematically correct
    // $29.99 + $2.40 = $32.39 ✓

    // 5. Use browser back button to return to cart
    await page.goBack();
    // expect: Cart page is displayed
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-one.html",
    );

    // Navigate back to inventory to add more items
    await page.goto("https://www.saucedemo.com/inventory.html");

    // 6. Add 'Sauce Labs Bolt T-Shirt' ($15.99) to cart
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
      .click();
    // expect: Cart badge updates to '2'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "2",
    );
    // expect: Second item appears in cart

    // 7. Navigate to checkout again with the same form data
    await completeCheckout(page, "John", "Doe", "12345");
    // expect: Form retains data (optional test of form persistence)

    // 8. Verify overview page calculations for multiple items
    // expect: Item total: $45.98 ($29.99 + $15.99)
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText(
      "$45.98",
    );
    // expect: Tax: $3.68 (approximately 8% of item total)
    await expect(page.locator('[data-test="tax-label"]')).toContainText(
      "$3.68",
    );
    // expect: Total: $49.66
    await expect(page.locator('[data-test="total-label"]')).toContainText(
      "$49.66",
    );
    // expect: All calculations are correct
    // $45.98 + $3.68 = $49.66 ✓
  });

  test("TC10: Verify cart clears after successful order", async ({ page }) => {
    // 1. Login and add multiple items to cart (minimum 3 items)
    await login(page);
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
      .click();
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    // expect: Items are added
    // expect: Cart badge displays correct count (3 or more)
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "3",
    );

    // 2. Verify cart contains all items
    await page.goto("https://www.saucedemo.com/cart.html");
    const cartItems = page.locator('[data-test="inventory-item"]');
    // expect: Cart page shows all added items
    // expect: Total items match the cart badge
    await expect(cartItems).toHaveCount(3);

    // 3. Proceed through full checkout process to order confirmation
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill("Jane");
    await page.locator('[data-test="lastName"]').fill("Smith");
    await page.locator('[data-test="postalCode"]').fill("54321");
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();
    // expect: Order is completed successfully
    // expect: Confirmation page is displayed
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-complete.html",
    );
    await expect(page.locator("text=Thank you for your order!")).toBeVisible();

    // 4. Click 'Back Home' button
    await page.locator('[data-test="back-to-products"]').click();
    // expect: User is redirected to inventory page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    // 5. Verify cart is completely empty
    // expect: No cart badge is visible (or badge shows 0)
    await expect(
      page.locator('[data-test="shopping-cart-badge"]'),
    ).not.toBeVisible();
    // expect: Cart does not display any items from the previous order

    // 6. Click on cart icon to open cart page
    await page.goto("https://www.saucedemo.com/cart.html");
    // expect: Cart page is empty
    const emptyCartItems = page.locator('[data-test="inventory-item"]');
    // expect: No items are listed in the cart
    await expect(emptyCartItems).toHaveCount(0);

    // 7. Verify products show 'Add to cart' button
    await page.goto("https://www.saucedemo.com/inventory.html");
    // expect: All products in inventory show 'Add to cart' button
    const addToCartButtons = page.locator('[data-test^="add-to-cart-"]');
    await expect(addToCartButtons).toHaveCount(6);
    // expect: No products show 'Remove' button
    const removeButtons = page.locator('[data-test^="remove-"]');
    await expect(removeButtons).toHaveCount(0);
  });

  test("TC11: Login required to proceed with checkout", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/inventory.html without logging in
    await page.goto("https://www.saucedemo.com/inventory.html");
    // expect: User is redirected to login page
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    // expect: Login form is displayed
    await expect(page.locator('[data-test="username"]')).toBeVisible();

    // 2. Attempt to navigate directly to https://www.saucedemo.com/cart.html
    await page.goto("https://www.saucedemo.com/cart.html");
    // expect: User is redirected to login page
    await expect(page).toHaveURL("https://www.saucedemo.com/");

    // 3. Attempt to navigate directly to https://www.saucedemo.com/checkout-step-one.html
    await page.goto("https://www.saucedemo.com/checkout-step-one.html");
    // expect: User is redirected to login page
    await expect(page).toHaveURL("https://www.saucedemo.com/");

    // 4. Log in, add item, then test logout
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    // Add an item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Logout (open menu and click logout)
    await page.getByRole("button", { name: "Open Menu" }).click();
    await page.locator('[data-test="logout-sidebar-link"]').click();

    // Try to access cart after logout
    await page.goto("https://www.saucedemo.com/cart.html");
    // expect: User is redirected to login page
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    // expect: Session is terminated
  });

  test("TC12: Mandatory fields enforcement", async ({ page }) => {
    // 1. Navigate to checkout form with item in cart
    await login(page);
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.goto("https://www.saucedemo.com/cart.html");
    await page.locator('[data-test="checkout"]').click();
    // expect: Checkout form is displayed
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-one.html",
    );

    // 2. Attempt submission with only First Name filled
    await page.locator('[data-test="firstName"]').fill("John");
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation fails
    // expect: Error for missing Last Name or Zip/Postal Code
    await expect(page.locator('[data-test="error"]')).toBeVisible();

    // Close error and clear fields
    const closeButton = page.locator('[data-test="error-button"]');
    if (await closeButton.isVisible()) {
      await closeButton.click();
    }

    // 3. Fill First Name and Last Name, but leave Zip/Postal Code empty
    await page.locator('[data-test="firstName"]').fill("John");
    await page.locator('[data-test="lastName"]').fill("Doe");
    // Clear zip field if it has any value
    await page.locator('[data-test="postalCode"]').clear();
    await page.locator('[data-test="continue"]').click();
    // expect: Form submission fails
    // expect: Error for missing Zip/Postal Code appears
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      "Postal Code is required",
    );

    // 4. Verify all three fields are required by filling all and proceeding
    await page.locator('[data-test="postalCode"]').fill("12345");
    await page.locator('[data-test="continue"]').click();
    // Should proceed to overview
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );
  });
});
