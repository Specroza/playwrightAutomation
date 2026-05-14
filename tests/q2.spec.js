import { test, expect } from '@playwright/test';

test('Q2 Standard user checkout flow', async ({ page }) => {

    // Go to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Login with standard_user
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');

    // Click login
    await page.click('#login-button');

    // Open hamburger menu
    await page.click('#react-burger-menu-btn');

    // Reset App State
    await page.click('#reset_sidebar_link');

    // Close menu
    await page.click('#react-burger-cross-btn');

    // Add first three products
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('#add-to-cart-sauce-labs-bike-light');
    await page.click('#add-to-cart-sauce-labs-bolt-t-shirt');

    // Go to cart
    await page.click('.shopping_cart_link');

    // Checkout
    await page.click('#checkout');

    // Fill checkout information
    await page.fill('#first-name', 'Ayshi');
    await page.fill('#last-name', 'Test');
    await page.fill('#postal-code', '1234');

    // Continue to checkout overview
    await page.click('#continue');

    // Verify product names
    await expect(page.locator('.inventory_item_name').nth(0))
        .toHaveText('Sauce Labs Backpack');

    await expect(page.locator('.inventory_item_name').nth(1))
        .toHaveText('Sauce Labs Bike Light');

    await expect(page.locator('.inventory_item_name').nth(2))
        .toHaveText('Sauce Labs Bolt T-Shirt');

    // Verify total price exists
    const totalPrice = await page.locator('.summary_total_label').textContent();

    console.log('Total Price:', totalPrice);

    // Finish purchase
    await page.click('#finish');

    // Verify successful order message
    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');

    console.log('Order Successful');

    // Open hamburger menu again
    await page.click('#react-burger-menu-btn');

    // Reset App State again
    await page.click('#reset_sidebar_link');

    // Logout
    await page.click('#logout_sidebar_link');

    // Screenshot
    await page.screenshot({ path: 'standard_user_order.png' });

});