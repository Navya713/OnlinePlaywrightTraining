import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto('/');
    await page.waitForTimeout(3000);

    await page.getByText('Point Me').hover();
    const values = page.locator('//div[@class="dropdown-content"]//a');
    await expect(values).toHaveCount(2);
});