class PIMPage {
  constructor(page) {
    this.page = page;
    this.addEmployeeMenu = page.getByRole('link', { name: 'Add Employee' });
    this.employeeListMenu = page.getByRole('link', { name: 'Employee List' });
  }

  async goToAddEmployee() {
    await this.addEmployeeMenu.click();
  }

  async goToEmployeeList() {
    await this.employeeListMenu.click();
  }
}

module.exports = { PIMPage };