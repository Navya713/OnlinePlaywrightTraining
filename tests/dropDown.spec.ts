import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto('/');
        await page.waitForTimeout(5000);


    //single input files
    //By visible text
    await page.locator('#country').selectOption('United Kingdom')
    await page.waitForTimeout(5000);

    //By visible label
     await page.locator('#country').selectOption({label:'Canada'});
    await page.waitForTimeout(5000);

    //By index
     await page.locator('#country').selectOption({index:6});
    await page.waitForTimeout(5000);

});