# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\register.spec.ts >> TS-02: User Registration >> TC-06: Check blank field errors on registration page
- Location: tests\UI\register.spec.ts:54:8

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#rightPanel h1.title')
Expected substring: "Welcome"
Received string:    "Signing up is easy!"
Timeout: 5000ms

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('#rightPanel h1.title')
    12 × locator resolved to <h1 class="title">Signing up is easy!</h1>
       - unexpected value "Signing up is easy!"

```

```yaml
- heading "Signing up is easy!" [level=1]
```

# Test source

```ts
  1  | import { Page, expect, Locator } from '@playwright/test';
  2  | 
  3  | export class RegisterPage {
  4  |   firstNameInput: Locator;
  5  |   lastNameInput: Locator;
  6  |   streetInput: Locator;
  7  |   cityInput: Locator;
  8  |   stateInput: Locator;
  9  |   zipCodeInput: Locator;
  10 |   phoneInput: Locator;
  11 |   ssnInput: Locator;
  12 |   usernameInput: Locator;
  13 |   passwordInput: Locator;
  14 |   confirmPasswordInput: Locator;
  15 |   registerBtn: Locator;
  16 |   duplicateUsernameError: Locator;
  17 | 
  18 |   constructor(private page: Page) {
  19 |     this.firstNameInput = this.page.locator('input[id="customer.firstName"]');
  20 |     this.lastNameInput = this.page.locator('input[id="customer.lastName"]');
  21 |     this.streetInput = this.page.locator('input[id="customer.address.street"]');
  22 |     this.cityInput = this.page.locator('input[id="customer.address.city"]');
  23 |     this.stateInput = this.page.locator('input[id="customer.address.state"]');
  24 |     this.zipCodeInput = this.page.locator('input[id="customer.address.zipCode"]');
  25 |     this.phoneInput = this.page.locator('input[id="customer.phoneNumber"]');
  26 |     this.ssnInput = this.page.locator('input[id="customer.ssn"]');
  27 |     this.usernameInput = this.page.locator('input[id="customer.username"]');
  28 |     this.passwordInput = this.page.locator('input[id="customer.password"]');
  29 |     this.confirmPasswordInput = this.page.locator('input[id="repeatedPassword"]');
  30 |     this.registerBtn = this.page.locator('input[value="Register"]');
  31 |     this.duplicateUsernameError = this.page.locator('span[id="customer.username.errors"]');
  32 |   }
  33 | 
  34 |   async navigateToRegisterPage() {
  35 |     await this.page.goto('/parabank/register.htm');
  36 |   }
  37 | 
  38 |   async registerUser(userData: any) {
  39 |     await this.firstNameInput.fill(userData.firstName);
  40 |     await this.lastNameInput.fill(userData.lastName);
  41 |     await this.streetInput.fill(userData.address);
  42 |     await this.cityInput.fill(userData.city);
  43 |     await this.stateInput.fill(userData.state);
  44 |     await this.zipCodeInput.fill(userData.zipCode);
  45 |     await this.phoneInput.fill(userData.phone);
  46 |     await this.ssnInput.fill(userData.ssn);
  47 |     await this.usernameInput.fill(userData.username);
  48 | 
  49 |     const targetPassword = userData.password;
  50 |     await this.passwordInput.fill(targetPassword);
  51 | 
  52 |     const confirmPasswordField = this.page.locator('#repeatedPassword');
  53 |     await confirmPasswordField.fill(targetPassword);
  54 |     await this.registerBtn.click();
  55 |   }
  56 | 
  57 |   async verifyDuplicateUsernameError() {
  58 |     await expect(this.duplicateUsernameError).toBeVisible();
  59 |     await expect(this.duplicateUsernameError).toHaveText('This username already exists.');
  60 |   }
  61 | 
  62 |   async verifyRegistrationSuccess() {
  63 |     const successTitle = this.page.locator('#rightPanel h1.title');
> 64 |     await expect(successTitle).toContainText('Welcome');
     |                                ^ Error: expect(locator).toContainText(expected) failed
  65 |   }
  66 | }
```