# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\customerAccount.spec.ts >> TS-04: Get All Accounts for a Customer >> TC-12: Check that a wrong customer ID gives an error response
- Location: tests\API\customerAccount.spec.ts:18:8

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
  4  | test.describe('TS-04: Get All Accounts for a Customer', () => {
  5  | 
  6  |   const customerId = testData.apiTestData.validCustomerId;
  7  |   const wrongCustomerId = testData.apiTestData.invalidCustomerId;
  8  | 
  9  |   test('TC-11: Check that we can get all accounts for a valid customer', async ({ apiRequest }) => {
  10 |     const response = await apiRequest.get(`customers/${customerId}/accounts`);
  11 |     expect(response.status()).toBe(200);
  12 | 
  13 |     const responseBody = await response.text();
  14 | 
  15 |     expect(responseBody).toContain(`<customerId>${customerId}</customerId>`);
  16 |   });
  17 | 
  18 |   test.fail('TC-12: Check that a wrong customer ID gives an error response', async ({ apiRequest }) => {
  19 |     const response = await apiRequest.get(`customers/${wrongCustomerId}/accounts`);
> 20 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  21 |   });
  22 | 
  23 | });
  24 | 
```