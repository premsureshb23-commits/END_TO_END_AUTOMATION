import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';   
import { LoginLocators } from '../locators/LoginLocators1';
import { users } from '../testdata/users';
test('Locked out user cannot login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/');
    await loginPage.login(users.loggedOutUser.username, users.loggedOutUser.password);
    await expect(page.locator(LoginLocators.errorMessage)).toBeVisible();
 
});