import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing.page.js';
import { LoginPage } from '../pages/login.page.js';
import { HomePage } from '../pages/home.page.js';
import { AIPage } from '../pages/ai.page.js';
import { testData } from '../fixtures/test-data.js'

test.describe('AI Highlight Feature', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page)
    const landing = new LandingPage(page)
    const home = new HomePage(page)
    
    await landing.navigate('/login')
    await login.login(testData.user.valid.email, testData.user.valid.password);
    await home.clickBtnCloseModals()
  });

  test('User can open feature AI Edit from Quick Access', async ({ page }) => {
    const home = new HomePage(page)

    await home.clickQuickActionAiEdit()
    await expect(page.getByText(/Choose a clip to edit/i)).toBeVisible();

    // const ai = new AIPage(page);

    // await ai.generateHighlight();

    // await expect(page.locator('text=Processing')).toBeVisible();

    // await ai.waitForCompletion();

    // await expect(page.locator('video')).toBeVisible();
  });

  // test('Generate highlight without video', async ({ page }) => {
  //   const ai = new AIPage(page);

  //   // Simulasi belum ada video
  //   await page.reload();

  //   await ai.generateHighlight();

  //   await expect(page.locator('text=No video')).toBeVisible();
  // });

});