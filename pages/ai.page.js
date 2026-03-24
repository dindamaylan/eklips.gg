export class AIPage {
  constructor(page) {
    this.page = page;
    this.generateBtn = 'text=Generate Highlight';
    this.processingText = 'text=Processing';
    this.completedText = 'text=Completed';
  }

  async generateHighlight() {
    await this.page.click(this.generateBtn);
  }

  async waitForCompletion() {
    await this.page.waitForSelector(this.processingText);
    await this.page.waitForSelector(this.completedText, { timeout: 60000 });
  }
}