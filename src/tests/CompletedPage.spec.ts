import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import { users } from '../testdata/users';
import CartPage from '../pages/CartPage';
import CheckOut from '../pages/CheckOut';
import Overview from '../pages/Overview';
import Completed from '../pages/Completed';  
import { userInformation } from '../testdata/userInformation';

  
test('User can navigate back to home', async ({ page }) => {
    const completed = new Completed(page);
    await completed.clickBackHome();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
}); 