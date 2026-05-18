# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: E2E\hybrid.spec.ts >> TS-05: Hybrid UI and API tests >> TC-15: Querying invalid account ID (Intentionally failing)
- Location: tests\E2E\hybrid.spec.ts:33:8

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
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
            - row "12345 -$3844.89 $0.00" [ref=e59]:
              - cell "12345" [ref=e60]:
                - link "12345" [ref=e61] [cursor=pointer]:
                  - /url: activity.htm?id=12345
              - cell "-$3844.89" [ref=e62]
              - cell "$0.00" [ref=e63]
            - row "12456 -$369.66 $0.00" [ref=e64]:
              - cell "12456" [ref=e65]:
                - link "12456" [ref=e66] [cursor=pointer]:
                  - /url: activity.htm?id=12456
              - cell "-$369.66" [ref=e67]
              - cell "$0.00" [ref=e68]
            - row "12567 -$400.00 $0.00" [ref=e69]:
              - cell "12567" [ref=e70]:
                - link "12567" [ref=e71] [cursor=pointer]:
                  - /url: activity.htm?id=12567
              - cell "-$400.00" [ref=e72]
              - cell "$0.00" [ref=e73]
            - row "12678 -$150.00 $0.00" [ref=e74]:
              - cell "12678" [ref=e75]:
                - link "12678" [ref=e76] [cursor=pointer]:
                  - /url: activity.htm?id=12678
              - cell "-$150.00" [ref=e77]
              - cell "$0.00" [ref=e78]
            - row "12789 $50.00 $50.00" [ref=e79]:
              - cell "12789" [ref=e80]:
                - link "12789" [ref=e81] [cursor=pointer]:
                  - /url: activity.htm?id=12789
              - cell "$50.00" [ref=e82]
              - cell "$50.00" [ref=e83]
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
            - row "13344 $831.10 $831.10" [ref=e104]:
              - cell "13344" [ref=e105]:
                - link "13344" [ref=e106] [cursor=pointer]:
                  - /url: activity.htm?id=13344
              - cell "$831.10" [ref=e107]
              - cell "$831.10" [ref=e108]
            - row "14454 $5.00 $5.00" [ref=e109]:
              - cell "14454" [ref=e110]:
                - link "14454" [ref=e111] [cursor=pointer]:
                  - /url: activity.htm?id=14454
              - cell "$5.00" [ref=e112]
              - cell "$5.00" [ref=e113]
            - row "14565 $100.00 $100.00" [ref=e114]:
              - cell "14565" [ref=e115]:
                - link "14565" [ref=e116] [cursor=pointer]:
                  - /url: activity.htm?id=14565
              - cell "$100.00" [ref=e117]
              - cell "$100.00" [ref=e118]
            - row "16563 $5.00 $5.00" [ref=e119]:
              - cell "16563" [ref=e120]:
                - link "16563" [ref=e121] [cursor=pointer]:
                  - /url: activity.htm?id=16563
              - cell "$5.00" [ref=e122]
              - cell "$5.00" [ref=e123]
            - row "18450 $1000.00 $1000.00" [ref=e124]:
              - cell "18450" [ref=e125]:
                - link "18450" [ref=e126] [cursor=pointer]:
                  - /url: activity.htm?id=18450
              - cell "$1000.00" [ref=e127]
              - cell "$1000.00" [ref=e128]
            - row "18561 $1000.00 $1000.00" [ref=e129]:
              - cell "18561" [ref=e130]:
                - link "18561" [ref=e131] [cursor=pointer]:
                  - /url: activity.htm?id=18561
              - cell "$1000.00" [ref=e132]
              - cell "$1000.00" [ref=e133]
            - row "21447 $1000.00 $1000.00" [ref=e134]:
              - cell "21447" [ref=e135]:
                - link "21447" [ref=e136] [cursor=pointer]:
                  - /url: activity.htm?id=21447
              - cell "$1000.00" [ref=e137]
              - cell "$1000.00" [ref=e138]
            - row "21558 $1000.00 $1000.00" [ref=e139]:
              - cell "21558" [ref=e140]:
                - link "21558" [ref=e141] [cursor=pointer]:
                  - /url: activity.htm?id=21558
              - cell "$1000.00" [ref=e142]
              - cell "$1000.00" [ref=e143]
            - row "21669 $1000.00 $1000.00" [ref=e144]:
              - cell "21669" [ref=e145]:
                - link "21669" [ref=e146] [cursor=pointer]:
                  - /url: activity.htm?id=21669
              - cell "$1000.00" [ref=e147]
              - cell "$1000.00" [ref=e148]
            - row "21780 $100.00 $100.00" [ref=e149]:
              - cell "21780" [ref=e150]:
                - link "21780" [ref=e151] [cursor=pointer]:
                  - /url: activity.htm?id=21780
              - cell "$100.00" [ref=e152]
              - cell "$100.00" [ref=e153]
            - row "21891 $100.00 $100.00" [ref=e154]:
              - cell "21891" [ref=e155]:
                - link "21891" [ref=e156] [cursor=pointer]:
                  - /url: activity.htm?id=21891
              - cell "$100.00" [ref=e157]
              - cell "$100.00" [ref=e158]
            - row "22668 $1000.00 $1000.00" [ref=e159]:
              - cell "22668" [ref=e160]:
                - link "22668" [ref=e161] [cursor=pointer]:
                  - /url: activity.htm?id=22668
              - cell "$1000.00" [ref=e162]
              - cell "$1000.00" [ref=e163]
            - row "22779 $100.00 $100.00" [ref=e164]:
              - cell "22779" [ref=e165]:
                - link "22779" [ref=e166] [cursor=pointer]:
                  - /url: activity.htm?id=22779
              - cell "$100.00" [ref=e167]
              - cell "$100.00" [ref=e168]
            - row "22890 $100.00 $100.00" [ref=e169]:
              - cell "22890" [ref=e170]:
                - link "22890" [ref=e171] [cursor=pointer]:
                  - /url: activity.htm?id=22890
              - cell "$100.00" [ref=e172]
              - cell "$100.00" [ref=e173]
            - row "23001 $100.00 $100.00" [ref=e174]:
              - cell "23001" [ref=e175]:
                - link "23001" [ref=e176] [cursor=pointer]:
                  - /url: activity.htm?id=23001
              - cell "$100.00" [ref=e177]
              - cell "$100.00" [ref=e178]
            - row "25998 $100.00 $100.00" [ref=e179]:
              - cell "25998" [ref=e180]:
                - link "25998" [ref=e181] [cursor=pointer]:
                  - /url: activity.htm?id=25998
              - cell "$100.00" [ref=e182]
              - cell "$100.00" [ref=e183]
            - row "26109 $100.00 $100.00" [ref=e184]:
              - cell "26109" [ref=e185]:
                - link "26109" [ref=e186] [cursor=pointer]:
                  - /url: activity.htm?id=26109
              - cell "$100.00" [ref=e187]
              - cell "$100.00" [ref=e188]
            - row "26220 $100.00 $100.00" [ref=e189]:
              - cell "26220" [ref=e190]:
                - link "26220" [ref=e191] [cursor=pointer]:
                  - /url: activity.htm?id=26220
              - cell "$100.00" [ref=e192]
              - cell "$100.00" [ref=e193]
            - row "26442 $100.00 $100.00" [ref=e194]:
              - cell "26442" [ref=e195]:
                - link "26442" [ref=e196] [cursor=pointer]:
                  - /url: activity.htm?id=26442
              - cell "$100.00" [ref=e197]
              - cell "$100.00" [ref=e198]
            - row "28884 $100.00 $100.00" [ref=e199]:
              - cell "28884" [ref=e200]:
                - link "28884" [ref=e201] [cursor=pointer]:
                  - /url: activity.htm?id=28884
              - cell "$100.00" [ref=e202]
              - cell "$100.00" [ref=e203]
            - row "29994 $100.00 $100.00" [ref=e204]:
              - cell "29994" [ref=e205]:
                - link "29994" [ref=e206] [cursor=pointer]:
                  - /url: activity.htm?id=29994
              - cell "$100.00" [ref=e207]
              - cell "$100.00" [ref=e208]
            - row "30216 $100.00 $100.00" [ref=e209]:
              - cell "30216" [ref=e210]:
                - link "30216" [ref=e211] [cursor=pointer]:
                  - /url: activity.htm?id=30216
              - cell "$100.00" [ref=e212]
              - cell "$100.00" [ref=e213]
            - row "32769 $100.00 $100.00" [ref=e214]:
              - cell "32769" [ref=e215]:
                - link "32769" [ref=e216] [cursor=pointer]:
                  - /url: activity.htm?id=32769
              - cell "$100.00" [ref=e217]
              - cell "$100.00" [ref=e218]
            - row "32880 $100.00 $100.00" [ref=e219]:
              - cell "32880" [ref=e220]:
                - link "32880" [ref=e221] [cursor=pointer]:
                  - /url: activity.htm?id=32880
              - cell "$100.00" [ref=e222]
              - cell "$100.00" [ref=e223]
            - row "33435 $100.00 $100.00" [ref=e224]:
              - cell "33435" [ref=e225]:
                - link "33435" [ref=e226] [cursor=pointer]:
                  - /url: activity.htm?id=33435
              - cell "$100.00" [ref=e227]
              - cell "$100.00" [ref=e228]
            - row "33546 $100.00 $100.00" [ref=e229]:
              - cell "33546" [ref=e230]:
                - link "33546" [ref=e231] [cursor=pointer]:
                  - /url: activity.htm?id=33546
              - cell "$100.00" [ref=e232]
              - cell "$100.00" [ref=e233]
            - row "54321 $1351.12 $1351.12" [ref=e234]:
              - cell "54321" [ref=e235]:
                - link "54321" [ref=e236] [cursor=pointer]:
                  - /url: activity.htm?id=54321
              - cell "$1351.12" [ref=e237]
              - cell "$1351.12" [ref=e238]
            - row "Total $6477.67" [ref=e239]:
              - cell "Total" [ref=e240]
              - cell "$6477.67" [ref=e241]
              - cell [ref=e242]
          - rowgroup [ref=e243]:
            - row "*Balance includes deposits that may be subject to holds" [ref=e244]:
              - cell "*Balance includes deposits that may be subject to holds" [ref=e245]
  - generic [ref=e247]:
    - list [ref=e248]:
      - listitem [ref=e249]:
        - link "Home" [ref=e250] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=e251]:
        - link "About Us" [ref=e252] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=e253]:
        - link "Services" [ref=e254] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=e255]:
        - link "Products" [ref=e256] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=e257]:
        - link "Locations" [ref=e258] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=e259]:
        - link "Forum" [ref=e260] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=e261]:
        - link "Site Map" [ref=e262] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=e263]:
        - link "Contact Us" [ref=e264] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=e265]: © Parasoft. All rights reserved.
    - list [ref=e266]:
      - listitem [ref=e267]: "Visit us at:"
      - listitem [ref=e268]:
        - link "www.parasoft.com" [ref=e269] [cursor=pointer]:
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
  41 |     const apiRes = await apiRequest.get(`/accounts/${fakeId}`);
  42 | 
> 43 |     expect(apiRes.status()).toBe(200);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  44 | 
  45 |     const xmlBody = await apiRes.text();
  46 |     expect(xmlBody).toContain(`${fakeId}`);
  47 |   });
  48 | });
```