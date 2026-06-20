class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.emailInput = '#userEmail';
    this.passwordInput = '#userPassword';
    this.loginButton = '#login';
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash');
  }

  async login(email, password) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async takeScreenshot(step) {
    const ScreenshotUtil = require('../utils/ScreenshotUtil');
    await ScreenshotUtil.save(this.page, `LoginPage_${step}`);
  }
}

module.exports = LoginPage;
