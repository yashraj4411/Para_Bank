# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: E2E\hybrid.spec.ts >> TS-05: Hybrid UI and API tests >> TC-15: Querying invalid account ID (Intentionally failing)
- Location: tests\E2E\hybrid.spec.ts:33:8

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
            - row "12345 -$2300.00 $0.00" [ref=e59]:
              - cell "12345" [ref=e60]:
                - link "12345" [ref=e61] [cursor=pointer]:
                  - /url: activity.htm?id=12345
              - cell "-$2300.00" [ref=e62]
              - cell "$0.00" [ref=e63]
            - row "12456 $10.45 $10.45" [ref=e64]:
              - cell "12456" [ref=e65]:
                - link "12456" [ref=e66] [cursor=pointer]:
                  - /url: activity.htm?id=12456
              - cell "$10.45" [ref=e67]
              - cell "$10.45" [ref=e68]
            - row "12567 $100.00 $100.00" [ref=e69]:
              - cell "12567" [ref=e70]:
                - link "12567" [ref=e71] [cursor=pointer]:
                  - /url: activity.htm?id=12567
              - cell "$100.00" [ref=e72]
              - cell "$100.00" [ref=e73]
            - row "12678 -$100.00 $0.00" [ref=e74]:
              - cell "12678" [ref=e75]:
                - link "12678" [ref=e76] [cursor=pointer]:
                  - /url: activity.htm?id=12678
              - cell "-$100.00" [ref=e77]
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
            - row "13122 $1000.00 $1000.00" [ref=e94]:
              - cell "13122" [ref=e95]:
                - link "13122" [ref=e96] [cursor=pointer]:
                  - /url: activity.htm?id=13122
              - cell "$1000.00" [ref=e97]
              - cell "$1000.00" [ref=e98]
            - row "13233 $100.00 $100.00" [ref=e99]:
              - cell "13233" [ref=e100]:
                - link "13233" [ref=e101] [cursor=pointer]:
                  - /url: activity.htm?id=13233
              - cell "$100.00" [ref=e102]
              - cell "$100.00" [ref=e103]
            - row "13344 -$1168.90 $0.00" [ref=e104]:
              - cell "13344" [ref=e105]:
                - link "13344" [ref=e106] [cursor=pointer]:
                  - /url: activity.htm?id=13344
              - cell "-$1168.90" [ref=e107]
              - cell "$0.00" [ref=e108]
            - row "19449 $96.00 $96.00" [ref=e109]:
              - cell "19449" [ref=e110]:
                - link "19449" [ref=e111] [cursor=pointer]:
                  - /url: activity.htm?id=19449
              - cell "$96.00" [ref=e112]
              - cell "$96.00" [ref=e113]
            - row "19560 $20.00 $20.00" [ref=e114]:
              - cell "19560" [ref=e115]:
                - link "19560" [ref=e116] [cursor=pointer]:
                  - /url: activity.htm?id=19560
              - cell "$20.00" [ref=e117]
              - cell "$20.00" [ref=e118]
            - row "19671 $15.00 $15.00" [ref=e119]:
              - cell "19671" [ref=e120]:
                - link "19671" [ref=e121] [cursor=pointer]:
                  - /url: activity.htm?id=19671
              - cell "$15.00" [ref=e122]
              - cell "$15.00" [ref=e123]
            - row "19782 $10.00 $10.00" [ref=e124]:
              - cell "19782" [ref=e125]:
                - link "19782" [ref=e126] [cursor=pointer]:
                  - /url: activity.htm?id=19782
              - cell "$10.00" [ref=e127]
              - cell "$10.00" [ref=e128]
            - row "20559 $100.00 $100.00" [ref=e129]:
              - cell "20559" [ref=e130]:
                - link "20559" [ref=e131] [cursor=pointer]:
                  - /url: activity.htm?id=20559
              - cell "$100.00" [ref=e132]
              - cell "$100.00" [ref=e133]
            - row "21780 $100.00 $100.00" [ref=e134]:
              - cell "21780" [ref=e135]:
                - link "21780" [ref=e136] [cursor=pointer]:
                  - /url: activity.htm?id=21780
              - cell "$100.00" [ref=e137]
              - cell "$100.00" [ref=e138]
            - row "21891 $100.00 $100.00" [ref=e139]:
              - cell "21891" [ref=e140]:
                - link "21891" [ref=e141] [cursor=pointer]:
                  - /url: activity.htm?id=21891
              - cell "$100.00" [ref=e142]
              - cell "$100.00" [ref=e143]
            - row "22113 $100.00 $100.00" [ref=e144]:
              - cell "22113" [ref=e145]:
                - link "22113" [ref=e146] [cursor=pointer]:
                  - /url: activity.htm?id=22113
              - cell "$100.00" [ref=e147]
              - cell "$100.00" [ref=e148]
            - row "22335 $100.00 $100.00" [ref=e149]:
              - cell "22335" [ref=e150]:
                - link "22335" [ref=e151] [cursor=pointer]:
                  - /url: activity.htm?id=22335
              - cell "$100.00" [ref=e152]
              - cell "$100.00" [ref=e153]
            - row "24666 $100.00 $100.00" [ref=e154]:
              - cell "24666" [ref=e155]:
                - link "24666" [ref=e156] [cursor=pointer]:
                  - /url: activity.htm?id=24666
              - cell "$100.00" [ref=e157]
              - cell "$100.00" [ref=e158]
            - row "24888 $100.00 $100.00" [ref=e159]:
              - cell "24888" [ref=e160]:
                - link "24888" [ref=e161] [cursor=pointer]:
                  - /url: activity.htm?id=24888
              - cell "$100.00" [ref=e162]
              - cell "$100.00" [ref=e163]
            - row "25110 $100.00 $100.00" [ref=e164]:
              - cell "25110" [ref=e165]:
                - link "25110" [ref=e166] [cursor=pointer]:
                  - /url: activity.htm?id=25110
              - cell "$100.00" [ref=e167]
              - cell "$100.00" [ref=e168]
            - row "25221 $100.00 $100.00" [ref=e169]:
              - cell "25221" [ref=e170]:
                - link "25221" [ref=e171] [cursor=pointer]:
                  - /url: activity.htm?id=25221
              - cell "$100.00" [ref=e172]
              - cell "$100.00" [ref=e173]
            - row "25665 $100.00 $100.00" [ref=e174]:
              - cell "25665" [ref=e175]:
                - link "25665" [ref=e176] [cursor=pointer]:
                  - /url: activity.htm?id=25665
              - cell "$100.00" [ref=e177]
              - cell "$100.00" [ref=e178]
            - row "25776 $100.00 $100.00" [ref=e179]:
              - cell "25776" [ref=e180]:
                - link "25776" [ref=e181] [cursor=pointer]:
                  - /url: activity.htm?id=25776
              - cell "$100.00" [ref=e182]
              - cell "$100.00" [ref=e183]
            - row "27774 $100.00 $100.00" [ref=e184]:
              - cell "27774" [ref=e185]:
                - link "27774" [ref=e186] [cursor=pointer]:
                  - /url: activity.htm?id=27774
              - cell "$100.00" [ref=e187]
              - cell "$100.00" [ref=e188]
            - row "28440 $100.00 $100.00" [ref=e189]:
              - cell "28440" [ref=e190]:
                - link "28440" [ref=e191] [cursor=pointer]:
                  - /url: activity.htm?id=28440
              - cell "$100.00" [ref=e192]
              - cell "$100.00" [ref=e193]
            - row "31215 $100.00 $100.00" [ref=e194]:
              - cell "31215" [ref=e195]:
                - link "31215" [ref=e196] [cursor=pointer]:
                  - /url: activity.htm?id=31215
              - cell "$100.00" [ref=e197]
              - cell "$100.00" [ref=e198]
            - row "31770 $100.00 $100.00" [ref=e199]:
              - cell "31770" [ref=e200]:
                - link "31770" [ref=e201] [cursor=pointer]:
                  - /url: activity.htm?id=31770
              - cell "$100.00" [ref=e202]
              - cell "$100.00" [ref=e203]
            - row "32325 $100.00 $100.00" [ref=e204]:
              - cell "32325" [ref=e205]:
                - link "32325" [ref=e206] [cursor=pointer]:
                  - /url: activity.htm?id=32325
              - cell "$100.00" [ref=e207]
              - cell "$100.00" [ref=e208]
            - row "33435 $100.00 $100.00" [ref=e209]:
              - cell "33435" [ref=e210]:
                - link "33435" [ref=e211] [cursor=pointer]:
                  - /url: activity.htm?id=33435
              - cell "$100.00" [ref=e212]
              - cell "$100.00" [ref=e213]
            - row "33546 $100.00 $100.00" [ref=e214]:
              - cell "33546" [ref=e215]:
                - link "33546" [ref=e216] [cursor=pointer]:
                  - /url: activity.htm?id=33546
              - cell "$100.00" [ref=e217]
              - cell "$100.00" [ref=e218]
            - row "33879 $100.00 $100.00" [ref=e219]:
              - cell "33879" [ref=e220]:
                - link "33879" [ref=e221] [cursor=pointer]:
                  - /url: activity.htm?id=33879
              - cell "$100.00" [ref=e222]
              - cell "$100.00" [ref=e223]
            - row "33990 $100.00 $100.00" [ref=e224]:
              - cell "33990" [ref=e225]:
                - link "33990" [ref=e226] [cursor=pointer]:
                  - /url: activity.htm?id=33990
              - cell "$100.00" [ref=e227]
              - cell "$100.00" [ref=e228]
            - row "54321 $1351.12 $1351.12" [ref=e229]:
              - cell "54321" [ref=e230]:
                - link "54321" [ref=e231] [cursor=pointer]:
                  - /url: activity.htm?id=54321
              - cell "$1351.12" [ref=e232]
              - cell "$1351.12" [ref=e233]
            - row "Total $1333.67" [ref=e234]:
              - cell "Total" [ref=e235]
              - cell "$1333.67" [ref=e236]
              - cell [ref=e237]
          - rowgroup [ref=e238]:
            - row "*Balance includes deposits that may be subject to holds" [ref=e239]:
              - cell "*Balance includes deposits that may be subject to holds" [ref=e240]
  - generic [ref=e242]:
    - list [ref=e243]:
      - listitem [ref=e244]:
        - link "Home" [ref=e245] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=e246]:
        - link "About Us" [ref=e247] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=e248]:
        - link "Services" [ref=e249] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=e250]:
        - link "Products" [ref=e251] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=e252]:
        - link "Locations" [ref=e253] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=e254]:
        - link "Forum" [ref=e255] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=e256]:
        - link "Site Map" [ref=e257] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=e258]:
        - link "Contact Us" [ref=e259] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=e260]: © Parasoft. All rights reserved.
    - list [ref=e261]:
      - listitem [ref=e262]: "Visit us at:"
      - listitem [ref=e263]:
        - link "www.parasoft.com" [ref=e264] [cursor=pointer]:
          - /url: http://www.parasoft.com/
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
  8  |     await page.locator('input[name="username"]').fill(testData.demoUser.username);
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
  41 |     const apiRes = await apiRequest.get(`accounts/${fakeId}`);
  42 | 
  43 |     expect(apiRes.status()).toBe(400);
  44 | 
  45 |     const xmlBody = await apiRes.text();
> 46 |     expect(xmlBody).toContain(`<id>${fakeId}</id>`);
     |                     ^ Error: expect(received).toContain(expected) // indexOf
  47 |   });
  48 | });
```