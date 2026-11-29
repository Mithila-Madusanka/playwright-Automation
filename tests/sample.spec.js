const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const loginData = require('../test-data/loginData.json');


test.describe.serial('Login Flow check', () => {

    test('Verify successful login @smoke', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();
        // await page.pause()

        await loginPage.login(loginData.validUser.username, loginData.validUser.password);

        await loginPage.verifyDashboard();

    });

    test('Verify invalid login1 @smoke', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();
        //await page.pause()

        await loginPage.login(loginData.invalidUser.username, loginData.invalidUser.password);

        await loginPage.verifyInvalidLogin()

    });

    test('Verify invalid login2 @smoke', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();
        //await page.pause()

        await loginPage.login(loginData.invalidUser.username, loginData.invalidUser.password);

        await loginPage.verifyInvalidLogin()

    });

    test('Verify invalid login3 @smoke', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();
        //await page.pause()

        await loginPage.login(loginData.invalidUser.username, loginData.invalidUser.password);

        await loginPage.verifyInvalidLogin()

    });

})

