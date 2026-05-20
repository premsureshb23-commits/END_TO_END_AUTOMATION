import { Locator } from "@playwright/test";

export default class UIActions {
    static async fill(locator: Locator, value: string) {
        await locator.fill(value);  
    }
    static async click(locator: Locator) {
        await locator.click();
    }
}