class AddEmployeePage {
  constructor(page) {
    this.page = page;

    this.firstName = page.locator('input[name="firstName"]');
    this.middleName = page.locator('input[name="middleName"]');
    this.lastName = page.locator('input[name="lastName"]');
    this.employeeId = page.getByRole('textbox').nth(4);
    this.saveBtn = page.locator('button[type="submit"]');
  }

  async fillEmployeeDetails(data) {
    await this.firstName.waitFor({ state: 'visible' });

    await this.firstName.fill(data.firstName);
    await this.middleName.fill(data.middleName);
    await this.lastName.fill(data.lastName);
  }

  async getEmployeeId() {
    return await this.employeeId.inputValue();
  }

  async clickSave() {
    await this.saveBtn.click();
  }
}

module.exports = { AddEmployeePage };