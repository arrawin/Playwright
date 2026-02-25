const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { captureScreenshot } = require('../utils/screenshot');

test('Validate Login Page and Capture Screenshot', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await expect(loginPage.username).toBeVisible();

  //await expect(page).toHaveURL(/auth\/login/);

  await captureScreenshot(page, 'LoginPage');

});