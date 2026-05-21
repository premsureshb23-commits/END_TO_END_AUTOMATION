import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import { users } from '../testdata/users';
import CartPage from '../pages/CartPage';
import CheckOut from '../pages/CheckOut';
import Overview from '../pages/Overview';
import Completed from '../pages/Completed';  
import { userInformation } from '../testdata/userInformation';

test('User can add product to cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.addToCart();
    await homePage.clickCartIcon();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
});
