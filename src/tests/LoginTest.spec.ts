import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import { users } from '../testdata/users';
import CartPage from '../pages/CartPage';
import CheckOut from '../pages/CheckOut';
import Overview from '../pages/Overview';
import Completed from '../pages/Completed';  
import { userInformation } from '../testdata/userInformation';

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
});

test('User can login and logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});   
test('User can add product to cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.addToCart();
    await homePage.clickCartIcon();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
});
test('User can check car details', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.clickCheckout(); 
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
});
test('User can fill checkout details', async ({ page }) => {
    const checkOut = new CheckOut(page);
    await checkOut.enterFirstName(userInformation.firstName);
    await checkOut.enterLastName(userInformation.lastName);
    await checkOut.enterZipCode(userInformation.zipCode);
    await checkOut.clickContinue();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
});  
test('User can finish checkout', async ({ page }) => {
    const overview = new Overview(page);
    await overview.clickFinish();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
}   );
test('User can navigate back to home', async ({ page }) => {
    const completed = new Completed(page);
    await completed.clickBackHome();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
}); 
