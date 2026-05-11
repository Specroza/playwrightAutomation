const { chromium } = require('playwright');

(async () => {

    const browser = await chromium.launch({ headless: false });

    const page = await browser.newPage();

    // Go to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Login with performance_glitch_user
    await page.fill('#user-name', 'performance_glitch_user');
    await page.waitForTimeout(1000);
    await page.fill('#password', 'secret_sauce');
    await page.waitForTimeout(1000);
    await page.click('#login-button');
    await page.waitForTimeout(1000);

    // Open hamburger menu
    await page.click('#react-burger-menu-btn');

    // Wait for menu
    await page.waitForTimeout(1000);

    // Reset App State
    await page.click('#reset_sidebar_link');
    await page.waitForTimeout(1000);

    // Close menu
    await page.click('#react-burger-cross-btn');
    await page.waitForTimeout(1000);

    // Filter products by Name (Z to A)
    await page.selectOption('.product_sort_container', 'za');
    await page.waitForTimeout(1000);

    // Get first product name after sorting
    const firstProductName = await page.locator('.inventory_item_name').first().textContent();

    console.log('Selected Product:', firstProductName);

    // Add first product to cart
    await page.locator('button:has-text("Add to cart")').first().click();

    // Go to cart
    await page.click('.shopping_cart_link');
    await page.waitForTimeout(1000);

    // Verify product name in cart
    const cartProduct = await page.locator('.inventory_item_name').textContent();

    if (cartProduct === firstProductName) {
        console.log('Product verification passed');
    } else {
        console.log('Product verification failed');
    }

    // Checkout
    await page.click('#checkout');
    await page.waitForTimeout(1000);

    // Fill checkout information
    await page.fill('#first-name', 'Ayshi');
    await page.waitForTimeout(1000);
    await page.fill('#last-name', 'Test');
    await page.waitForTimeout(1000);
    await page.fill('#postal-code', '1234');
    await page.waitForTimeout(1000);

    // Continue to final checkout page
    await page.click('#continue');
    await page.waitForTimeout(1000);

    // Verify product name on checkout overview page
    const checkoutProduct = await page.locator('.inventory_item_name').textContent();

    console.log('Checkout Product:', checkoutProduct);

    // Verify total price
    const totalPrice = await page.locator('.summary_total_label').textContent();

    console.log('Total Price:', totalPrice);

    // Finish purchase
    await page.click('#finish');
    await page.waitForTimeout(1000);

    // Verify successful order message
    const successMessage = await page.locator('.complete-header').textContent();

    if (successMessage.includes('Thank you for your order!')) {
        console.log('Order Successful');
    } else {
        console.log('Order Failed');
    }

    // Open hamburger menu again
    await page.click('#react-burger-menu-btn');
    await page.waitForTimeout(1000);

    // Reset App State again
    await page.click('#reset_sidebar_link');
    await page.waitForTimeout(1000);

    // Logout
    await page.click('#logout_sidebar_link');
    await page.waitForTimeout(1000);

    // Screenshot
    await page.screenshot({ path: 'performance_glitch_user.png' });

    // Close browser
    await browser.close();

})();