import {test, expect} from '@playwright/test';

 test('browser permissions', async({context, page})=>{
    await context.grantPermissions(['Geolocation']);
    await context.setGeolocation({
        latitude : 19.405,
        longitude: 18.345
    })
      
      await page.goto('https//example.com');
      console.log('GeoLocation permission granted');
 })