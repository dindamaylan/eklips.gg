export class HomePage {
    constructor(page) {
        this.page = page
        this.btnCloseModals = "//button[@class='absolute rounded-full size-6 text-ek-grey-light hover:bg-ek-grey-light/30 cursor-pointer top-4 md:top-6 right-4 md:right-6 z-50']//*[name()='svg']"
        this.btnQuickConvertTiktok = page.locator("//img[@alt='Convert to Tiktok']")
        this.btnQuickAiEdit = page.locator("//img[@alt='AI Edit']")
        
        this.profile = page.locator("//*[name()='path' and contains(@d,'M12 2.5a5.')]");
        this.accountSettings = page.locator('span').filter({ hasText: 'Account Settings' }).last()
    }

    async isModalsBannerVisible() {
        return await this.page.isVisible(this.btnCloseModals);
    }

    async clickBtnCloseModals(){
        if (this.isModalsBannerVisible) {
            await this.page.click(this.btnCloseModals)   
            await this.page.waitForTimeout(500)
        }
    }
    
    async clickMenuAccount(){
        await this.profile.click()
        await this.accountSettings.click()
    }

    async clickQuickActionConvertTiktok(){
        await this.btnQuickConvertTiktok.scrollIntoViewIfNeeded();
        await this.btnQuickConvertTiktok.click()
    }

    async clickQuickActionAiEdit(){
        await this.btnQuickAiEdit.scrollIntoViewIfNeeded();
        await this.btnQuickAiEdit.click()
    }
}