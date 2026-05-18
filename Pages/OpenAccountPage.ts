import { Page, expect, Locator } from '@playwright/test';

export class OpenAccountPage {
  accountTypeDropdown: Locator;
  fundingAccountDropdown: Locator;
  submitAccountBtn: Locator;
  successTitle: Locator;
  successParagraph: Locator;

  constructor(private page: Page) {
    this.accountTypeDropdown = this.page.locator('#type');
    this.fundingAccountDropdown = this.page.locator('#fromAccountId');
    this.submitAccountBtn = this.page.locator('input[value="Open New Account"]');
    this.successTitle = this.page.locator('.title');
    this.successParagraph = this.page.locator('p');
  }

  async navigateToOpenAccountPage() {
    await this.page.click('a[href*="openaccount.htm"]');
  }

  async createNewAccount(accountType: '0' | '1', sourceAccountId?: string) {
    await this.accountTypeDropdown.waitFor({ state: 'visible' });
    await this.accountTypeDropdown.selectOption(accountType);
    if (sourceAccountId) {
      await this.fundingAccountDropdown.waitFor({ state: 'visible' });
      await this.fundingAccountDropdown.selectOption(sourceAccountId);
    }

    await expect(this.accountTypeDropdown).toHaveValue(accountType);

    await this.submitAccountBtn.click();
  }

  async verifyAccountCreationSuccess() {
    const successHeader = this.page.locator('h1:has-text("Account Opened!")');
    await expect(successHeader).toHaveText('Account Opened!');

    const specificSuccessParagraph = this.page.locator('p:has-text("Congratulations, your account is now open.")');
    await expect(specificSuccessParagraph).toHaveText('Congratulations, your account is now open.');
  }
}