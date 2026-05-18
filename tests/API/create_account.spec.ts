import { test, expect } from '../../Fixtures/api.fixture';
import testData from '../../test_data/login.json';

test.describe('TS-05: Create a New Bank Account via API', () => {

  const customerId = testData.apiTestData.validCustomerId;
  const fromAccountId = testData.apiTestData.validAccountId;  
  const accountTypeCode = testData.apiTestData.accountType;   
  const accountTypeName = testData.apiTestData.accountTypeName; 

  test('TC-13: Check that a new account is created successfully for a valid customer', async ({ apiRequest }) => {
    const url = `createAccount?customerId=${customerId}&newAccountType=${accountTypeCode}&fromAccountId=${fromAccountId}`;

    const response = await apiRequest.post(url);

    expect(response.status()).toBe(200);

    const responseBody = await response.text();

    expect(responseBody).toContain('<id>');

    expect(responseBody).toContain(`${customerId}`);

    expect(responseBody).toContain(`${accountTypeName}`);
  });

});