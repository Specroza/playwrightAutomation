const { chromium } = require('playwright');

(async () => {

    const browser = await chromium.launch({ headless: false });

    const page = await browser.newPage();

    // Go to SauceDemo
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);

    // Login with standard_user
    await page.fill('#user-name', 'standard_user');
    await page.waitForTimeout(2000);
    await page.fill('#password', 'secret_sauce');
    await page.waitForTimeout(2000);
    await page.click('#login-button');
    await page.waitForTimeout(2000);

    // Open hamburger menu
    await page.click('#react-burger-menu-btn');
    await page.waitForTimeout(2000);

    // Reset App State
    await page.click('#reset_sidebar_link');
    await page.waitForTimeout(2000);

    // Close menu
    await page.click('#react-burger-cross-btn');
    await page.waitForTimeout(2000);

    // Add first three items to cart
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.waitForTimeout(2000);
    await page.click('#add-to-cart-sauce-labs-bike-light');
    await page.waitForTimeout(2000);
    await page.click('#add-to-cart-sauce-labs-bolt-t-shirt');
    await page.waitForTimeout(2000);

    // Go to cart
    await page.click('.shopping_cart_link');
    await page.waitForTimeout(2000);

    // Checkout
    await page.click('#checkout');
    await page.waitForTimeout(2000);

    // Fill checkout information
    await page.fill('#first-name', 'Ayshi');
    await page.waitForTimeout(2000);
    await page.fill('#last-name', 'Test');
    await page.waitForTimeout(2000);
    await page.fill('#postal-code', '1234');
    await page.waitForTimeout(2000);

    // Continue to final checkout page
    await page.click('#continue');

    // Verify product names
    const item1 = await page.locator('.inventory_item_name').nth(0).textContent();
    const item2 = await page.locator('.inventory_item_name').nth(1).textContent();
    const item3 = await page.locator('.inventory_item_name').nth(2).textContent();

    console.log('Products in checkout:');
    console.log(item1);
    console.log(item2);
    console.log(item3);

    // Verify total price
    const totalPrice = await page.locator('.summary_total_label').textContent();

    console.log('Total Price:', totalPrice);

    // Finish purchase
    await page.click('#finish');

    // Verify successful order message
    const successMessage = await page.locator('.complete-header').textContent();

    if (successMessage.includes('Thank you for your order!')) {
        console.log('Order Successful');
    } else {
        console.log('Order Failed');
    }

    // Open hamburger menu again
    await page.click('#react-burger-menu-btn');
    await page.waitForTimeout(2000);

    // Reset App State again
    await page.click('#reset_sidebar_link');
    await page.waitForTimeout(2000);

    // Logout
    await page.click('#logout_sidebar_link');
    await page.waitForTimeout(2000);

    // Screenshot
    await page.screenshot({ path: 'standard_user_order.png' });

    // Close browser
    await browser.close();

})();