# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\login.spec.ts >> TS-01: Demo User Login and Account Tests >> TC-02: Login with invalid credentials shows error
- Location: tests\UI\login.spec.ts:23:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[name="username"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - heading "Error 1015" [level=1] [ref=e5]
    - generic [ref=e6]: "Ray ID: 9fda9884ee186d9f •"
    - generic [ref=e7]: 2026-05-18 11:41:57 UTC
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
      - strong [ref=e22]: 9fda9884ee186d9f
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
  3  | export class LoginPage {
  4  |   usernameInput: Locator;
  5  |   passwordInput: Locator;
  6  |   loginBtn: Locator;
  7  |   errorBanner: Locator;
  8  | 
  9  |   static readonly BLANK_FIELDS_ERROR = 'Please enter a username and password.';
  10 | 
  11 |   constructor(private page: Page) {
  12 |     this.usernameInput = this.page.locator('input[name="username"]');
  13 |     this.passwordInput = this.page.locator('input[name="password"]');
  14 |     this.loginBtn = this.page.locator('input[value="Log In"]');
  15 |     this.errorBanner = this.page.locator('p.error');
  16 |   }
  17 | 
  18 |   async navigateToHome() {
  19 |     await this.page.goto('/parabank/index.htm');
  20 |   }
  21 | 
  22 |   async logout() {
  23 |     await this.page.goto('/parabank/logout.htm');
  24 |   }
  25 | 
  26 |   async login(username: string, password: string) {
> 27 |     await this.usernameInput.fill(username);
     |                              ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  28 |     await this.passwordInput.fill(password);
  29 |     await this.loginBtn.click();
  30 |   }
  31 | 
  32 |   async clickLoginButtonOnly() {
  33 |     await this.loginBtn.click();
  34 |   }
  35 | 
  36 |   async verifyLoginSuccess() {
  37 |     await expect(this.page).toHaveURL(/.*overview.htm/);
  38 |     const overviewTitle = this.page.locator('h1.title');
  39 |     await expect(overviewTitle.first()).toHaveText('Accounts Overview');
  40 |   }
  41 | 
  42 |   async verifyInvalidLoginError(expectedError: string) {
  43 |     await expect(this.errorBanner).toBeVisible();
  44 |     await expect(this.errorBanner).toHaveText(expectedError);
  45 |   }
  46 | }
```