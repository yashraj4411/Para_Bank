import { test, expect } from '../../Fixtures/api.fixture';
import testData from '../../test_data/login.json';

test.describe('TS-05: Hybrid UI and API tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/parabank/index.htm');
    await page.locator('input[name="username"]').fill(testData.demoUser.username);
    await page.locator('input[name="password"]').fill(testData.demoUser.password);
    await page.locator('input[value="Log In"]').click();
  });

  test('TC-14: Verify new account syncs with API', async ({ page, apiRequest }) => {

    const customerId = testData.apiTestData.validCustomerId;
    const sourceAccountId = testData.apiTestData.validAccountId;
    const accountTypeSavings = testData.apiTestData.accountType;

    const apiRes = await apiRequest.post(`createAccount?customerId=${customerId}&newAccountType=${accountTypeSavings}&fromAccountId=${sourceAccountId}`);
    expect(apiRes.status()).toBe(200);

    const xmlBody = await apiRes.text();
    const idMatch = xmlBody.match(/<id>([^<]+)<\/id>/);
    expect(idMatch).not.toBeNull();
    const newAccountId = idMatch![1];

    await page.goto('/parabank/overview.htm');

    const targetUiAccountLink = page.locator(`table#accountTable tbody tr a:has-text("${newAccountId}")`);
    await expect(targetUiAccountLink).toBeVisible();
  });

  test.fail('TC-15: Querying invalid account ID (Intentionally failing)', async ({ page, apiRequest }) => {

    const dashboardAccountLink = page.locator('table#accountTable tbody tr a').first();
    await expect(dashboardAccountLink).toBeVisible();
    const realId = (await dashboardAccountLink.innerText()).trim();

    const fakeId = `${realId}99999`;

    const apiRes = await apiRequest.get(`/accounts/${fakeId}`);

    expect(apiRes.status()).toBe(200);

    const xmlBody = await apiRes.text();
    expect(xmlBody).toContain(`${fakeId}`);
  });
});