const { test, expect } = require('@playwright/test');


async function login(page, username, password) {
  await page.fill('#user-name', username);
  await page.fill('#password', password);
  await page.click('#login-button');
}
//pass ถูก
test('should login successfully with valid credentials', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await login(page, 'standard_user', 'secret_sauce');
   
  await expect(page).toHaveURL(/inventory/);
});
//pass ผิด
test('should show error for invalid login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await login(page, 'standard_user', '12345678');

  const error = page.locator('[data-test="error"]');
  await expect(error).toBeVisible();
});