import { Locator, Page, expect } from '@playwright/test';
import { HomeLocators } from '../locators/HomeLocators2';
import UIActions from '../utils/UIActions';

export default class HomePage {
    readonly addToCartBtn: Locator;
    readonly clickCart: Locator;

    constructor(private page: Page) {
        this.addToCartBtn = this.page.locator(HomeLocators.addToCartBtn);
        this.clickCart = this.page.locator(HomeLocators.clickCart);
    }
    async addToCart() {
        await UIActions.click(this.addToCartBtn);
    
    }

    
    async clickCartIcon() {
        await UIActions.click(this.clickCart);    
    }
}