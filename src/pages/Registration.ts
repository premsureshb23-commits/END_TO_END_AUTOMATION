import { Locator, Page } from "@playwright/test";
export default class Registration {
    readonly Name: Locator;
    readonly Email: Locator;
    readonly Phone: Locator;
    readonly Address: Locator;
    readonly Gender: Locator
    readonly Days: Locator;
    readonly Country: Locator;
    readonly Colors: Locator;
    readonly Sorted: Locator;
    readonly Datefield1: Locator;
    readonly DatePicker1: Locator;
    readonly Datefield2: Locator;
    readonly DatePicker2: Locator;
    readonly Submit: Locator;

    constructor(private page: Page) {
        this.Name = this.page.locator("//input[@id='name']");
        this.Email = this.page.locator("//input[@id='email']");
        this.Phone = this.page.locator("//input[@id='phone']");
        this.Address = this.page.locator("//textarea[@id='textarea']");
        this.Gender = this.page.locator("//input[@id='male']");
        this.Days = this.page.locator("//input[@id='monday']");
        this.Country = this.page.locator("//select[@id='country']");
        this.Colors = this.page.locator("//select[@id='colors']/option[normalize-space()='Blue']");
        this.Sorted = this.page.locator("//select[@id='animals']/option[@value='cat']");
        this.Datefield1 = this.page.locator("//input[@id='datepicker']");
        this.DatePicker1 = this.page.locator("//table[@class='ui-datepicker-calendar']//td/a[text()='29']");
        this.Datefield2 = this.page.locator("//input[@id='txtDate']");
        this.DatePicker2 = this.page.locator("//table[@class='ui-datepicker-calendar']//td/a[text()='25']");
        this.Submit = this.page.locator("//button[@class='submit-btn']");
    }
async goto() {
await this.page.goto('/');
}

async fillForm() {
    await this.Name.fill('Prem Kumar');
    await this.Email.fill('test@test.com');
    await this.Phone.fill('9845556762');
    await this.Address.fill('123, Test Street, Test City');
    await this.Gender.click();
    await this.Days.click();
    await this.Country.selectOption('India');
    await this.Colors.click();
    await this.Sorted.click();
    await this.Datefield1.click();
    await this.DatePicker1.click();
    await this.Datefield2.click(); 
    await this.DatePicker2.click();
    await this.Submit.click();
}
}