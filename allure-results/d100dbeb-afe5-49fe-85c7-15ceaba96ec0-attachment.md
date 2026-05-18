# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\register.spec.ts >> TS-02: User Registration >> TC-08: Try to register with an existing username, then login and open a CHECKING account
- Location: tests\UI\register.spec.ts:69:7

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
    9 × locator resolved to <h1 class="title">Signing up is easy!</h1>
      - unexpected value "Signing up is easy!"

```

```yaml
- heading "Signing up is easy!" [level=1]
```

# Test source

```ts
  1  | import { Page, expect, Locator } from '@playwright/test';
  2  | import { logger } from '../Util/Logger';
  3  | 
  4  | export class RegisterPage {
  5  |   firstNameInput: Locator;
  6  |   lastNameInput: Locator;
  7  |   streetInput: Locator;
  8  |   cityInput: Locator;
  9  |   stateInput: Locator;
  10 |   zipCodeInput: Locator;
  11 |   phoneInput: Locator;
  12 |   ssnInput: Locator;
  13 |   usernameInput: Locator;
  14 |   passwordInput: Locator;
  15 |   confirmPasswordInput: Locator;
  16 |   registerBtn: Locator;
  17 |   duplicateUsernameError: Locator;
  18 | 
  19 |   constructor(private page: Page) {
  20 |     this.firstNameInput = this.page.locator('input[id="customer.firstName"]');
  21 |     this.lastNameInput = this.page.locator('input[id="customer.lastName"]');
  22 |     this.streetInput = this.page.locator('input[id="customer.address.street"]');
  23 |     this.cityInput = this.page.locator('input[id="customer.address.city"]');
  24 |     this.stateInput = this.page.locator('input[id="customer.address.state"]');
  25 |     this.zipCodeInput = this.page.locator('input[id="customer.address.zipCode"]');
  26 |     this.phoneInput = this.page.locator('input[id="customer.phoneNumber"]');
  27 |     this.ssnInput = this.page.locator('input[id="customer.ssn"]');
  28 |     this.usernameInput = this.page.locator('input[id="customer.username"]');
  29 |     this.passwordInput = this.page.locator('input[id="customer.password"]');
  30 |     this.confirmPasswordInput = this.page.locator('input[id="repeatedPassword"]');
  31 |     this.registerBtn = this.page.locator('input[value="Register"]');
  32 |     this.duplicateUsernameError = this.page.locator('span[id="customer.username.errors"]');
  33 |   }
  34 | 
  35 |   async navigateToRegisterPage() {
  36 |     await this.page.goto('/parabank/register.htm');
  37 |   }
  38 | 
  39 |   async registerUser(userData: any) {
  40 |     await this.firstNameInput.fill(userData.firstName);
  41 |     await this.lastNameInput.fill(userData.lastName);
  42 |     await this.streetInput.fill(userData.address);
  43 |     await this.cityInput.fill(userData.city);
  44 |     await this.stateInput.fill(userData.state);
  45 |     await this.zipCodeInput.fill(userData.zipCode);
  46 |     await this.phoneInput.fill(userData.phone);
  47 |     await this.ssnInput.fill(userData.ssn);
  48 |     await this.usernameInput.fill(userData.username);
  49 | 
  50 |     const targetPassword = userData.password;
  51 |     await this.passwordInput.fill(targetPassword);
  52 | 
  53 |     const confirmPasswordField = this.page.locator('#repeatedPassword');
  54 |     await confirmPasswordField.fill(targetPassword);
  55 | 
  56 |     await this.registerBtn.click();
  57 |   }
  58 | 
  59 |   async verifyDuplicateUsernameError() {
  60 |     await expect(this.duplicateUsernameError).toBeVisible();
  61 |     await expect(this.duplicateUsernameError).toHaveText('This username already exists.');
  62 |   }
  63 | 
  64 |   async verifyRegistrationSuccess() {
  65 |     const successTitle = this.page.locator('#rightPanel h1.title');
> 66 |     await expect(successTitle).toContainText('Welcome');
     |                                ^ Error: expect(locator).toContainText(expected) failed
  67 |   }
  68 | }
```