import { test, expect } from '@playwright/test'
import { LandingPage } from '../pages/landing.page'
import { LoginPage } from '../pages/login.page'
import { testData } from '../fixtures/test-data'

test.describe('Login Feature', () => {

  test.beforeEach(async ({ page }) => {
    const landing = new LandingPage(page)
    const login = new LoginPage(page);

    await landing.navigate('/')
    await landing.clickLoginButton()
    await login.validateLoginPage()
  });

  test('Login success with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.login(testData.user.valid.email, testData.user.valid.password);
    await expect(page).toHaveURL(/home/);
  });

  test('Login failed with invalid password', async ({ page }) => {
    const login = new LoginPage(page);

    await login.login(testData.user.invalid.email, testData.user.invalid.password);
    await expect(page.getByRole('heading', { name: 'Login Failed' })).toBeVisible()
  });

});