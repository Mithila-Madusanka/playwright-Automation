const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const loginData = require('../test-data/loginData.json');
//import dotenv from 'dotenv';
//dotenv.config()



test.describe.serial('Login Flow check', () => {

    test.only('Verify successful login @smoke', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();
        await page.pause()
        // await page.goto('/')

        await loginPage.login(process.env.USER_NAME, process.env.PASSWORD);
        console.log(process.env.PASSWORD)
        console.log(process.env.USER_NAME)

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

