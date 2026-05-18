import { Page, expect, Locator } from '@playwright/test';

export class RegisterPage {
  firstNameInput: Locator;
  lastNameInput: Locator;
  streetInput: Locator;
  cityInput: Locator;
  stateInput: Locator;
  zipCodeInput: Locator;
  phoneInput: Locator;
  ssnInput: Locator;
  usernameInput: Locator;
  passwordInput: Locator;
  confirmPasswordInput: Locator;
  registerBtn: Locator;
  duplicateUsernameError: Locator;

  constructor(private page: Page) {
    this.firstNameInput = this.page.locator('input[id="customer.firstName"]');
    this.lastNameInput = this.page.locator('input[id="customer.lastName"]');
    this.streetInput = this.page.locator('input[id="customer.address.street"]');
    this.cityInput = this.page.locator('input[id="customer.address.city"]');
    this.stateInput = this.page.locator('input[id="customer.address.state"]');
    this.zipCodeInput = this.page.locator('input[id="customer.address.zipCode"]');
    this.phoneInput = this.page.locator('input[id="customer.phoneNumber"]');
    this.ssnInput = this.page.locator('input[id="customer.ssn"]');
    this.usernameInput = this.page.locator('input[id="customer.username"]');
    this.passwordInput = this.page.locator('input[id="customer.password"]');
    this.confirmPasswordInput = this.page.locator('input[id="repeatedPassword"]');
    this.registerBtn = this.page.locator('input[value="Register"]');
    this.duplicateUsernameError = this.page.locator('span[id="customer.username.errors"]');
  }

  async navigateToRegisterPage() {
    await this.page.goto('/parabank/register.htm');
  }

  async registerUser(userData: any) {
    await this.firstNameInput.fill(userData.firstName);
    await this.lastNameInput.fill(userData.lastName);
    await this.streetInput.fill(userData.address);
    await this.cityInput.fill(userData.city);
    await this.stateInput.fill(userData.state);
    await this.zipCodeInput.fill(userData.zipCode);
    await this.phoneInput.fill(userData.phone);
    await this.ssnInput.fill(userData.ssn);
    await this.usernameInput.fill(userData.username);

    const targetPassword = userData.password;
    await this.passwordInput.fill(targetPassword);

    const confirmPasswordField = this.page.locator('#repeatedPassword');
    await confirmPasswordField.fill(targetPassword);
    await this.registerBtn.click();
  }

  async verifyDuplicateUsernameError() {
    await expect(this.duplicateUsernameError).toBeVisible();
    await expect(this.duplicateUsernameError).toHaveText('This username already exists.');
  }

  async verifyRegistrationSuccess() {
    const successTitle = this.page.locator('#rightPanel h1.title');
    await expect(successTitle).toContainText('Welcome');
  }
}