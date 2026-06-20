class CartPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  async checkout() {
    await this.page.locator('button', { hasText: 'Checkout' }).click();
  }

  async takeScreenshot(step) {
    const ScreenshotUtil = require('../utils/ScreenshotUtil');
    await ScreenshotUtil.save(this.page, `CartPage_${step}`);
  }
}

module.exports = CartPage;
