const { expect } = require('@playwright/test');

class CheckoutPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.nameOnCardSelector = "//div[normalize-space(text())='Name on Card']/following-sibling::input";
    this.countryInputSelector = "input[placeholder='Select Country']";
    this.dropdownButtons = 'section.ta-results button';
    this.placeOrderSelector = "a:has-text('Place Order')";
    this.emailLabelSelector = "label[type='text']";
    this.successMessage = 'h1.hero-primary';
  }

  async fillNameOnCard(name) {
    await this.page.locator(this.nameOnCardSelector).first().fill(name);
  }

  async selectCountry(partial, countryName) {
    const countryInput = this.page.locator(this.countryInputSelector);
    await countryInput.pressSequentially(partial);
    await this.page.waitForSelector('section.ta-results button', { timeout: 5000 });
    const dropdown = this.page.locator(this.dropdownButtons);
    await dropdown.filter({ hasText: countryName }).first().click();
  }

  async verifyEmail(expectedEmail) {
    await this.page.locator(this.emailLabelSelector).waitFor();
    await expect(this.page.locator(this.emailLabelSelector)).toHaveText(expectedEmail);
  }

  async placeOrder() {
    await this.page.locator(this.placeOrderSelector).click();
    await expect(this.page.locator(this.successMessage)).toHaveText(/Thankyou for the order/i);
  }

  async takeScreenshot(step) {
    const ScreenshotUtil = require('../utils/ScreenshotUtil');
    await ScreenshotUtil.save(this.page, `CheckoutPage_${step}`);
  }
}

module.exports = CheckoutPage;
