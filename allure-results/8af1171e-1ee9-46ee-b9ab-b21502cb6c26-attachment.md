# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\register.spec.ts >> TS-02: User Registration >> TC-08: Try to register with an existing username, then login and open a CHECKING account
- Location: tests\UI\register.spec.ts:69:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[id="customer.firstName"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - heading "Error 1015" [level=1] [ref=e5]
    - generic [ref=e6]: "Ray ID: 9fdad42a98733106 •"
    - generic [ref=e7]: 2026-05-18 12:22:41 UTC
    - heading "You are being rate limited" [level=2] [ref=e8]
  - generic [ref=e10]:
    - heading "What happened?" [level=2] [ref=e11]
    - paragraph [ref=e12]: The owner of this website (parabank.parasoft.com) has banned you temporarily from accessing this website.
    - paragraph [ref=e13]:
      - text: Please see
      - link "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1015/" [ref=e14] [cursor=pointer]:
        - /url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1015/
      - text: for more details.
  - generic [ref=e16]:
    - text: Was this page helpful?
    - button "Yes" [ref=e17] [cursor=pointer]
    - button "No" [ref=e18] [cursor=pointer]
  - paragraph [ref=e20]:
    - generic [ref=e21]:
      - text: "Cloudflare Ray ID:"
      - strong [ref=e22]: 9fdad42a98733106
    - text: •
    - generic [ref=e23]:
      - text: "Your IP:"
      - button "Click to reveal" [ref=e24] [cursor=pointer]
      - text: •
    - generic [ref=e25]:
      - text: Performance & security by
      - link "Cloudflare" [ref=e26] [cursor=pointer]:
        - /url: https://www.cloudflare.com/5xx-error-landing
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
> 39 |     await this.firstNameInput.fill(userData.firstName);
     |                               ^ Error: locator.fill: Test timeout of 30000ms exceeded.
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
  64 |     await expect(successTitle).toContainText('Welcome');
  65 |   }
  66 | }
```