# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\account_ID.spec.ts >> TS-03: Get Account Details by Account ID >> TC-09: Check that a valid account ID returns the correct details
- Location: tests\API\account_ID.spec.ts:11:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Test source

```ts
  1  | import { test, expect } from '../../Fixtures/api.fixture';
  2  | import { logger } from '../../Util/Logger';
  3  | import testData from '../../test_data/login.json';
  4  | 
  5  | test.describe('TS-03: Get Account Details by Account ID', () => {
  6  | 
  7  |   const accountId = testData.apiTestData.validAccountId;
  8  |   const wrongAccountId = testData.apiTestData.invalidAccountId;
  9  |   const customerId = testData.apiTestData.validCustomerId;
  10 | 
  11 |   test('TC-09: Check that a valid account ID returns the correct details', async ({ apiRequest }) => {
  12 |     const response = await apiRequest.get(`/accounts/${accountId}`);
> 13 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  14 | 
  15 |     const responseBody = await response.text();
  16 | 
  17 |     expect(responseBody).toContain(`<id>${accountId}</id>`);
  18 |     expect(responseBody).toContain(`<customerId>${customerId}</customerId>`);
  19 |   });
  20 | 
  21 |   test('TC-10: Check that a wrong account ID gives an error response', async ({ apiRequest }) => {
  22 |     const response = await apiRequest.get(`/accounts/${wrongAccountId}`);
  23 |     expect(response.status()).toBe(400);
  24 |   });
  25 | 
  26 | });
  27 | 
```