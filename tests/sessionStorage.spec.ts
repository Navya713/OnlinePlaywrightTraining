import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/login");  //need to use different URL
        await page.waitForTimeout(5000);

        await page.evaluate(() =>{
            sessionStorage.setItem('username', 'Navya'); //setItem stores data

        })

        const fetchUsername =  await page.evaluate(() =>{
            sessionStorage.getItem('username'); //getItem retrieve data
        });
        console.log(fetchUsername);
});