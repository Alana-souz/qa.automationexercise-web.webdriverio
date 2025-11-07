import Page from './page.js';
import { $ } from '@wdio/globals';

export default class HomePage extends Page {
    // Elementos
    get signUpLoginBtn() { return $('a[href="/login"]'); }

    // Ações
    open() {
        return super.open(); // abre a home
    }

    async goToSignUpLogin() {
        await this.signUpLoginBtn.waitForClickable();
        await this.signUpLoginBtn.click();
    }

    
}
