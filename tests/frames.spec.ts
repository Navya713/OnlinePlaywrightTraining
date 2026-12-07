import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/frames");  //need to use different URL
        await page.waitForTimeout(5000);

        //click iframe link
        await page.locator("//a[@href='/iframe']").click();
                await page.waitForTimeout(5000);


        //handle frames
        const framebox = page.frameLocator('#mce_0_ifr'); //switching to frame
        await framebox.locator('#tinymce').fill('Welcome to Playwright');
});