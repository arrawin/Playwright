const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { PIMPage } = require('../pages/PIMPage');
const { AddEmployeePage } = require('../pages/AddEmployeePage');
const { EmployeeListPage } = require('../pages/EmployeeListPage');
const { AddEmployeeActions } = require('../actions/AddEmployeeAction');
const { EmployeeSearchActions } = require('../actions/EmployeeSearchAction');
const credentials = require('../testdata/credentials.json');
const employeeData = require('../testdata/employeeData.json');

test('Add Employee and Validate in Employee List', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const pimPage = new PIMPage(page);
  const addEmployeePage = new AddEmployeePage(page);
  const employeeListPage = new EmployeeListPage(page);

  const addEmployeeActions = new AddEmployeeActions(pimPage, addEmployeePage);
  const employeeSearchActions = new EmployeeSearchActions(pimPage, employeeListPage);

  await loginPage.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await loginPage.login(credentials.username, credentials.password);

  await dashboardPage.clickPIM();

  const empId = await addEmployeeActions.createEmployee(employeeData);

  await employeeSearchActions.search(empId);

  await expect(page.getByRole('cell', { name: empId })).toBeVisible();

});6