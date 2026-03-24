import { expect } from '@playwright/test'

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = 'input[name="email"]';
    this.password = 'input[name="password"]';
    this.loginBtn = 'button[type="submit"]';
    this.accordionLoginEmailPassword = "//button[@class='cursor-pointer']//*[name()='svg']"
  }

  async login(email, password) {
    await this.page.click(this.accordionLoginEmailPassword)
    await this.page.fill(this.email, email);
    await this.page.fill(this.password, password);
    await this.page.click(this.loginBtn);
  }

  async validateLoginPage(){
    await expect(this.page).toHaveTitle(/Eklipse/i);
  }
}