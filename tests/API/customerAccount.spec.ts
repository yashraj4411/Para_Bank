import { test, expect } from '../../Fixtures/api.fixture';
import testData from '../../test_data/login.json';

test.describe('TS-04: Get All Accounts for a Customer', () => {

  const customerId = testData.apiTestData.validCustomerId;
  const wrongCustomerId = testData.apiTestData.invalidCustomerId;

  test('TC-11: Check that we can get all accounts for a valid customer', async ({ apiRequest }) => {
    const response = await apiRequest.get(`customers/${customerId}/accounts`);
    expect(response.status()).toBe(200);

    const responseBody = await response.text();

    expect(responseBody).toContain(`${customerId}`);
  });

  test('TC-12: Check that a wrong customer ID gives an error response', async ({ apiRequest }) => {
    const response = await apiRequest.get(`customers/${wrongCustomerId}/accounts`);
    expect(response.status()).toBe(400);
  });

});
