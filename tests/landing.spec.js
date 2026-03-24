import { test, expect } from '@playwright/test'
import { LandingPage } from '../pages/landing.page'

test.describe('Landing Feature', () =>{
    test('User can landing the page and load correctly', async({page}) =>{
        const landingPage = new LandingPage(page)
        await landingPage.navigate('/')
        await landingPage.isLoginBtnVisible()
    })
})