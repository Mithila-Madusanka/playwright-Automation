const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.username = page.getByRole('textbox', { name: 'username' })
        this.password = page.getByRole('textbox', { name: 'password' })
        this.loginButton = page.getByRole('button', { name: 'Login' })
        this.dashboardTitle = page.getByRole('heading', {name:'Dashboard'})
        this.loginError = page.getByRole('alert')
    }

    // Navigate to login page
    async navigate() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    }

    // Login method
    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    // Verify dashboard
    async verifyDashboard() {
        await expect(this.dashboardTitle).toHaveText('Dashboard');
    }

    async verifyInvalidLogin(){
        await expect(this.loginError).toHaveText('Invalid credentials')
    }
}

module.exports = LoginPage;