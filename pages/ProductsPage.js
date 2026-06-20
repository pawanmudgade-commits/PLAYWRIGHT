class ProductsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.cardBody = '.card-body';
  }

  async addProductToCart(productName) {
    const productCard = this.page.locator(this.cardBody, { hasText: productName });
    await productCard.waitFor({ state: 'visible' });
    // handle slight variations in button text
    await productCard.locator('button:has-text("Add To Cart"), button:has-text(" Add To Cart")').click();
  }

  async takeScreenshot(step) {
    const ScreenshotUtil = require('../utils/ScreenshotUtil');
    await ScreenshotUtil.save(this.page, `ProductsPage_${step}`);
  }

  async goToCart() {
    await this.page.locator("button[routerlink*='cart']").click();
  }
}

module.exports = ProductsPage;
