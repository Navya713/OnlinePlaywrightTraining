import {test, expect} from '@playwright/test';

 test('screenshot ', async({context, page})=>{
   await page.goto('https://example.com');
  await page.screenshot({
    path :'example.png',
    fullPage :true
  })
  console.log('screenshot captured');
})
   