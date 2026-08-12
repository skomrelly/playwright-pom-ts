import {Page, Locator, expect} from '@playwright/test'

export class LoginPage {
    readonly page: Page
    readonly usernameInput: Locator
    readonly passwordInput: Locator
    readonly loginButton: Locator
    readonly loginerrorMsg: Locator

    constructor(page: Page) {
        this.page = page
        this.usernameInput = page.getByPlaceholder('Username')
        this.passwordInput = page.getByPlaceholder('Password')
        this.loginButton = page.getByRole('button',{name: 'Login'})
        this.loginerrorMsg = page.getByRole('heading', {name: /Epic sadface:/})
    }

    async gotohomepage() {
        await this.page.goto('https://www.saucedemo.com/')
        await expect(this.page).toHaveURL(/saucedemo/)
        await expect(this.usernameInput).toBeVisible()
    }

    async loginwith(username: string, password: string) {
        await expect(this.usernameInput).toBeVisible()
        await this.usernameInput.fill('standard_user')
        await this.passwordInput.fill('secret_sauce')
        await this.loginButton.click()
        await expect(this.page).toHaveURL(/inventory/)
    }

    async invalidloginerror(username: string, password: string) {
        await expect(this.usernameInput).toBeVisible()
        await this.usernameInput.fill('standard_user')
        await this.passwordInput.fill('secret_saucc')
        await this.loginButton.click()
        await expect(this.loginerrorMsg).toBeVisible()
    }
}