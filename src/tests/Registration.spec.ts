import {test, expect} from '@playwright/test';
import Regustration from '../pages/Registration';
test('Registration form test', async ({page}) => {
    const registration = new Regustration(page);
    await registration.goto();
    await registration.fillForm();  
});
