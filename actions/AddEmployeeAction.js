class AddEmployeeActions {
  constructor(pimPage, addEmployeePage) {
    this.pimPage = pimPage;
    this.addEmployeePage = addEmployeePage;
  }

  async createEmployee(data) {
    // Navigate to Add Employee page
    await this.pimPage.goToAddEmployee();

    // Fill details
    await this.addEmployeePage.fillEmployeeDetails(data);

    // Capture generated employee ID
    const empId = await this.addEmployeePage.getEmployeeId();

    // Click Save and wait for confirmation navigation
    await this.addEmployeePage.clickSave();

    return empId;
  }
}

module.exports = { AddEmployeeActions };