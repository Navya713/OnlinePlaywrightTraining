import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto('/');
        await page.waitForTimeout(5000);

        //1st way
        await page.locator("//input[@name='gender']").nth(0).click();
        await page.waitForTimeout(5000);


        // 2nd way
    const RadioButtonList= page.locator("//input[@name='gender']");
    await RadioButtonList.nth(1).click();
    await page.waitForTimeout(5000);


    //Get count
    const count = await RadioButtonList.count();
    console.log(count);

    //3rd way
    await RadioButtonList.nth(0).check()
    await page.waitForTimeout(5000);

}); 