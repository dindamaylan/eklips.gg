import { test, expect } from '@playwright/test'
import { LandingPage } from '../pages/landing.page'
import { LoginPage } from '../pages/login.page'
import { HomePage } from '../pages/home.page'
import { AccountPage } from '../pages/account.page'
import { testData } from '../fixtures/test-data';

test.describe('Account Feature', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page)
    const landing = new LandingPage(page)
    const home = new HomePage(page)

    await landing.navigate('/login')
    await login.login(testData.user.valid.email, testData.user.valid.password);
    await home.clickBtnCloseModals()
  });

  test('User can open account settings', async ({ page }) => {
    const home = new HomePage(page);
    
    await home.clickMenuAccount()
    await expect(page).toHaveURL(/account/)
  });

  test('User can open sub menu profile in account settings', async ({ page }) => {
    const home = new HomePage(page)
    const account = new AccountPage(page)
    
    await home.clickMenuAccount()
    await account.clickSubMenuProfile()
    await expect(page).toHaveURL(/profile/)
    await expect(page.getByText(/Your Profile/i)).toBeVisible();
  });

  test('User can change name in sub menu profile account settings', async ({ page }) => {
    const home = new HomePage(page)
    const account = new AccountPage(page)
    const name = "dinda"
    
    await home.clickMenuAccount()
    await account.clickSubMenuProfile()
    await expect(page).toHaveURL(/profile/)
    await expect(page.getByText(/Your Profile/i)).toBeVisible()
    await account.changeName(name)
    await expect(page.locator(`//div[normalize-space()='${name}']`)).toBeVisible()
  });
})