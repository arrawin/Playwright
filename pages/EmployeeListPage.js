class EmployeeListPage {
  constructor(page) {
    this.page = page;

    this.employeeIdSearch = page.getByRole('textbox').nth(2);
    this.searchBtn = page.getByRole('button', { name: 'Search' });
  }

  async searchByEmployeeId(empId) {
    await this.employeeIdSearch.fill(empId);
    await this.searchBtn.click();
  }
}

module.exports = { EmployeeListPage };