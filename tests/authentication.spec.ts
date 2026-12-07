import { test, expect} from "@playwright/test";

test("open application", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/login");  //need to use different URL
        await page.waitForTimeout(5000);

        await page.locator("#username").fill('tomsmith');
        await page.locator("#password").fill('SuperSecretPassword!');
        await page.locator("//button[@type='submit']").click();
        await page.waitForTimeout(5000);
        await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure");
        await page.waitForTimeout(5000);


    //Add cookies
     await page.context().addCookies([
     {
        name: 'theme',
        value: 'dark' ,
        url: 'https://the-internet.herokuapp.com/secure'

     }])

    //Read cookies
    const cookies = await page.context().cookies();
    console.log("Reading cookies" , cookies);

    //cookies return array of cookie object, bcz we cleared cookie.
    //print only the cookie we added
    const themeCookie = cookies.find(cookie => cookie.name === 'theme');
    console.log("cookies name : ", themeCookie?.name);
    console.log("cookies value : ", themeCookie?.value);
    //console.log("cookies url : ", themeCookie?.url); //why we dont have URL

    //Clear cookie
    await page.context().clearCookies();
    console.log("cookies cleared");

    const cookie2 = await page.context().cookies();
    console.log("Reading cookies : ", cookie2);





});