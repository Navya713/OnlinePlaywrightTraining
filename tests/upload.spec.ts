import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto('/');
        await page.waitForTimeout(5000);


    //single input files
        await page.locator("//input[@id='singleFileInput']").setInputFiles('C:/Users/319516/Downloads/screenshot1.png');
    await page.waitForTimeout(5000);
});