import Page from './page.js';
import { $ } from '@wdio/globals';

export default class RegisterPage extends Page {
    // Account Information elements
    get titleAccountInformation() { return $('h2.title.text-center'); }
    get passwordInput() { return $('input[data-qa="password"]'); }
    get daysSelect() { return $('#days'); }
    get monthsSelect() { return $('#months'); }
    get yearsSelect() { return $('#years'); }
    get newsletterCheckbox() { return $('#newsletter'); }
    get offersCheckbox() { return $('#optin'); }
    
    // Address Information elements
    get firstNameInput() { return $('input[data-qa="first_name"]'); }
    get lastNameInput() { return $('input[data-qa="last_name"]'); }
    get companyInput() { return $('input[data-qa="company"]'); }
    get address1Input() { return $('input[data-qa="address"]'); }
    get address2Input() { return $('input[data-qa="address2"]'); }
    get countrySelect() { return $('#country'); }
    get stateInput() { return $('input[data-qa="state"]'); }
    get cityInput() { return $('input[data-qa="city"]'); }
    get zipcodeInput() { return $('input[data-qa="zipcode"]'); }
    get mobileNumberInput() { return $('input[data-qa="mobile_number"]'); }
    get createAccountButton() { return $('button[data-qa="create-account"]'); }

    async formAccountInformation(userData) {
        await this.passwordInput.waitForDisplayed();
        await this.passwordInput.setValue(userData.password);
        
        await this.daysSelect.waitForDisplayed();
        await this.daysSelect.selectByVisibleText(userData.day);
        
        await this.monthsSelect.waitForDisplayed();
        await this.monthsSelect.selectByVisibleText(userData.month);
        
        await this.yearsSelect.waitForDisplayed();
        await this.yearsSelect.selectByVisibleText(userData.year);
    }

    async checkNewsletter() {
        await this.newsletterCheckbox.waitForClickable();
        await this.newsletterCheckbox.click();
    }

    async checkOffers() {
        await this.offersCheckbox.waitForClickable();
        await this.offersCheckbox.click();
    }

    async formAdressInformation(userData) {
        await this.firstNameInput.waitForDisplayed();
        await this.firstNameInput.setValue(userData.firstName);
        
        await this.lastNameInput.waitForDisplayed();
        await this.lastNameInput.setValue(userData.lastName);
        
        await this.companyInput.waitForDisplayed();
        await this.companyInput.setValue(userData.company);
        
        await this.address1Input.waitForDisplayed();
        await this.address1Input.setValue(userData.address1);
        
        await this.address2Input.waitForDisplayed();
        await this.address2Input.setValue(userData.address2);
        
        await this.countrySelect.waitForDisplayed();
        await this.countrySelect.selectByVisibleText(userData.country);
        
        await this.stateInput.waitForDisplayed();
        await this.stateInput.setValue(userData.state);
        
        await this.cityInput.waitForDisplayed();
        await this.cityInput.setValue(userData.city || 'New York');
        
        await this.zipcodeInput.waitForDisplayed();
        await this.zipcodeInput.setValue(userData.zipcode || '10001');
        
        await this.mobileNumberInput.waitForDisplayed();
        await this.mobileNumberInput.setValue(userData.mobileNumber || '1234567890');
    }

    async createNewAccount() {
        await this.createAccountButton.waitForClickable();
        await this.createAccountButton.click();
    }
}
