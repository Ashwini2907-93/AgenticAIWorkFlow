// spec: specs/saucedemo-checkout-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Happy Path - Multiple Items Checkout", () => {
  test("TC2: Successful checkout with multiple items", async ({ page }) => {
    // 1. Login with credentials standard_user / secret_sauce
    await page.goto("https://www.saucedemo.com");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    // expect: User is logged in and on the inventory page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    // 2. Add 'Sauce Labs Backpack' ($29.99) to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // expect: Item added to cart
    // expect: Cart badge shows '1'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );

    // 3. Add 'Sauce Labs Bolt T-Shirt' ($15.99) to cart
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
      .click();
    // expect: Item added to cart
    // expect: Cart badge shows '2'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "2",
    );

    // 4. Add 'Sauce Labs Onesie' ($7.99) to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    // expect: Item added to cart
    // expect: Cart badge shows '3'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "3",
    );

    // 5. Click cart badge to view cart
    await page.goto("https://www.saucedemo.com/cart.html");
    // expect: Cart page displays 3 items
    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(3);
    // expect: Items shown: Sauce Labs Backpack ($29.99), Sauce Labs Bolt T-Shirt ($15.99), Sauce Labs Onesie ($7.99)
    await expect(
      page.getByRole("link", { name: "Sauce Labs Backpack" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Sauce Labs Bolt T-Shirt" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Sauce Labs Onesie" }),
    ).toBeVisible();

    // 6. Click 'Checkout' button
    await page.locator('[data-test="checkout"]').click();
    // expect: Checkout form page loads
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-one.html",
    );

    // 7. Complete checkout form with First Name='Jane', Last Name='Smith', Zip='54321'
    await page.locator('[data-test="firstName"]').fill("Jane");
    await page.locator('[data-test="lastName"]').fill("Smith");
    await page.locator('[data-test="postalCode"]').fill("54321");
    // expect: Form fields are filled with provided data
    await expect(page.locator('[data-test="firstName"]')).toHaveValue("Jane");
    await expect(page.locator('[data-test="lastName"]')).toHaveValue("Smith");
    await expect(page.locator('[data-test="postalCode"]')).toHaveValue("54321");

    // 8. Click 'Continue' button
    await page.locator('[data-test="continue"]').click();
    // expect: Checkout overview page loads
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );
    // expect: No validation errors appear

    // 9. Verify order overview for multiple items
    // expect: All 3 items are displayed in the overview
    const overviewItems = page.locator('[data-test="inventory-item"]');
    await expect(overviewItems).toHaveCount(3);
    // expect: Item total calculation: $29.99 + $15.99 + $7.99 = $53.97
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText(
      "$53.97",
    );
    // expect: Tax calculation is correct based on item total
    // Tax should be approximately 8% of $53.97 = $4.32
    await expect(page.locator('[data-test="tax-label"]')).toContainText(
      "$4.32",
    );
    // expect: Total price is correctly calculated
    // Total should be $53.97 + $4.32 = $58.29
    await expect(page.locator('[data-test="total-label"]')).toContainText(
      "$58.29",
    );

    // 10. Click 'Finish' button
    await page.locator('[data-test="finish"]').click();
    // expect: Order confirmation page displays
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-complete.html",
    );
    // expect: Confirmation message is shown
    await expect(page.locator("text=Thank you for your order!")).toBeVisible();

    // 11. Click 'Back Home' and verify cart is cleared
    await page.locator('[data-test="back-to-products"]').click();
    // expect: Cart is empty
    // expect: No cart badge is visible
    await expect(
      page.locator('[data-test="shopping-cart-badge"]'),
    ).not.toBeVisible();
  });
});
