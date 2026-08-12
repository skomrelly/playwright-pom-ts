import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage.js'

test('verify login', async ({page}) => {
    const loginPage = new LoginPage(page)

    await loginPage.gotohomepage()
    await loginPage.invalidloginerror(process.env.Username || '', process.env.InvalidPassword || '' )
    await loginPage.loginwith(process.env.Username || '', process.env.Password || '' )
})
