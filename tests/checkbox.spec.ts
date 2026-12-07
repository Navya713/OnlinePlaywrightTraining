import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto('/');
        await page.waitForTimeout(5000);
        
    //checkbox -1st way
    await page.locator("//input[contains(@id,'day')]").nth(0).click(); //check
    await page. waitForTimeout(5000);
    await page.locator("//input[contains(@id,'day')]").nth(0).click(); //uncheck


    //checkbox -2nd way
    const checkBoxList= page.locator("//input[contains(@id,'day')]");
    await checkBoxList.nth(1).click(); //check
    await checkBoxList.nth(1).click();  //uncheck 

    await checkBoxList.nth(2).check(); //check
    await checkBoxList.nth(2).uncheck(); //uncheck

    //Get count
    const count = await checkBoxList.count();
    console.log(count);

    //checkbox handling using for loop
    const checkBoxList1 = page.locator("//input[contains(@id,'day')]");
    const count1 = await checkBoxList1.count();
    for (let i = 0; i<count1; i++){
        await checkBoxList1.nth(i).click();
    }

});