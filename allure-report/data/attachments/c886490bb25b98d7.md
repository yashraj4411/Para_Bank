# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\account_ID.spec.ts >> TS-03: Get Account Details by Account ID >> TC-10: Check that a wrong account ID gives an error response
- Location: tests\API\account_ID.spec.ts:20:8

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 400
```

# Test source

```ts
  1  | import { test, expect } from '../../Fixtures/api.fixture';
  2  | import testData from '../../test_data/login.json';
  3  | 
  4  | test.describe('TS-03: Get Account Details by Account ID', () => {
  5  | 
  6  |   const accountId = testData.apiTestData.validAccountId;
  7  |   const wrongAccountId = testData.apiTestData.invalidAccountId;
  8  |   const customerId = testData.apiTestData.validCustomerId;
  9  | 
  10 |   test('TC-09: Check that a valid account ID returns the correct details', async ({ apiRequest }) => {
  11 |     const response = await apiRequest.get(`accounts/${accountId}`);
  12 |     expect(response.status()).toBe(200);
  13 | 
  14 |     const responseBody = await response.text();
  15 | 
  16 |     expect(responseBody).toContain(`<id>${accountId}</id>`);
  17 |     expect(responseBody).toContain(`<customerId>${customerId}</customerId>`);
  18 |   });
  19 | 
  20 |   test.fail('TC-10: Check that a wrong account ID gives an error response', async ({ apiRequest }) => {
  21 |     const response = await apiRequest.get(`accounts/${wrongAccountId}`);
> 22 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  23 |   });
  24 | 
  25 | });
  26 | 
```