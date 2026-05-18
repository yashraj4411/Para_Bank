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
    - generic [ref=e6]: "Ray ID: 9fd85c2d793b84aa •"
    - generic [ref=e7]: 2026-05-18 05:11:14 UTC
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
      - strong [ref=e22]: 9fd85c2d793b84aa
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
  9  |   constructor(private page: Page) {
  10 |     this.usernameInput = this.page.locator('input[name="username"]');
  11 |     this.passwordInput = this.page.locator('input[name="password"]');
  12 |     this.loginBtn = this.page.locator('input[value="Log In"]');
  13 |     this.errorBanner = this.page.locator('p.error');
  14 |   }
  15 | 
  16 |   async navigateToHome() {
  17 |     await this.page.goto('/parabank/index.htm');
  18 |   }
  19 | 
  20 |   async logout() {
  21 |     await this.page.goto('/parabank/logout.htm');
  22 |   }
  23 | 
  24 |   async login(username: string, password: string) {
> 25 |     await this.usernameInput.fill(username);
     |                              ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  26 |     await this.passwordInput.fill(password);
  27 |     await this.loginBtn.click();
  28 |   }
  29 | 
  30 |   async verifyLoginSuccess() {
  31 |     await expect(this.page).toHaveURL(/.*overview.htm/);
  32 |     const overviewTitle = this.page.locator('h1.title');
  33 |     await expect(overviewTitle.first()).toHaveText('Accounts Overview');
  34 |   }
  35 | 
  36 |   async verifyInvalidLoginError(expectedError: string) {
  37 |     await expect(this.errorBanner).toBeVisible();
  38 |     await expect(this.errorBanner).toHaveText(expectedError);
  39 |   }
  40 | }
```