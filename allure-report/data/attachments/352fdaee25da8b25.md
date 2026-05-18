# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\customerAccount.spec.ts >> TS-04: Get All Accounts for a Customer >> TC-11: Check that we can get all accounts for a valid customer
- Location: tests\API\customerAccount.spec.ts:9:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 429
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
> 11 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  12 | 
  13 |     const responseBody = await response.text();
  14 | 
  15 |     expect(responseBody).toContain(`${customerId}`);
  16 |   });
  17 | 
  18 |   test('TC-12: Check that a wrong customer ID gives an error response', async ({ apiRequest }) => {
  19 |     const response = await apiRequest.get(`customers/${wrongCustomerId}/accounts`);
  20 |     expect(response.status()).toBe(400);
  21 |   });
  22 | 
  23 | });
  24 | 
```