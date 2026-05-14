import { test, expect } from '@playwright/test';

test('Q1 Locked out user login validation', async ({ page }) => {

    // Go to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Login with locked_out_user
    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');

    // Click login
    await page.click('#login-button');

    // Verify error message
    await expect(page.locator('[data-test="error"]'))
        .toContainText('Sorry, this user has been locked out');

    console.log('Test Passed');

    // Screenshot
    await page.screenshot({ path: 'locked_out_user.png' });

});