import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import { users } from '../testdata/users';
import CartPage from '../pages/CartPage';
import CheckOut from '../pages/CheckOut';
import Overview from '../pages/Overview';
import Completed from '../pages/Completed';  
import { userInformation } from '../testdata/userInformation';


test('User can fill checkout details', async ({ page }) => {
    const checkOut = new CheckOut(page);
    await checkOut.enterFirstName(userInformation.firstName);
    await checkOut.enterLastName(userInformation.lastName);
    await checkOut.enterZipCode(userInformation.zipCode);
    await checkOut.clickContinue();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
});  