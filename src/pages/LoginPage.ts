import { Locator, Page } from '@playwright/test';
import UIActions from '../utils/UIActions';
import { LoginLocators } from '../locators/LoginLocators1';

export default class LoginPage {
    readonly username: Locator;
    readonly password: Locator;
    readonly loginBtn: Locator;

    constructor(private page: Page) {
        this.username = this.page.locator(LoginLocators.usernameInput);
        this.password = this.page.locator(LoginLocators.passwordInput);
        this.loginBtn = this.page.locator(LoginLocators.loginButton);
    }

    async goto() {
        await this.page.goto('/');
    }

    async login(user: string, pass: string) {
        await UIActions.fill(this.username, user);
        await UIActions.fill(this.password, pass);
        await UIActions.click(this.loginBtn);
    }
}