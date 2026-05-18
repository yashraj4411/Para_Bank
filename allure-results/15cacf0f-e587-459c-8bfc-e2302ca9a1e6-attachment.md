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

Expected substring: "<id>1334499999</id>"
Received string:    "Could not find account #1334499999"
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
            - row "13344 -$9997686.07 $0.00" [ref=e59]:
              - cell "13344" [ref=e60]:
                - link "13344" [ref=e61] [cursor=pointer]:
                  - /url: activity.htm?id=13344
              - cell "-$9997686.07" [ref=e62]
              - cell "$0.00" [ref=e63]
            - row "14454 $10000009.00 $10000009.00" [ref=e64]:
              - cell "14454" [ref=e65]:
                - link "14454" [ref=e66] [cursor=pointer]:
                  - /url: activity.htm?id=14454
              - cell "$10000009.00" [ref=e67]
              - cell "$10000009.00" [ref=e68]
            - row "14565 $0.00 $0.00" [ref=e69]:
              - cell "14565" [ref=e70]:
                - link "14565" [ref=e71] [cursor=pointer]:
                  - /url: activity.htm?id=14565
              - cell "$0.00" [ref=e72]
              - cell "$0.00" [ref=e73]
            - row "14787 $100.00 $100.00" [ref=e74]:
              - cell "14787" [ref=e75]:
                - link "14787" [ref=e76] [cursor=pointer]:
                  - /url: activity.htm?id=14787
              - cell "$100.00" [ref=e77]
              - cell "$100.00" [ref=e78]
            - row "15120 $100.00 $100.00" [ref=e79]:
              - cell "15120" [ref=e80]:
                - link "15120" [ref=e81] [cursor=pointer]:
                  - /url: activity.htm?id=15120
              - cell "$100.00" [ref=e82]
              - cell "$100.00" [ref=e83]
            - row "16230 $100.00 $100.00" [ref=e84]:
              - cell "16230" [ref=e85]:
                - link "16230" [ref=e86] [cursor=pointer]:
                  - /url: activity.htm?id=16230
              - cell "$100.00" [ref=e87]
              - cell "$100.00" [ref=e88]
            - row "16452 $100.00 $100.00" [ref=e89]:
              - cell "16452" [ref=e90]:
                - link "16452" [ref=e91] [cursor=pointer]:
                  - /url: activity.htm?id=16452
              - cell "$100.00" [ref=e92]
              - cell "$100.00" [ref=e93]
            - row "17118 $1000.00 $1000.00" [ref=e94]:
              - cell "17118" [ref=e95]:
                - link "17118" [ref=e96] [cursor=pointer]:
                  - /url: activity.htm?id=17118
              - cell "$1000.00" [ref=e97]
              - cell "$1000.00" [ref=e98]
            - row "17673 $100.00 $100.00" [ref=e99]:
              - cell "17673" [ref=e100]:
                - link "17673" [ref=e101] [cursor=pointer]:
                  - /url: activity.htm?id=17673
              - cell "$100.00" [ref=e102]
              - cell "$100.00" [ref=e103]
            - row "17784 $100.00 $100.00" [ref=e104]:
              - cell "17784" [ref=e105]:
                - link "17784" [ref=e106] [cursor=pointer]:
                  - /url: activity.htm?id=17784
              - cell "$100.00" [ref=e107]
              - cell "$100.00" [ref=e108]
            - row "17895 $100.00 $100.00" [ref=e109]:
              - cell "17895" [ref=e110]:
                - link "17895" [ref=e111] [cursor=pointer]:
                  - /url: activity.htm?id=17895
              - cell "$100.00" [ref=e112]
              - cell "$100.00" [ref=e113]
            - row "18006 $100.00 $100.00" [ref=e114]:
              - cell "18006" [ref=e115]:
                - link "18006" [ref=e116] [cursor=pointer]:
                  - /url: activity.htm?id=18006
              - cell "$100.00" [ref=e117]
              - cell "$100.00" [ref=e118]
            - row "18117 $100.00 $100.00" [ref=e119]:
              - cell "18117" [ref=e120]:
                - link "18117" [ref=e121] [cursor=pointer]:
                  - /url: activity.htm?id=18117
              - cell "$100.00" [ref=e122]
              - cell "$100.00" [ref=e123]
            - row "18228 $100.00 $100.00" [ref=e124]:
              - cell "18228" [ref=e125]:
                - link "18228" [ref=e126] [cursor=pointer]:
                  - /url: activity.htm?id=18228
              - cell "$100.00" [ref=e127]
              - cell "$100.00" [ref=e128]
            - row "18339 $100.00 $100.00" [ref=e129]:
              - cell "18339" [ref=e130]:
                - link "18339" [ref=e131] [cursor=pointer]:
                  - /url: activity.htm?id=18339
              - cell "$100.00" [ref=e132]
              - cell "$100.00" [ref=e133]
            - row "18450 $100.00 $100.00" [ref=e134]:
              - cell "18450" [ref=e135]:
                - link "18450" [ref=e136] [cursor=pointer]:
                  - /url: activity.htm?id=18450
              - cell "$100.00" [ref=e137]
              - cell "$100.00" [ref=e138]
            - row "18672 $100.00 $100.00" [ref=e139]:
              - cell "18672" [ref=e140]:
                - link "18672" [ref=e141] [cursor=pointer]:
                  - /url: activity.htm?id=18672
              - cell "$100.00" [ref=e142]
              - cell "$100.00" [ref=e143]
            - row "19005 $100.00 $100.00" [ref=e144]:
              - cell "19005" [ref=e145]:
                - link "19005" [ref=e146] [cursor=pointer]:
                  - /url: activity.htm?id=19005
              - cell "$100.00" [ref=e147]
              - cell "$100.00" [ref=e148]
            - row "19893 $100.00 $100.00" [ref=e149]:
              - cell "19893" [ref=e150]:
                - link "19893" [ref=e151] [cursor=pointer]:
                  - /url: activity.htm?id=19893
              - cell "$100.00" [ref=e152]
              - cell "$100.00" [ref=e153]
            - row "20004 $100.00 $100.00" [ref=e154]:
              - cell "20004" [ref=e155]:
                - link "20004" [ref=e156] [cursor=pointer]:
                  - /url: activity.htm?id=20004
              - cell "$100.00" [ref=e157]
              - cell "$100.00" [ref=e158]
            - row "20781 $100.00 $100.00" [ref=e159]:
              - cell "20781" [ref=e160]:
                - link "20781" [ref=e161] [cursor=pointer]:
                  - /url: activity.htm?id=20781
              - cell "$100.00" [ref=e162]
              - cell "$100.00" [ref=e163]
            - row "20892 $100.00 $100.00" [ref=e164]:
              - cell "20892" [ref=e165]:
                - link "20892" [ref=e166] [cursor=pointer]:
                  - /url: activity.htm?id=20892
              - cell "$100.00" [ref=e167]
              - cell "$100.00" [ref=e168]
            - row "21336 $100.00 $100.00" [ref=e169]:
              - cell "21336" [ref=e170]:
                - link "21336" [ref=e171] [cursor=pointer]:
                  - /url: activity.htm?id=21336
              - cell "$100.00" [ref=e172]
              - cell "$100.00" [ref=e173]
            - row "21447 $100.00 $100.00" [ref=e174]:
              - cell "21447" [ref=e175]:
                - link "21447" [ref=e176] [cursor=pointer]:
                  - /url: activity.htm?id=21447
              - cell "$100.00" [ref=e177]
              - cell "$100.00" [ref=e178]
            - row "21780 $100.00 $100.00" [ref=e179]:
              - cell "21780" [ref=e180]:
                - link "21780" [ref=e181] [cursor=pointer]:
                  - /url: activity.htm?id=21780
              - cell "$100.00" [ref=e182]
              - cell "$100.00" [ref=e183]
            - row "21891 $100.00 $100.00" [ref=e184]:
              - cell "21891" [ref=e185]:
                - link "21891" [ref=e186] [cursor=pointer]:
                  - /url: activity.htm?id=21891
              - cell "$100.00" [ref=e187]
              - cell "$100.00" [ref=e188]
            - row "22002 $100.00 $100.00" [ref=e189]:
              - cell "22002" [ref=e190]:
                - link "22002" [ref=e191] [cursor=pointer]:
                  - /url: activity.htm?id=22002
              - cell "$100.00" [ref=e192]
              - cell "$100.00" [ref=e193]
            - row "22335 $100.00 $100.00" [ref=e194]:
              - cell "22335" [ref=e195]:
                - link "22335" [ref=e196] [cursor=pointer]:
                  - /url: activity.htm?id=22335
              - cell "$100.00" [ref=e197]
              - cell "$100.00" [ref=e198]
            - row "22446 $100.00 $100.00" [ref=e199]:
              - cell "22446" [ref=e200]:
                - link "22446" [ref=e201] [cursor=pointer]:
                  - /url: activity.htm?id=22446
              - cell "$100.00" [ref=e202]
              - cell "$100.00" [ref=e203]
            - row "Total $5822.93" [ref=e204]:
              - cell "Total" [ref=e205]
              - cell "$5822.93" [ref=e206]
              - cell [ref=e207]
          - rowgroup [ref=e208]:
            - row "*Balance includes deposits that may be subject to holds" [ref=e209]:
              - cell "*Balance includes deposits that may be subject to holds" [ref=e210]
  - generic [ref=e212]:
    - list [ref=e213]:
      - listitem [ref=e214]:
        - link "Home" [ref=e215] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=e216]:
        - link "About Us" [ref=e217] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=e218]:
        - link "Services" [ref=e219] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=e220]:
        - link "Products" [ref=e221] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=e222]:
        - link "Locations" [ref=e223] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=e224]:
        - link "Forum" [ref=e225] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=e226]:
        - link "Site Map" [ref=e227] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=e228]:
        - link "Contact Us" [ref=e229] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=e230]: © Parasoft. All rights reserved.
    - list [ref=e231]:
      - listitem [ref=e232]: "Visit us at:"
      - listitem [ref=e233]:
        - link "www.parasoft.com" [ref=e234] [cursor=pointer]:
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
  20 |     const apiRes = await apiRequest.post(`/createAccount?customerId=${customerId}&newAccountType=${accountTypeSavings}&fromAccountId=${sourceAccountId}`);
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
  42 |     const apiRes = await apiRequest.get(`/accounts/${fakeId}`);
  43 | 
  44 |     expect(apiRes.status()).toBe(400);
  45 | 
  46 |     const xmlBody = await apiRes.text();
> 47 |     expect(xmlBody).toContain(`<id>${fakeId}</id>`);
     |                     ^ Error: expect(received).toContain(expected) // indexOf
  48 |   });
  49 | });
```