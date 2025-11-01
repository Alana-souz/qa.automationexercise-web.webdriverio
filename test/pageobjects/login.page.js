import Page from './page.js';
import { $ } from '@wdio/globals';

export default class LoginPage extends Page {
    get nameInput() { return $('input[data-qa="signup-name"]'); }
    get emailInput() { return $('input[data-qa="signup-email"]'); }
    get signUpButton() { return $('button[data-qa="signup-button"]'); }

    async enterName(name) {
        await this.nameInput.waitForDisplayed();
        await this.nameInput.setValue(name);
    }

    async enterEmail(email) {
        await this.emailInput.waitForDisplayed();
        await this.emailInput.setValue(email);
    }

    async submitSignUp() {
        await this.signUpButton.waitForClickable();
        await this.signUpButton.click();
    }
}
