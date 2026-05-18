# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\create_account.spec.ts >> TS-05: Create a New Bank Account via API >> TC-13: Check that a new account is created successfully for a valid customer
- Location: tests\API\create_account.spec.ts:12:7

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
  5  | test.describe('TS-05: Create a New Bank Account via API', () => {
  6  | 
  7  |   const customerId = testData.apiTestData.validCustomerId;
  8  |   const fromAccountId = testData.apiTestData.validAccountId;  
  9  |   const accountTypeCode = testData.apiTestData.accountType;   
  10 |   const accountTypeName = testData.apiTestData.accountTypeName; 
  11 | 
  12 |   test('TC-13: Check that a new account is created successfully for a valid customer', async ({ apiRequest }) => {
  13 |     const url = `/createAccount?customerId=${customerId}&newAccountType=${accountTypeCode}&fromAccountId=${fromAccountId}`;
  14 | 
  15 |     const response = await apiRequest.post(url);
  16 | 
> 17 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  18 | 
  19 |     const responseBody = await response.text();
  20 | 
  21 |     expect(responseBody).toContain('<id>');
  22 | 
  23 |     expect(responseBody).toContain(`<customerId>${customerId}</customerId>`);
  24 | 
  25 |     expect(responseBody).toContain(`<type>${accountTypeName}</type>`);
  26 |   });
  27 | 
  28 | });
```