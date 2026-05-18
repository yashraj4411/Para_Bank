# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\login.spec.ts >> TS-01: Demo User Login and Account Tests >> TC-02: Login with invalid credentials shows error
- Location: tests\UI\login.spec.ts:24:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('p.error')
Expected: "The username and password could not be verified."
Received: "An internal error has occurred and has been logged."
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('p.error')
    14 × locator resolved to <p class="error">An internal error has occurred and has been logge…</p>
       - unexpected value "An internal error has occurred and has been logged."

```

```yaml
- paragraph: An internal error has occurred and has been logged.
```

# Test source

```ts
  1  | import { Page, expect, Locator } from '@playwright/test';
  2  | import { logger } from '../Util/Logger';
  3  | 
  4  | export class LoginPage {
  5  |   usernameInput: Locator;
  6  |   passwordInput: Locator;
  7  |   loginBtn: Locator;
  8  |   errorBanner: Locator;
  9  | 
  10 |   constructor(private page: Page) {
  11 |     this.usernameInput = this.page.locator('input[name="username"]');
  12 |     this.passwordInput = this.page.locator('input[name="password"]');
  13 |     this.loginBtn = this.page.locator('input[value="Log In"]');
  14 |     this.errorBanner = this.page.locator('p.error');
  15 |   }
  16 | 
  17 |   async navigateToHome() {
  18 |     await this.page.goto('/parabank/index.htm');
  19 |   }
  20 | 
  21 |   async logout() {
  22 |     await this.page.goto('/parabank/logout.htm');
  23 |   }
  24 | 
  25 |   async login(username: string, password: string) {
  26 |     await this.usernameInput.fill(username);
  27 |     await this.passwordInput.fill(password);
  28 |     await this.loginBtn.click();
  29 |   }
  30 | 
  31 |   async verifyLoginSuccess() {
  32 |     await expect(this.page).toHaveURL(/.*overview.htm/);
  33 |     const overviewTitle = this.page.locator('h1.title');
  34 |     await expect(overviewTitle.first()).toHaveText('Accounts Overview');
  35 |   }
  36 | 
  37 |   async verifyInvalidLoginError(expectedError: string) {
  38 |     await expect(this.errorBanner).toBeVisible();
> 39 |     await expect(this.errorBanner).toHaveText(expectedError);
     |                                    ^ Error: expect(locator).toHaveText(expected) failed
  40 |   }
  41 | }
```