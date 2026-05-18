# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: E2E\hybrid.spec.ts >> TS-05: Hybrid UI and API tests >> TC-15: Querying invalid account ID (Intentionally failing)
- Location: tests\E2E\hybrid.spec.ts:33:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "<id>1334499999</id>"
Received string:    "<html>·
<head><title>404 Not Found</title></head>·
<body>·
<center><h1>404 Not Found</h1></center>·
<hr><center>nginx</center>·
</body>·
</html>·
<!-- a padding to disable MSIE and Chrome friendly error page -->·
<!-- a padding to disable MSIE and Chrome friendly error page -->·
<!-- a padding to disable MSIE and Chrome friendly error page -->·
<!-- a padding to disable MSIE and Chrome friendly error page -->·
<!-- a padding to disable MSIE and Chrome friendly error page -->·
<!-- a padding to disable MSIE and Chrome friendly error page -->·
"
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
            - row "13344 $4222.93 $4222.93" [ref=e59]:
              - cell "13344" [ref=e60]:
                - link "13344" [ref=e61] [cursor=pointer]:
                  - /url: activity.htm?id=13344
              - cell "$4222.93" [ref=e62]
              - cell "$4222.93" [ref=e63]
            - row "13455 $100.00 $100.00" [ref=e64]:
              - cell "13455" [ref=e65]:
                - link "13455" [ref=e66] [cursor=pointer]:
                  - /url: activity.htm?id=13455
              - cell "$100.00" [ref=e67]
              - cell "$100.00" [ref=e68]
            - row "14232 $100.00 $100.00" [ref=e69]:
              - cell "14232" [ref=e70]:
                - link "14232" [ref=e71] [cursor=pointer]:
                  - /url: activity.htm?id=14232
              - cell "$100.00" [ref=e72]
              - cell "$100.00" [ref=e73]
            - row "14343 $100.00 $100.00" [ref=e74]:
              - cell "14343" [ref=e75]:
                - link "14343" [ref=e76] [cursor=pointer]:
                  - /url: activity.htm?id=14343
              - cell "$100.00" [ref=e77]
              - cell "$100.00" [ref=e78]
            - row "15675 $100.00 $100.00" [ref=e79]:
              - cell "15675" [ref=e80]:
                - link "15675" [ref=e81] [cursor=pointer]:
                  - /url: activity.htm?id=15675
              - cell "$100.00" [ref=e82]
              - cell "$100.00" [ref=e83]
            - row "16896 $100.00 $100.00" [ref=e84]:
              - cell "16896" [ref=e85]:
                - link "16896" [ref=e86] [cursor=pointer]:
                  - /url: activity.htm?id=16896
              - cell "$100.00" [ref=e87]
              - cell "$100.00" [ref=e88]
            - row "17007 $100.00 $100.00" [ref=e89]:
              - cell "17007" [ref=e90]:
                - link "17007" [ref=e91] [cursor=pointer]:
                  - /url: activity.htm?id=17007
              - cell "$100.00" [ref=e92]
              - cell "$100.00" [ref=e93]
            - row "17451 $100.00 $100.00" [ref=e94]:
              - cell "17451" [ref=e95]:
                - link "17451" [ref=e96] [cursor=pointer]:
                  - /url: activity.htm?id=17451
              - cell "$100.00" [ref=e97]
              - cell "$100.00" [ref=e98]
            - row "17562 $100.00 $100.00" [ref=e99]:
              - cell "17562" [ref=e100]:
                - link "17562" [ref=e101] [cursor=pointer]:
                  - /url: activity.htm?id=17562
              - cell "$100.00" [ref=e102]
              - cell "$100.00" [ref=e103]
            - row "Total $5022.93" [ref=e104]:
              - cell "Total" [ref=e105]
              - cell "$5022.93" [ref=e106]
              - cell [ref=e107]
          - rowgroup [ref=e108]:
            - row "*Balance includes deposits that may be subject to holds" [ref=e109]:
              - cell "*Balance includes deposits that may be subject to holds" [ref=e110]
  - generic [ref=e112]:
    - list [ref=e113]:
      - listitem [ref=e114]:
        - link "Home" [ref=e115] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=e116]:
        - link "About Us" [ref=e117] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=e118]:
        - link "Services" [ref=e119] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=e120]:
        - link "Products" [ref=e121] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=e122]:
        - link "Locations" [ref=e123] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=e124]:
        - link "Forum" [ref=e125] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=e126]:
        - link "Site Map" [ref=e127] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=e128]:
        - link "Contact Us" [ref=e129] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=e130]: © Parasoft. All rights reserved.
    - list [ref=e131]:
      - listitem [ref=e132]: "Visit us at:"
      - listitem [ref=e133]:
        - link "www.parasoft.com" [ref=e134] [cursor=pointer]:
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
  33 |   test('TC-15: Querying invalid account ID (Intentionally failing)', async ({ page, apiRequest }) => {
  34 | 
  35 |     const dashboardAccountLink = page.locator('table#accountTable tbody tr a').first();
  36 |     await expect(dashboardAccountLink).toBeVisible();
  37 |     const realId = (await dashboardAccountLink.innerText()).trim();
  38 | 
  39 |     const fakeId = `${realId}99999`;
  40 | 
  41 |     const apiRes = await apiRequest.get(`/accounts/${fakeId}`);
  42 | 
  43 |     expect(apiRes.status()).toBe(404);
  44 | 
  45 |     const xmlBody = await apiRes.text();
> 46 |     expect(xmlBody).toContain(`<id>${fakeId}</id>`);
     |                     ^ Error: expect(received).toContain(expected) // indexOf
  47 |   });
  48 | });
```