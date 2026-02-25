class EmployeeSearchActions {
  constructor(pimPage, employeeListPage) {
    this.pimPage = pimPage;
    this.employeeListPage = employeeListPage;
  }

  async search(empId) {
    await this.pimPage.goToEmployeeList();
    await this.employeeListPage.searchByEmployeeId(empId);
  }
}

module.exports = { EmployeeSearchActions };