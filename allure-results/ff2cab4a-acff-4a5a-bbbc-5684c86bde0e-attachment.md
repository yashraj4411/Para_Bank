# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\login.spec.ts >> TS-01: Demo User Login and Account Tests >> TC-02: Login with invalid credentials shows error
- Location: tests\UI\login.spec.ts:23:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('p.error')
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('p.error')
    7 × locator resolved to <p class="error">↵⇆⇆⇆An internal error has occurred and has been l…</p>
      - unexpected value "hidden"

```

```yaml
- link:
  - /url: admin.htm
  - img
- link "ParaBank":
  - /url: index.htm
  - img "ParaBank"
- paragraph: Experience the difference
- list:
  - listitem: Solutions
  - listitem:
    - link "About Us":
      - /url: about.htm
  - listitem:
    - link "Services":
      - /url: services.htm
  - listitem:
    - link "Products":
      - /url: http://www.parasoft.com/jsp/products.jsp
  - listitem:
    - link "Locations":
      - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
  - listitem:
    - link "Admin Page":
      - /url: admin.htm
- list:
  - listitem:
    - link "home":
      - /url: index.htm
  - listitem:
    - link "about":
      - /url: about.htm
  - listitem:
    - link "contact":
      - /url: contact.htm
- paragraph: Welcome John Smith
- heading "Account Services" [level=2]
- list:
  - listitem:
    - link "Open New Account":
      - /url: openaccount.htm
  - listitem:
    - link "Accounts Overview":
      - /url: overview.htm
  - listitem:
    - link "Transfer Funds":
      - /url: transfer.htm
  - listitem:
    - link "Bill Pay":
      - /url: billpay.htm
  - listitem:
    - link "Find Transactions":
      - /url: findtrans.htm
  - listitem:
    - link "Update Contact Info":
      - /url: updateprofile.htm
  - listitem:
    - link "Request Loan":
      - /url: requestloan.htm
  - listitem:
    - link "Log Out":
      - /url: logout.htm
- heading "Accounts Overview" [level=1]
- table:
  - rowgroup:
    - row "Account Balance* Available Amount":
      - columnheader "Account"
      - columnheader "Balance*"
      - columnheader "Available Amount"
  - rowgroup:
    - row "12345 -$2300.00 $0.00":
      - cell "12345":
        - link "12345":
          - /url: activity.htm?id=12345
      - cell "-$2300.00"
      - cell "$0.00"
    - row "12456 $10.45 $10.45":
      - cell "12456":
        - link "12456":
          - /url: activity.htm?id=12456
      - cell "$10.45"
      - cell "$10.45"
    - row "12567 $100.00 $100.00":
      - cell "12567":
        - link "12567":
          - /url: activity.htm?id=12567
      - cell "$100.00"
      - cell "$100.00"
    - row "12678 -$100.00 $0.00":
      - cell "12678":
        - link "12678":
          - /url: activity.htm?id=12678
      - cell "-$100.00"
      - cell "$0.00"
    - row "12789 $100.00 $100.00":
      - cell "12789":
        - link "12789":
          - /url: activity.htm?id=12789
      - cell "$100.00"
      - cell "$100.00"
    - row "12900 $0.00 $0.00":
      - cell "12900":
        - link "12900":
          - /url: activity.htm?id=12900
      - cell "$0.00"
      - cell "$0.00"
    - row "13011 $100.00 $100.00":
      - cell "13011":
        - link "13011":
          - /url: activity.htm?id=13011
      - cell "$100.00"
      - cell "$100.00"
    - row "13122 $1100.00 $1100.00":
      - cell "13122":
        - link "13122":
          - /url: activity.htm?id=13122
      - cell "$1100.00"
      - cell "$1100.00"
    - row "13233 $100.00 $100.00":
      - cell "13233":
        - link "13233":
          - /url: activity.htm?id=13233
      - cell "$100.00"
      - cell "$100.00"
    - row "13344 $631.10 $631.10":
      - cell "13344":
        - link "13344":
          - /url: activity.htm?id=13344
      - cell "$631.10"
      - cell "$631.10"
    - row "14010 $0.00 $0.00":
      - cell "14010":
        - link "14010":
          - /url: activity.htm?id=14010
      - cell "$0.00"
      - cell "$0.00"
    - row "14565 $100.00 $100.00":
      - cell "14565":
        - link "14565":
          - /url: activity.htm?id=14565
      - cell "$100.00"
      - cell "$100.00"
    - row "16341 $100.00 $100.00":
      - cell "16341":
        - link "16341":
          - /url: activity.htm?id=16341
      - cell "$100.00"
      - cell "$100.00"
    - row "17562 $100.00 $100.00":
      - cell "17562":
        - link "17562":
          - /url: activity.htm?id=17562
      - cell "$100.00"
      - cell "$100.00"
    - row "18006 $100.00 $100.00":
      - cell "18006":
        - link "18006":
          - /url: activity.htm?id=18006
      - cell "$100.00"
      - cell "$100.00"
    - row "18117 $100.00 $100.00":
      - cell "18117":
        - link "18117":
          - /url: activity.htm?id=18117
      - cell "$100.00"
      - cell "$100.00"
    - row "18561 $100.00 $100.00":
      - cell "18561":
        - link "18561":
          - /url: activity.htm?id=18561
      - cell "$100.00"
      - cell "$100.00"
    - row "54321 $1351.12 $1351.12":
      - cell "54321":
        - link "54321":
          - /url: activity.htm?id=54321
      - cell "$1351.12"
      - cell "$1351.12"
    - row "Total $1692.67":
      - cell "Total"
      - cell "$1692.67"
      - cell
  - rowgroup:
    - row "*Balance includes deposits that may be subject to holds":
      - cell "*Balance includes deposits that may be subject to holds"
- list:
  - listitem:
    - link "Home":
      - /url: index.htm
    - text: "|"
  - listitem:
    - link "About Us":
      - /url: about.htm
    - text: "|"
  - listitem:
    - link "Services":
      - /url: services.htm
    - text: "|"
  - listitem:
    - link "Products":
      - /url: http://www.parasoft.com/jsp/products.jsp
    - text: "|"
  - listitem:
    - link "Locations":
      - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
    - text: "|"
  - listitem:
    - link "Forum":
      - /url: http://forums.parasoft.com/
    - text: "|"
  - listitem:
    - link "Site Map":
      - /url: sitemap.htm
    - text: "|"
  - listitem:
    - link "Contact Us":
      - /url: contact.htm
- paragraph: © Parasoft. All rights reserved.
- list:
  - listitem: "Visit us at:"
  - listitem:
    - link "www.parasoft.com":
      - /url: http://www.parasoft.com/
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
  25 |     await this.usernameInput.fill(username);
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
> 37 |     await expect(this.errorBanner).toBeVisible();
     |                                    ^ Error: expect(locator).toBeVisible() failed
  38 |     await expect(this.errorBanner).toHaveText(expectedError);
  39 |   }
  40 | }
```