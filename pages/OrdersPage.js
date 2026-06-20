class OrdersPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.orderHistoryLink = "label[routerlink='/dashboard/myorders']";
  }

  async goToOrders() {
    await this.page.locator(this.orderHistoryLink).click();
  }

  async isOrderPresent(orderId) {
    const row = this.page.locator('tr').filter({ hasText: orderId });
    return await row.count() > 0;
  }

  async takeScreenshot(step) {
    const ScreenshotUtil = require('../utils/ScreenshotUtil');
    await ScreenshotUtil.save(this.page, `OrdersPage_${step}`);
  }
}

module.exports = OrdersPage;
