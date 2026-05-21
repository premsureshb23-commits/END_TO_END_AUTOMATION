import { Page, Locator } from '@playwright/test';
import UIActions from '../utils/UIActions';
import { CartPageLocators } from '../locators/CartPageLocators3';     

export default class CartPage {
    readonly checkoutBtn: Locator;
    readonly continueShoppingBtn: Locator;

    constructor(private page: Page) {
        this.checkoutBtn = this.page.locator(CartPageLocators.checkoutBtn);
        this.continueShoppingBtn = this.page.locator(CartPageLocators.continueShoppingBtn);
    }  
    async clickCheckout() {
        await UIActions.click(this.checkoutBtn);
    } 
}

