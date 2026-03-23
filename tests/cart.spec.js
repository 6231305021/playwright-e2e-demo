const { test, expect } = require('@playwright/test');

test('should add item to cart successfully', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // login ก่อน
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
   await page.waitForTimeout(5000)
  // add to cart
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
await page.waitForTimeout(5000)
  // verify cart badge
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');
});