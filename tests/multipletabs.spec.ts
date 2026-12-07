import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/windows");  //need to use different URL
        await page.waitForTimeout(5000);

        const newPagePromise = page.waitForEvent('popup');
        await page.locator("//a[@href='/windows/new']").click();
        await page.waitForTimeout(5000);


        const newPage = await newPagePromise;
        console.log('Parent Page: ', await page.title());
        console.log('Child Page: ', await newPage.title());
        await page.waitForTimeout(5000);

                await newPage.close();


});