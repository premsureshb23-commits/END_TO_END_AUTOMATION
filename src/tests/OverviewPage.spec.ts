import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import { users } from '../testdata/users';
import CartPage from '../pages/CartPage';
import CheckOut from '../pages/CheckOut';
import Overview from '../pages/Overview';
import Completed from '../pages/Completed';  
import { userInformation } from '../testdata/userInformation';


test('User can finish checkout', async ({ page }) => {
    const overview = new Overview(page);
    await overview.clickFinish();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
}   );