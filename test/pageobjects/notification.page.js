import Page from './page.js';
import { $ } from '@wdio/globals';

export default class NotificationPage extends Page {
    get successMessage() { return $('h2[data-qa="account-created"]'); }
    get continueBtn() { return $('a[data-qa="continue-button"]'); }

    isAccountCreated() {
        return this.successMessage.waitForDisplayed();
    }

    continue() {
        this.continueBtn.click();
    }
}
