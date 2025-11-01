import { $ } from '@wdio/globals';
import HomePage from '../pageobjects/home.page.js';
import LoginPage from '../pageobjects/login.page.js';
import RegisterPage from '../pageobjects/register.page.js';
import NotificationPage from '../pageobjects/notification.page.js';
import { generateNewFakeUser } from '../helpers/faker.js';

let homePage, loginPage, registerPage, notificationPage, userData;

describe('Register User Test', () => {
    before(async () => {
        homePage = new HomePage();
        loginPage = new LoginPage();
        registerPage = new RegisterPage();
        notificationPage = new NotificationPage();

        userData = generateNewFakeUser();
        await homePage.open();
    });

    it('should register a new user successfully', async () => {
        // Navigate to signup page
        await homePage.goToSignUpLogin();
        
        // Fill signup form
        await loginPage.enterName(userData.name);
        await loginPage.enterEmail(userData.email);
        await loginPage.submitSignUp();
        
        // Verify account information page is displayed
        await expect(registerPage.titleAccountInformation).toBeDisplayed();
        await expect(registerPage.titleAccountInformation).toHaveText('ENTER ACCOUNT INFORMATION');
        
        // Fill account details
        await registerPage.formAccountInformation(userData);
        
        // Subscribe to newsletter and special offers
        await registerPage.checkNewsletter();
        await registerPage.checkOffers();
        
        // Fill address information
        await registerPage.formAdressInformation(userData);
        
        // Create account
        await registerPage.createNewAccount();
        
        // Verify success message
        await expect(notificationPage.successMessage).toBeDisplayed();
    });
});
