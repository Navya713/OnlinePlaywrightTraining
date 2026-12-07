import { test, expect } from "@playwright/test";

test("enter dummy user details and start practice operation", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");

    await page.locator("#name").fill("Navya Rao");
    await page.locator("#email").fill("navya.rao@example.com");
    await page.locator("#phone").fill("9876543210");
    await page.locator("#textarea").fill("123 Dummy Street, Bengaluru");

    await page.locator("button[name='start']").click();

    await expect(page.locator("#name")).toHaveValue("Navya Rao");
    await expect(page.locator("#email")).toHaveValue("navya.rao@example.com");
    await expect(page.locator("#phone")).toHaveValue("9876543210");
    await expect(page.locator("#textarea")).toHaveValue("123 Dummy Street, Bengaluru");
});
