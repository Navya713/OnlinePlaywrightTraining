import {test} from '@playwright/test';

test.describe('login test', () => {
     
    test('valid login', async ({page}) => {
        console.log('valid login');
    })

    test ('invalid login', async({page}) =>{
        console.log('invalid login');
    })

    //skip
     test.skip('skip', async ({page}) => {
        console.log('skip test');
    })

    //Fail test
     test('Fail test', async ({page}) => {
        test.fail();
        console.log('Expected fail test');
    })

    //slow (): it will bydefault increase the test timeout by executing slow
    test('slow execution', async({page}) =>{
        test.slow();
        await page.goto('https://example.com');
        
    })

    // //test only : It executes only selected tests, it should be used temporarly while debugging and remove it
    //  test.only('test only check', async ({page}) => {
    //     console.log('test only');
    // })
})