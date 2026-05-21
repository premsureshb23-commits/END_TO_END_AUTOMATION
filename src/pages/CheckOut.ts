import { Page, Locator } from '@playwright/test';
import UIActions from '../utils/UIActions';
import { CheckOutLocators } from '../locators/CheckOutLocator4';

export default class CheckOut {
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly zipCodeInput: Locator;
    readonly continueBtn: Locator;  
    constructor(private page: Page) {
        this.firstNameInput = this.page.locator(CheckOutLocators.firstNameInput);
        this.lastNameInput = this.page.locator(CheckOutLocators.lastNameInput); 
        this.zipCodeInput = this.page.locator(CheckOutLocators.zipCodeInput);
        this.continueBtn = this.page.locator(CheckOutLocators.continueBtn);
    }
    async enterFirstName(firstName: string) {
        await UIActions.fill(this.firstNameInput, firstName);
    }

    async enterLastName(lastName: string) {
        await UIActions.fill(this.lastNameInput, lastName);
    }

    async enterZipCode(zipCode: string) {
        await UIActions.fill(this.zipCodeInput, zipCode);
    }

    async clickContinue() {
        await UIActions.click(this.continueBtn);
    }
}
