import { username, password, loginBtn } from '../pageObjects/LoginPageObject';
class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByRole(username.role, { name: username.name });
    this.password = page.getByRole(password.role, { name: password.name });
    this.loginButton = page.getByRole(loginBtn.role, { name: loginBtn.name });
  }

 async navigate(url) {
  await this.page.goto(url, { waitUntil: 'domcontentloaded' });
 }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };