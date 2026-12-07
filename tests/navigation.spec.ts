import { test, expect} from "@playwright/test";

test("open myntra", async({page}) => {
    await page.goto('/');
    await page.waitForTimeout(5000);
    await page.goto('/p/playwrightpractice.html');

    //Refresh page
    await page.reload();
    await page.waitForTimeout(5000);

    //Navigate Back
    await page.goBack();
    await page.waitForTimeout(5000);

    //Get page title and URL
    console.log(await page.title());
    await page.waitForTimeout(5000);
    console.log(await page.url());

    //Navigate Forward
    await page.goForward();
    await page.waitForTimeout(5000);

    //Get page title and URL
    console.log(await page.title());
    await page.waitForTimeout(5000);
    console.log(await page.url());

    //click actions
    await page.locator("//button[@name='start']").click();
    await page.getByRole('button' ,{name:'stop'}).click();

    //Navigate Back
    await page.goBack();
    await page.waitForTimeout(5000);

    //keyboard actions
    await page.locator('#name').fill('Navya');
    await page.keyboard.press('Tab');
    await page.keyboard.type('abc@gmail.com');


});