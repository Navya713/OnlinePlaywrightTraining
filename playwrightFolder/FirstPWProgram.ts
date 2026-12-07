import { chromium } from "playwright";

async function openBrowser(){
    //Launch Chrome Browser
    const browser = await chromium.launch({
        headless : false
    })

    const context1 = await browser.newContext();

    //open new page
    const page = await context1.newPage();

    //open application
    await page.goto("https://www.google.com");
    console.log("application launched");
    await browser.close();
}

openBrowser();