const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const credentials = require('../testdata/credentials.json');

test('Validate PIM Page Navigation', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await loginPage.login(credentials.username, credentials.password);

  await dashboardPage.clickPIM();

  await expect(page).toHaveURL(/.*pim/);
  await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();

});