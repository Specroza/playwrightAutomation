const { chromium } = require('playwright');

(async () => {

    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');

    await page.click('#login-button');

    // Verify error message
    const errorMessage = await page.locator('[data-test="error"]').textContent();

    if (errorMessage.includes('Sorry, this user has been locked out')) {
        console.log('Test Passed');
    } else {
        console.log('Test Failed');
    }

    await page.screenshot({ path: 'locked_out_user.png' });

    await browser.close();

})();