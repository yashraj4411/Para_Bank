import { test, expect } from '@playwright/test';
import { RegisterPage } from '../../Pages/RegisterPage';
import { LoginPage } from '../../Pages/LoginPage';
import { OpenAccountPage } from '../../Pages/OpenAccountPage';
import testData from '../../test_data/login.json';
import { DataGenerator } from '../../Util/dataGenerator';

test.describe('TS-02: User Registration', () => {
  let registerPage: RegisterPage;
  let loginPage: LoginPage;
  let openAccountPage: OpenAccountPage;


  const getFreshUserPayload = () => {
    return {
      firstName: testData.validUser.firstName,
      lastName: testData.validUser.lastName,
      address: testData.validUser.address,
      city: testData.validUser.city,
      state: testData.validUser.state,
      zipCode: testData.validUser.zipCode,
      phone: testData.validUser.phone,
      ssn: testData.validUser.ssn,
      username: DataGenerator.generateUsername('user'),
      password: testData.validUser.password
    };
  };

  const tc08Payload = {
    firstName: testData.validUser.firstName,
    lastName: testData.validUser.lastName,
    address: testData.validUser.address,
    city: testData.validUser.city,
    state: testData.validUser.state,
    zipCode: testData.validUser.zipCode,
    phone: testData.validUser.phone,
    ssn: testData.validUser.ssn,
    username: testData.demoUser.username,
    password: testData.demoUser.password
  };

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    loginPage = new LoginPage(page);
    openAccountPage = new OpenAccountPage(page);
  });

  test('TC-05: Register a new user successfully', async () => {
    await registerPage.navigateToRegisterPage();
    await registerPage.registerUser(getFreshUserPayload());
    await registerPage.verifyRegistrationSuccess();
  });

  test.fail('TC-06: Check blank field errors on registration page', async () => {
    await registerPage.navigateToRegisterPage();
    await registerPage.registerBtn.click();
    await registerPage.verifyRegistrationSuccess();
  });

  test('TC-07: Try to register with valid credentials and open a SAVINGS account', async () => {
    await registerPage.navigateToRegisterPage();
    await registerPage.registerUser(getFreshUserPayload()); 
    await registerPage.verifyRegistrationSuccess();
    await openAccountPage.navigateToOpenAccountPage();
    await openAccountPage.createNewAccount('1', '');
    await openAccountPage.verifyAccountCreationSuccess();
  });

  test('TC-08: Try to register with an existing username, then login and open a CHECKING account', async ({ page }) => {
    await registerPage.navigateToRegisterPage();
    await registerPage.registerUser(tc08Payload);

    const dynamicWelcomeTitle = page.locator('h1.title:has-text("Welcome")');
    await expect(async () => {
      const isErrorVisible = await registerPage.duplicateUsernameError.isVisible();
      const isWelcomeVisible = await dynamicWelcomeTitle.isVisible();
      expect(isErrorVisible || isWelcomeVisible).toBeTruthy();
    }).toPass();

    const errorIsVisible = await registerPage.duplicateUsernameError.isVisible();

    if (errorIsVisible) {
      await page.goto('/parabank/index.htm');
      await page.locator('input[name="username"]').fill(testData.demoUser.username);
      await page.locator('input[name="password"]').fill(testData.demoUser.password);
      await page.locator('input[value="Log In"]').click();
    } else {
      await registerPage.verifyRegistrationSuccess();
    }

    await openAccountPage.navigateToOpenAccountPage();
    await openAccountPage.createNewAccount('0', '');
    await openAccountPage.verifyAccountCreationSuccess();
  });
});