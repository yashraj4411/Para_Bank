# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\customerAccount.spec.ts >> TS-04: Get All Accounts for a Customer >> TC-11: Check that we can get all accounts for a valid customer
- Location: tests\API\customerAccount.spec.ts:10:7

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
  5  | test.describe('TS-04: Get All Accounts for a Customer', () => {
  6  | 
  7  |   const customerId = testData.apiTestData.validCustomerId;
  8  |   const wrongCustomerId = testData.apiTestData.invalidCustomerId;
  9  | 
  10 |   test('TC-11: Check that we can get all accounts for a valid customer', async ({ apiRequest }) => {
  11 |     const response = await apiRequest.get(`/customers/${customerId}/accounts`);
> 12 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  13 | 
  14 |     const responseBody = await response.text();
  15 | 
  16 |     expect(responseBody).toContain(`<customerId>${customerId}</customerId>`);
  17 |   });
  18 | 
  19 |   test('TC-12: Check that a wrong customer ID gives an error response', async ({ apiRequest }) => {
  20 |     const response = await apiRequest.get(`/customers/${wrongCustomerId}/accounts`);
  21 |     expect(response.status()).toBe(400);
  22 |   });
  23 | 
  24 | });
  25 | 
```