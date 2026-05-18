# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: E2E\hybrid.spec.ts >> TS-05: Hybrid UI and API tests >> TC-15: Querying invalid account ID (Intentionally failing)
- Location: tests\E2E\hybrid.spec.ts:34:8

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "<id>1234599999</id>"
Received string:    "Could not find account #1234599999"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - link:
        - /url: admin.htm
        - img [ref=e4] [cursor=pointer]
      - link "ParaBank":
        - /url: index.htm
        - img "ParaBank" [ref=e5] [cursor=pointer]
      - paragraph [ref=e6]: Experience the difference
    - generic [ref=e7]:
      - list [ref=e8]:
        - listitem [ref=e9]: Solutions
        - listitem [ref=e10]:
          - link "About Us" [ref=e11] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=e12]:
          - link "Services" [ref=e13] [cursor=pointer]:
            - /url: services.htm
        - listitem [ref=e14]:
          - link "Products" [ref=e15] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/products.jsp
        - listitem [ref=e16]:
          - link "Locations" [ref=e17] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - listitem [ref=e18]:
          - link "Admin Page" [ref=e19] [cursor=pointer]:
            - /url: admin.htm
      - list [ref=e20]:
        - listitem [ref=e21]:
          - link "home" [ref=e22] [cursor=pointer]:
            - /url: index.htm
        - listitem [ref=e23]:
          - link "about" [ref=e24] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=e25]:
          - link "contact" [ref=e26] [cursor=pointer]:
            - /url: contact.htm
    - generic [ref=e27]:
      - generic [ref=e28]:
        - paragraph [ref=e29]: Welcome John Smith
        - heading "Account Services" [level=2] [ref=e30]
        - list [ref=e31]:
          - listitem [ref=e32]:
            - link "Open New Account" [ref=e33] [cursor=pointer]:
              - /url: openaccount.htm
          - listitem [ref=e34]:
            - link "Accounts Overview" [ref=e35] [cursor=pointer]:
              - /url: overview.htm
          - listitem [ref=e36]:
            - link "Transfer Funds" [ref=e37] [cursor=pointer]:
              - /url: transfer.htm
          - listitem [ref=e38]:
            - link "Bill Pay" [ref=e39] [cursor=pointer]:
              - /url: billpay.htm
          - listitem [ref=e40]:
            - link "Find Transactions" [ref=e41] [cursor=pointer]:
              - /url: findtrans.htm
          - listitem [ref=e42]:
            - link "Update Contact Info" [ref=e43] [cursor=pointer]:
              - /url: updateprofile.htm
          - listitem [ref=e44]:
            - link "Request Loan" [ref=e45] [cursor=pointer]:
              - /url: requestloan.htm
          - listitem [ref=e46]:
            - link "Log Out" [ref=e47] [cursor=pointer]:
              - /url: logout.htm
      - generic [ref=e50]:
        - heading "Accounts Overview" [level=1] [ref=e51]
        - table [ref=e52]:
          - rowgroup [ref=e53]:
            - row "Account Balance* Available Amount" [ref=e54]:
              - columnheader "Account" [ref=e55]
              - columnheader "Balance*" [ref=e56]
              - columnheader "Available Amount" [ref=e57]
          - rowgroup [ref=e58]:
            - row "12345 -$20002818.00 $0.00" [ref=e59]:
              - cell "12345" [ref=e60]:
                - link "12345" [ref=e61] [cursor=pointer]:
                  - /url: activity.htm?id=12345
              - cell "-$20002818.00" [ref=e62]
              - cell "$0.00" [ref=e63]
            - row "12456 $20000328.45 $20000328.45" [ref=e64]:
              - cell "12456" [ref=e65]:
                - link "12456" [ref=e66] [cursor=pointer]:
                  - /url: activity.htm?id=12456
              - cell "$20000328.45" [ref=e67]
              - cell "$20000328.45" [ref=e68]
            - row "12567 $0.00 $0.00" [ref=e69]:
              - cell "12567" [ref=e70]:
                - link "12567" [ref=e71] [cursor=pointer]:
                  - /url: activity.htm?id=12567
              - cell "$0.00" [ref=e72]
              - cell "$0.00" [ref=e73]
            - row "12678 -$200.00 $0.00" [ref=e74]:
              - cell "12678" [ref=e75]:
                - link "12678" [ref=e76] [cursor=pointer]:
                  - /url: activity.htm?id=12678
              - cell "-$200.00" [ref=e77]
              - cell "$0.00" [ref=e78]
            - row "12789 $100.00 $100.00" [ref=e79]:
              - cell "12789" [ref=e80]:
                - link "12789" [ref=e81] [cursor=pointer]:
                  - /url: activity.htm?id=12789
              - cell "$100.00" [ref=e82]
              - cell "$100.00" [ref=e83]
            - row "12900 $0.00 $0.00" [ref=e84]:
              - cell "12900" [ref=e85]:
                - link "12900" [ref=e86] [cursor=pointer]:
                  - /url: activity.htm?id=12900
              - cell "$0.00" [ref=e87]
              - cell "$0.00" [ref=e88]
            - row "13011 $100.00 $100.00" [ref=e89]:
              - cell "13011" [ref=e90]:
                - link "13011" [ref=e91] [cursor=pointer]:
                  - /url: activity.htm?id=13011
              - cell "$100.00" [ref=e92]
              - cell "$100.00" [ref=e93]
            - row "13122 $1100.00 $1100.00" [ref=e94]:
              - cell "13122" [ref=e95]:
                - link "13122" [ref=e96] [cursor=pointer]:
                  - /url: activity.htm?id=13122
              - cell "$1100.00" [ref=e97]
              - cell "$1100.00" [ref=e98]
            - row "13233 $100.00 $100.00" [ref=e99]:
              - cell "13233" [ref=e100]:
                - link "13233" [ref=e101] [cursor=pointer]:
                  - /url: activity.htm?id=13233
              - cell "$100.00" [ref=e102]
              - cell "$100.00" [ref=e103]
            - row "13344 $231.10 $231.10" [ref=e104]:
              - cell "13344" [ref=e105]:
                - link "13344" [ref=e106] [cursor=pointer]:
                  - /url: activity.htm?id=13344
              - cell "$231.10" [ref=e107]
              - cell "$231.10" [ref=e108]
            - row "13677 $1000.00 $1000.00" [ref=e109]:
              - cell "13677" [ref=e110]:
                - link "13677" [ref=e111] [cursor=pointer]:
                  - /url: activity.htm?id=13677
              - cell "$1000.00" [ref=e112]
              - cell "$1000.00" [ref=e113]
            - row "14454 $100.00 $100.00" [ref=e114]:
              - cell "14454" [ref=e115]:
                - link "14454" [ref=e116] [cursor=pointer]:
                  - /url: activity.htm?id=14454
              - cell "$100.00" [ref=e117]
              - cell "$100.00" [ref=e118]
            - row "14565 $100.00 $100.00" [ref=e119]:
              - cell "14565" [ref=e120]:
                - link "14565" [ref=e121] [cursor=pointer]:
                  - /url: activity.htm?id=14565
              - cell "$100.00" [ref=e122]
              - cell "$100.00" [ref=e123]
            - row "14676 $100.00 $100.00" [ref=e124]:
              - cell "14676" [ref=e125]:
                - link "14676" [ref=e126] [cursor=pointer]:
                  - /url: activity.htm?id=14676
              - cell "$100.00" [ref=e127]
              - cell "$100.00" [ref=e128]
            - row "15453 $100.00 $100.00" [ref=e129]:
              - cell "15453" [ref=e130]:
                - link "15453" [ref=e131] [cursor=pointer]:
                  - /url: activity.htm?id=15453
              - cell "$100.00" [ref=e132]
              - cell "$100.00" [ref=e133]
            - row "17673 $1000.00 $1000.00" [ref=e134]:
              - cell "17673" [ref=e135]:
                - link "17673" [ref=e136] [cursor=pointer]:
                  - /url: activity.htm?id=17673
              - cell "$1000.00" [ref=e137]
              - cell "$1000.00" [ref=e138]
            - row "21114 $100.00 $100.00" [ref=e139]:
              - cell "21114" [ref=e140]:
                - link "21114" [ref=e141] [cursor=pointer]:
                  - /url: activity.htm?id=21114
              - cell "$100.00" [ref=e142]
              - cell "$100.00" [ref=e143]
            - row "21225 $100.00 $100.00" [ref=e144]:
              - cell "21225" [ref=e145]:
                - link "21225" [ref=e146] [cursor=pointer]:
                  - /url: activity.htm?id=21225
              - cell "$100.00" [ref=e147]
              - cell "$100.00" [ref=e148]
            - row "54321 $1351.12 $1351.12" [ref=e149]:
              - cell "54321" [ref=e150]:
                - link "54321" [ref=e151] [cursor=pointer]:
                  - /url: activity.htm?id=54321
              - cell "$1351.12" [ref=e152]
              - cell "$1351.12" [ref=e153]
            - row "Total $2892.67" [ref=e154]:
              - cell "Total" [ref=e155]
              - cell "$2892.67" [ref=e156]
              - cell [ref=e157]
          - rowgroup [ref=e158]:
            - row "*Balance includes deposits that may be subject to holds" [ref=e159]:
              - cell "*Balance includes deposits that may be subject to holds" [ref=e160]
  - generic [ref=e162]:
    - list [ref=e163]:
      - listitem [ref=e164]:
        - link "Home" [ref=e165] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=e166]:
        - link "About Us" [ref=e167] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=e168]:
        - link "Services" [ref=e169] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=e170]:
        - link "Products" [ref=e171] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=e172]:
        - link "Locations" [ref=e173] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=e174]:
        - link "Forum" [ref=e175] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=e176]:
        - link "Site Map" [ref=e177] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=e178]:
        - link "Contact Us" [ref=e179] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=e180]: © Parasoft. All rights reserved.
    - list [ref=e181]:
      - listitem [ref=e182]: "Visit us at:"
      - listitem [ref=e183]:
        - link "www.parasoft.com" [ref=e184] [cursor=pointer]:
          - /url: http://www.parasoft.com/
