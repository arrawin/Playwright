import { employeeIdSearch, searchBtn } from '../pageObjects/EmployeeListPageObject';
class EmployeeListPage {
  constructor(page) {
    this.page = page;

    this.employeeIdSearch = page.getByRole(employeeIdSearch.role).nth(employeeIdSearch.index);
    this.searchBtn = page.getByRole(searchBtn.role, { name: searchBtn.name });
  }

  async searchByEmployeeId(empId) {
    await this.employeeIdSearch.fill(empId);
    await this.searchBtn.click();
  }
}

module.exports = { EmployeeListPage };