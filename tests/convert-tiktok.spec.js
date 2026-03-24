import { test, expect } from '@playwright/test'
import { LandingPage } from '../pages/landing.page'
import { LoginPage } from '../pages/login.page'
import { HomePage } from '../pages/home.page'
import { testData } from '../fixtures/test-data'

test.describe('convert tiktok feature', () =>{
    test.beforeEach(async ({page})=>{
        const landing = new LandingPage(page)
        const login = new LoginPage(page)
        const home = new HomePage(page)
        
        await landing.navigate('/login')
        await login.login(testData.user.valid.email, testData.user.valid.password);
        await home.clickBtnCloseModals()
    })

    test('User can open feature convert video to TikTok from Quick Access', async ({ page }) => {
        const home = new HomePage(page)
        await home.clickQuickActionConvertTiktok()
        await expect(page.getByText(/Choose a clip to edit/i)).toBeVisible();
    })
})