```

# Test source

```ts
  1  | import { test, expect } from '../../Fixtures/api.fixture';
  2  | import { logger } from '../../Util/Logger';
  3  | import testData from '../../test_data/login.json';
  4  | 
  5  | test.describe('TS-05: Hybrid UI and API tests', () => {
  6  | 
  7  |   test.beforeEach(async ({ page }) => {
  8  |     await page.goto('/parabank/index.htm');
  9  |     await page.locator('input[name="username"]').fill(testData.demoUser.username);
  10 |     await page.locator('input[name="password"]').fill(testData.demoUser.password);
  11 |     await page.locator('input[value="Log In"]').click();
  12 |   });
  13 | 
  14 |   test('TC-14: Verify new account syncs with API', async ({ page, apiRequest }) => {
  15 | 
  16 |     const customerId = testData.apiTestData.validCustomerId;
  17 |     const sourceAccountId = testData.apiTestData.validAccountId;
  18 |     const accountTypeSavings = testData.apiTestData.accountType;
  19 | 
  20 |     const apiRes = await apiRequest.post(`createAccount?customerId=${customerId}&newAccountType=${accountTypeSavings}&fromAccountId=${sourceAccountId}`);
  21 |     expect(apiRes.status()).toBe(200);
  22 | 
  23 |     const xmlBody = await apiRes.text();
  24 |     const idMatch = xmlBody.match(/<id>([^<]+)<\/id>/);
  25 |     expect(idMatch).not.toBeNull();
  26 |     const newAccountId = idMatch![1];
  27 | 
  28 |     await page.goto('/parabank/overview.htm');
  29 | 
  30 |     const targetUiAccountLink = page.locator(`table#accountTable tbody tr a:has-text("${newAccountId}")`);
  31 |     await expect(targetUiAccountLink).toBeVisible();
  32 |   });
  33 | 
  34 |   test.fail('TC-15: Querying invalid account ID (Intentionally failing)', async ({ page, apiRequest }) => {
  35 | 
  36 |     const dashboardAccountLink = page.locator('table#accountTable tbody tr a').first();
  37 |     await expect(dashboardAccountLink).toBeVisible();
  38 |     const realId = (await dashboardAccountLink.innerText()).trim();
  39 | 
  40 |     const fakeId = `${realId}99999`;
  41 | 
  42 |     const apiRes = await apiRequest.get(`accounts/${fakeId}`);
  43 | 
  44 |     expect(apiRes.status()).toBe(400);
  45 | 
  46 |     const xmlBody = await apiRes.text();
> 47 |     expect(xmlBody).toContain(`<id>${fakeId}</id>`);
     |                     ^ Error: expect(received).toContain(expected) // indexOf
  48 |   });
  49 | });
```