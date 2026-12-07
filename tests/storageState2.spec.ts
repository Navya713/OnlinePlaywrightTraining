import { test, expect} from "@playwright/test";

test.use({
    storageState: 'auth.json'
})

test("open application", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/secure");  //need to use different URL
        await page.waitForTimeout(5000);

        // await page.locator("#username").fill('tomsmith');
        // await page.locator("#password").fill('SuperSecretPassword!');
        // await page.locator("//button[@type='submit']").click();
        // await page.waitForTimeout(5000);
        await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure");
        await page.waitForTimeout(5000);
        console.log("storage state ran successfully and automatically logged into the application");


});