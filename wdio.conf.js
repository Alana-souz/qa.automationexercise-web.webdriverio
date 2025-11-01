import { join } from 'path';

export const config = {
    runner: 'local',

    specs: [
        './test/specs/**/*.e2e.js'
    ],

    maxInstances: 1,
    
    framework: 'mocha',
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: [
                '--headless=new', // ✅ versão mais estável no Chrome 120+
                '--disable-gpu',
                '--no-sandbox',
                '--disable-dev-shm-usage',
                '--window-size=1920,1080',
            ],
        },
    }],

    logLevel: 'info',
    bail: 0,
    baseUrl: 'https://automationexercise.com',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: [], // ✅ WDIO 9 já tem o driver embutido via WebDriver BiDi

    framework: 'mocha',

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }],
    ],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
    },

    /**
     * 🔹 Antes de rodar qualquer teste, garante que browser, $, e $$ existam.
     */
    before: async function () {
        global.browser = await browser;
        global.$ = browser.$.bind(browser);
        global.$$ = browser.$$.bind(browser);
    },
};
