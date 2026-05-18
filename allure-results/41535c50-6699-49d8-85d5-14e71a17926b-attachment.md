# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\register.spec.ts >> TS-02: User Registration >> TC-06: Check blank field errors on registration page
- Location: tests\UI\register.spec.ts:54:8

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('h1.title:has-text("Welcome")')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('h1.title:has-text("Welcome")')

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
- heading "Customer Login" [level=2]
- paragraph: Username
- textbox
- paragraph: Password
- textbox
- button "Log In"
- paragraph:
  - link "Forgot login info?":
    - /url: lookup.htm
- paragraph:
  - link "Register":
    - /url: register.htm
- heading "Signing up is easy!" [level=1]
- paragraph: If you have an account with us you can sign-up for free instant online access. You will have to provide some personal information.
- table:
  - rowgroup:
    - 'row "First Name: First name is required."':
      - cell "First Name:"
      - cell:
        - textbox
      - cell "First name is required."
    - 'row "Last Name: Last name is required."':
      - cell "Last Name:"
      - cell:
        - textbox
      - cell "Last name is required."
    - 'row "Address: Address is required."':
      - cell "Address:"
      - cell:
        - textbox
      - cell "Address is required."
    - 'row "City: City is required."':
      - cell "City:"
      - cell:
        - textbox
      - cell "City is required."
    - 'row "State: State is required."':
      - cell "State:"
      - cell:
        - textbox
      - cell "State is required."
    - 'row "Zip Code: Zip Code is required."':
      - cell "Zip Code:"
      - cell:
        - textbox
      - cell "Zip Code is required."
    - 'row "Phone #:"':
      - 'cell "Phone #:"'
      - cell:
        - textbox
      - cell
    - 'row "SSN: Social Security Number is required."':
      - cell "SSN:"
      - cell:
        - textbox
      - cell "Social Security Number is required."
    - row:
      - cell
    - 'row "Username: Username is required."':
      - cell "Username:"
      - cell:
        - textbox
      - cell "Username is required."
    - 'row "Password: Password is required."':
      - cell "Password:"
      - cell:
        - textbox
      - cell "Password is required."
    - 'row "Confirm: Password confirmation is required."':
      - cell "Confirm:"
      - cell:
        - textbox
      - cell "Password confirmation is required."
    - row "Register":
      - cell
      - cell "Register":
        - button "Register"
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
  51 |     const confirmPasswordField = this.page.locator('#repeatedPassword');
  52 |     await confirmPasswordField.fill(targetPassword);
  53 | 
  54 |     await this.registerBtn.click();
  55 |   }
  56 | 
  57 |   async verifyDuplicateUsernameError() {
  58 |     await expect(this.duplicateUsernameError).toBeVisible();
  59 |     await expect(this.duplicateUsernameError).toHaveText('This username already exists.');
  60 |   }
  61 | 
  62 |   async verifyRegistrationSuccess() {
  63 |     const successTitle = this.page.locator('h1.title:has-text("Welcome")');
> 64 |     await expect(successTitle).toBeVisible();
     |                                ^ Error: expect(locator).toBeVisible() failed
  65 |   }
  66 | }
```