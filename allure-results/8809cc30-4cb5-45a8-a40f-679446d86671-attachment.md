# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\register.spec.ts >> TS-02: User Registration >> TC-06: Check blank field errors on registration page
- Location: tests\UI\register.spec.ts:54:8

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[value="Register"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - heading "Error 1015" [level=1] [ref=e5]
    - generic [ref=e6]: "Ray ID: 9fda9a1c2d8041e5 •"
    - generic [ref=e7]: 2026-05-18 11:43:03 UTC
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
      - strong [ref=e22]: 9fda9a1c2d8041e5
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
  1  | import { test, expect } from '@playwright/test';
  2  | import { RegisterPage } from '../../Pages/RegisterPage';
  3  | import { LoginPage } from '../../Pages/LoginPage';
  4  | import { OpenAccountPage } from '../../Pages/OpenAccountPage';
  5  | import testData from '../../test_data/login.json';
  6  | import { DataGenerator } from '../../Util/dataGenerator';
  7  | 
  8  | test.describe('TS-02: User Registration', () => {
  9  |   let registerPage: RegisterPage;
  10 |   let loginPage: LoginPage;
  11 |   let openAccountPage: OpenAccountPage;
  12 | 
  13 | 
  14 |   const getFreshUserPayload = () => {
  15 |     return {
  16 |       firstName: testData.validUser.firstName,
  17 |       lastName: testData.validUser.lastName,
  18 |       address: testData.validUser.address,
  19 |       city: testData.validUser.city,
  20 |       state: testData.validUser.state,
  21 |       zipCode: testData.validUser.zipCode,
  22 |       phone: testData.validUser.phone,
  23 |       ssn: testData.validUser.ssn,
  24 |       username: DataGenerator.generateUsername('user'),
  25 |       password: testData.validUser.password
  26 |     };
  27 |   };
  28 | 
  29 |   const tc08Payload = {
  30 |     firstName: testData.validUser.firstName,
  31 |     lastName: testData.validUser.lastName,
  32 |     address: testData.validUser.address,
  33 |     city: testData.validUser.city,
  34 |     state: testData.validUser.state,
  35 |     zipCode: testData.validUser.zipCode,
  36 |     phone: testData.validUser.phone,
  37 |     ssn: testData.validUser.ssn,
  38 |     username: testData.demoUser.username,
  39 |     password: testData.demoUser.password
  40 |   };
  41 | 
  42 |   test.beforeEach(async ({ page }) => {
  43 |     registerPage = new RegisterPage(page);
  44 |     loginPage = new LoginPage(page);
  45 |     openAccountPage = new OpenAccountPage(page);
  46 |   });
  47 | 
  48 |   test('TC-05: Register a new user successfully', async () => {
  49 |     await registerPage.navigateToRegisterPage();
  50 |     await registerPage.registerUser(getFreshUserPayload());
  51 |     await registerPage.verifyRegistrationSuccess();
  52 |   });
  53 | 
  54 |   test.fail('TC-06: Check blank field errors on registration page', async () => {
  55 |     await registerPage.navigateToRegisterPage();
> 56 |     await registerPage.registerBtn.click();
     |                                    ^ Error: locator.click: Test timeout of 30000ms exceeded.
  57 |     await registerPage.verifyRegistrationSuccess();
  58 |   });
  59 | 
  60 |   test('TC-07: Try to register with valid credentials and open a SAVINGS account', async () => {
  61 |     await registerPage.navigateToRegisterPage();
  62 |     await registerPage.registerUser(getFreshUserPayload()); 
  63 |     await registerPage.verifyRegistrationSuccess();
  64 |     await openAccountPage.navigateToOpenAccountPage();
  65 |     await openAccountPage.createNewAccount('1', '');
  66 |     await openAccountPage.verifyAccountCreationSuccess();
  67 |   });
  68 | 
  69 |   test('TC-08: Try to register with an existing username, then login and open a CHECKING account', async ({ page }) => {
  70 |     await registerPage.navigateToRegisterPage();
  71 |     await registerPage.registerUser(tc08Payload);
  72 | 
  73 |     const dynamicWelcomeTitle = page.locator('h1.title:has-text("Welcome")');
  74 |     await expect(async () => {
  75 |       const isErrorVisible = await registerPage.duplicateUsernameError.isVisible();
  76 |       const isWelcomeVisible = await dynamicWelcomeTitle.isVisible();
  77 |       expect(isErrorVisible || isWelcomeVisible).toBeTruthy();
  78 |     }).toPass();
  79 | 
  80 |     const errorIsVisible = await registerPage.duplicateUsernameError.isVisible();
  81 | 
  82 |     if (errorIsVisible) {
  83 |       await page.goto('/parabank/index.htm');
  84 |       await page.locator('input[name="username"]').fill(testData.demoUser.username);
  85 |       await page.locator('input[name="password"]').fill(testData.demoUser.password);
  86 |       await page.locator('input[value="Log In"]').click();
  87 |     } else {
  88 |       await registerPage.verifyRegistrationSuccess();
  89 |     }
  90 | 
  91 |     await openAccountPage.navigateToOpenAccountPage();
  92 |     await openAccountPage.createNewAccount('0', '');
  93 |     await openAccountPage.verifyAccountCreationSuccess();
  94 |   });
  95 | });
```