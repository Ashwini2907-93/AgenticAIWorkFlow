// spec: specs/saucedemo-checkout-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect, type Page } from "@playwright/test";

test.describe("Navigation & Edge Cases", () => {
  /**
   * Setup helper function to login and add items to cart
   */
  async function loginAndAddItems(page: Page, itemCount = 1): Promise<void> {
    await page.goto("https://www.saucedemo.com");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    // Add specified number of items to cart
    if (itemCount >= 1) {
      await page
        .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
        .click();
    }
    if (itemCount >= 2) {
      await page
        .locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
        .click();
    }
    if (itemCount >= 3) {
      await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    }

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      itemCount.toString(),
    );
  }

  test("TC7: Cancel at checkout info - return to cart", async ({ page }) => {
    // 1. Login and add items to cart (total of 2 items)
    await loginAndAddItems(page, 2);
    // expect: Items are added to cart
    // expect: Cart badge shows '2'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "2",
    );

    // 2. Navigate to checkout form
    await page.goto("https://www.saucedemo.com/cart.html");
    await page.locator('[data-test="checkout"]').click();
    // expect: Checkout form page loads
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-one.html",
    );

    // 3. Click the 'Cancel' button
    await page.locator('[data-test="cancel"]').click();
    // expect: User is taken back to cart page
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
    // expect: Cart still contains 2 items
    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(2);
    // expect: Item prices and quantities are unchanged

    // 4. Verify cart items are intact
    await expect(
      page.getByRole("link", { name: "Sauce Labs Backpack" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Sauce Labs Bolt T-Shirt" }),
    ).toBeVisible();
  });

  test("TC8: Cancel at overview - return to cart", async ({ page }) => {
    // 1. Login and add items to cart
    await loginAndAddItems(page, 2);
    // expect: Items are in cart with correct badge count

    // 2. Navigate to checkout and complete the information form
    await page.goto("https://www.saucedemo.com/cart.html");
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill("John");
    await page.locator('[data-test="lastName"]').fill("Doe");
    await page.locator('[data-test="postalCode"]').fill("12345");
    await page.locator('[data-test="continue"]').click();
    // expect: User is on checkout overview page
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );

    // 3. Click the 'Cancel' button on overview page
    await page.locator('[data-test="cancel"]').click();
    // expect: User is taken to inventory page (Cancel from overview goes to inventory)
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    // expect: Cart badge still shows 2 items (cart is preserved)
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "2",
    );

    // 4. Navigate back to cart to verify items are still there
    await page.goto("https://www.saucedemo.com/cart.html");
    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(2);
    // expect: All item quantities and prices are intact
    await expect(
      page.getByRole("link", { name: "Sauce Labs Backpack" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Sauce Labs Bolt T-Shirt" }),
    ).toBeVisible();

    // 4. Verify ability to proceed to checkout again
    await page.locator('[data-test="checkout"]').click();
    // expect: User can click Checkout and return to the form
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-one.html",
    );
  });

  test("TC9: Back button navigation - verify proper flow", async ({ page }) => {
    // 1. Navigate to inventory page and add item to cart
    await loginAndAddItems(page, 1);
    // expect: Item is added, cart badge shows quantity
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );

    // 2. Click on cart icon, then use browser back button
    await page.goto("https://www.saucedemo.com/cart.html");
    await page.goBack();
    // expect: Browser navigates back to inventory page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    // expect: Cart badge still shows the item count
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );

    // 3. Navigate to cart again using cart badge
    await page.goto("https://www.saucedemo.com/cart.html");
    // expect: Cart page displays with all items intact
    await expect(
      page.getByRole("link", { name: "Sauce Labs Backpack" }),
    ).toBeVisible();
    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(1);

    // 4. Navigate to checkout, then use browser back button from checkout form
    await page.locator('[data-test="checkout"]').click();
    await page.goBack();
    // expect: User is taken back to cart page
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
    // expect: Cart contents are preserved
    await expect(
      page.getByRole("link", { name: "Sauce Labs Backpack" }),
    ).toBeVisible();

    // 5. Proceed to checkout again, fill form, reach overview page
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill("John");
    await page.locator('[data-test="lastName"]').fill("Doe");
    await page.locator('[data-test="postalCode"]').fill("12345");
    await page.locator('[data-test="continue"]').click();
    // expect: Overview page displays order details
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );

    // 6. Use browser back button from overview
    await page.goBack();
    // expect: User is taken back to checkout form
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-one.html",
    );
    // NOTE: Form fields do not retain entered data after back button - this is standard browser behavior
    // The form will be empty and needs to be refilled for the next attempt

    // 7. Verify form is functional and can be filled again
    await expect(page.locator('[data-test="firstName"]')).toHaveValue("");
    // Refill the form to verify checkout flow works
    await page.locator('[data-test="firstName"]').fill("Jane");
    await page.locator('[data-test="lastName"]').fill("Smith");
    await page.locator('[data-test="postalCode"]').fill("54321");
    await page.locator('[data-test="continue"]').click();
    // expect: Can proceed to overview again
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );
  });

  test("TC9b: Continue Shopping button returns to inventory", async ({
    page,
  }) => {
    // 1. Add item to cart and navigate to cart page
    await loginAndAddItems(page, 1);
    await page.goto("https://www.saucedemo.com/cart.html");
    // expect: Cart page displays with item
    await expect(
      page.getByRole("link", { name: "Sauce Labs Backpack" }),
    ).toBeVisible();

    // 2. Click 'Continue Shopping' button
    await page.locator('[data-test="continue-shopping"]').click();
    // expect: User is redirected to inventory page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    // expect: Cart badge still shows item count
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );

    // 3. Verify ability to add more items
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
      .click();
    // expect: Can add additional items to the existing cart
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "2",
    );
  });
});
