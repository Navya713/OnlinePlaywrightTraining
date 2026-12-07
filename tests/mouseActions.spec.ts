import { test, expect} from "@playwright/test";

test("open myntra", async({page}) => {
    await page.goto('/');

    //mouse actions
        await page.getByText('Point Me').hover(); 
        await page.waitForTimeout(5000);

        await page.getByText('Copy Text').dblclick();

        await page.getByText('Copy Text').click({button:'right'});
        await page.waitForTimeout(5000);
        await page.reload();

        await page.locator("//*[text()='Drag me to my target']").dragTo(page.locator("//*[text()='Drop here']"));
        await page.waitForTimeout(5000);

});
