export class AccountPage {
  constructor(page) {
    this.page = page;
    this.subAccountProfile = page.locator(':text-is("Profile")')
    this.btnEditName = page.getByRole('button', { name: 'Edit Name' })
    this.name = 'input[type="text"]'
    this.btnSubmit = page.getByRole('button', { name: 'Continue' })
  }

  async clickSubMenuProfile() {
    await this.subAccountProfile.click()
  }

  async clickBtnEditName(){
    await this.btnEditName.click()
  }

  async changeName(name){
    await this.clickSubMenuProfile()
    await this.clickBtnEditName()
    await this.page.fill(this.name, name)
    await this.btnSubmit.click()
  }
}