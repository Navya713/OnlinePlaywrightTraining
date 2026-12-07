import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto('/');
        await page.waitForTimeout(5000);

        //Get number of rows//
        // const rows = page.locator("//table[@id='taskTable]/tbody/tr");
        // console.log(rows);
        // const cpu= page.locator("//table[@id='taskTable]/tbody/tr[1]/td[2]").textContent();
        // console.log(cpu);

        //Date picker//
        await page.locator("//input[@id='start-date']").fill('2026-11-06'); // always fill in yyyy-mm-dd
                await page.waitForTimeout(5000);
        // await page.locator("//input[@id='datepicker']").fill("11/07/2026")

        //alert for accept
        page.once('dialog', async dialog => {
        console.log( dialog.message());
        await dialog.accept();            
        });    

        await page.locator("//button[@id='confirmBtn']").click();
                await page.waitForTimeout(5000);


        
        //alert for cancel
        page.once('dialog', async dialog => {
        console.log( dialog.message()); //In terminal "Press a button!" message will  display
        await dialog.dismiss();            
        }); 

        await page.locator("//button[@id='confirmBtn']").click();
                await page.waitForTimeout(5000);


});