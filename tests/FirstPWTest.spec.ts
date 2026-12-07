import { test, expect} from "@playwright/test";

test("open myntra", async({page}) => {
    await page.goto('/');

    //validate page title//
    let actualURL = page.url();
    let expectedURL = "https://testautomationpractice.blogspot.com/";
    // await expect(page).toHaveURL(url);
    console.log("actualURL" + actualURL);
    console.log("expectedURL" + expectedURL);

    //verify the URL
    await expect(actualURL).toBe(expectedURL);
    console.log("URL Verified");

    await page.locator('#name').fill('Navya');

    //click web element
        await page.locator("//button[@name='start']").click();
        await page.waitForTimeout(5000);
        // await page.getByRole('button' ,{name:'start'}).click();
        // await page.waitForTimeout(5000);
        await page.getByRole('button' ,{name:'stop'}).click();
        await page.getByText('Data Entry Form');
        await page.getByText('Simple Alert').click();

        //locator chaning
            await page.locator('.form-group').getByPlaceholder('Enter EMail').fill('abc@gmail.com');
            await page.waitForTimeout(5000);




});