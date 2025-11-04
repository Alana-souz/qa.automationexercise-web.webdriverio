import { $ } from '@wdio/globals';
import HomePage from '../pageobjects/home.page.js';
import LoginPage from '../pageobjects/login.page.js';
import RegisterPage from '../pageobjects/register.page.js';
import NotificationPage from '../pageobjects/notification.page.js';
import { generateNewFakeUser } from '../helpers/faker.js';

let homePage, loginPage, registerPage, notificationPage, userData;

describe('Registrar um usuário', () => {
    before(async () => {
        homePage = new HomePage();
        loginPage = new LoginPage();
        registerPage = new RegisterPage();
        notificationPage = new NotificationPage();

        userData = generateNewFakeUser();
        await homePage.open();
    });

    it('Deve registrar um novo usuário com sucesso', async () => {
        await homePage.goToSignUpLogin();
        await loginPage.enterName(userData.name);
        await loginPage.enterEmail(userData.email);
        await loginPage.submitSignUp();
        await expect(registerPage.titleAccountInformation).toBeDisplayed();
        await expect(registerPage.titleAccountInformation).toHaveText('ENTER ACCOUNT INFORMATION');
        await registerPage.formAccountInformation(userData);
        await registerPage.checkNewsletter();
        await registerPage.checkOffers();
        await registerPage.formAdressInformation(userData);
        await registerPage.createNewAccount();
        await expect(notificationPage.successMessage).toBeDisplayed();
    });
});
