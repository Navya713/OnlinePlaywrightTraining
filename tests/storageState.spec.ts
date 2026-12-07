import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/login");  //need to use different URL
        await page.waitForTimeout(5000);

        await page.locator("#username").fill('tomsmith');
        await page.locator("#password").fill('SuperSecretPassword!');
        await page.locator("//button[@type='submit']").click();
        await page.waitForTimeout(5000);
        await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure");
        await page.waitForTimeout(5000);

        //save browser storage state
        await page.context().storageState({
            path: 'playwright/.auth/user.json'
        });
        console.log('storage state saved successfully');

});