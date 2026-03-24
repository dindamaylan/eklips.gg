import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing.page.js';
import { LoginPage } from '../pages/login.page.js';
import { HomePage } from '../pages/home.page.js';
import { UploadPage } from '../pages/upload.page.js';
import { testData } from '../fixtures/test-data.js';
import { errorMsg } from '../fixtures/error-msg.js'

test.describe('Upload Feature', () => {

  test.beforeEach(async ({ page }) => {
    const landing = new LandingPage(page)
    const login = new LoginPage(page)
    const home = new HomePage(page)

    await landing.navigate('/login')
    await login.login(testData.user.valid.email, testData.user.valid.password);
    await home.clickBtnCloseModals()
  });

  test('Upload valid video file', async ({ page }) => {
    const upload = new UploadPage(page);

    await upload.uploadVideo(testData.video.valid);
    await expect(page.getByText(/import is in progress/i)).toBeVisible();
  });

  test('Upload invalid duration format', async ({ page }) => {
    const upload = new UploadPage(page);

    await upload.uploadVideo(testData.video.mini);
    await expect(page.getByText(errorMsg.uploadStream, { exact: true })).toBeVisible();
  });
});