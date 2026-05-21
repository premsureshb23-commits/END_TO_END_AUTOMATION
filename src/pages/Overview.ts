import { Page, Locator } from '@playwright/test';
import UIActions from '../utils/UIActions';
import { OverviewLocators } from '../locators/OverviewLocators5';   
export default class Overview {
    readonly finishBtn: Locator;    
    constructor(private page: Page) {
        this.finishBtn = this.page.locator(OverviewLocators.finsishBtn);
    }
    async clickFinish() {
        await UIActions.click(this.finishBtn);
    }   
}   