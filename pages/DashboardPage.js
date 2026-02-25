import { pimSearch } from "../pageObjects/DashboardPageObject"; 
class DashboardPage {
  constructor(page) {
    this.page = page;
    this.pimMenu = page.getByRole(pimSearch.role, { name: pimSearch.name });
  }

  async clickPIM() {
    await this.pimMenu.click();
  }
}

module.exports = { DashboardPage };