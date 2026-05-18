# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: E2E\hybrid.spec.ts >> TS-05: Hybrid UI and API tests >> TC-15: Querying invalid account ID (Intentionally failing)
- Location: tests\E2E\hybrid.spec.ts:33:8

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[name="username"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - heading "Error 1015" [level=1] [ref=e5]
    - generic [ref=e6]: "Ray ID: 9fda97bf89a721ba •"
    - generic [ref=e7]: 2026-05-18 11:41:26 UTC
    - heading "You are being rate limited" [level=2] [ref=e8]
  - generic [ref=e10]:
    - heading "What happened?" [level=2] [ref=e11]
    - paragraph [ref=e12]: The owner of this website (parabank.parasoft.com) has banned you temporarily from accessing this website.
    - paragraph [ref=e13]:
      - text: Please see
      - link "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1015/" [ref=e14] [cursor=pointer]:
        - /url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1015/
      - text: for more details.
  - generic [ref=e16]:
    - text: Was this page helpful?
    - button "Yes" [ref=e17] [cursor=pointer]
    - button "No" [ref=e18] [cursor=pointer]
  - paragraph [ref=e20]:
    - generic [ref=e21]:
      - text: "Cloudflare Ray ID:"
      - strong [ref=e22]: 9fda97bf89a721ba
    - text: •
    - generic [ref=e23]:
      - text: "Your IP:"
      - button "Click to reveal" [ref=e24] [cursor=pointer]
      - text: •
    - generic [ref=e25]:
      - text: Performance & security by
      - link "Cloudflare" [ref=e26] [cursor=pointer]:
        - /url: https://www.cloudflare.com/5xx-error-landing
```

# Test source

```ts
  1  | import { test, expect } from '../../Fixtures/api.fixture';
  2  | import testData from '../../test_data/login.json';
  3  | 
  4  | test.describe('TS-05: Hybrid UI and API tests', () => {
  5  | 
  6  |   test.beforeEach(async ({ page }) => {
  7  |     await page.goto('/parabank/index.htm');
> 8  |     await page.locator('input[name="username"]').fill(testData.demoUser.username);
     |                                                  ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  9  |     await page.locator('input[name="password"]').fill(testData.demoUser.password);
  10 |     await page.locator('input[value="Log In"]').click();
  11 |   });
  12 | 
  13 |   test('TC-14: Verify new account syncs with API', async ({ page, apiRequest }) => {
  14 | 
  15 |     const customerId = testData.apiTestData.validCustomerId;
  16 |     const sourceAccountId = testData.apiTestData.validAccountId;
  17 |     const accountTypeSavings = testData.apiTestData.accountType;
  18 | 
  19 |     const apiRes = await apiRequest.post(`createAccount?customerId=${customerId}&newAccountType=${accountTypeSavings}&fromAccountId=${sourceAccountId}`);
  20 |     expect(apiRes.status()).toBe(200);
  21 | 
  22 |     const xmlBody = await apiRes.text();
  23 |     const idMatch = xmlBody.match(/<id>([^<]+)<\/id>/);
  24 |     expect(idMatch).not.toBeNull();
  25 |     const newAccountId = idMatch![1];
  26 | 
  27 |     await page.goto('/parabank/overview.htm');
  28 | 
  29 |     const targetUiAccountLink = page.locator(`table#accountTable tbody tr a:has-text("${newAccountId}")`);
  30 |     await expect(targetUiAccountLink).toBeVisible();
  31 |   });
  32 | 
  33 |   test.fail('TC-15: Querying invalid account ID (Intentionally failing)', async ({ page, apiRequest }) => {
  34 | 
  35 |     const dashboardAccountLink = page.locator('table#accountTable tbody tr a').first();
  36 |     await expect(dashboardAccountLink).toBeVisible();
  37 |     const realId = (await dashboardAccountLink.innerText()).trim();
  38 | 
  39 |     const fakeId = `${realId}99999`;
  40 | 
  41 |     const apiRes = await apiRequest.get(`/accounts/${fakeId}`);
  42 | 
  43 |     expect(apiRes.status()).toBe(200);
  44 | 
  45 |     const xmlBody = await apiRes.text();
  46 |     expect(xmlBody).toContain(`${fakeId}`);
  47 |   });
  48 | });
```