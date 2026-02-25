import { firstName, middleName, lastName , employeeId , saveBtn } from "../pageObjects/AddEmployeePageObject";
class AddEmployeePage {
  constructor(page) {
    this.page = page;

    this.firstName = page.locator(firstName);

    this.middleName = page.locator(middleName);
    this.lastName = page.locator(lastName);
    this.employeeId = page.getByRole(employeeId.role).nth(employeeId.index);
    this.saveBtn = page.locator(saveBtn);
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
    await this.page.waitForTimeout(7000);
  }
}

module.exports = { AddEmployeePage };