import {test, expect} from '@playwright/test';

 test('browser event', async({context, page})=>{
   await page.goto('about:blank');
   const popupPromise = page.waitForEvent('popup');
   await page.evaluate(()=>{
    window.open('https://example.com', '_blank');
   });
   
   const popup = await popupPromise;
   await expect(popup).toHaveURL('https://example.com');
   console.log('popup opened');

    })