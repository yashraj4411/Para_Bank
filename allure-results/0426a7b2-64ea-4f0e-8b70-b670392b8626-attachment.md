# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Performance_lite\performance.spec.ts >> Basic performance checks >> TC-PERF-02 validate GET accounts API response time below 2 seconds
- Location: tests\Performance_lite\performance.spec.ts:18:7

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
  4  | test.describe('Basic performance checks', () => {
  5  | 
  6  |   test('TC-PERF-01 capture UI home page load time', async ({ page }) => {
  7  |     await page.goto('/parabank/index.htm', { waitUntil: 'load' });
  8  | 
  9  |     const loadTime = await page.evaluate(() => {
  10 |       const timing = window.performance.timing;
  11 |       return timing.loadEventEnd - timing.navigationStart;
  12 |     });
  13 | 
  14 |     console.log(`ParaBank home page load time: ${loadTime} ms`);
  15 |     expect(loadTime).toBeGreaterThan(0);
  16 |   });
  17 | 
  18 |   test('TC-PERF-02 validate GET accounts API response time below 2 seconds', async ({ apiRequest }) => {
  19 |     const customerId = testData.apiTestData.validCustomerId;
  20 |     
  21 |     const start = Date.now();
  22 |     const response = await apiRequest.get(`customers/${customerId}/accounts`);
  23 |     const responseTime = Date.now() - start;
  24 | 
  25 |     console.log(`GET accounts response time: ${responseTime} ms`);
> 26 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  27 |     expect(responseTime).toBeLessThan(2000);
  28 |   });
  29 | 
  30 |   test('TC-PERF-03 run repeated GET accounts request 20 times', async ({ apiRequest }) => {
  31 |     const customerId = testData.apiTestData.validCustomerId;
  32 |     const start = Date.now();
  33 | 
  34 |     const responses = await Promise.all(
  35 |       Array.from({ length: 20 }, () => apiRequest.get(`customers/${customerId}/accounts`))
  36 |     );
  37 | 
  38 |     const totalTime = Date.now() - start;
  39 |     console.log(`20 GET accounts calls completed in ${totalTime} ms`);
  40 | 
  41 |     for (const response of responses) {
  42 |       expect(response.status()).toBe(200);
  43 |     }
  44 |   });
  45 | });
```