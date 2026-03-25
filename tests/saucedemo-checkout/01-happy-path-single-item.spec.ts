// spec: specs/saucedemo-checkout-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Happy Path - Single Item Checkout", () => {
  test("TC1: Successful checkout with single item", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com
    await page.goto("https://www.saucedemo.com");
    // expect: Login page displays with username and password fields
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    // 2. Enter username 'standard_user' in the Username field
    await page.locator('[data-test="username"]').fill("standard_user");
    // expect: Username is entered and visible in the field
    await expect(page.locator('[data-test="username"]')).toHaveValue(
      "standard_user",
    );

    // 3. Enter password 'secret_sauce' in the Password field
    await page.locator('[data-test="password"]').fill("secret_sauce");
    // expect: Password field is filled (masked for security)
    await expect(page.locator('[data-test="password"]')).toHaveValue(
      "secret_sauce",
    );

    // 4. Click the Login button
    await page.locator('[data-test="login-button"]').click();
    // expect: User is logged in and redirected to the inventory page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    // expect: Products list is displayed with 6 items
    const products = page.locator('[data-test^="add-to-cart-"]');
    await expect(products).toHaveCount(6);

    // 5. Click 'Add to cart' button for 'Sauce Labs Backpack' ($29.99)
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // expect: Item is added to cart
    // expect: Cart badge displays '1'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );
    // expect: Button changes to 'Remove'
    await expect(
      page.locator('[data-test="remove-sauce-labs-backpack"]'),
    ).toBeVisible();

    // 6. Click on the cart badge/icon in the header
    await page.goto("https://www.saucedemo.com/cart.html");
    // expect: Cart page loads
    // expect: Cart displays 1 item: 'Sauce Labs Backpack'
    await expect(page.locator("text=Sauce Labs Backpack")).toBeVisible();
    // expect: Item price shows $29.99
    await expect(page.locator("text=$29.99")).toBeVisible();
    // expect: 'Checkout' button is visible
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();

    // 7. Click the 'Checkout' button
    await page.locator('[data-test="checkout"]').click();
    // expect: Checkout form page loads (Checkout: Your Information)
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-one.html",
    );
    // expect: Three form fields are visible: First Name, Last Name, Zip/Postal Code
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();

    // 8. Enter 'John' in the First Name field
    await page.locator('[data-test="firstName"]').fill("John");
    // expect: First Name field displays 'John'
    await expect(page.locator('[data-test="firstName"]')).toHaveValue("John");

    // 9. Enter 'Doe' in the Last Name field
    await page.locator('[data-test="lastName"]').fill("Doe");
    // expect: Last Name field displays 'Doe'
    await expect(page.locator('[data-test="lastName"]')).toHaveValue("Doe");

    // 10. Enter '12345' in the Zip/Postal Code field
    await page.locator('[data-test="postalCode"]').fill("12345");
    // expect: Zip/Postal Code field displays '12345'
    await expect(page.locator('[data-test="postalCode"]')).toHaveValue("12345");

    // 11. Click the 'Continue' button
    await page.locator('[data-test="continue"]').click();
    // expect: Form validation passes and user is taken to Checkout: Overview page
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );
    // expect: No error messages appear

    // 12. Verify order overview displays correctly
    // expect: Item 'Sauce Labs Backpack' is shown with quantity 1 and price $29.99
    await expect(page.locator("text=Sauce Labs Backpack")).toBeVisible();
    const cartItem = page.locator('[data-test="inventory-item"]').first();
    await expect(cartItem).toContainText("1");
    await expect(cartItem).toContainText("$29.99");
    // expect: Payment Information shows 'SauceCard #31337'
    await expect(page.locator("text=SauceCard #31337")).toBeVisible();
    // expect: Shipping Information shows 'Free Pony Express Delivery!'
    await expect(
      page.locator("text=Free Pony Express Delivery!"),
    ).toBeVisible();
    // expect: Item total shows $29.99
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText(
      "$29.99",
    );
    // expect: Tax shows $2.40
    await expect(page.locator('[data-test="tax-label"]')).toContainText(
      "$2.40",
    );
    // expect: Total shows $32.39
    await expect(page.locator('[data-test="total-label"]')).toContainText(
      "$32.39",
    );

    // 13. Click the 'Finish' button
    await page.locator('[data-test="finish"]').click();
    // expect: Order confirmation page loads
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-complete.html",
    );
    // expect: Page displays 'Checkout: Complete!' heading
    await expect(page.locator("text=Checkout: Complete!")).toBeVisible();
    // expect: Thank you message is shown: 'Thank you for your order!'
    await expect(page.locator("text=Thank you for your order!")).toBeVisible();
    // expect: Confirmation text: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
    await expect(
      page.locator("text=Your order has been dispatched"),
    ).toBeVisible();

    // 14. Click 'Back Home' button
    await page.locator('[data-test="back-to-products"]').click();
    // expect: User is redirected to inventory page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    // expect: Cart is empty (no cart badge visible)
    await expect(
      page.locator('[data-test="shopping-cart-badge"]'),
    ).not.toBeVisible();
    // expect: All products show 'Add to cart' button (not 'Remove')
    const removeButtons = page.locator('[data-test^="remove-"]');
    await expect(removeButtons).toHaveCount(0);
  });
});
