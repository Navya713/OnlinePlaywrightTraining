import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/dynamic_controls");  //need to use different URL
        await page.waitForTimeout(5000);

        await page.getByRole('button', {name: 'Remove'}).click();

        //playwright automatically waits for Add button
        await page.getByRole('button', {name: 'Add'}).click();

        //verify checkbox
        await expect(page.locator('#checkbox')).toBeVisible();
        console.log('Auto wait example completed');

        //Explicit wait//
        await page.locator('#finish').waitFor({
            state : 'visible',
            timeout : 10000
        });

        await expect(page.locator('#finish')).toHaveText('Hello World');
        console.log('Hello world is visible');


});