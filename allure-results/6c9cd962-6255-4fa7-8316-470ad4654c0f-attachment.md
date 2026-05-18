# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\create_account.spec.ts >> TS-05: Create a New Bank Account via API >> TC-13: Check that a new account is created successfully for a valid customer
- Location: tests\API\create_account.spec.ts:11:7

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
  4  | test.describe('TS-05: Create a New Bank Account via API', () => {
  5  | 
  6  |   const customerId = testData.apiTestData.validCustomerId;
  7  |   const fromAccountId = testData.apiTestData.validAccountId;  
  8  |   const accountTypeCode = testData.apiTestData.accountType;   
  9  |   const accountTypeName = testData.apiTestData.accountTypeName; 
  10 | 
  11 |   test('TC-13: Check that a new account is created successfully for a valid customer', async ({ apiRequest }) => {
  12 |     const url = `createAccount?customerId=${customerId}&newAccountType=${accountTypeCode}&fromAccountId=${fromAccountId}`;
  13 | 
  14 |     const response = await apiRequest.post(url);
  15 | 
> 16 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  17 | 
  18 |     const responseBody = await response.text();
  19 | 
  20 |     expect(responseBody).toContain('<id>');
  21 | 
  22 |     expect(responseBody).toContain(`${customerId}`);
  23 | 
  24 |     expect(responseBody).toContain(`${accountTypeName}`);
  25 |   });
  26 | 
  27 | });
```