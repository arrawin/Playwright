import { addEmployeeMenu, employeeListMenu } from '../pageObjects/PIMPageObject';
class PIMPage {
  constructor(page) {
    this.page = page;
    this.addEmployeeMenu = page.getByRole(addEmployeeMenu.role, { name: addEmployeeMenu.name });
    this.employeeListMenu = page.getByRole(employeeListMenu.role, { name: employeeListMenu.name });
  }

  
  async goToAddEmployee() {
    await this.addEmployeeMenu.click();
  }

  async goToEmployeeList() {
    await this.employeeListMenu.click();
  }
}

module.exports = { PIMPage };