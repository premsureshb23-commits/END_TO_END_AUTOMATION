import { Page, Locator } from '@playwright/test';
import UIActions from '../utils/UIActions';
import { CompletedLocators } from '../locators/CompletedLocators6';
export default class Completed {
    readonly backHomeBtn: Locator;
    constructor(private page: Page) {
        this.backHomeBtn = this.page.locator(CompletedLocators.backHomeBtn);
    }   
    async clickBackHome() {
        await UIActions.click(this.backHomeBtn);
    }   
}   