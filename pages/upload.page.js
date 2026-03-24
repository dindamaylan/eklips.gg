export class UploadPage {
  constructor(page) {
    this.page = page;
    this.uploadBtn = page.getByRole('button', { name: 'Import Stream' });
    this.fileInput = page.locator('input[type="file"]'); 
  }

  async uploadVideo(filePath) {
    await this.uploadBtn.scrollIntoViewIfNeeded();
    await this.uploadBtn.click(); 

    await this.fileInput.setInputFiles(filePath); 
  }
}