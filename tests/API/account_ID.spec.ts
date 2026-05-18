import { test, expect } from '../../Fixtures/api.fixture';
import testData from '../../test_data/login.json';

test.describe('TS-03: Get Account Details by Account ID', () => {

  const accountId = testData.apiTestData.validAccountId;
  const wrongAccountId = testData.apiTestData.invalidAccountId;
  const customerId = testData.apiTestData.validCustomerId;

  test('TC-09: Check that a valid account ID returns the correct details', async ({ apiRequest }) => {
    const response = await apiRequest.get(`accounts/${accountId}`);
    expect(response.status()).toBe(200);

    const responseBody = await response.text();

    expect(responseBody).toContain(`${accountId}`);
    expect(responseBody).toContain(`${customerId}`);
  });

  test('TC-10: Check that a wrong account ID gives an error response', async ({ apiRequest }) => {
    const response = await apiRequest.get(`accounts/${wrongAccountId}`);
    expect(response.status()).toBe(400);
  });

});
