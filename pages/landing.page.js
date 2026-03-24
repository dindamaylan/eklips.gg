export class LandingPage {
    constructor(page) {
        this.page = page;
        this.directLoginPage = 'a.btn.btn-login:visible'
    }

    async navigate(path) {
        await this.page.goto(path);
    }

    async clickLoginButton() {
        await this.page.click(this.directLoginPage);
    }

    async isLoginBtnVisible() {
        return await this.page.isVisible(this.directLoginPage);
    }
}