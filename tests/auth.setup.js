const { test: setup, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

setup('log in and save session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});