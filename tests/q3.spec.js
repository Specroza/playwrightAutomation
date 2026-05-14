import { test, expect } from '@playwright/test';

test('Q3 Performance glitch user checkout flow', async ({ page }) => {

    // Go to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.fill('#user-name', 'performance_glitch_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Open menu
    await page.click('#react-burger-menu-btn');

    // Reset App State
    await page.click('#reset_sidebar_link');

    // Close menu
    await page.click('#react-burger-cross-btn');

    // Filter Z to A
    await page.selectOption('.product_sort_container', 'za');

    // Get first product name
    const firstProductName = await page.locator('.inventory_item_name').first().textContent();

    console.log('Selected Product:', firstProductName);

    // Add first product
    await page.locator('button:has-text("Add to cart")').first().click();

    // Go to cart
    await page.click('.shopping_cart_link');

    // Verify product in cart
    const cartProduct = await page.locator('.inventory_item_name').textContent();

    await expect(cartProduct).toBe(firstProductName);

    // Checkout
    await page.click('#checkout');

    // Fill info
    await page.fill('#first-name', 'Ayshi');
    await page.fill('#last-name', 'Test');
    await page.fill('#postal-code', '1234');

    // Continue
    await page.click('#continue');

    // Verify checkout product
    const checkoutProduct = await page.locator('.inventory_item_name').textContent();

    await expect(checkoutProduct).toBe(firstProductName);

    // Verify total price exists
    const totalPrice = await page.locator('.summary_total_label').textContent();

    console.log('Total Price:', totalPrice);

    // Finish purchase
    await page.click('#finish');

    // Verify success message
    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');

    // Open menu again
    await page.click('#react-burger-menu-btn');

    // Reset App State again
    await page.click('#reset_sidebar_link');

    // Logout
    await page.click('#logout_sidebar_link');

    // Screenshot
    await page.screenshot({ path: 'performance_glitch_user.png' });

});