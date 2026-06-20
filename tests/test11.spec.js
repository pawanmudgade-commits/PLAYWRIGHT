const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const OrdersPage = require('../pages/OrdersPage');

test('EndtoEnd test case', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const orders = new OrdersPage(page);

  await login.goto();

  // login
  const email = 'pavn@gamil.com';
  await login.login(email, 'Pavan@9326');
  await login.takeScreenshot('afterLogin');
  await expect(page).toHaveTitle("Let's Shop");

  // add product and checkout
  const productNeeded = 'iphone 13 pro';
  await products.addProductToCart(productNeeded);
  await products.takeScreenshot('afterAdd');
  await products.goToCart();
  await cart.takeScreenshot('cartPage');
  await cart.checkout();

  await checkout.fillNameOnCard('shivani');
  await checkout.selectCountry('In', 'India');
  await checkout.takeScreenshot('checkoutFilled');

  await expect(page.locator('label[type="text"]')).toHaveText(email);
  await checkout.placeOrder();
  await checkout.takeScreenshot('orderPlaced');

  const orderIdRaw = await page.locator('label.ng-star-inserted').first().textContent();
  const orderid = orderIdRaw?.replace(/\|/g, '').trim();

  await orders.goToOrders();
  await orders.takeScreenshot('ordersPage');
  await expect(await orders.isOrderPresent(orderid)).toBeTruthy();
});